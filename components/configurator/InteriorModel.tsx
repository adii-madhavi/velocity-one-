'use client';

import { useGLTF } from '@react-three/drei';
import { useMemo } from 'react';
import * as THREE from 'three';
import { clone } from 'three/examples/jsm/utils/SkeletonUtils.js';
import { VEHICLE_INTERIOR_MODEL_URL } from '../../lib/configurator/vehicle-config';

function prepareInterior(source: THREE.Group) {
  const interior = clone(source) as THREE.Group;
  interior.traverse((object) => {
    if (object instanceof THREE.Mesh) {
      object.castShadow = false;
      object.receiveShadow = false;
      object.frustumCulled = true;
    }
  });
  const bounds = new THREE.Box3().setFromObject(interior);
  const center = bounds.getCenter(new THREE.Vector3());
  interior.position.sub(center);
  const container = new THREE.Group();
  container.name = 'Velocity_Interior_Asset';
  container.add(interior);
  return container;
}

export default function InteriorModel() {
  const gltf = useGLTF(VEHICLE_INTERIOR_MODEL_URL);
  const interior = useMemo(() => prepareInterior(gltf.scene), [gltf.scene]);
  return <primitive object={interior} />;
}
