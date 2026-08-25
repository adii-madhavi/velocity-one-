'use client';

import { useGLTF } from '@react-three/drei';
import gsap from 'gsap';
import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { clone } from 'three/examples/jsm/utils/SkeletonUtils.js';
import { BODY_PAINT_PBR, type VehiclePaint } from '../../lib/configurator/paints';
import { VEHICLE_MATERIALS, VEHICLE_MODEL_URL, type WheelId } from '../../lib/configurator/vehicle-config';

type VehicleModelProps = { paint: VehiclePaint; wheel: WheelId; reducedMotion: boolean };
type PreparedModel = {
  scene: THREE.Group;
  bodyMaterials: THREE.MeshPhysicalMaterial[];
  wheelMeshes: Partial<Record<WheelId, THREE.Mesh[]>>;
};

function prepareModel(source: THREE.Group): PreparedModel {
  const scene = clone(source) as THREE.Group;
  const bodyMaterials: THREE.MeshPhysicalMaterial[] = [];
  const wheelMeshes: Partial<Record<WheelId, THREE.Mesh[]>> = { aero22: [], sport23: [] };

  scene.traverse((object) => {
    if (!(object instanceof THREE.Mesh)) return;
    const sourceMaterials = Array.isArray(object.material) ? object.material : [object.material];
    const materials = sourceMaterials.map((material) => {
      if (material.name !== VEHICLE_MATERIALS.body) return material;
      if (!(material instanceof THREE.MeshPhysicalMaterial)) {
        throw new Error(`${VEHICLE_MATERIALS.body} must be a MeshPhysicalMaterial in the GLB.`);
      }
      const bodyMaterial = material.clone();
      bodyMaterial.metalness = Math.max(bodyMaterial.metalness, BODY_PAINT_PBR.metalness);
      bodyMaterial.roughness = Math.min(bodyMaterial.roughness, BODY_PAINT_PBR.roughness);
      bodyMaterial.clearcoat = Math.max(bodyMaterial.clearcoat, BODY_PAINT_PBR.clearcoat);
      bodyMaterial.clearcoatRoughness = Math.min(bodyMaterial.clearcoatRoughness, BODY_PAINT_PBR.clearcoatRoughness);
      bodyMaterials.push(bodyMaterial);
      return bodyMaterial;
    });
    object.material = Array.isArray(object.material) ? materials : materials[0];
    if (sourceMaterials.some((material) => material.name === VEHICLE_MATERIALS.wheels.aero22)) wheelMeshes.aero22?.push(object);
    if (sourceMaterials.some((material) => material.name === VEHICLE_MATERIALS.wheels.sport23)) wheelMeshes.sport23?.push(object);
  });

  if (bodyMaterials.length === 0) throw new Error(`No GLB material named ${VEHICLE_MATERIALS.body} was found.`);
  return { scene, bodyMaterials, wheelMeshes };
}

export default function VehicleModel({ paint, wheel, reducedMotion }: VehicleModelProps) {
  const gltf = useGLTF(VEHICLE_MODEL_URL);
  const model = useMemo(() => prepareModel(gltf.scene), [gltf.scene]);

  useEffect(() => {
    const target = new THREE.Color(paint.hex);
    model.bodyMaterials.forEach((material) => {
      if (reducedMotion) material.color.copy(target);
      else gsap.to(material.color, { r: target.r, g: target.g, b: target.b, duration: 0.5, ease: 'power2.out', overwrite: true });
    });
    return () => model.bodyMaterials.forEach((material) => gsap.killTweensOf(material.color));
  }, [model.bodyMaterials, paint.hex, reducedMotion]);

  useEffect(() => {
    (['aero22', 'sport23'] as const).forEach((wheelId) => {
      model.wheelMeshes[wheelId]?.forEach((mesh) => { mesh.visible = wheelId === wheel; });
    });
  }, [model.wheelMeshes, wheel]);

  useEffect(() => () => model.bodyMaterials.forEach((material) => {
    gsap.killTweensOf(material.color);
    material.dispose();
  }), [model.bodyMaterials]);
  return <primitive object={model.scene} />;
}

useGLTF.preload(VEHICLE_MODEL_URL);


