# Velocity One GLB contract

Place the production model at `public/models/velocity-one.glb`.

The file must expose independently addressable PBR materials with these exact names:

- `Velocity_BodyPaint` — exterior painted panels only; use `MeshPhysicalMaterial`
- `Velocity_Glass` — glass surfaces
- `Velocity_Tyres` — tyre rubber
- `Velocity_Wheels_Aero22` — Aero 22 wheel geometry/material
- `Velocity_Wheels_Sport23` — Sport 23 wheel geometry/material
- `Velocity_Headlights` — headlight lenses/emissive elements
- `Velocity_Interior` — cabin materials

Never assign `Velocity_BodyPaint` to glass, trim, lights, wheels, tyres, or interior meshes. Both wheel variants may exist in the scene; the viewer toggles their visibility.

Before enabling the viewer, inspect and record the exported scene hierarchy and material names. If the delivered names differ, update `lib/configurator/vehicle-config.ts` to the actual values. Then change `VEHICLE_ASSET_MODE` from `procedural` to `glb` in `lib/configurator/vehicle-config.ts`; the configurator panel and state remain unchanged.

Export recommendations: GLB 2.0, Draco or Meshopt geometry compression, KTX2/Basis textures, Y-up orientation, model centered near the origin, wheels aligned to ground level, and compressed transfer size near or below 5 MB.
