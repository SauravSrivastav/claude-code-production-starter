# Architecture

## Runtime Boundary

`src/server.js` owns HTTP concerns. It converts requests into calls to domain
logic and converts results into HTTP responses.

## Domain Boundary

`src/status.js` owns status construction and validation. It has no network,
filesystem, or environment dependencies, making it deterministic and easy to
test.

## Verification Boundary

`npm run verify` is the single production gate. Hooks and skills call this
command instead of duplicating verification logic.

## Claude Code Boundary

- `CLAUDE.md` contains shared facts and stable expectations.
- `.claude/rules/` contains focused, optionally path-scoped guidance.
- `.claude/hooks/` enforces non-negotiable safeguards.
- `.claude/skills/` stores repeatable workflows.
- `.claude/agents/` defines isolated specialists.
- `.claude/settings.json` wires permissions and hooks together.

## Extension Rule

When adding a feature, keep domain behavior independent from delivery
mechanisms. Add tests at the lowest boundary that proves the behavior.
