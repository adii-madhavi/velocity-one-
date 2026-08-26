'use client';

import { AdaptiveDpr, ContactShadows, Environment, Html, Lightformer, OrbitControls, useProgress } from '@react-three/drei';
import { Canvas, useThree } from '@react-three/fiber';
import gsap from 'gsap';
import { motion } from 'motion/react';
import { Suspense, useEffect, useLayoutEffect, useRef, useState, type RefObject } from 'react';
import * as THREE from 'three';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { ACCESSORY_BY_ID, INTERIOR_CAMERA_PRESETS, type AccessoryId, type VehicleConfiguration } from '../../lib/configurator/configuration';
import { InteriorAsset } from './InteriorAsset';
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

function exteriorDestination(activeAccessory: AccessoryId | null) {
  return activeAccessory ? ACCESSORY_BY_ID[activeAccessory].focus : {
    position: [4.85, 1.75, 6.5] as [number, number, number],
    target: [0, 0.05, 0] as [number, number, number],
  };
}

function CameraRig({ configuration, activeAccessory, controls, reducedMotion }: { configuration: VehicleConfiguration; activeAccessory: AccessoryId | null; controls: RefObject<OrbitControlsImpl | null>; reducedMotion: boolean }) {
  const sceneCamera = useThree((state) => state.camera);
  const cameraRef = useRef(sceneCamera);
  const mounted = useRef(false);

  useLayoutEffect(() => {
    const camera = cameraRef.current;
    if (reducedMotion) { camera.position.set(4.85, 1.75, 6.5); return; }
    camera.position.set(6.4, 2.55, 8.2);
    const tween = gsap.to(camera.position, { x: 4.85, y: 1.75, z: 6.5, duration: 1.65, ease: 'power3.inOut' });
    return () => { tween.kill(); };
  }, [reducedMotion]);

  useEffect(() => {
    if (!mounted.current) { mounted.current = true; return; }
    const camera = cameraRef.current;
    const destination = configuration.viewMode === 'interior'
      ? INTERIOR_CAMERA_PRESETS[configuration.interiorView]
      : exteriorDestination(activeAccessory);
    const control = controls.current;
    if (camera instanceof THREE.PerspectiveCamera) {
      camera.fov = configuration.viewMode === 'interior' ? 50 : 33;
      camera.updateProjectionMatrix();
    }
    gsap.killTweensOf(camera.position);
    if (control) gsap.killTweensOf(control.target);
    if (reducedMotion) {
      camera.position.set(...destination.position);
      control?.target.set(...destination.target);
      control?.update();
      return;
    }
    const duration = configuration.viewMode === 'interior' ? 1.15 : 0.95;
    const cameraTween = gsap.to(camera.position, { x: destination.position[0], y: destination.position[1], z: destination.position[2], duration, ease: 'power3.inOut' });
    const targetTween = control ? gsap.to(control.target, { x: destination.target[0], y: destination.target[1], z: destination.target[2], duration, ease: 'power3.inOut', onUpdate: () => control.update() }) : null;
    return () => { cameraTween.kill(); targetTween?.kill(); };
  }, [activeAccessory, configuration.interiorView, configuration.viewMode, controls, reducedMotion]);
  return null;
}

function ModelLoading({ interior }: { interior: boolean }) {
  const { progress } = useProgress();
  return <Html center><div className={`model-loading${interior ? ' interior-loading' : ''}`} role="status"><span>{interior ? 'LOADING CABIN' : 'LOADING VEHICLE'} / {Math.round(progress)}%</span><i/></div></Html>;
}

function ExteriorLighting() {
  return <>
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
  </>;
}

function InteriorLighting() {
  return <>
    <color attach="background" args={['#090909']}/>
    <ambientLight color="#d8d3c8" intensity={0.48}/>
    <directionalLight color="#dbe5e8" intensity={1.35} position={[0, 1.2, 0.7]}/>
    <pointLight color="#f4dcc0" intensity={1.8} distance={2.2} position={[-0.55, 0.35, 0.35]}/>
    <pointLight color="#cbd9dc" intensity={1.25} distance={2} position={[0.55, 0.22, -0.2]}/>
    <Environment resolution={96}>
      <Lightformer color="#f7efe4" intensity={1.2} position={[0, 0.7, 0.5]} rotation-x={Math.PI / 2} scale={[1.5, 1, 1]}/>
      <Lightformer color="#b8c8cc" intensity={0.75} position={[0, 0.1, -0.9]} scale={[1.2, 0.25, 1]}/>
    </Environment>
  </>;
}

export default function VehicleViewer({ configuration, activeAccessory }: { configuration: VehicleConfiguration; activeAccessory: AccessoryId | null }) {
  const reducedMotion = useReducedMotion();
  const container = useRef<HTMLDivElement>(null);
  const controls = useRef<OrbitControlsImpl>(null);
  const interior = configuration.viewMode === 'interior';

  useLayoutEffect(() => {
    if (!container.current || reducedMotion) return;
    const context = gsap.context(() => gsap.fromTo(container.current, { opacity: 0 }, { opacity: 1, duration: 1.1, ease: 'power2.out' }), container);
    return () => context.revert();
  }, [reducedMotion]);

  return <div className={`vehicle-viewer showcase-viewer ${interior ? 'interior-viewer' : 'exterior-viewer'}${reducedMotion ? ' reduced-motion' : ''}`} ref={container}>
    <Canvas camera={{ fov: interior ? 50 : 33, near: 0.015, far: 100, position: [4.85, 1.75, 6.5] }} dpr={[1, interior ? 1.35 : 1.65]} gl={{ antialias: true, powerPreference: 'high-performance' }} shadows={interior ? false : 'basic'}>
      {interior ? <InteriorLighting/> : <ExteriorLighting/>}
      <CameraRig configuration={configuration} activeAccessory={activeAccessory} controls={controls} reducedMotion={reducedMotion}/>
      <Suspense fallback={<ModelLoading interior={interior}/>}>
        {interior ? <InteriorAsset/> : <>
          <group position={[0, -0.86, 0]} rotation={[0, -0.28, 0]}><VehicleAsset reducedMotion={reducedMotion} accessories={configuration.accessories}/></group>
          <ContactShadows blur={2.7} far={9} opacity={0.38} position={[0, -0.87, 0]} scale={12}/>
        </>}
      </Suspense>
      <OrbitControls
        ref={controls}
        autoRotate={!interior && !reducedMotion && !activeAccessory}
        autoRotateSpeed={0.32}
        dampingFactor={interior ? 0.09 : 0.065}
        enableDamping={!reducedMotion}
        enablePan={false}
        enableZoom={!interior}
        maxAzimuthAngle={interior ? 0.48 : Math.PI * 0.72}
        maxDistance={interior ? 1.85 : 8.4}
        maxPolarAngle={interior ? 1.72 : Math.PI * 0.48}
        minAzimuthAngle={interior ? -0.48 : -Math.PI * 0.72}
        minDistance={interior ? 1.35 : 5.35}
        minPolarAngle={interior ? 1.3 : Math.PI * 0.31}
      />
      <AdaptiveDpr pixelated/>
    </Canvas>
    <motion.div className="view-transition" key={configuration.viewMode} initial={{ opacity: reducedMotion ? 0 : 0.92 }} animate={{ opacity: 0 }} transition={{ duration: reducedMotion ? 0 : 0.9, ease: [0.76, 0, 0.24, 1] }} aria-hidden="true"/>
    {!interior && <p className="drag-hint"><span>↔</span> Drag to rotate</p>}
  </div>;
}
