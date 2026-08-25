'use client';

import { useGLTF } from '@react-three/drei';
import gsap from 'gsap';
import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { clone } from 'three/examples/jsm/utils/SkeletonUtils.js';
import { BODY_PAINT_PBR } from '../../lib/configurator/paints';
import { INTERIOR_OPTIONS, VEHICLE_MATERIALS, VEHICLE_MODEL_URL, type VehicleRenderProps, type WheelId } from '../../lib/configurator/vehicle-config';

type PreparedModel = {
  scene: THREE.Group;
  bodyMaterials: THREE.MeshPhysicalMaterial[];
  interiorMaterials: THREE.MeshStandardMaterial[];
  wheelMeshes: Partial<Record<WheelId, THREE.Mesh[]>>;
};

function prepareModel(source: THREE.Group): PreparedModel {
  const scene = clone(source) as THREE.Group;
  const bodyMaterials: THREE.MeshPhysicalMaterial[] = [];
  const interiorMaterials: THREE.MeshStandardMaterial[] = [];
  const wheelMeshes: Partial<Record<WheelId, THREE.Mesh[]>> = { aero22: [], sport23: [] };

  scene.traverse((object) => {
    if (!(object instanceof THREE.Mesh)) return;
    const sourceMaterials = Array.isArray(object.material) ? object.material : [object.material];
    const materials = sourceMaterials.map((material) => {
      if (material.name === VEHICLE_MATERIALS.body) {
        if (!(material instanceof THREE.MeshPhysicalMaterial)) throw new Error(`${VEHICLE_MATERIALS.body} must be a MeshPhysicalMaterial in the GLB.`);
        const bodyMaterial = material.clone();
        bodyMaterial.metalness = Math.max(bodyMaterial.metalness, BODY_PAINT_PBR.metalness);
        bodyMaterial.roughness = Math.min(bodyMaterial.roughness, BODY_PAINT_PBR.roughness);
        bodyMaterial.clearcoat = Math.max(bodyMaterial.clearcoat, BODY_PAINT_PBR.clearcoat);
        bodyMaterial.clearcoatRoughness = Math.min(bodyMaterial.clearcoatRoughness, BODY_PAINT_PBR.clearcoatRoughness);
        bodyMaterials.push(bodyMaterial);
        return bodyMaterial;
      }
      if (material.name === VEHICLE_MATERIALS.interior) {
        if (!(material instanceof THREE.MeshStandardMaterial)) throw new Error(`${VEHICLE_MATERIALS.interior} must be a PBR material in the GLB.`);
        const interiorMaterial = material.clone();
        interiorMaterials.push(interiorMaterial);
        return interiorMaterial;
      }
      return material;
    });
    object.material = Array.isArray(object.material) ? materials : materials[0];
    if (sourceMaterials.some((material) => material.name === VEHICLE_MATERIALS.wheels.aero22)) wheelMeshes.aero22?.push(object);
    if (sourceMaterials.some((material) => material.name === VEHICLE_MATERIALS.wheels.sport23)) wheelMeshes.sport23?.push(object);
  });

  if (bodyMaterials.length === 0) throw new Error(`No GLB material named ${VEHICLE_MATERIALS.body} was found.`);
  return { scene, bodyMaterials, interiorMaterials, wheelMeshes };
}

export default function VehicleModel({ paint, wheel, interior, reducedMotion }: VehicleRenderProps) {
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
    const option = INTERIOR_OPTIONS.find((item) => item.id === interior) ?? INTERIOR_OPTIONS[0];
    const target = new THREE.Color(option.hex);
    model.interiorMaterials.forEach((material) => {
      if (reducedMotion) material.color.copy(target);
      else gsap.to(material.color, { r: target.r, g: target.g, b: target.b, duration: 0.4, ease: 'power2.out', overwrite: true });
    });
    return () => model.interiorMaterials.forEach((material) => gsap.killTweensOf(material.color));
  }, [interior, model.interiorMaterials, reducedMotion]);

  useEffect(() => {
    (['aero22', 'sport23'] as const).forEach((wheelId) => model.wheelMeshes[wheelId]?.forEach((mesh) => { mesh.visible = wheelId === wheel; }));
  }, [model.wheelMeshes, wheel]);

  useEffect(() => () => {
    [...model.bodyMaterials, ...model.interiorMaterials].forEach((material) => {
      gsap.killTweensOf(material.color);
      material.dispose();
    });
  }, [model.bodyMaterials, model.interiorMaterials]);

  return <primitive object={model.scene} />;
}

useGLTF.preload(VEHICLE_MODEL_URL);
