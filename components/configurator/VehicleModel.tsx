'use client';

import { useGLTF } from '@react-three/drei';
import gsap from 'gsap';
import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { clone } from 'three/examples/jsm/utils/SkeletonUtils.js';
import { ACCESSORIES } from '../../lib/configurator/configuration';
import { VEHICLE_MODEL_URL, type ShowcaseVehicleProps } from '../../lib/configurator/vehicle-config';

const SHOWCASE_LENGTH = 5.25;

function prepareShowcase(source: THREE.Group) {
  const model = clone(source) as THREE.Group;
  model.traverse((object) => {
    if (object instanceof THREE.Mesh) {
      object.castShadow = true;
      object.receiveShadow = true;
      object.frustumCulled = true;
    }
  });
  const bounds = new THREE.Box3().setFromObject(model);
  const size = bounds.getSize(new THREE.Vector3());
  const center = bounds.getCenter(new THREE.Vector3());
  const horizontalLength = Math.max(size.x, size.z);
  const scale = SHOWCASE_LENGTH / horizontalLength;
  model.position.set(-center.x, -bounds.min.y, -center.z);
  const container = new THREE.Group();
  container.name = 'Velocity_Showcase_Asset';
  container.scale.setScalar(scale);
  container.add(model);
  return container;
}

export default function VehicleModel({ reducedMotion, accessories }: ShowcaseVehicleProps) {
  const gltf = useGLTF(VEHICLE_MODEL_URL);
  const showcase = useMemo(() => prepareShowcase(gltf.scene), [gltf.scene]);

  useEffect(() => {
    const animatedObjects: THREE.Object3D[] = [];
    ACCESSORIES.forEach((accessory) => {
      accessory.meshNames.forEach((meshName) => {
        const object = showcase.getObjectByName(meshName);
        if (!object) return;
        const baseScale = object.userData.velocityBaseScale as [number, number, number] | undefined ?? object.scale.toArray();
        object.userData.velocityBaseScale = baseScale;
        gsap.killTweensOf(object.scale);
        if (accessories[accessory.id]) {
          object.visible = true;
          if (reducedMotion) object.scale.set(...baseScale);
          else {
            object.scale.set(baseScale[0] * 0.9, baseScale[1] * 0.9, baseScale[2] * 0.9);
            gsap.to(object.scale, { x: baseScale[0], y: baseScale[1], z: baseScale[2], duration: 0.5, ease: 'power3.out' });
          }
        } else if (reducedMotion) {
          object.visible = false;
        } else {
          gsap.to(object.scale, { x: baseScale[0] * 0.9, y: baseScale[1] * 0.9, z: baseScale[2] * 0.9, duration: 0.42, ease: 'power2.in', onComplete: () => {
            object.visible = false;
            object.scale.set(...baseScale);
          } });
        }
        animatedObjects.push(object);
      });
    });
    return () => animatedObjects.forEach((object) => gsap.killTweensOf(object.scale));
  }, [accessories, reducedMotion, showcase]);

  return <primitive object={showcase} />;
}

useGLTF.preload(VEHICLE_MODEL_URL);
