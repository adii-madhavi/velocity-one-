import Image from 'next/image';

export function VehiclePreview() {
  return (
    <div className="vehicle-preview">
      <Image alt="Velocity One static preview; interactive 3D model is not yet installed" fill sizes="(max-width: 900px) 100vw, 68vw" src="/velocity-one.webp" />
      <p className="model-status"><span /> 2D preview · 3D model required</p>
    </div>
  );
}
