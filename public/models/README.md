# Velocity One showcase asset

`velocity-one.glb` is the current single-specification showcase model exported from the supplied `VELOCITY.blend` scene.

Current asset profile:

- 5 meshes: body plus four wheels
- 1 shared material
- approximately 683,889 triangles after web reduction
- Meshopt-compressed GLB, approximately 9.7 MB
- showcase-only: no paint, wheel, or interior mutations are applied

The UI depends on `VehicleStage`, not the model file itself. `VehicleAsset` is the asset adapter and `VehicleModel` owns normalization and shadow setup. A future optimized GLB can replace this file at the same path, or update `VEHICLE_MODEL_URL`, without changing the homepage or showcase panel.

If future configurator controls are required, supply an optimized GLB with an agreed material and component naming contract before enabling those controls.
