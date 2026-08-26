'use client';

import dynamic from 'next/dynamic';
import type { AccessoryId, VehicleConfiguration } from '../../lib/configurator/configuration';

const VehicleViewer = dynamic(() => import('./VehicleViewer'), {
  loading: () => <div className="viewer-loading" role="status"><i/><span>Preparing showcase</span></div>,
  ssr: false,
});

export function VehicleViewerLoader({ configuration, activeAccessory }: { configuration: VehicleConfiguration; activeAccessory: AccessoryId | null }) {
  return <VehicleViewer configuration={configuration} activeAccessory={activeAccessory} />;
}
