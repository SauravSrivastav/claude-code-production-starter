---
name: ship
description: Prepare the current change for release by verifying it, reviewing risk, and producing a release summary. Use when the user asks to ship, release, deploy, or prepare a change for delivery.
disable-model-invocation: true
allowed-tools: Bash(git status) Bash(git diff *) Bash(git log *) Bash(npm run verify)
---

Prepare the current change for release without pushing or deploying.

1. Run `git status --short`.
2. Review `git diff --stat` and `git diff`.
3. Run `npm run verify`.
4. Stop immediately if verification fails. Explain the failing gate.
5. Identify behavioral risks, configuration changes, and missing tests.
6. Produce:
   - verification result
   - concise change summary
   - release risks
   - suggested commit message

Never push, deploy, publish, or create a release.
