'use client';

import { ContactShadows, Environment, Lightformer, OrbitControls } from '@react-three/drei';
import { Canvas, useThree } from '@react-three/fiber';
import gsap from 'gsap';
import { Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { Group, SpotLight } from 'three';
import type { VehiclePaint } from '../../lib/configurator/paints';
import type { InteriorId, WheelId } from '../../lib/configurator/vehicle-config';
import { VehicleAsset } from './VehicleAsset';

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => { const media = window.matchMedia('(prefers-reduced-motion: reduce)'); const update = () => setReduced(media.matches); update(); media.addEventListener('change', update); return () => media.removeEventListener('change', update); }, []);
  return reduced;
}

function CameraEntrance({ reducedMotion }: { reducedMotion: boolean }) {
  const { camera } = useThree();
  useLayoutEffect(() => { if (reducedMotion) { camera.position.set(4.6, 2.15, 6.4); return; } camera.position.set(5.15, 2.45, 7.1); const tween = gsap.to(camera.position, { x: 4.6, y: 2.15, z: 6.4, duration: 1.1, ease: 'power3.out' }); return () => { tween.kill(); }; }, [camera, reducedMotion]);
  return null;
}

function ConfigurationMotion({ root, sweep, paintId, wheel, interior, reducedMotion }: { root: React.RefObject<Group | null>; sweep: React.RefObject<SpotLight | null>; paintId: string; wheel: WheelId; interior: InteriorId; reducedMotion: boolean }) {
  const previous = useRef({ paintId, wheel, interior });
  useEffect(() => {
    const before = previous.current;
    previous.current = { paintId, wheel, interior };
    if (reducedMotion || !root.current) return;
    const timeline = gsap.timeline();
    if (before.paintId !== paintId) {
      timeline.to(root.current.rotation, { y: 0.09, duration: 0.38, ease: 'power2.inOut', yoyo: true, repeat: 1 }, 0);
      if (sweep.current) timeline.fromTo(sweep.current.position, { x: -5 }, { x: 5, duration: 0.8, ease: 'power2.inOut' }, 0);
    }
    if (before.wheel !== wheel) timeline.to(root.current.position, { x: 0.48, duration: 0.42, ease: 'power3.inOut' }, 0).to(root.current.scale, { x: 1.08, y: 1.08, z: 1.08, duration: 0.42 }, 0).to(root.current.position, { x: 0, duration: 0.55, ease: 'power3.out' }).to(root.current.scale, { x: 1, y: 1, z: 1, duration: 0.55 }, '<');
    if (before.interior !== interior) timeline.to(root.current.rotation, { y: -0.12, duration: 0.45, ease: 'power2.inOut', yoyo: true, repeat: 1 }, 0);
    return () => { timeline.kill(); };
  }, [interior, paintId, reducedMotion, root, sweep, wheel]);
  return null;
}

export default function VehicleViewer({ paint, wheel, interior }: { paint: VehiclePaint; wheel: WheelId; interior: InteriorId }) {
  const reducedMotion = useReducedMotion();
  const root = useRef<Group>(null);
  const sweep = useRef<SpotLight>(null);
  const container = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => { if (!root.current || !container.current || reducedMotion) return; const context = gsap.context(() => { gsap.fromTo(container.current, { opacity: 0 }, { opacity: 1, duration: 1, ease: 'power2.out' }); gsap.fromTo(root.current!.scale, { x: 0.96, y: 0.96, z: 0.96 }, { x: 1, y: 1, z: 1, duration: 1, ease: 'power3.out' }); }, container); return () => context.revert(); }, [reducedMotion]);

  return <div className={`vehicle-viewer${reducedMotion ? ' reduced-motion' : ''}`} ref={container}><Canvas camera={{ fov: 34, near: 0.1, far: 100, position: [4.6, 2.15, 6.4] }} dpr={[1, 1.75]} gl={{ antialias: true, powerPreference: 'high-performance' }} shadows="basic"><color attach="background" args={['#e8e3d9']}/><ambientLight intensity={0.58}/><directionalLight castShadow intensity={2.8} position={[4, 7, 5]} shadow-mapSize={[1024, 1024]}/><directionalLight color="#f4f1e8" intensity={1.8} position={[-5, 3, -4]}/><spotLight ref={sweep} color="#ffffff" intensity={16} angle={0.38} penumbra={0.8} position={[0, 6, -5]}/><Environment resolution={128}><Lightformer color="#ffffff" intensity={2.2} position={[2, 5, 4]} rotation-x={Math.PI / 2} scale={[5, 5, 1]}/><Lightformer color="#dfe4e2" intensity={1.3} position={[-5, 2, -2]} rotation-y={Math.PI / 2} scale={[4, 2, 1]}/><Lightformer color="#fff5dc" intensity={1.1} position={[0, 1, -5]} scale={[3, 1, 1]}/></Environment><CameraEntrance reducedMotion={reducedMotion}/><Suspense fallback={null}><group ref={root} position={[0, -0.85, 0]}><VehicleAsset interior={interior} paint={paint} reducedMotion={reducedMotion} wheel={wheel}/></group><ContactShadows blur={2.5} far={8} opacity={0.32} position={[0, -0.86, 0]} scale={12}/></Suspense><ConfigurationMotion root={root} sweep={sweep} paintId={paint.id} wheel={wheel} interior={interior} reducedMotion={reducedMotion}/><OrbitControls dampingFactor={0.075} enableDamping={!reducedMotion} enablePan={false} enableZoom maxAzimuthAngle={Math.PI * 0.72} maxDistance={8.2} maxPolarAngle={Math.PI * 0.49} minAzimuthAngle={-Math.PI * 0.72} minDistance={5.2} minPolarAngle={Math.PI * 0.28} target={[0, 0.35, 0]}/></Canvas><p className="drag-hint"><span>↔</span> Drag to rotate</p></div>;
}
