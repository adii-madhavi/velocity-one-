'use client';

import { lazy } from 'react';
import type { VehicleRenderProps } from '../../lib/configurator/vehicle-config';
import { VEHICLE_ASSET_MODE } from '../../lib/configurator/vehicle-config';
import ProceduralVehicle from './procedural/ProceduralVehicle';

const GlbVehicle = lazy(() => import('./VehicleModel'));

export function VehicleAsset(props: VehicleRenderProps) {
  if (VEHICLE_ASSET_MODE === 'glb') return <GlbVehicle {...props} />;
  return <ProceduralVehicle {...props} />;
}
