# Velocity

Velocity is a cinematic automotive product experience built with Next.js, TypeScript, React, and Tailwind CSS. The current milestone is the static automotive UI foundation and interactive configurator prototype.

## Current status

- Phase 1: concept and design system — complete
- Phase 2: application architecture — baseline complete
- Phase 3: static automotive UI — complete
- Phase 4: motion system — CSS foundation complete; production motion library integration pending
- Phases 5–13 — planned

The configurator currently demonstrates client-side interaction. Persistence, authentication, garage features, 3D models, and AI features are intentionally not connected yet.

## Local development

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env.local` only when a phase needs environment variables.
3. Start the development site with `npm run dev`.
4. Validate changes with `npm run check`.

Never commit `.env.local`, credentials, tokens, service-role keys, or production data.

See [docs/engineering-baseline.md](docs/engineering-baseline.md) for architecture, security requirements, performance budgets, and the delivery roadmap.
