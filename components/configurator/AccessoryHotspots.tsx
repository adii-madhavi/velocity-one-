'use client';

import { ACCESSORIES, hasAccessoryGeometry, type AccessoryId, type VehicleConfiguration } from '../../lib/configurator/configuration';

type AccessoryHotspotsProps = {
  configuration: VehicleConfiguration;
  activeAccessory: AccessoryId | null;
  onSelect: (id: AccessoryId) => void;
};

export function AccessoryHotspots({ configuration, activeAccessory, onSelect }: AccessoryHotspotsProps) {
  return (
    <div className={`accessory-hotspots${activeAccessory ? ' has-active' : ''}`} aria-label="Vehicle accessories">
      {ACCESSORIES.map((accessory) => {
        const active = activeAccessory === accessory.id;
        const fitted = configuration.accessories[accessory.id];
        return (
          <button
            className={`accessory-hotspot${active ? ' is-active' : ''}${fitted ? ' is-fitted' : ''}`}
            style={accessory.hotspot}
            type="button"
            aria-expanded={active}
            aria-controls="accessory-panel"
            aria-pressed={fitted}
            aria-label={`${accessory.name}${hasAccessoryGeometry(accessory) ? '' : ', 3D asset required'}`}
            onClick={() => onSelect(accessory.id)}
            key={accessory.id}
          >
            <i aria-hidden="true" />
            <span aria-hidden="true">{fitted ? '✓' : '+'}</span>
            <b>{accessory.name}</b>
          </button>
        );
      })}
    </div>
  );
}
