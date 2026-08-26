'use client';

import { useGLTF } from '@react-three/drei';
import { useMemo } from 'react';
import * as THREE from 'three';
import { clone } from 'three/examples/jsm/utils/SkeletonUtils.js';
import { VEHICLE_MODEL_URL, type ShowcaseVehicleProps } from '../../lib/configurator/vehicle-config';

const SHOWCASE_LENGTH = 5.25;

function prepareShowcase(source: THREE.Group) {
  const model = clone(source) as THREE.Group;
  model.traverse((object) => {
    if (object instanceof THREE.Mesh) {
      object.castShadow = true;
      object.receiveShadow = true;
      object.frustumCulled = true;
    }
  });
  const bounds = new THREE.Box3().setFromObject(model);
  const size = bounds.getSize(new THREE.Vector3());
  const center = bounds.getCenter(new THREE.Vector3());
  const horizontalLength = Math.max(size.x, size.z);
  const scale = SHOWCASE_LENGTH / horizontalLength;
  model.position.set(-center.x, -bounds.min.y, -center.z);
  const container = new THREE.Group();
  container.name = 'Velocity_Showcase_Asset';
  container.scale.setScalar(scale);
  container.add(model);
  return container;
}

export default function VehicleModel({ reducedMotion }: ShowcaseVehicleProps) {
  void reducedMotion;
  const gltf = useGLTF(VEHICLE_MODEL_URL);
  const showcase = useMemo(() => prepareShowcase(gltf.scene), [gltf.scene]);
  return <primitive object={showcase} />;
}

useGLTF.preload(VEHICLE_MODEL_URL);
