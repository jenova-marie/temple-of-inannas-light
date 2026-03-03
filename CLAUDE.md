# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
pnpm dev        # start Vite dev server (localhost:5173)
pnpm build      # TypeScript compile + Vite production build → dist/
pnpm preview    # serve the dist/ build locally
```

There is no test suite configured. The CI action supports `pnpm test` / `pnpm test:coverage` but neither script is defined in `package.json` yet.

## Architecture

**Inanna** is a single-page React 19 + TypeScript app (Vite) — a devotional web presence for the Temple of Inanna's Light.

### Startup sequence

`App.tsx` orchestrates a timed entry experience:

1. **Splash screen** (`src/splash.png`) — full-screen for 2.8 s
2. **Stellar transition overlay** (`StellarTransition`) — animates the Inanna eight-pointed star and a white corona blaze simultaneously as the splash fades
3. **Main app shell** — tab bar + scrollable content area, always rendered underneath so it is visible the moment the overlay clears (~5.9 s total)

### Tab views (all fully self-contained)

| Tab | File | Content |
|---|---|---|
| Sanctuary | `src/Sanctuary.tsx` | Daily devotional flame, liturgical month calendar, hymn excerpts, lunar cycle awareness |
| The Library | `src/Library.tsx` | Categorized catalogue of Sumerian/Akkadian primary texts (hymns, descent myth, love poetry, lamentations) |
| The Calendar | `src/Calendar.tsx` | 12-month Babylonian liturgical calendar with festivals, practices, and myth cycles |
| The Gate | `src/Gate.tsx` | Community onboarding page — Seven Vestments accordion, Discord invite CTA (URL currently commented out) |

### Styling conventions

- **Global shell** styled with CSS classes in `App.css` (`.app`, `.tabs`, `.tab-panel`, `.splash`)
- **All component-level styling uses inline `style` objects** — no CSS modules or Tailwind
- **Design language**: dark backgrounds (`#0d0a14`, `#060810`), gold accent `#C9A84C`, warm cream text `#F5E6C8`
- **Font**: Cormorant Garamond loaded via Google Fonts `@import` inside `<style>` tags in component JSX

### Data model

All sacred data is defined as module-level `const` arrays within each component file — there is no external API, state management library, or data fetching. Content lives inline.

## Deployment

The CI pipeline (`.forgejo/workflows/make.yml`) runs on every push except to the `root` branch:

1. Checks whether source files listed in `.check-build-changes` actually changed (skips build if not)
2. Builds the Node.js app with pnpm via `.forgejo/actions/build-nodejs`
3. Builds and pushes a multi-stage Docker image to AWS ECR (nginx:alpine serving `dist/`)
4. Rsyncs `opt/` deployment files to the server
5. Fires a webhook to trigger container redeployment

The `opt/compose.yml` service is named `opensim` (uses `$DOCKER_IMAGE` env var); the `opt/dcu.json` and `opt/StandaloneCommon.ini` are deployment configuration files consumed by the deployment webhook system.

Private npm packages are resolved via `git.rso` Forgejo registries (configured by `FORGEJO_AUTH_TOKEN` secret at build time — not needed for local dev with public dependencies only).
