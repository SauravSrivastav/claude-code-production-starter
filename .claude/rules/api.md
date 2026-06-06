---
paths:
  - "src/server.js"
  - "test/server.test.js"
---

# API Rules

- Keep transport concerns in `src/server.js`.
- Return JSON with an explicit `content-type`.
- Validate untrusted input before passing it to domain logic.
- Do not expose stack traces, environment variables, or internal paths.
- Add request-level tests for every route and error status.
