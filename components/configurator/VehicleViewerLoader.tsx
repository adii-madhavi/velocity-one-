'use client';

import dynamic from 'next/dynamic';

const VehicleViewer = dynamic(() => import('./VehicleViewer'), {
  loading: () => <div className="viewer-loading" role="status"><i/><span>Preparing showcase</span></div>,
  ssr: false,
});

export function VehicleViewerLoader() {
  return <VehicleViewer />;
}
