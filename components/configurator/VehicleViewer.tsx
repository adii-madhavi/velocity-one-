'use client';

import { AdaptiveDpr, ContactShadows, Environment, Html, Lightformer, OrbitControls, useProgress } from '@react-three/drei';
import { Canvas, useThree } from '@react-three/fiber';
import gsap from 'gsap';
import { Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { VehicleAsset } from './VehicleAsset';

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
    if (reducedMotion) { camera.position.set(4.85, 1.75, 6.5); return; }
    camera.position.set(6.4, 2.55, 8.2);
    const tween = gsap.to(camera.position, { x: 4.85, y: 1.75, z: 6.5, duration: 1.65, ease: 'power3.inOut' });
    return () => { tween.kill(); };
  }, [camera, reducedMotion]);
  return null;
}

function ModelLoading() {
  const { progress } = useProgress();
  return <Html center><div className="model-loading" role="status"><span>{Math.round(progress)}%</span><i/></div></Html>;
}

export default function VehicleViewer() {
  const reducedMotion = useReducedMotion();
  const container = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!container.current || reducedMotion) return;
    const context = gsap.context(() => gsap.fromTo(container.current, { opacity: 0 }, { opacity: 1, duration: 1.1, ease: 'power2.out' }), container);
    return () => context.revert();
  }, [reducedMotion]);

  return <div className={`vehicle-viewer showcase-viewer${reducedMotion ? ' reduced-motion' : ''}`} ref={container}>
    <Canvas camera={{ fov: 33, near: 0.1, far: 100, position: [4.85, 1.75, 6.5] }} dpr={[1, 1.65]} gl={{ antialias: true, powerPreference: 'high-performance' }} shadows="basic">
      <color attach="background" args={['#e8e3d9']}/>
      <ambientLight intensity={0.42}/>
      <directionalLight castShadow color="#fffaf0" intensity={3.4} position={[4.5, 7, 5]} shadow-bias={-0.00015} shadow-mapSize={[1024, 1024]}/>
      <directionalLight color="#dfe8ef" intensity={2.1} position={[-5, 3, -4]}/>
      <spotLight color="#f6f2e8" intensity={22} angle={0.32} penumbra={0.85} position={[0, 7, -4]}/>
      <Environment resolution={128}>
        <Lightformer color="#ffffff" intensity={3} position={[2, 5, 4]} rotation-x={Math.PI / 2} scale={[5, 5, 1]}/>
        <Lightformer color="#dfe7ed" intensity={1.7} position={[-5, 2, -2]} rotation-y={Math.PI / 2} scale={[4, 2, 1]}/>
        <Lightformer color="#fff0cf" intensity={1.35} position={[0, 1, -5]} scale={[4, 1, 1]}/>
        <Lightformer color="#ffffff" intensity={1.1} position={[5, 1, 1]} rotation-y={-Math.PI / 2} scale={[2, 3, 1]}/>
      </Environment>
      <CameraEntrance reducedMotion={reducedMotion}/>
      <Suspense fallback={<ModelLoading/>}>
        <group position={[0, -0.86, 0]} rotation={[0, -0.28, 0]}><VehicleAsset reducedMotion={reducedMotion}/></group>
        <ContactShadows blur={2.7} far={9} opacity={0.38} position={[0, -0.87, 0]} scale={12}/>
      </Suspense>
      <OrbitControls autoRotate={!reducedMotion} autoRotateSpeed={0.32} dampingFactor={0.065} enableDamping={!reducedMotion} enablePan={false} enableZoom maxAzimuthAngle={Math.PI * 0.72} maxDistance={8.4} maxPolarAngle={Math.PI * 0.48} minAzimuthAngle={-Math.PI * 0.72} minDistance={5.35} minPolarAngle={Math.PI * 0.31} target={[0, 0.05, 0]}/>
      <AdaptiveDpr pixelated/>
    </Canvas>
    <p className="drag-hint"><span>↔</span> Drag to rotate</p>
  </div>;
}
