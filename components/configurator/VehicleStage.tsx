'use client';

import type { VehiclePaint } from '../../lib/configurator/paints';
import type { InteriorId, WheelId } from '../../lib/configurator/vehicle-config';
import { VehicleViewerLoader } from './VehicleViewerLoader';

export function VehicleStage({ paint, wheel, interior }: { paint: VehiclePaint; wheel: WheelId; interior: InteriorId }) {
  return <VehicleViewerLoader interior={interior} paint={paint} wheel={wheel} />;
}
