# Velocity engineering baseline

This document is normative. A feature is not complete if it violates these security or performance requirements.

## Environment

```text
                ChatGPT
                   │
           ┌───────┴────────┐
           │                │
        Codex             Figma
           │                │
           └──────┬─────────┘
                  │
                GitHub
                  │
                Next.js
                  │
    ┌─────────────┼───────────────┐
    │             │               │
  Motion         GSAP          Three.js
    │             │               │
    └─────────────┴───────────────┘
                  │
        Server Actions / API
                  │
               Supabase
                  │
              PostgreSQL
                  │
                Vercel
```

Figma defines visual intent and component behavior. GitHub is the source of truth for implementation. Next.js owns rendering, server boundaries, API routes, and server actions. Supabase provides managed PostgreSQL, authentication, row-level security, and object storage. Vercel is the target production platform.

## Trust boundaries

```text
Browser (untrusted)
  → validated Server Action or API route
    → authenticated server identity
      → authorization policy
        → Supabase/PostgreSQL with RLS
```

Values from forms, URLs, cookies, local storage, headers, uploaded files, and client state are untrusted. A hidden button or protected route in React is not authorization.

### Environment variables

- `NEXT_PUBLIC_*` may be delivered to every visitor. It must never contain a secret.
- Supabase's publishable/anonymous browser key is public by design; RLS must still protect every table.
- `SUPABASE_SERVICE_ROLE_KEY`, `DATABASE_URL`, provider API secrets, signing keys, and `OPENAI_API_KEY` are server-only deployment secrets.
- Server-only environment access belongs in server modules. Do not import those modules into client components.
- Local secret files remain gitignored. `.env.example` contains names and empty placeholders only.

## Security requirements

Every backend change must satisfy all applicable items:

- Validate request shape, types, ranges, enumerations, and length on the server.
- Normalize and sanitize user-supplied text before storage or rendering.
- Authenticate with secure, HTTP-only, same-site cookies.
- Authorize every operation server-side against the authenticated user and requested resource.
- Enable RLS before exposing a Supabase table; deny by default and add narrow policies.
- Never expose or accept a service-role key in browser code.
- Rate-limit sign-in, upload, configuration save, AI, and account endpoints.
- Validate upload MIME type, extension, file signature, byte size, dimensions, and ownership.
- Generate storage object paths server-side; use short-lived signed URLs for private files.
- Use parameterized queries or the Supabase client; never compose SQL from user input.
- Return safe errors to clients and retain detailed diagnostics only in protected server logs.
- Add audit events for sensitive account, role, billing, storage, and deletion operations.
- Keep framework security checks enabled. A failing check is fixed, not bypassed.

## Performance budgets

Targets are measured on a representative mid-range mobile device and a production build:

- Largest Contentful Paint: at most 2.5 seconds
- Cumulative Layout Shift: at most 0.1
- Interaction to Next Paint: at most 200 ms
- Active animation frame: at most 16.7 ms for a 60 FPS target
- Initial route JavaScript: aim below 200 KB compressed before 3D code
- Hero media: responsive image with declared dimensions and modern compression
- Mobile: no giant autoplay background video

### Motion rules

- Animate `transform` and `opacity`; avoid continuous layout-changing `top`, `left`, width, or height animation.
- Respect `prefers-reduced-motion` and provide a complete non-animated experience.
- Use one scroll coordinator. Do not let Motion, GSAP, and Lenis each own the same value.
- Kill animation timelines and event listeners when components unmount.
- Avoid perpetual animation when content is off-screen or the document is hidden.

### 3D rules

- Load React Three Fiber, Drei, and the vehicle scene through a client-only dynamic import.
- Render the canvas only on routes and breakpoints that need it; provide a static image fallback.
- Compress GLB geometry with Draco or Meshopt and textures with KTX2/Basis.
- Keep the initial vehicle GLB near or below 5 MB compressed; split optional interiors and variants.
- Cap texture resolution by display need and device class. Avoid unbounded DPR.
- Dispose geometries, materials, textures, controls, and render targets on unmount.
- Pause rendering when the canvas is off-screen where interaction does not require a continuous loop.

## Data model baseline

- `users`: profile data linked one-to-one with the authentication identity
- `cars`: curated vehicle catalogue records
- `garage`: user-to-car ownership or saved-car relationship
- `configurations`: user-owned paint, wheel, and interior selections
- `comparisons`: user-owned vehicle pairs

Use UUID primary keys, foreign keys, timestamps, unique constraints where appropriate, and RLS based on `auth.uid()`. Prices use integer minor units or a fixed-precision numeric type, never floating point.

## Delivery phases

1. Concept and design system — palette, typography, spacing, responsive principles.
2. Next.js architecture — route boundaries, server/client ownership, types, data contracts.
3. Static automotive UI — accessible responsive layouts and optimized imagery.
4. Motion system — shared primitives, reduced-motion behavior, frame-budget profiling.
5. 3D vehicle viewer — lazy scene, compressed model pipeline, static fallback.
6. Database — migrations, constraints, seed data, RLS tests.
7. Authentication — secure sessions, callback flow, account lifecycle.
8. Garage and configurator — ownership checks and durable configuration saves.
9. Advanced animations — progressive enhancement after profiling.
10. Testing and deployment — unit, integration, accessibility, E2E, production checks.
11. AI vehicle assistant — server-only OpenAI calls, moderation, quotas, streaming.
12. Recommendation engine — explainable ranking and consent-aware telemetry.
13. Voice interaction — explicit microphone consent, visible state, transcript controls.

Each phase must pass lint, type/build validation, accessibility checks, relevant security tests, and its performance budget before the next phase expands the system.
