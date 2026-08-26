export type PaintId = 'pearl' | 'obsidian' | 'velocity-red' | 'electric';
export type InteriorTheme = 'obsidian' | 'dune';
export type ViewMode = 'exterior' | 'interior';
export type InteriorViewId = 'driver' | 'dashboard' | 'passenger' | 'center';
export type AccessoryId = 'aeroPack' | 'panoramicGlass' | 'performanceBrakes' | 'carbonTrim';

export const INTERIOR_CAMERA_PRESETS: Record<InteriorViewId, { label: string; position: [number, number, number]; target: [number, number, number] }> = {
  driver: { label: 'Driver', position: [-0.18, 0.34, 0.88], target: [0.08, 0.05, -0.64] },
  dashboard: { label: 'Dashboard', position: [0, 0.2, 0.3], target: [0, 0.1, -0.7] },
  passenger: { label: 'Passenger', position: [0.32, 0.1, 0.36], target: [0.05, 0.08, -0.66] },
  center: { label: 'Center', position: [0, 0.08, 0.5], target: [0, 0.08, -0.56] },
};

export type CameraFocus = {
  position: [number, number, number];
  target: [number, number, number];
};

export type Accessory = {
  id: AccessoryId;
  name: string;
  description: string;
  price: number;
  image: string;
  imagePosition: string;
  hotspot: { left: string; top: string };
  focus: CameraFocus;
  meshNames: string[];
};

export type VehicleConfiguration = {
  paint: PaintId;
  interiorTheme: InteriorTheme;
  viewMode: ViewMode;
  interiorView: InteriorViewId;
  accessories: Record<AccessoryId, boolean>;
};

export const BASE_PRICE = 122_900;

export const ACCESSORIES: readonly Accessory[] = [
  {
    id: 'panoramicGlass',
    name: 'Panoramic Glass',
    description: 'A full-length glazed roof treatment that opens the cabin to the sky.',
    price: 2_800,
    image: '/velocity-one.webp',
    imagePosition: '62% 38%',
    hotspot: { left: '51%', top: '28%' },
    focus: { position: [3.7, 2.5, 5.4], target: [0, 0.62, 0] },
    meshNames: [],
  },
  {
    id: 'aeroPack',
    name: 'Carbon Aero Pack',
    description: 'A lightweight aerodynamic package developed to sharpen high-speed stability.',
    price: 3_500,
    image: '/velocity-one.webp',
    imagePosition: '82% 58%',
    hotspot: { left: '75%', top: '58%' },
    focus: { position: [4.9, 0.9, 4.8], target: [1.25, -0.2, 0] },
    meshNames: [],
  },
  {
    id: 'performanceBrakes',
    name: 'Performance Brake Package',
    description: 'Track-focused braking hardware with increased thermal capacity and pedal consistency.',
    price: 4_200,
    image: '/velocity-one.webp',
    imagePosition: '75% 72%',
    hotspot: { left: '68%', top: '72%' },
    focus: { position: [4.2, 0.28, 3.8], target: [1.35, -0.54, 0.55] },
    meshNames: [],
  },
  {
    id: 'carbonTrim',
    name: 'Exterior Carbon Trim',
    description: 'Exposed carbon details that visually lower the profile without altering the body finish.',
    price: 1_900,
    image: '/velocity-one.webp',
    imagePosition: '48% 68%',
    hotspot: { left: '38%', top: '65%' },
    focus: { position: [1.1, 0.8, 6.2], target: [0, -0.12, 0.45] },
    meshNames: [],
  },
] as const;

export const ACCESSORY_BY_ID = Object.fromEntries(
  ACCESSORIES.map((accessory) => [accessory.id, accessory]),
) as Record<AccessoryId, Accessory>;

export const INITIAL_CONFIGURATION: VehicleConfiguration = {
  paint: 'pearl',
  interiorTheme: 'obsidian',
  viewMode: 'exterior',
  interiorView: 'driver',
  accessories: {
    aeroPack: false,
    panoramicGlass: false,
    performanceBrakes: false,
    carbonTrim: false,
  },
};

export function hasAccessoryGeometry(accessory: Accessory) {
  return accessory.meshNames.length > 0;
}

export function toggleAccessory(
  configuration: VehicleConfiguration,
  accessoryId: AccessoryId,
  allowUnavailable = false,
) {
  const accessory = ACCESSORY_BY_ID[accessoryId];
  if (!allowUnavailable && !hasAccessoryGeometry(accessory)) return configuration;
  return {
    ...configuration,
    accessories: {
      ...configuration.accessories,
      [accessoryId]: !configuration.accessories[accessoryId],
    },
  };
}

export function configuredPrice(configuration: VehicleConfiguration) {
  return ACCESSORIES.reduce(
    (total, accessory) => total + (configuration.accessories[accessory.id] ? accessory.price : 0),
    BASE_PRICE,
  );
}

export function formatPrice(value: number) {
  return `₹${value.toLocaleString('en-IN')}`;
}
