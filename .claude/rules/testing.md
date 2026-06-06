---
paths:
  - "src/**/*.js"
  - "test/**/*.js"
---

# Testing Rules

- Use the built-in Node test runner.
- Test observable behavior, not implementation details.
- Cover success, validation, and relevant failure paths.
- Keep tests deterministic: inject time and avoid external network dependencies.
- Run the narrowest test while iterating, then run `npm run verify`.
