'use client';

import type { MeshPhysicalMaterial } from 'three';

export function VehicleBody({ material }: { material: MeshPhysicalMaterial }) {
  const fenders = [
    [1.45, 0.78, 0.78], [1.45, 0.78, -0.78],
    [-1.45, 0.78, 0.78], [-1.45, 0.78, -0.78],
  ] as const;

  return (
    <group name="DEV_VehicleBody">
      <mesh castShadow material={material} position={[0, 0.72, 0]} receiveShadow>
        <boxGeometry args={[4.35, 0.5, 1.72]} />
      </mesh>
      <mesh castShadow material={material} position={[1.1, 1.03, 0]} rotation={[0, 0, -0.055]}>
        <boxGeometry args={[2.12, 0.38, 1.65]} />
      </mesh>
      <mesh castShadow material={material} position={[-1.58, 1.02, 0]} rotation={[0, 0, 0.04]}>
        <boxGeometry args={[1.05, 0.38, 1.64]} />
      </mesh>
      <mesh castShadow material={material} position={[-0.42, 1.48, 0]}>
        <boxGeometry args={[1.55, 0.16, 1.48]} />
      </mesh>
      <mesh castShadow material={material} position={[2.24, 0.57, 0]}>
        <boxGeometry args={[0.34, 0.36, 1.78]} />
      </mesh>
      <mesh castShadow material={material} position={[-2.22, 0.58, 0]}>
        <boxGeometry args={[0.34, 0.4, 1.76]} />
      </mesh>
      {[0.87, -0.87].map((z) => (
        <mesh castShadow key={z} material={material} position={[0, 0.44, z]}>
          <boxGeometry args={[3.68, 0.2, 0.12]} />
        </mesh>
      ))}
      {fenders.map(([x, y, z]) => (
        <mesh castShadow key={`${x}-${z}`} material={material} position={[x, y, z]} scale={[0.72, 0.56, 0.26]}>
          <sphereGeometry args={[1, 14, 8]} />
        </mesh>
      ))}
      <mesh material={material} position={[2.39, 0.38, 0]}>
        <boxGeometry args={[0.15, 0.16, 1.48]} />
      </mesh>
      <mesh material={material} position={[-2.38, 0.4, 0]}>
        <boxGeometry args={[0.14, 0.18, 1.5]} />
      </mesh>
    </group>
  );
}
