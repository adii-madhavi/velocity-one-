export type VehiclePaint = {
  id: string;
  name: string;
  hex: `#${string}`;
};

export const VEHICLE_PAINTS: readonly VehiclePaint[] = [
  { id: 'electric-green', name: 'Electric Green', hex: '#92A94A' },
  { id: 'obsidian-black', name: 'Obsidian Black', hex: '#111111' },
  { id: 'velocity-red', name: 'Velocity Red', hex: '#8E271F' },
  { id: 'pearl-white', name: 'Pearl White', hex: '#E9E4D8' },
];

export const BODY_PAINT_PBR = {
  metalness: 0.65,
  roughness: 0.22,
  clearcoat: 1,
  clearcoatRoughness: 0.1,
} as const;
