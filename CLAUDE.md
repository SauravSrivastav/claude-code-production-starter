# Claude Code Production Starter

## Goal

Maintain a minimal Node.js status service that demonstrates a production-minded
Claude Code project configuration. Optimize for correctness, safety, and clear
handoffs.

## Working Agreement

- Inspect existing code and tests before editing.
- Keep changes scoped to the user's request.
- Do not expose, read, or modify secrets.
- Never push, deploy, publish, or release without explicit user approval.
- Do not bypass failing tests or weaken safeguards to make verification pass.
- Add or update tests when behavior changes.
- Prefer standard-library solutions unless a dependency provides clear value.
- Report verification commands and their outcomes.

## Architecture

- `src/status.js`: domain logic for constructing service status.
- `src/server.js`: HTTP boundary and request handling.
- `test/`: Node test-runner coverage.
- `scripts/`: deterministic validation and release helpers.
- `.claude/`: Claude Code automation and project guidance.

See `docs/ARCHITECTURE.md` for boundaries and extension guidance.

## Commands

```bash
npm start          # Run the service on PORT or 3000
npm test           # Run the test suite
npm run lint       # Run repository checks
npm run format     # Validate JSON formatting
npm run verify     # Run the complete production gate
```

## Definition of Done

- Requested behavior is implemented.
- Relevant tests cover success and failure paths.
- `npm run verify` passes.
- No credentials or local-only files are added.
- The final response states what changed and how it was verified.

## Context Map

- API work: read `.claude/rules/api.md`.
- Tests: read `.claude/rules/testing.md`.
- Security-sensitive work: read `.claude/rules/security.md`.
- Release preparation: use `/ship`.
- Code review: delegate to `code-reviewer` or use `/review-change`.
- Failure diagnosis: delegate to `debugger` or use `/debug-failure`.
