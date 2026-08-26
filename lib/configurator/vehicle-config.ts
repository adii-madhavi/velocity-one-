import type { VehiclePaint } from './paints';

export const VEHICLE_MODEL_URL = '/models/velocity-one.glb';
export const VEHICLE_INTERIOR_MODEL_URL = '/models/velocity-one-interior.glb';
export const VEHICLE_ASSET_MODE = 'glb' as 'procedural' | 'glb';
export const VEHICLE_SHOWCASE_ASSET = { kind: 'glb', url: VEHICLE_MODEL_URL, role: 'showcase' } as const;

export const VEHICLE_MATERIALS = {
  body: 'Velocity_BodyPaint', glass: 'Velocity_Glass', tyres: 'Velocity_Tyres',
  wheels: { aero22: 'Velocity_Wheels_Aero22', sport23: 'Velocity_Wheels_Sport23' },
  headlights: 'Velocity_Headlights', interior: 'Velocity_Interior',
} as const;

export const WHEEL_OPTIONS = [{ id: 'aero22', name: 'Aero 22' }, { id: 'sport23', name: 'Sport 23' }] as const;
export const INTERIOR_OPTIONS = [{ id: 'obsidian', name: 'Obsidian', hex: '#171716' }, { id: 'dune', name: 'Dune', hex: '#B9A98E' }] as const;
export type WheelId = (typeof WHEEL_OPTIONS)[number]['id'];
export type InteriorId = (typeof INTERIOR_OPTIONS)[number]['id'];
export type VehicleRenderProps = { paint: VehiclePaint; wheel: WheelId; interior: InteriorId; reducedMotion: boolean };
export type ShowcaseVehicleProps = {
  reducedMotion: boolean;
  accessories: Record<string, boolean>;
};
