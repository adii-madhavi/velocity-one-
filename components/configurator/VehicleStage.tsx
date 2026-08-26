'use client';

import type { AccessoryId, VehicleConfiguration } from '../../lib/configurator/configuration';
import { VehicleViewerLoader } from './VehicleViewerLoader';

export function VehicleStage({ configuration, activeAccessory }: { configuration: VehicleConfiguration; activeAccessory: AccessoryId | null }) {
  return <VehicleViewerLoader configuration={configuration} activeAccessory={activeAccessory} />;
}
