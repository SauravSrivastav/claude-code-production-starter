---
name: review-change
description: Review the current uncommitted change for defects, regressions, security issues, and missing tests.
allowed-tools: Read Glob Grep Bash(git status) Bash(git diff *)
---

Review the current change as a senior engineer.

1. Read the complete diff and surrounding implementation.
2. Prioritize behavioral defects, regressions, security risks, and missing tests.
3. Verify every finding against the code.
4. Lead with findings ordered by severity and include file references.
5. State clearly when no issues are found.
6. End with remaining test gaps or residual risk.

Do not edit files during this workflow.
