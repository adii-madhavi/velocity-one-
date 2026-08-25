'use client';

import gsap from 'gsap';
import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import type { VehicleRenderProps } from '../../../lib/configurator/vehicle-config';
import { VehicleBody } from './VehicleBody';
import { VehicleGlass } from './VehicleGlass';
import { VehicleInterior } from './VehicleInterior';
import { VehicleLights } from './VehicleLights';
import { VehicleWheels } from './wheels/VehicleWheels';


export default function ProceduralVehicle({ paint, wheel, interior, reducedMotion }: VehicleRenderProps) {
  const body = useRef<THREE.Group>(null);
  const wheels = useRef<THREE.Group>(null);
  const paintMaterial = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: '#E9E4D8',
    metalness: 0.7,
    roughness: 0.2,
    clearcoat: 1,
    clearcoatRoughness: 0.08,
    envMapIntensity: 1.25,
  }), []);

  useEffect(() => {
    const target = new THREE.Color(paint.hex);
    if (reducedMotion) paintMaterial.color.copy(target);
    else gsap.to(paintMaterial.color, { r: target.r, g: target.g, b: target.b, duration: 0.5, ease: 'power2.out', overwrite: true });
    return () => { gsap.killTweensOf(paintMaterial.color); };
  }, [paint.hex, paintMaterial, reducedMotion]);

  useLayoutEffect(() => {
    if (!body.current || !wheels.current || reducedMotion) return;
    const timeline = gsap.timeline();
    timeline.fromTo(body.current.position, { y: 0.11 }, { y: 0, duration: 0.85, ease: 'power3.out' }, 0.12);
    timeline.fromTo(wheels.current.position, { y: 0.06 }, { y: 0, duration: 0.72, ease: 'back.out(1.35)' }, 0.22);
    return () => { timeline.kill(); };
  }, [reducedMotion]);

  useEffect(() => () => { paintMaterial.dispose(); }, [paintMaterial]);

  return (
    <group name="DEV_ProceduralVelocityOne" rotation={[0, -0.16, 0]}>
      <group ref={body}>
        <VehicleBody material={paintMaterial} />
        <VehicleInterior interior={interior} reducedMotion={reducedMotion} />
        <VehicleGlass />
        <VehicleLights />
      </group>
      <group ref={wheels}><VehicleWheels reducedMotion={reducedMotion} selected={wheel} /></group>
    </group>
  );
}




