'use client';

import { VEHICLE_PAINTS, type VehiclePaint } from '../../lib/configurator/paints';
import type { WheelId } from '../../lib/configurator/vehicle-config';
import { PaintSelector } from './PaintSelector';
import { WheelSelector } from './WheelSelector';

type ConfiguratorPanelProps = {
  paint: VehiclePaint;
  wheel: WheelId;
  interior: string;
  onPaintChange: (paint: VehiclePaint) => void;
  onWheelChange: (wheel: WheelId) => void;
  onInteriorChange: (interior: string) => void;
  onSave: () => void;
};

const INTERIORS = ['Obsidian', 'Dune'] as const;

export function ConfiguratorPanel(props: ConfiguratorPanelProps) {
  return (
    <aside className="config-panel">
      <PaintSelector paints={VEHICLE_PAINTS} selected={props.paint} onChange={props.onPaintChange} />
      <WheelSelector selected={props.wheel} onChange={props.onWheelChange} />
      <div className="config-group">
        <div className="config-label"><span>Interior</span><strong>{props.interior}</strong></div>
        <div className="choice-row" role="radiogroup" aria-label="Interior trim">
          {INTERIORS.map((interior) => (
            <button aria-checked={props.interior === interior} className={props.interior === interior ? 'active' : ''} key={interior} onClick={() => props.onInteriorChange(interior)} role="radio" type="button">
              {interior}
            </button>
          ))}
        </div>
      </div>
      <div className="config-total"><span>Configured price</span><strong>$122,900</strong></div>
      <button className="save-button" onClick={props.onSave} type="button">Save configuration <span>→</span></button>
    </aside>
  );
}
