# Velocity One showcase asset

`velocity-one.glb` is the current single-specification showcase model exported from the supplied `VELOCITY.blend` scene.

## Inspected asset profile

- Nodes/meshes: `Mesh_0`, `BACK_LEFT_WHEEL`, `BACK_RIGHT_WHEEL`, `FONRT_LEFT_WHEEL`, `FRONT_RIGHT_WHEEL`
- Material: one shared `MeshStandardMaterial` named `material`
- Approximately 683,889 triangles after web reduction
- Meshopt-compressed GLB, approximately 9.7 MB
- No independently addressable paint, glass, lights, interior, or accessory meshes

Because the one material is shared, genuine paint switching is disabled. Accessory fitting is also disabled until separate accessory meshes are supplied. The UI still owns centralized, reversible configuration state and uses `meshNames` mappings in `lib/configurator/configuration.ts`, so adding supported geometry does not require a panel rewrite.

The UI depends on `VehicleStage`, not the model file itself. `VehicleAsset` is the lazy asset adapter and `VehicleModel` owns normalization, shadows, and future mesh visibility. A future exterior GLB can replace this file or update `VEHICLE_MODEL_URL`. A future interior GLB can be registered separately through `VEHICLE_INTERIOR_MODEL_URL` and will remain unloaded until interior mode is enabled.

## Conservative topology repair

Run `tools/blender/repair_velocity_model.py` inside a normal Blender installation:

```powershell
blender --background --python tools/blender/repair_velocity_model.py -- --input public/models/velocity-one.glb --output public/models/velocity-one-repaired.glb
```

The script never overwrites its input. It performs a tiny vertex merge, removes degenerate geometry, recalculates normals, applies smooth shading, reports remaining boundary/non-manifold edges, and exports a separate GLB. Small-hole filling and decimation are opt-in. Inspect the output visually before changing `VEHICLE_MODEL_URL`.
## Interior asset profile

`velocity-one-interior.glb` is the separately loaded cabin asset supplied on 2026-08-26.

- File size: 58,381,424 bytes (approximately 58.4 MB)
- Hierarchy: unnamed scene group → `mesh_node` → `mesh_0`
- Geometry: one mesh, one primitive, approximately 1,997,352 triangles
- Bounds: min `[-0.886358, -0.543640, -0.952594]`, max `[0.884941, 0.539757, 0.951428]`
- Size: approximately `[1.771299, 1.083397, 1.904022]`
- Material: one double-sided material named `material`
- Embedded textures: `base_color`, `metallic_roughness`, and `normal` in WebP
- Seats, dashboard, steering wheel, screens, leather, and trim are not separate nodes, meshes, or materials

The interior is loaded only after INTERIOR is selected. It replaces the exterior scene while active, uses reduced DPR and no real-time shadows, and frames the cabin from a single constrained driver-side camera preset (`lib/configurator/configuration.ts`'s `INTERIOR_CAMERA_PRESETS.driver`) wide enough to show the wheel, dashboard, console, and windshield context. The panel intentionally has no view-switch or theme-circle controls. OBSIDIAN and DUNE remain disabled because changing the one shared material would modify the entire cabin.
