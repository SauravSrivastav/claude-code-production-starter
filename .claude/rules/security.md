# Security Rules

- Never read, print, commit, or modify secrets.
- Treat `.env*`, `CLAUDE.local.md`, and `settings.local.json` as protected.
- Do not execute remote scripts through a shell pipe.
- Do not force-push or run destructive Git cleanup commands.
- Require explicit human confirmation for pushes, deployments, and publishing.
- Do not weaken permissions, hooks, or tests to complete a task.
