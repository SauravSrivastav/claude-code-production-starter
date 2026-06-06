---
name: debug-failure
description: Diagnose a failing test, command, or runtime behavior using evidence and produce a minimal verified fix.
allowed-tools: Read Glob Grep Bash(npm test) Bash(npm run verify) Bash(git diff *)
---

Diagnose the failure from evidence.

1. Reproduce the failure with the narrowest relevant command.
2. Read the failing path and its tests.
3. Form a root-cause hypothesis and verify it.
4. Implement the smallest correct fix only when requested.
5. Re-run the narrow test, then `npm run verify`.
6. Report the root cause, fix, and verification outcome.

Do not weaken tests or safeguards to make the failure disappear.
