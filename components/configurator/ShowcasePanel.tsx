'use client';

import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import { ACCESSORY_BY_ID, configuredPrice, formatPrice, hasAccessoryGeometry, type AccessoryId, type VehicleConfiguration, type ViewMode } from '../../lib/configurator/configuration';
import { VEHICLE_INTERIOR_MODEL_URL } from '../../lib/configurator/vehicle-config';

const showcaseDetails = [
  ['Powertrain', 'Dual-motor AWD'],
  ['Peak power', '503 HP'],
  ['0–100 km/h', '3.6 seconds'],
  ['Estimated range', '520 km'],
] as const;

const paintPresets = [
  ['Pearl', '#DED6C6'], ['Obsidian', '#111111'], ['Velocity Red', '#74251F'], ['Electric', '#90A64A'],
] as const;

type ShowcasePanelProps = {
  configuration: VehicleConfiguration;
  activeAccessory: AccessoryId | null;
  onToggleAccessory: (id: AccessoryId) => void;
  onCloseAccessory: () => void;
  onViewModeChange: (mode: ViewMode) => void;
};

export function ShowcasePanel({ configuration, activeAccessory, onToggleAccessory, onCloseAccessory, onViewModeChange }: ShowcasePanelProps) {
  const accessory = activeAccessory ? ACCESSORY_BY_ID[activeAccessory] : null;
  const interiorAvailable = Boolean(VEHICLE_INTERIOR_MODEL_URL);
  const total = configuredPrice(configuration);

  return (
    <aside className="showcase-panel" id="accessory-panel" aria-live="polite">
      <div className="view-mode-tabs" aria-label="Vehicle view">
        <button className={configuration.viewMode === 'exterior' ? 'is-active' : ''} type="button" aria-pressed={configuration.viewMode === 'exterior'} onClick={() => onViewModeChange('exterior')}>Exterior</button>
        <button className={configuration.viewMode === 'interior' ? 'is-active' : ''} type="button" aria-pressed={configuration.viewMode === 'interior'} aria-disabled={!interiorAvailable} disabled={!interiorAvailable} onClick={() => onViewModeChange('interior')}>Interior</button>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {configuration.viewMode === 'interior' ? (
          <motion.div className="interior-panel-content interior-panel-minimal" key="interior" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -18 }} transition={{ duration: 0.46, ease: [0.16, 1, 0.3, 1] }}>
            <div>
              <p className="showcase-kicker">Cabin / Velocity One</p>
              <h3>Inside<br/><em>Velocity.</em></h3>
              <p className="showcase-description">A quiet, driver-focused cabin shaped around clarity, comfort, and the long road ahead.</p>
            </div>
          </motion.div>
        ) : accessory ? (
          <motion.div className="accessory-panel-content" key={accessory.id} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -18 }} transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}>
            <button className="accessory-close" type="button" onClick={onCloseAccessory} aria-label="Close accessory details">×</button>
            <div className="accessory-preview"><Image src={accessory.image} alt={`${accessory.name} vehicle preview`} fill sizes="340px" style={{ objectPosition: accessory.imagePosition }}/></div>
            <p className="showcase-kicker">Accessory / {accessory.id}</p>
            <h3>{accessory.name}</h3>
            <p className="showcase-description">{accessory.description}</p>
            <p className="accessory-price">+ {formatPrice(accessory.price)}</p>
            {!hasAccessoryGeometry(accessory) && <p className="asset-status">This showcase GLB does not contain a separate mesh for this option.</p>}
            <button className="save-button accessory-action" type="button" disabled={!hasAccessoryGeometry(accessory)} onClick={() => onToggleAccessory(accessory.id)}>
              {hasAccessoryGeometry(accessory) ? (configuration.accessories[accessory.id] ? 'Remove accessory' : 'Add to vehicle') : '3D asset required'} <span>↗</span>
            </button>
          </motion.div>
        ) : (
          <motion.div className="showcase-default" key="overview" initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 18 }} transition={{ duration: 0.36 }}>
            <p className="showcase-kicker">Launch specification / 01</p>
            <h3>One form.<br /><em>Fully resolved.</em></h3>
            <p className="showcase-description">Rotate the vehicle or select a hotspot to inspect an accessory area.</p>
            <dl>{showcaseDetails.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
            <div className="paint-readiness" aria-label="Exterior paints awaiting body material separation">
              <p>Exterior paint <span>Asset separation required</span></p>
              <div>{paintPresets.map(([name, color]) => <button type="button" disabled aria-label={`${name}, unavailable`} title={`${name} requires an independent body material`} key={name}><i style={{ background: color }}/><span>{name}</span></button>)}</div>
            </div>
            <div className="showcase-gesture"><span>↔</span><p><strong>Drag to rotate</strong>Touch or pointer</p></div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="configured-total"><span>Configured</span><motion.strong key={total} initial={{ y: 9, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>{formatPrice(total)}</motion.strong></div>
    </aside>
  );
}
