"""Conservatively repair a Velocity vehicle asset inside Blender.

Example:
  blender --background --python tools/blender/repair_velocity_model.py -- \
    --input public/models/velocity-one.glb \
    --output public/models/velocity-one-repaired.glb

The input is never overwritten. Hole filling and decimation are opt-in.
"""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

import bmesh
import bpy


def parse_arguments() -> argparse.Namespace:
    arguments = sys.argv[sys.argv.index("--") + 1 :] if "--" in sys.argv else []
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--input", required=True, type=Path)
    parser.add_argument("--output", required=True, type=Path)
    parser.add_argument("--merge-distance", type=float, default=0.00001)
    parser.add_argument("--fill-small-holes", action="store_true")
    parser.add_argument("--max-hole-sides", type=int, default=8)
    parser.add_argument("--decimate-ratio", type=float, default=1.0)
    parser.add_argument("--report", type=Path)
    return parser.parse_args(arguments)


def reset_scene() -> None:
    bpy.ops.object.select_all(action="SELECT")
    bpy.ops.object.delete(use_global=False)
    for collection in (bpy.data.meshes, bpy.data.materials, bpy.data.images):
        for item in list(collection):
            if item.users == 0:
                collection.remove(item)


def import_asset(source: Path) -> None:
    extension = source.suffix.lower()
    if extension in {".glb", ".gltf"}:
        reset_scene()
        bpy.ops.import_scene.gltf(filepath=str(source))
    elif extension == ".blend":
        bpy.ops.wm.open_mainfile(filepath=str(source))
    else:
        raise ValueError(f"Unsupported input format: {extension}")


def topology_counts(mesh: bpy.types.Mesh) -> dict[str, int]:
    bm = bmesh.new()
    bm.from_mesh(mesh)
    counts = {
        "vertices": len(bm.verts),
        "edges": len(bm.edges),
        "polygons": len(bm.faces),
        "triangles": sum(max(1, len(face.verts) - 2) for face in bm.faces),
        "boundary_edges": sum(1 for edge in bm.edges if edge.is_boundary),
        "non_manifold_edges": sum(1 for edge in bm.edges if not edge.is_manifold),
    }
    bm.free()
    return counts


def repair_mesh(obj: bpy.types.Object, arguments: argparse.Namespace) -> dict[str, object]:
    mesh = obj.data
    before = topology_counts(mesh)
    bm = bmesh.new()
    bm.from_mesh(mesh)
    bm.verts.ensure_lookup_table()
    bm.edges.ensure_lookup_table()
    bm.faces.ensure_lookup_table()

    merge_result = bmesh.ops.remove_doubles(bm, verts=list(bm.verts), dist=arguments.merge_distance)
    bmesh.ops.dissolve_degenerate(bm, edges=list(bm.edges), dist=arguments.merge_distance)
    if bm.faces:
        bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))

    holes_filled = 0
    if arguments.fill_small_holes:
        boundary_edges = [edge for edge in bm.edges if edge.is_boundary]
        if boundary_edges:
            fill_result = bmesh.ops.holes_fill(bm, edges=boundary_edges, sides=arguments.max_hole_sides)
            holes_filled = len(fill_result.get("faces", []))

    bm.to_mesh(mesh)
    bm.free()
    mesh.validate(verbose=False, clean_customdata=False)
    mesh.update()
    for polygon in mesh.polygons:
        polygon.use_smooth = True

    if 0.0 < arguments.decimate_ratio < 1.0:
        modifier = obj.modifiers.new(name="Velocity_Optional_Decimate", type="DECIMATE")
        modifier.ratio = arguments.decimate_ratio
        bpy.context.view_layer.objects.active = obj
        obj.select_set(True)
        bpy.ops.object.modifier_apply(modifier=modifier.name)
        obj.select_set(False)

    after = topology_counts(mesh)
    return {
        "object": obj.name,
        "before": before,
        "after": after,
        "merged_vertices": len(merge_result.get("targetmap", {})),
        "holes_filled": holes_filled,
    }


def export_asset(destination: Path) -> None:
    destination.parent.mkdir(parents=True, exist_ok=True)
    bpy.ops.export_scene.gltf(
        filepath=str(destination),
        export_format="GLB",
        use_selection=False,
        export_apply=True,
        export_yup=True,
    )


def main() -> None:
    arguments = parse_arguments()
    source = arguments.input.expanduser().resolve()
    destination = arguments.output.expanduser().resolve()
    report_path = (arguments.report or destination.with_suffix(".repair-report.json")).expanduser().resolve()
    if not source.exists():
        raise FileNotFoundError(source)
    if source == destination:
        raise ValueError("Refusing to overwrite the source model; choose a separate output path.")
    if not 0.0 < arguments.decimate_ratio <= 1.0:
        raise ValueError("--decimate-ratio must be greater than 0 and at most 1.")

    print(f"[Velocity repair] Input:  {source}")
    print(f"[Velocity repair] Output: {destination}")
    print(f"[Velocity repair] Merge distance: {arguments.merge_distance}")
    print(f"[Velocity repair] Fill small holes: {arguments.fill_small_holes}")
    print(f"[Velocity repair] Decimate ratio: {arguments.decimate_ratio}")
    import_asset(source)

    mesh_objects = [obj for obj in bpy.context.scene.objects if obj.type == "MESH"]
    results = []
    for obj in mesh_objects:
        result = repair_mesh(obj, arguments)
        results.append(result)
        print(
            f"[Velocity repair] {obj.name}: "
            f"{result['before']['triangles']:,} -> {result['after']['triangles']:,} triangles; "
            f"boundary edges {result['before']['boundary_edges']:,} -> {result['after']['boundary_edges']:,}; "
            f"non-manifold {result['before']['non_manifold_edges']:,} -> {result['after']['non_manifold_edges']:,}"
        )

    export_asset(destination)
    report = {
        "input": str(source),
        "output": str(destination),
        "source_untouched": True,
        "settings": {
            "merge_distance": arguments.merge_distance,
            "fill_small_holes": arguments.fill_small_holes,
            "max_hole_sides": arguments.max_hole_sides,
            "decimate_ratio": arguments.decimate_ratio,
        },
        "objects": results,
        "remaining_non_manifold_edges": sum(item["after"]["non_manifold_edges"] for item in results),
        "remaining_boundary_edges": sum(item["after"]["boundary_edges"] for item in results),
    }
    report_path.parent.mkdir(parents=True, exist_ok=True)
    report_path.write_text(json.dumps(report, indent=2), encoding="utf-8")
    print(f"[Velocity repair] Report: {report_path}")
    print("[Velocity repair] Complete. Review the report and inspect the separate output visually.")


if __name__ == "__main__":
    main()
