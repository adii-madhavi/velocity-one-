'use client';

import dynamic from 'next/dynamic';
import type { VehiclePaint } from '../../lib/configurator/paints';
import type { InteriorId, WheelId } from '../../lib/configurator/vehicle-config';

const VehicleViewer = dynamic(() => import('./VehicleViewer'), {
  loading: () => <div className="viewer-loading" role="status">Loading 3D vehicle…</div>,
  ssr: false,
});

export function VehicleViewerLoader(props: { paint: VehiclePaint; wheel: WheelId; interior: InteriorId }) {
  return <VehicleViewer {...props} />;
}
