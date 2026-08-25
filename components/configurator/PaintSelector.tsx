'use client';

import type { VehiclePaint } from '../../lib/configurator/paints';

type PaintSelectorProps = {
  paints: readonly VehiclePaint[];
  selected: VehiclePaint;
  onChange: (paint: VehiclePaint) => void;
};

export function PaintSelector({ paints, selected, onChange }: PaintSelectorProps) {
  return (
    <div className="config-group">
      <div className="config-label"><span>Paint</span><strong>{selected.name}</strong></div>
      <div className="swatches" role="radiogroup" aria-label="Exterior paint">
        {paints.map((paint) => (
          <button
            aria-checked={paint.id === selected.id}
            aria-label={`Select ${paint.name} paint`}
            className={paint.id === selected.id ? 'active' : ''}
            key={paint.id}
            onClick={() => onChange(paint)}
            role="radio"
            style={{ backgroundColor: paint.hex }}
            type="button"
          />
        ))}
      </div>
    </div>
  );
}
