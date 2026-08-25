'use client';

import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { WHEEL_POSITIONS } from './wheel-layout';

export function Aero22Wheels() {
  const tyreGeometry = useMemo(() => new THREE.TorusGeometry(0.43, 0.12, 10, 24), []);
  const discGeometry = useMemo(() => new THREE.CylinderGeometry(0.34, 0.34, 0.13, 24), []);
  const hubGeometry = useMemo(() => new THREE.CylinderGeometry(0.1, 0.1, 0.16, 16), []);
  const tyreMaterial = useMemo(() => new THREE.MeshStandardMaterial({ color: '#090909', roughness: 0.86 }), []);
  const wheelMaterial = useMemo(() => new THREE.MeshStandardMaterial({ color: '#2a2c2c', metalness: 0.85, roughness: 0.24 }), []);

  useEffect(() => () => {
    tyreGeometry.dispose(); discGeometry.dispose(); hubGeometry.dispose();
    tyreMaterial.dispose(); wheelMaterial.dispose();
  }, [discGeometry, hubGeometry, tyreGeometry, tyreMaterial, wheelMaterial]);

  return (
    <group name="DEV_Aero22Wheels">
      {WHEEL_POSITIONS.map((position, index) => (
        <group key={index} position={position}>
          <mesh castShadow geometry={tyreGeometry} material={tyreMaterial} />
          <mesh castShadow geometry={discGeometry} material={wheelMaterial} rotation={[Math.PI / 2, 0, 0]} />
          <mesh geometry={hubGeometry} material={wheelMaterial} rotation={[Math.PI / 2, 0, 0]} />
        </group>
      ))}
    </group>
  );
}
