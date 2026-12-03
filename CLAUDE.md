# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
pnpm start              # Dev server
pnpm build              # Production build (SSR)
pnpm serve:ssr:sitio-web # Serve the SSR build locally
pnpm test               # Run unit tests (Vitest via `ng test`)
pnpm test:watch         # Tests in watch mode
pnpm lint               # ESLint (TS + HTML)
```

To run a single test file: `pnpm test -- --reporter=verbose src/app/path/to/file.spec.ts`

Use **pnpm exclusively** (enforced via `packageManager` in `package.json`). Pre-commit hooks (Husky + lint-staged) auto-fix lint and formatting on staged files.

## AGENTS.md is authoritative

[AGENTS.md](./AGENTS.md) defines binding project conventions. Read it before non-trivial changes. Do **not** edit it unless the user explicitly asks. Two rules from it worth highlighting here because they affect tool use:

- **Never run `git commit` without explicit user authorization.**
- Gitflow: `develop` is the integration branch. Feature branches come from `develop` (not `main`); PRs target `develop`. `main` is production and auto-deploys.

## Architecture

Angular 21 SSR site for a fish distribution company. Stack: Angular zoneless, Tailwind CSS v4, Firebase, Express/Node SSR, Vitest.

### Feature structure

```text
src/app/
├── core/           # Singleton services (SEO, WhatsApp, Navigation), global error handler, models, app config
├── features/
│   ├── landing/    # Home page — hero, products, services, FAQ, map, testimonials, trust-bar, cta-final
│   └── info/       # Dynamic pages served by slug (/info/:slug)
└── shared/         # Layout, header, navbar, footer, brand, floating-whatsapp, icons, directives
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
- Push to `main` auto-deploys SSR build to Firebase Hosting via GitHub Actions

### SEO

`SeoService` (in `core/services/`) updates page title, meta tags, canonical URL, and JSON-LD structured data (LocalBusiness schema) reactively per route. Every page-level component is expected to update SEO on activation.

### Coding conventions (see AGENTS.md for the full list)

- Standalone components (default; no explicit `standalone: true`) with `OnPush` change detection
- **Control flow syntax only**: `@if` / `@for` / `@switch` — no `*ngIf` / `*ngFor` / `*ngSwitch`
- **Signals-first**: `input()` / `output()` functions, not `@Input` / `@Output` decorators; `inject()` instead of constructor injection
- No `@HostBinding` / `@HostListener` — use the `host: {}` object in the `@Component` decorator
- **Tailwind only** for styling; no `ngClass` / `ngStyle` (use `[class.x]` / `[style.color]`)
- `NgOptimizedImage` for static images
- Strict TypeScript; no `any` (use `unknown`); strict Angular templates enforced
- Prettier: 100-char line width, single quotes
- Icons are SVG paths registered in `shared/icons/icon-paths.ts` and rendered via `SvgIconComponent`
