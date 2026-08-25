'use client';

import { VEHICLE_PAINTS, type VehiclePaint } from '../../lib/configurator/paints';
import { INTERIOR_OPTIONS, type InteriorId, type WheelId } from '../../lib/configurator/vehicle-config';
import { PaintSelector } from './PaintSelector';
import { WheelSelector } from './WheelSelector';

type ConfiguratorPanelProps = { paint: VehiclePaint; wheel: WheelId; interior: InteriorId; onPaintChange: (paint: VehiclePaint) => void; onWheelChange: (wheel: WheelId) => void; onInteriorChange: (interior: InteriorId) => void; onSave: () => void };

const paintPrices: Record<string, number> = { 'pearl-white': 0, 'obsidian-black': 900, 'velocity-red': 1200, 'electric-green': 1800 };

export function ConfiguratorPanel(props: ConfiguratorPanelProps) {
  const selectedInterior = INTERIOR_OPTIONS.find((item) => item.id === props.interior);
  const price = 118500 + (paintPrices[props.paint.id] ?? 0) + (props.wheel === 'sport23' ? 2500 : 0) + (props.interior === 'dune' ? 1800 : 0);
  return <aside className="config-panel"><PaintSelector paints={VEHICLE_PAINTS} selected={props.paint} onChange={props.onPaintChange}/><WheelSelector selected={props.wheel} onChange={props.onWheelChange}/><div className="config-group"><div className="config-label"><span>Interior</span><strong className="option-transition" key={props.interior}>{selectedInterior?.name}</strong></div><div className="choice-row" role="radiogroup" aria-label="Interior trim">{INTERIOR_OPTIONS.map((option) => <button aria-checked={props.interior === option.id} className={props.interior === option.id ? 'active' : ''} key={option.id} onClick={() => props.onInteriorChange(option.id)} role="radio" type="button">{option.name}</button>)}</div></div><div className="config-total"><span>Configured price</span><strong className="option-transition" key={price}>${price.toLocaleString('en-US')}</strong></div><button className="save-button" onClick={props.onSave} type="button">Save configuration <span>→</span></button></aside>;
}
