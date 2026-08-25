export const VEHICLE_MODEL_URL = '/models/velocity-one.glb';
export const VEHICLE_MODEL_AVAILABLE = false;

export const VEHICLE_MATERIALS = {
  body: 'Velocity_BodyPaint',
  glass: 'Velocity_Glass',
  tyres: 'Velocity_Tyres',
  wheels: { aero22: 'Velocity_Wheels_Aero22', sport23: 'Velocity_Wheels_Sport23' },
  headlights: 'Velocity_Headlights',
  interior: 'Velocity_Interior',
} as const;

export const WHEEL_OPTIONS = [
  { id: 'aero22', name: 'Aero 22' },
  { id: 'sport23', name: 'Sport 23' },
] as const;

export type WheelId = (typeof WHEEL_OPTIONS)[number]['id'];
