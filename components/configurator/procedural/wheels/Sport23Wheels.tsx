'use client';

import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { WHEEL_POSITIONS } from './wheel-layout';

const SPOKES = Array.from({ length: 7 }, (_, index) => index * Math.PI / 7);

export function Sport23Wheels() {
  const tyreGeometry = useMemo(() => new THREE.TorusGeometry(0.46, 0.1, 10, 24), []);
  const rimGeometry = useMemo(() => new THREE.TorusGeometry(0.33, 0.035, 8, 24), []);
  const hubGeometry = useMemo(() => new THREE.CylinderGeometry(0.09, 0.09, 0.15, 16), []);
  const spokeGeometry = useMemo(() => new THREE.BoxGeometry(0.08, 0.58, 0.075), []);
  const tyreMaterial = useMemo(() => new THREE.MeshStandardMaterial({ color: '#080808', roughness: 0.84 }), []);
  const wheelMaterial = useMemo(() => new THREE.MeshStandardMaterial({ color: '#4b4d4c', metalness: 0.92, roughness: 0.18 }), []);

  useEffect(() => () => {
    tyreGeometry.dispose(); rimGeometry.dispose(); hubGeometry.dispose(); spokeGeometry.dispose();
    tyreMaterial.dispose(); wheelMaterial.dispose();
  }, [hubGeometry, rimGeometry, spokeGeometry, tyreGeometry, tyreMaterial, wheelMaterial]);

  return (
    <group name="DEV_Sport23Wheels">
      {WHEEL_POSITIONS.map((position, index) => (
        <group key={index} position={position}>
          <mesh castShadow geometry={tyreGeometry} material={tyreMaterial} />
          <mesh geometry={rimGeometry} material={wheelMaterial} />
          <mesh geometry={hubGeometry} material={wheelMaterial} rotation={[Math.PI / 2, 0, 0]} />
          {SPOKES.map((rotation) => (
            <mesh geometry={spokeGeometry} key={rotation} material={wheelMaterial} rotation={[0, 0, rotation]} />
          ))}
        </group>
      ))}
    </group>
  );
}
