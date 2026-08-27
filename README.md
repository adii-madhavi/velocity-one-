# Velocity One

A cinematic electric automotive experience built around premium editorial motion and interactive 3D vehicle presentation.

[View the live experience](https://velocity-indol.vercel.app) · [Engineering baseline](docs/engineering-baseline.md)

## Experience

- Cinematic homepage with layered typography, parallax, counters, and scroll-driven storytelling
- Interactive exterior and interior GLB viewers with constrained drag controls
- Lazy-loaded 3D assets, responsive camera framing, studio lighting, and reduced-motion support
- Configurator architecture for paint, interior, accessories, pricing, and future model upgrades
- Responsive premium dark-and-cream editorial design

The current GLB assets are used as showcase models. Paint and accessory controls remain disabled where the models do not expose independently addressable materials or meshes; the interface does not fake unsupported 3D changes.

## Stack

| Area | Technology |
| --- | --- |
| Application | Next.js, React, TypeScript |
| Styling | Tailwind CSS |
| Motion | Motion, GSAP, Lenis |
| 3D | Three.js, React Three Fiber, Drei |
| Deployment | Vercel |

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Validate a change before committing:

```bash
npm run check
```

## Project structure

```text
app/                     Page, global styles, and cinematic styling
components/home/         Homepage experience
components/configurator/ 3D viewer and configurator UI
lib/configurator/        Configuration state and vehicle data
public/models/           Exterior and interior GLB assets
docs/                    Architecture and engineering guidance
```

## Status

The concept, application architecture, static automotive UI, motion system, and 3D showcase viewer are implemented. Database, authentication, saved garage configurations, AI assistance, recommendations, and voice interaction remain future phases.

Security and performance requirements are documented in [docs/engineering-baseline.md](docs/engineering-baseline.md). Never commit credentials, tokens, service-role keys, `.env.local`, or production data.
