'use client';

import { lazy } from 'react';

const InteriorModel = lazy(() => import('./InteriorModel'));

export function InteriorAsset() {
  return <InteriorModel />;
}
