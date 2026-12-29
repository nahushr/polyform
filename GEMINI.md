# GEMINI.md

Follow [AGENTS.md](./AGENTS.md) as the canonical repository guide for `@simplishelf/polyform`.

## Gemini / Antigravity Integration

- GSD rules and templates: [PROJECT_RULES.md](./PROJECT_RULES.md), [.gemini/GEMINI.md](./.gemini/GEMINI.md), and [adapters/GEMINI.md](./adapters/GEMINI.md).
- Skills & workflows: `.agents/skills/` (including `caveman`) and `.agent/workflows/`.
- **PolyForm Core Rules:**
  1. **React Code = Preview:** Showcase demos live in `examples/vite-demo/src/components/*.tsx` and use `?raw` imports so **React Code** matches what renders in **Preview**.
  2. **Check existing tabs first:** Every new component must be added to a showcase tab; place it in an existing component/tab when it fits before creating a new tab.
  3. **Data-agnostic, user-prop driven:** Never hardcode sample/domain data in `src/components/`; pass everything via user props.
- Always verify changes with `npm run build` and `npm test` (plus `npm run build --workspace polyform-vite-demo` for showcase changes).
- Never commit `node_modules/`, `dist/`, `lib/`, `lb/`, `coverage/`, or `graphify-out/`.
