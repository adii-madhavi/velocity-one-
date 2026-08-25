'use client';

import { useEffect, useMemo } from 'react';
import * as THREE from 'three';

export function VehicleLights() {
  const front = useMemo(() => new THREE.MeshStandardMaterial({ color: '#fffbea', emissive: '#fff4bf', emissiveIntensity: 4, toneMapped: false }), []);
  const rear = useMemo(() => new THREE.MeshStandardMaterial({ color: '#ff2828', emissive: '#ff1010', emissiveIntensity: 4, toneMapped: false }), []);
  useEffect(() => () => { front.dispose(); rear.dispose(); }, [front, rear]);

  return (
    <group name="DEV_VehicleLights">
      {[0.58, -0.58].map((z) => <mesh key={`front-${z}`} material={front} position={[2.43, 0.84, z]}><boxGeometry args={[0.06, 0.09, 0.48]} /></mesh>)}
      {[0.58, -0.58].map((z) => <mesh key={`rear-${z}`} material={rear} position={[-2.4, 0.82, z]}><boxGeometry args={[0.05, 0.1, 0.5]} /></mesh>)}
    </group>
  );
}
