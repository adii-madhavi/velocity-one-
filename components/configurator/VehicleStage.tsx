'use client';

import type { VehiclePaint } from '../../lib/configurator/paints';
import { VEHICLE_MODEL_AVAILABLE, type WheelId } from '../../lib/configurator/vehicle-config';
import { VehiclePreview } from './VehiclePreview';
import { VehicleViewerLoader } from './VehicleViewerLoader';

export function VehicleStage({ paint, wheel }: { paint: VehiclePaint; wheel: WheelId }) {
  if (!VEHICLE_MODEL_AVAILABLE) return <VehiclePreview />;
  return <VehicleViewerLoader paint={paint} wheel={wheel} />;
}
