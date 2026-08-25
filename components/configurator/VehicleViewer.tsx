'use client';

import { ContactShadows, Environment, OrbitControls } from '@react-three/drei';
import { Canvas, useThree } from '@react-three/fiber';
import gsap from 'gsap';
import { Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { Group } from 'three';
import type { VehiclePaint } from '../../lib/configurator/paints';
import type { WheelId } from '../../lib/configurator/vehicle-config';
import VehicleModel from './VehicleModel';

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);
  return reduced;
}

function CameraEntrance({ reducedMotion }: { reducedMotion: boolean }) {
  const { camera } = useThree();
  useLayoutEffect(() => {
    if (reducedMotion) {
      camera.position.set(4.6, 2.15, 6.4);
      return;
    }
    camera.position.set(5.15, 2.45, 7.1);
    const tween = gsap.to(camera.position, { x: 4.6, y: 2.15, z: 6.4, duration: 1.1, ease: 'power3.out' });
    return () => { tween.kill(); };
  }, [camera, reducedMotion]);
  return null;
}

export default function VehicleViewer({ paint, wheel }: { paint: VehiclePaint; wheel: WheelId }) {
  const reducedMotion = useReducedMotion();
  const root = useRef<Group>(null);
  const container = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!root.current || !container.current || reducedMotion) return;
    const context = gsap.context(() => {
      gsap.fromTo(container.current, { opacity: 0 }, { opacity: 1, duration: 1, ease: 'power2.out' });
      gsap.fromTo(root.current!.scale, { x: 0.96, y: 0.96, z: 0.96 }, { x: 1, y: 1, z: 1, duration: 1, ease: 'power3.out' });
    }, container);
    return () => context.revert();
  }, [reducedMotion]);

  return (
    <div className={`vehicle-viewer${reducedMotion ? ' reduced-motion' : ''}`} ref={container}>
      <Canvas camera={{ fov: 34, near: 0.1, far: 100, position: [4.6, 2.15, 6.4] }} dpr={[1, 1.75]} gl={{ antialias: true, powerPreference: 'high-performance' }} shadows>
        <color attach="background" args={['#e8e3d9']} />
        <ambientLight intensity={0.65} />
        <directionalLight castShadow intensity={3.2} position={[4, 7, 5]} />
        <directionalLight color="#f4f1e8" intensity={2.4} position={[-5, 3, -4]} />
        <spotLight color="#ffffff" intensity={20} angle={0.38} penumbra={0.8} position={[0, 6, -5]} />
        <Environment environmentIntensity={0.65} preset="studio" />
        <CameraEntrance reducedMotion={reducedMotion} />
        <Suspense fallback={null}>
          <group ref={root} position={[0, -0.85, 0]}><VehicleModel paint={paint} reducedMotion={reducedMotion} wheel={wheel} /></group>
          <ContactShadows blur={2.5} far={8} opacity={0.32} position={[0, -0.9, 0]} scale={12} />
        </Suspense>
        <OrbitControls dampingFactor={0.075} enableDamping={!reducedMotion} enablePan={false} enableZoom maxAzimuthAngle={Math.PI * 0.72} maxDistance={8.2} maxPolarAngle={Math.PI * 0.49} minAzimuthAngle={-Math.PI * 0.72} minDistance={5.2} minPolarAngle={Math.PI * 0.28} target={[0, 0.35, 0]} />
      </Canvas>
      <p className="drag-hint"><span>↔</span> Drag to rotate</p>
    </div>
  );
}



