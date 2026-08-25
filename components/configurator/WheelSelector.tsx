'use client';

import { WHEEL_OPTIONS, type WheelId } from '../../lib/configurator/vehicle-config';

type WheelSelectorProps = { selected: WheelId; onChange: (wheel: WheelId) => void };

export function WheelSelector({ selected, onChange }: WheelSelectorProps) {
  const selectedName = WHEEL_OPTIONS.find((wheel) => wheel.id === selected)?.name;
  return (
    <div className="config-group">
      <div className="config-label"><span>Wheels</span><strong>{selectedName}</strong></div>
      <div className="choice-row" role="radiogroup" aria-label="Wheel design">
        {WHEEL_OPTIONS.map((wheel) => (
          <button aria-checked={wheel.id === selected} className={wheel.id === selected ? 'active' : ''} key={wheel.id} onClick={() => onChange(wheel.id)} role="radio" type="button">
            {wheel.name}
          </button>
        ))}
      </div>
    </div>
  );
}
