'use client';

import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { AccessoryHotspots } from '../configurator/AccessoryHotspots';
import { ShowcasePanel } from '../configurator/ShowcasePanel';
import { VehicleStage } from '../configurator/VehicleStage';
import { INITIAL_CONFIGURATION, toggleAccessory, type AccessoryId, type ViewMode } from '../../lib/configurator/configuration';

const menuItems = [
  ['01', 'Discover', '#discover'], ['02', 'Performance', '#performance'],
  ['03', 'Range', '#range'], ['04', 'Design', '#design'], ['05', 'Build yours', '#configure'],
];

function AnimatedWord({ children }: { children: string }) {
  return <span className="word-reveal" aria-label={children}>{children.split('').map((letter, index) => (
    <motion.span aria-hidden="true" initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ delay: 1.15 + index * 0.045, duration: 0.8, ease: [0.16, 1, 0.3, 1] }} key={`${letter}-${index}`}>{letter}</motion.span>
  ))}</span>;
}

export function CinematicHome() {
  const root = useRef<HTMLElement>(null);
  const story = useRef<HTMLElement>(null);
  const range = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [configuration, setConfiguration] = useState(INITIAL_CONFIGURATION);
  const [activeAccessory, setActiveAccessory] = useState<AccessoryId | null>(null);

  const selectAccessory = (id: AccessoryId) => setActiveAccessory((current) => current === id ? null : id);
  const changeViewMode = (viewMode: ViewMode) => {
    setActiveAccessory(null);
    setConfiguration((current) => ({ ...current, viewMode }));
  };
  const changeAccessory = (id: AccessoryId) => setConfiguration((current) => toggleAccessory(current, id));

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lenis = reduced ? null : new Lenis({ duration: 0.6, smoothWheel: true });
    let frame = 0;
    const tick = (time: number) => { lenis?.raf(time); frame = requestAnimationFrame(tick); };
    if (lenis) frame = requestAnimationFrame(tick);

    const context = gsap.context(() => {
      if (reduced) {
        document.querySelectorAll<HTMLElement>('[data-count]').forEach((node) => { node.textContent = node.dataset.count ?? '0'; });
        const rangeNode = range.current?.querySelector('[data-range-count]');
        if (rangeNode) rangeNode.textContent = '520';
        return;
      }
      const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
      intro.to('.load-curtain', { autoAlpha: 0, duration: 0.3, delay: 0.1 })
        .fromTo('.intro-line', { scaleX: 0 }, { scaleX: 1, duration: 0.7 }, '<')
        .fromTo('.hero-kicker-inner', { yPercent: 120 }, { yPercent: 0, duration: 0.65 }, '-=.25')
        .fromTo('.hero-media', { autoAlpha: 0, scale: 1.08 }, { autoAlpha: 1, scale: 1, duration: 1.4 }, '-=.2')
        .fromTo('.hero-outline', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.7 }, '-=.6')
        .fromTo('.headlight', { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, stagger: 0.08, duration: 0.55 }, '-=.25')
        .fromTo('.hero-stat', { y: 20, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: 0.1, duration: 0.6 }, '-=.2')
        .fromTo('.scroll-pulse', { scaleY: 0 }, { scaleY: 1, duration: 0.5 }, '-=.2');

      document.querySelectorAll<HTMLElement>('[data-count]').forEach((node) => {
        const target = Number(node.dataset.count);
        const value = { current: 0 };
        gsap.to(value, { current: target, duration: 1.2, delay: 2.05, ease: 'power2.out', onUpdate: () => { node.textContent = target % 1 ? value.current.toFixed(1) : Math.round(value.current).toString(); } });
      });

      const move = (event: PointerEvent) => {
        const x = event.clientX / window.innerWidth - 0.5;
        const y = event.clientY / window.innerHeight - 0.5;
        gsap.to('.hero-media', { x: x * -24, y: y * -14, duration: 1.2, ease: 'power2.out' });
        gsap.to('.hero-title-stack', { x: x * 7, y: y * 4, duration: 1.4, ease: 'power2.out' });
        gsap.to('.hero-glow', { x: x * 11, y: y * 7, duration: 1.6, ease: 'power2.out' });
      };
      window.addEventListener('pointermove', move, { passive: true });

      gsap.timeline({ scrollTrigger: { trigger: story.current, start: 'top top', end: 'bottom bottom', scrub: 0.6 } })
        .to('.story-car', { scale: 1.22, xPercent: -8, yPercent: 2, duration: 1 })
        .to('.story-scene-1', { autoAlpha: 0, y: -60, duration: 0.5 }, '<')
        .to('.story-scene-2', { autoAlpha: 1, y: 0, duration: 0.5 }, '<+.5')
        .to('.story-car', { scale: 1.62, xPercent: -28, duration: 1 })
        .to('.story-scene-2', { autoAlpha: 0, y: -60, duration: 0.45 }, '<')
        .to('.story-scene-3', { autoAlpha: 1, y: 0, duration: 0.45 }, '<+.45')
        .to('.story-car', { scale: 2.05, xPercent: 23, yPercent: 8, duration: 1 })
        .to('.story-scene-3', { autoAlpha: 0, y: -60, duration: 0.45 }, '<')
        .to('.story-scene-4', { autoAlpha: 1, y: 0, duration: 0.45 }, '<+.45');

      const rangeValue = { current: 0 };
      gsap.to(rangeValue, { current: 520, ease: 'none', scrollTrigger: { trigger: range.current, start: 'top 70%', end: 'bottom 45%', scrub: 0.6 }, onUpdate: () => {
        const node = range.current?.querySelector('[data-range-count]');
        if (node) node.textContent = Math.round(rangeValue.current).toString();
      } });
      gsap.to('.orbit-ring', { animationDuration: '5s', scrollTrigger: { trigger: range.current, start: 'top 75%', end: 'bottom 30%', scrub: 0.6 } });
      gsap.utils.toArray<HTMLElement>('.reveal-block').forEach((block) => gsap.from(block, { y: 70, autoAlpha: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: block, start: 'top 82%' } }));
      return () => window.removeEventListener('pointermove', move);
    }, root);

    return () => { cancelAnimationFrame(frame); lenis?.destroy(); context.revert(); };
  }, []);


  return <main className="site-shell" ref={root}>
    <div className="load-curtain" aria-hidden="true" />
    <header className="topbar"><a className="brand" href="#top" aria-label="Velocity home"><span className="brand-mark">V</span><span>VELOCITY</span></a><nav className="desktop-nav" aria-label="Primary navigation"><a href="#discover">Discover</a><a href="#performance">Performance</a><a href="#design">Design</a><a href="#configure">Technology</a></nav><button className="menu-button" type="button" onClick={() => setMenuOpen(true)}>Menu <span>+</span></button><a className="nav-cta" href="#configure">Build yours <span>↗</span></a></header>

    <AnimatePresence>{menuOpen && <motion.div className="menu-overlay" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}><div className="menu-ghost-car"><Image src="/velocity-one.webp" alt="" fill sizes="100vw" /></div><button className="menu-close" onClick={() => setMenuOpen(false)} type="button">Close <span>×</span></button><nav aria-label="Expanded navigation">{menuItems.map(([number, label, href], index) => <motion.a href={href} key={number} onClick={() => setMenuOpen(false)} initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.25 + index * 0.08 }}><small>{number}</small>{label}<span>↗</span></motion.a>)}</nav></motion.div>}</AnimatePresence>

    <section className="hero" id="top"><div className="hero-glow"/><div className="hero-media"><Image className="hero-car" src="/velocity-one.webp" alt="Velocity One electric grand tourer in a dark studio" fill priority sizes="100vw"/><div className="stage-shade"/><i className="headlight headlight-a"/><i className="headlight headlight-b"/></div><div className="hero-title-stack"><div className="hero-kicker"><span className="hero-kicker-inner"><i className="intro-line"/> Electric, without compromise</span></div><h1><AnimatedWord>Velocity</AnimatedWord></h1><span className="hero-outline">One</span><p>A grand tourer shaped by air, driven by electricity, and engineered for the long way home.</p><div className="hero-actions"><a className="primary-button sweep-button" href="#discover"><span>Discover One</span><i>↓</i></a><a className="line-button" href="#configure">Build yours <i>↗</i><b/></a></div></div><div className="hero-specs"><div className="hero-stat"><strong data-count="503">0</strong><span>HP</span><small>Peak power</small></div><div className="hero-stat"><strong data-count="3.6">0</strong><span>S</span><small>0–100 km/h</small></div><div className="hero-stat"><strong data-count="520">0</strong><span>KM</span><small>Estimated range</small></div></div><div className="scroll-cue"><span>Scroll to explore</span><i className="scroll-pulse"/></div><p className="edition">ONE / 01<br/><span>LAUNCH EDITION</span></p></section>

    <section className="manifesto reveal-block" id="discover"><p className="section-tag">01 — The idea / 2026</p><h2>Not an evolution.<br/><em>A clean sheet.</em></h2><div className="manifesto-foot"><p>We removed every assumption about what a grand tourer should be—and kept only what makes driving matter.</p><span>Born electric</span></div></section>

    <section className="cinematic-story" id="performance" ref={story}><div className="story-sticky"><div className="story-media"><Image className="story-car" src="/velocity-one.webp" alt="Velocity One in a cinematic performance sequence" fill sizes="100vw"/><div className="story-vignette"/></div><div className="story-progress"><span>SCROLL</span><i/></div><div className="story-scene story-scene-1"><small>02 / Performance</small><h2>503 <em>HP</em></h2><p>Instant force. Endless composure.</p></div><div className="story-scene story-scene-2"><small>03 / Aerodynamics</small><h2>Aerodynamic<br/>by nature.</h2><p>Every surface earns its place.</p></div><div className="story-scene story-scene-3"><small>04 / Dual motor</small><h2>760 <em>NM</em></h2><p>Torque delivered with exacting control.</p></div><div className="story-scene story-scene-4"><small>05 / Distance</small><h2>520 <em>KM</em></h2><p>Go further than the horizon.</p></div></div></section>

    <section className="range-section" id="range" ref={range}><div className="range-copy reveal-block"><p className="section-tag">03 — Range</p><h2>Energy,<br/><em>in orbit.</em></h2><p>A structural 105 kWh battery and predictive thermal system work in concert, quietly stretching every charge.</p></div><div className="orbit-system" aria-label="Animated range visualization"><i className="orbit-ring orbit-outer"/><i className="orbit-ring orbit-middle"/><i className="orbit-ring orbit-inner"/><b/><div><strong data-range-count>0</strong><span>KM</span><small>Estimated range</small></div></div></section>

    <section className="design-section" id="design"><div className="design-head reveal-block"><p className="section-tag">04 — Design</p><h2>Presence without<br/><em>excess.</em></h2></div><div className="design-canvas"><Image src="/velocity-one.webp" alt="Velocity One side profile" fill sizes="100vw"/><div className="design-shade"/><p>0.21 <span>CD</span></p></div></section>

    <section className="aero-section"><div className="airflow" aria-hidden="true">{[0,1,2,3,4].map((line) => <i style={{ '--line': line } as CSSProperties} key={line}/>)}</div><div className="aero-copy reveal-block"><p className="section-tag">05 — Aerodynamics</p><h2>Shaped by<br/>the invisible.</h2><p>Active surfaces guide air around the cabin and through the body, balancing efficiency with high-speed stability.</p></div></section>


    <section className="configurator showcase-section" id="configure"><div className="config-head"><div><p className="section-tag">06 — Interactive showcase</p><h2>Velocity One</h2></div><p>DESIGN STUDY<br/><span>ASSET-READY CONFIGURATOR</span></p></div><div className="config-layout"><div className="config-stage"><VehicleStage configuration={configuration} activeAccessory={activeAccessory}/>{configuration.viewMode === 'exterior' && <AccessoryHotspots configuration={configuration} activeAccessory={activeAccessory} onSelect={selectAccessory}/>}</div><ShowcasePanel configuration={configuration} activeAccessory={activeAccessory} onToggleAccessory={changeAccessory} onCloseAccessory={() => setActiveAccessory(null)} onViewModeChange={changeViewMode}/></div></section>
    <section className="final-cta"><p className="section-tag">07 — Your next chapter</p><h2>Move the world<br/><em>your way.</em></h2><a className="line-button final-line" href="#configure">Build yours <i>↗</i><b/></a><p className="availability">Reservations open / Delivery from Q2 2027</p></section>
    <footer><a className="brand" href="#top"><span className="brand-mark">V</span><span>VELOCITY</span></a><p>Designed for motion.<br/>Built for what follows.</p><div><a href="#discover">Model</a><a href="#configure">Technology</a><a href="#configure">Configure</a></div><small>© 2026 Velocity Motors. Concept experience.</small></footer>
  </main>;
}
