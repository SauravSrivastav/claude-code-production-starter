---
description: Show a concise project health and working-tree report.
allowed-tools: Bash(git status) Bash(git log *) Bash(npm run verify)
---

Generate a concise project status report.

Current status:
!`git status --short`

Recent commits:
!`git log --oneline -3`

Run `npm run verify`, then report branch health, uncommitted changes, and the
verification result. Do not edit files.
