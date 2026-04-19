# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
pnpm start              # Dev server
pnpm build              # Production build (SSR)
pnpm serve:ssr:sitio-web # Serve the SSR build locally
pnpm test               # Run unit tests (Vitest)
pnpm test:watch         # Tests in watch mode
pnpm lint               # ESLint (TS + HTML)
```

To run a single test file: `pnpm test -- --reporter=verbose src/app/path/to/file.spec.ts`

Pre-commit hooks (Husky + lint-staged) auto-fix lint and formatting on staged files.

## Architecture

Angular 21 SSR site for a fish distribution company. Key stack: Angular zoneless, Tailwind CSS v4, Firebase, Express/Node SSR, Vitest.

### Feature structure

```text
src/app/
├── core/           # Singleton services (SEO, WhatsApp, Navigation), models, app config
├── features/
│   ├── landing/    # Home page — hero, products, services, FAQ, map
│   └── info/       # Dynamic pages served by slug (/info/:slug)
└── shared/         # Layout, header, footer, icons, directives
```

Features are lazy-loaded. Each feature has a `data-access/` folder with a **facade** (signal-based state) and a `data/` file (static data source).

### State management

No NgRx. State uses Angular signals exclusively:

- Facades hold `signal()` stores and expose `computed()` properties
- Components use `ChangeDetectionStrategy.OnPush` + zoneless change detection
- Side effects (e.g., SEO updates on navigation) use `effect()`

### SSR & security

- `server.ts` (Express) handles rendering with Helmet CSP and compression
- CSP nonces are injected per request for inline scripts
- Static assets served with 1-year cache headers

### SEO

`SeoService` updates page title, meta tags, canonical URL, and JSON-LD structured data (LocalBusiness schema) reactively per route.

### Coding conventions

- All components are `standalone: true` with `OnPush` change detection
- Strict TypeScript + strict Angular templates enforced
- Prettier: 100-char line width, single quotes
- Icons are SVG paths registered in `shared/icons/icon-paths.ts` and rendered via `SvgIconComponent`
