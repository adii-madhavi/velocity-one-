'use client';

import gsap from 'gsap';
import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { INTERIOR_OPTIONS, type InteriorId } from '../../../lib/configurator/vehicle-config';

export function VehicleInterior({ interior, reducedMotion }: { interior: InteriorId; reducedMotion: boolean }) {
  const material = useMemo(() => new THREE.MeshStandardMaterial({ color: '#181817', roughness: 0.72, metalness: 0.03 }), []);
  const accent = useMemo(() => new THREE.MeshStandardMaterial({ color: '#242321', roughness: 0.5, metalness: 0.25 }), []);

  useEffect(() => {
    const option = INTERIOR_OPTIONS.find((item) => item.id === interior) ?? INTERIOR_OPTIONS[0];
    const target = new THREE.Color(option.hex);
    if (reducedMotion) material.color.copy(target);
    else gsap.to(material.color, { r: target.r, g: target.g, b: target.b, duration: 0.4, ease: 'power2.out', overwrite: true });
    return () => { gsap.killTweensOf(material.color); };
  }, [interior, material, reducedMotion]);

  useEffect(() => () => { material.dispose(); accent.dispose(); }, [accent, material]);

  return (
    <group name="DEV_VehicleInterior">
      {[-0.43, 0.43].map((z) => (
        <group key={z} position={[-0.35, 1.1, z]}>
          <mesh castShadow material={material}><boxGeometry args={[0.48, 0.18, 0.38]} /></mesh>
          <mesh castShadow material={material} position={[-0.13, 0.35, 0]} rotation={[0, 0, -0.13]}><boxGeometry args={[0.22, 0.65, 0.4]} /></mesh>
          <mesh material={material} position={[-0.24, 0.72, 0]}><boxGeometry args={[0.22, 0.18, 0.34]} /></mesh>
        </group>
      ))}
      <mesh material={accent} position={[0.28, 1.25, 0]}><boxGeometry args={[0.2, 0.1, 1.25]} /></mesh>
      <mesh material={material} position={[0.1, 1.05, 0]}><boxGeometry args={[0.75, 0.13, 0.22]} /></mesh>
      <mesh material={accent} position={[0.42, 1.36, -0.42]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.18, 0.025, 8, 24]} />
      </mesh>
    </group>
  );
}
