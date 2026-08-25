'use client';

import gsap from 'gsap';
import { useLayoutEffect, useRef } from 'react';
import type { Group } from 'three';
import type { WheelId } from '../../../../lib/configurator/vehicle-config';
import { Aero22Wheels } from './Aero22Wheels';
import { Sport23Wheels } from './Sport23Wheels';

export function VehicleWheels({ selected, reducedMotion }: { selected: WheelId; reducedMotion: boolean }) {
  const aero = useRef<Group>(null);
  const sport = useRef<Group>(null);
  const previous = useRef<WheelId>(selected);

  useLayoutEffect(() => {
    const active = selected === 'aero22' ? aero.current : sport.current;
    const inactive = selected === 'aero22' ? sport.current : aero.current;
    if (!active || !inactive) return;

    if (reducedMotion || previous.current === selected) {
      active.visible = true;
      active.scale.setScalar(1);
      inactive.visible = false;
      inactive.scale.setScalar(0.85);
      previous.current = selected;
      return;
    }

    inactive.visible = true;
    active.visible = false;
    const timeline = gsap.timeline({ onComplete: () => { previous.current = selected; } });
    timeline.to(inactive.scale, { x: 0.85, y: 0.85, z: 0.85, duration: 0.18, ease: 'power2.in' });
    timeline.set(inactive, { visible: false });
    timeline.set(active, { visible: true });
    timeline.fromTo(active.scale, { x: 0.85, y: 0.85, z: 0.85 }, { x: 1, y: 1, z: 1, duration: 0.24, ease: 'back.out(1.4)' });
    return () => { timeline.kill(); };
  }, [reducedMotion, selected]);

  return (
    <group name="DEV_VehicleWheels">
      <group ref={aero}><Aero22Wheels /></group>
      <group ref={sport}><Sport23Wheels /></group>
    </group>
  );
}
