'use client';

import { lazy } from 'react';
import type { ShowcaseVehicleProps } from '../../lib/configurator/vehicle-config';

const ShowcaseGlb = lazy(() => import('./VehicleModel'));

export function VehicleAsset(props: ShowcaseVehicleProps) {
  return <ShowcaseGlb {...props} />;
}
