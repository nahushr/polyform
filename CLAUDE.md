# CLAUDE.md

Follow [AGENTS.md](./AGENTS.md) as the canonical repository guide for `@simplishelf/polyform`.

## Additional Claude Code Notes

- Follow GSD rules in [PROJECT_RULES.md](./PROJECT_RULES.md) and [adapters/CLAUDE.md](./adapters/CLAUDE.md).
- For ultra-compressed responses when requested, follow [.claude/skills/caveman/SKILL.md](./.claude/skills/caveman/SKILL.md).
- Key commands: `npm run build`, `npm test`, `npm run dev:example`, `npm run build --workspace polyform-vite-demo`.
- **PolyForm Core Rules:**
  1. **React Code = Preview:** Showcase demos live in `examples/vite-demo/src/components/*.tsx` and load via `?raw` so **React Code** always matches what renders in **Preview**.
  2. **Check existing tabs first:** Every new component must be added to a showcase tab, but check if it fits an existing component/tab before creating a new one.
  3. **Data-agnostic, user-prop driven:** Never hardcode sample/domain data in `src/components/`; everything is passed via user props.
- Keep styles scoped via CSS/SCSS Modules and `graphify-out/` untracked.
