# AGENTS.md — `@simplishelf/polyform`

Canonical instructions for AI coding agents (OpenAI Codex, Claude Code, Gemini, Cursor, Antigravity) working in **PolyForm**.

## Overview

**PolyForm** (`@simplishelf/polyform`) is a data-agnostic, config-driven React component library and dataset package built with TypeScript, Vite, Sass Modules, React Hook Form, and MUI v5 peer dependencies.

- **Package:** `@simplishelf/polyform` (ESM, Vite library build + `tsc -p tsconfig.build.json`)
- **Showcase app:** `examples/vite-demo` (`polyform-vite-demo`, workspace)
- **Theme palette:** Emerald (`#087d70` primary, `#066a60` hover, `#eef8f3` soft bg, `#c6e2d5` border, `#dce9df` divider, `#173e2c` dark ink)

## Commands

```bash
npm run build                    # vite build && tsc -p tsconfig.build.json
npm test                         # vitest run
npm run test:coverage            # vitest run --coverage
npm run dev:example              # start showcase app (examples/vite-demo)
npm run build --workspace polyform-vite-demo
```

Run `npm run build` after modifying `src/` so `dist/` and declarations stay in sync for downstream consumers (such as symlinked workspace repos).

## Architecture

- `src/index.ts` — main library entry point
- Subpath exports: `./mui`, `./buttons`, `./primitives`, `./inputs`, `./icons`, `./tables`, `./navigation`, `./style.css`, `./data/font-families.json`
- `src/components/` — component families (`admin-ui`, `buttons`, `carousel`, `chip`, `fonts`, `form`, `form-input`, `material-ui-component-wrappers`, `modal`, `navigation`, `pagination`, `payments`, `tables`, `threadcraft`, `toast`)
- `src/data/` — self-contained local JSON datasets (zero third-party data-package dependencies)
- `src/styles/` — shared SCSS modules
- `src/storefront/`, `src/hooks/`, `src/constants/`, `src/utils/` — helpers and constants
- `examples/vite-demo/src/` — interactive showcase
  - `components/` — standalone demo React components (loaded with `?raw` for the React Code tab)
  - `styles/` — all showcase `.scss`/`.css` files
  - `sections.tsx` — navigation sections and component registry

## Rules & Conventions

1. **Data-agnostic & user-prop driven:** Every library component in `src/components/` MUST be data-agnostic. Never hardcode domain/sample data, default business options, or static lists inside library components — everything must be passed in via user props. Sample/demo data lives strictly in `examples/vite-demo/src/components/`.
2. **React Code = Preview (single source of truth):** Every showcase component's **React Code** tab MUST display the exact code that gets rendered in the **Preview** tab. Author each demo as a standalone file in `examples/vite-demo/src/components/*.tsx` and load its source with `?raw` import so the two can never drift.
3. **Reuse existing tabs before adding new ones:** Every new component MUST appear in a showcase tab in `examples/vite-demo/src/sections.tsx`. Before creating a new tab/section, check whether it fits into an existing component or tab; only create a new tab when no existing section is a good fit.
4. **Local datasets only:** Keep JSON datasets inside `src/data/` without adding third-party data or icon dependencies.
5. **Scoped styles:** Prefer CSS/SCSS Modules (`*.module.scss`). Never add un-scoped global selectors targeting `.MuiDialogActions-root` or other shared MUI slots that override button colors. Keep showcase stylesheets in `examples/vite-demo/src/styles/`.
6. **No generated artifacts in git:** `node_modules/`, `dist/`, `lib/`, `lb/`, and `coverage/` are gitignored (`graphify-out/` is tracked intentionally for AI traversal).
7. **Verify before done:** Run `npm run build` (and `npm run build --workspace polyform-vite-demo` when touching `examples/vite-demo/` or `src/` exports).

## AI Workflows

- **Standard layout:** `AGENTS.md` (single source of truth) + `.agents/` (`agents/`, `gsd/`, `skills/`, `workflows/`).
- **GSD methodology:** See `.agents/gsd/PROJECT_RULES.md`, `.agents/gsd/GSD-STYLE.md`, `.agents/gsd/`, `.agents/workflows/`, and `.agents/gsd/adapters/`.
- **Caveman (token-saving mode):** See `.agents/skills/caveman/SKILL.md` (invoke `/caveman` when brief output is desired).
- **Graphify:** Generated graph output lives in `graphify-out/` (tracked in git for AI traversal).
