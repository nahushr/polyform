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
npm run dev:example              # start showcase app (examples/vite-demo)
npm run build --workspace polyform-vite-demo
```

Run `npm run build` after modifying `src/` so `dist/` and declarations stay in sync for downstream consumers (such as symlinked workspace repos).
Do not add or run tests unless the user asks. The current PolyForm pipeline intentionally has no test stage.

## Architecture

- `src/index.ts` — main library entry point
- Subpath exports: `./mui`, `./buttons`, `./primitives`, `./inputs`, `./icons`, `./tables`, `./navigation`, `./style.css`, `./data/font-families.json`
- `src/components/` — component families (`admin-ui`, `buttons`, `carousel`, `chip`, `fonts`, `form`, `form-input`, `material-ui-component-wrappers`, `modal`, `navigation`, `pagination`, `payments`, `showcase`, `tables`, `threadcraft`, `toast`)
- `src/data/` — self-contained local JSON datasets (zero third-party data-package dependencies)
- `src/styles/` — shared SCSS modules
- `src/storefront/`, `src/hooks/`, `src/constants/`, `src/utils/` — helpers and constants
- `examples/vite-demo/src/` — interactive showcase
  - `components/` — standalone demo React components (loaded with `?raw` for the React Code tab)
  - `styles/` — all showcase `.scss`/`.css` files
  - `sections.tsx` — navigation sections and component registry

## Rules & Conventions

1. **Data-agnostic & user-prop driven:** Every library component in `src/components/` MUST be data-agnostic. Never hardcode domain/sample data or duplicate a dataset already shipped in `src/data/` or `src/constants/`. Let field types use their in-house defaults where available (for example `FieldType.Currency` uses the built-in currency dataset). Keep demo-only data strictly in `examples/vite-demo/src/components/`.
2. **Use PolyFormText for all text UI:** Components must use the public `PolyFormText` primitive for headings, labels, helper text, and body copy. Do not use MUI `Typography` directly outside the implementation of `PolyFormText`.
3. **In-house icons and datasets:** Use the package's bundled JSON data and PolyForm components for icons, currencies, countries, and other supplied option sets. Do not add duplicate arrays to demos when the component already provides the data. Prefer `PolyFormIcon` for a named icon from `src/data/icons.json`.
4. **Custom component slots:** The form API must allow consumers to provide their own React components for complete cards, field controls, and layout slots. Preserve typed form context for custom render callbacks; provide `viewContent` when a custom field needs a distinct read-only presentation.
5. **Controlled PolyForm fields:** Every ordinary field config accepted by `PolyForm` MUST require both `value: any` and `onChange(value: any)`. Keep those props explicit for scalar, array, object, file, date, and custom values; do not hide field data in the component. `className` and `style` remain optional. An optional field `component` replaces the default renderer for that field and receives its controlled value, callback, and field state. Keep React Hook Form only as an implementation/context option, never as a way to omit the field's `value` or `onChange` from the public config.
6. **Custom styling on every public component:** Public components must expose `className` and `style` props where they render a DOM root. Composite components should expose named class slots (or equivalent) for their independently styled parts. PolyForm cards, sections, the root, fields, and custom items must forward their `className`/`style` to their rendered containers. Tailwind classes and caller-owned CSS modules are both supported.
7. **Shared component showcase:** Use `PolyFormComponentCard` for component previews and editable React source. Do not create another card, device viewport switcher, or code editor for showcase entries. Pass `title`, `subtitle`, and complete React source; pass `preview` only when a demo needs its existing component instance or data. Use `resolveModule` or `compiler` for host-specific imports. The shared card owns Desktop, Tablet, Mobile, Preview, React Code, Copy, Reset, and Run behavior. Keep custom showcase styles in class/style slots.
8. **Shared navigation:** Apps in the repository family should use the appropriate exported PolyForm navigation component instead of maintaining a parallel navigation implementation.
9. **Reuse existing tabs before adding new ones:** Every new component MUST appear in a showcase tab in `examples/vite-demo/src/sections.tsx`. Before creating a new tab/section, check whether it fits into an existing component or tab; only create a new tab when no existing section is a good fit.
10. **Local datasets only:** Keep JSON datasets inside `src/data/` without adding third-party data or icon dependencies.
11. **Scoped styles:** Prefer CSS/SCSS Modules (`*.module.scss`). Never add un-scoped global selectors targeting `.MuiDialogActions-root` or other shared MUI slots that override button colors. Keep showcase stylesheets in `examples/vite-demo/src/styles/`.
12. **No generated artifacts in git:** `node_modules/`, `dist/`, `lib/`, `lb/`, and `coverage/` are gitignored (`graphify-out/` is tracked intentionally for AI traversal).
13. **Verify before done:** Run `npm run build` (and `npm run build --workspace polyform-vite-demo` when touching `examples/vite-demo/` or `src/` exports). Do not add or run tests unless explicitly requested by the user.

## AI Workflows

- **Standard layout:** `AGENTS.md` (single source of truth) + `.agents/` (`agents/`, `gsd/`, `skills/`, `workflows/`).
- **GSD methodology:** See `.agents/gsd/PROJECT_RULES.md`, `.agents/gsd/GSD-STYLE.md`, `.agents/gsd/`, `.agents/workflows/`, and `.agents/gsd/adapters/`.
- **Caveman (token-saving mode):** See `.agents/skills/caveman/SKILL.md` (invoke `/caveman` when brief output is desired).
- **Graphify:** Generated graph output lives in `graphify-out/` (tracked in git for AI traversal).
