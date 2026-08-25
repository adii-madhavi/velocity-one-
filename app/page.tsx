'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';

const paints = [
  { name: 'Moonstone', hex: '#ddd6c7', filter: 'none' },
  { name: 'Obsidian', hex: '#181817', filter: 'grayscale(1) brightness(.45) contrast(1.25)' },
  { name: 'Volcanic', hex: '#7c241d', filter: 'sepia(.8) saturate(3.6) hue-rotate(320deg) brightness(.75)' },
  { name: 'Electric', hex: '#849748', filter: 'sepia(.75) saturate(2.4) hue-rotate(35deg) brightness(.82)' },
];

const chapters = [
  { number: '01', label: 'Performance', title: 'Instant force.\nEndless composure.', copy: 'Two motors deliver power with exacting control. The result is acceleration that feels effortless, not theatrical.', metric: '503 HP', detail: 'DUAL-MOTOR AWD' },
  { number: '02', label: 'Range', title: 'Go further than\nthe horizon.', copy: 'A structural 105 kWh battery and intelligent thermal system work quietly together—mile after mile.', metric: '520 KM', detail: 'ESTIMATED RANGE' },
  { number: '03', label: 'Design', title: 'Sculpted by\nthe air.', copy: 'Every surface earns its place. Active aerodynamics balance high-speed stability with exceptional efficiency.', metric: '0.21 CD', detail: 'DRAG COEFFICIENT' },
];

export default function Home() {
  const [paint, setPaint] = useState(paints[0]);
  const [wheel, setWheel] = useState('Aero 22');
  const [interior, setInterior] = useState('Obsidian');
  const [saved, setSaved] = useState(false);
  const [dragX, setDragX] = useState(0);
  const dragStart = useRef(0);

  function saveConfiguration() {
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2600);
  }

  return (
    <main className="site-shell">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Velocity home"><span className="brand-mark">V</span><span>VELOCITY</span></a>
        <nav className="desktop-nav" aria-label="Primary navigation"><a href="#one">Model</a><a href="#performance">Performance</a><a href="#technology">Technology</a></nav>
        <a className="nav-cta" href="#configure">Configure <span>↗</span></a>
      </header>

      <section className="hero" id="top">
        <div className="hero-glow" />
        <div className="hero-copy">
          <p className="eyebrow"><span /> Electric, without compromise</p>
          <h1>Velocity<br /><em>One</em></h1>
          <p className="hero-description">A grand tourer shaped by air, driven by electricity, and engineered for the long way home.</p>
          <div className="hero-actions"><a className="primary-button" href="#one">Discover One <span>↓</span></a><a className="text-button" href="#configure">Build yours <span>↗</span></a></div>
        </div>
        <div className="vehicle-stage">
          <Image className="hero-car" src="/velocity-one.webp" alt="Velocity One electric grand tourer in a dark studio" fill priority sizes="100vw" />
          <div className="stage-shade" />
        </div>
        <div className="hero-specs"><div><strong>503</strong><span>HP</span><small>Peak power</small></div><div><strong>3.6</strong><span>S</span><small>0–100 km/h</small></div><div><strong>520</strong><span>KM</span><small>Estimated range</small></div></div>
        <div className="scroll-cue"><span>Scroll to explore</span><i /></div><p className="edition">ONE / 01<br /><span>LAUNCH EDITION</span></p>
      </section>

      <section className="manifesto" id="one">
        <p className="section-tag">Born electric / 2026</p>
        <h2>Not an evolution.<br /><em>A clean sheet.</em></h2>
        <div className="manifesto-foot"><p>We removed every assumption about what a grand tourer should be—and kept only what makes driving matter.</p><span>01 — THE IDEA</span></div>
      </section>

      <section className="chapters" id="performance">
        {chapters.map((chapter, index) => (
          <article className="chapter" key={chapter.number}>
            <div className="chapter-index"><span>{chapter.number}</span><i /></div>
            <div className="chapter-copy"><p className="eyebrow"><span /> {chapter.label}</p><h3>{chapter.title.split('\n').map((line) => <span key={line}>{line}</span>)}</h3><p>{chapter.copy}</p></div>
            <div className={`detail-visual visual-${index + 1}`}><div className="orb"><i /><i /><i /></div><p><strong>{chapter.metric}</strong><span>{chapter.detail}</span></p></div>
          </article>
        ))}
      </section>

      <section className="technology" id="technology">
        <div className="tech-heading"><p className="section-tag">03 — Technology</p><h2>Intelligence<br />that disappears.</h2><p>Technology should reduce effort, not demand attention. Every system in Velocity One anticipates, adapts, and then gets out of the way.</p></div>
        <div className="tech-grid">
          <article><span>01</span><div className="signal"><i/><i/><i/></div><h4>Velocity Sense</h4><p>Predictive chassis control reads the road 1,000 times every second.</p></article>
          <article><span>02</span><div className="rings"><i/><i/><i/></div><h4>Living Interface</h4><p>A calm, contextual cabin that reveals only what you need, when you need it.</p></article>
          <article><span>03</span><div className="pulse"><i/></div><h4>Adaptive Energy</h4><p>Route-aware thermal intelligence maximizes range in every condition.</p></article>
        </div>
      </section>

      <section className="configurator" id="configure">
        <div className="config-head"><div><p className="section-tag">Make it yours</p><h2>Velocity One</h2></div><p>LAUNCH EDITION<br/><span>FROM $118,500</span></p></div>
        <div className="config-layout">
          <div className="config-stage">
            <div className="drag-car" style={{ transform: `translateX(${dragX}px)` }} onPointerDown={(event) => { dragStart.current = event.clientX - dragX; event.currentTarget.setPointerCapture(event.pointerId); }} onPointerMove={(event) => { if (event.currentTarget.hasPointerCapture(event.pointerId)) setDragX(Math.max(-80, Math.min(80, event.clientX - dragStart.current))); }} onPointerUp={(event) => event.currentTarget.releasePointerCapture(event.pointerId)}>
              <Image src="/velocity-one.webp" alt={`Velocity One in ${paint.name}`} fill sizes="(max-width: 900px) 100vw, 68vw" style={{ filter: paint.filter }} />
            </div>
            <p className="drag-hint"><span>↔</span> Drag to explore</p>
          </div>
          <aside className="config-panel">
            <div className="config-group"><div className="config-label"><span>Paint</span><strong>{paint.name}</strong></div><div className="swatches">{paints.map((option) => <button key={option.name} className={paint.name === option.name ? 'active' : ''} style={{ background: option.hex }} onClick={() => setPaint(option)} aria-label={`Select ${option.name} paint`} />)}</div></div>
            <div className="config-group"><div className="config-label"><span>Wheels</span><strong>{wheel}</strong></div><div className="choice-row">{['Aero 22', 'Sport 23'].map((item) => <button className={wheel === item ? 'active' : ''} key={item} onClick={() => setWheel(item)}>{item}</button>)}</div></div>
            <div className="config-group"><div className="config-label"><span>Interior</span><strong>{interior}</strong></div><div className="choice-row">{['Obsidian', 'Dune'].map((item) => <button className={interior === item ? 'active' : ''} key={item} onClick={() => setInterior(item)}>{item}</button>)}</div></div>
            <div className="config-total"><span>Configured price</span><strong>$122,900</strong></div>
            <button className="save-button" onClick={saveConfiguration}>Save configuration <span>→</span></button>
          </aside>
        </div>
      </section>

      <section className="final-cta"><p className="section-tag">Your next chapter</p><h2>Move the world<br/><em>your way.</em></h2><a href="#configure">Configure Velocity One <span>↗</span></a><p className="availability">Reservations open / Delivery from Q2 2027</p></section>
      <footer><a className="brand" href="#top"><span className="brand-mark">V</span><span>VELOCITY</span></a><p>Designed for motion.<br/>Built for what follows.</p><div><a href="#one">Model</a><a href="#technology">Technology</a><a href="#configure">Configure</a></div><small>© 2026 Velocity Motors. Concept experience.</small></footer>

      {saved && <div className="toast">Configuration saved <span>✓</span></div>}
    </main>
  );
}



