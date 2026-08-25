'use client';

import { useEffect, useMemo } from 'react';
import * as THREE from 'three';

export function VehicleGlass() {
  const material = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: '#11181c',
    metalness: 0.05,
    roughness: 0.08,
    transmission: 0.32,
    transparent: true,
    opacity: 0.74,
    ior: 1.45,
    thickness: 0.18,
    clearcoat: 1,
    depthWrite: false,
  }), []);

  useEffect(() => () => material.dispose(), [material]);

  return (
    <group name="DEV_VehicleGlass">
      <mesh material={material} position={[-0.36, 1.55, 0]} scale={[1.26, 0.58, 0.77]}>
        <sphereGeometry args={[1, 18, 10]} />
      </mesh>
      <mesh material={material} position={[0.47, 1.43, 0]} rotation={[0, 0, -0.5]}>
        <boxGeometry args={[0.08, 0.74, 1.4]} />
      </mesh>
      <mesh material={material} position={[-1.12, 1.43, 0]} rotation={[0, 0, 0.48]}>
        <boxGeometry args={[0.08, 0.66, 1.34]} />
      </mesh>
    </group>
  );
}
