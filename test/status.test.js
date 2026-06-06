import assert from "node:assert/strict";
import test from "node:test";
import { createStatus } from "../src/status.js";

test("createStatus returns deterministic service health", () => {
  const status = createStatus(new Date("2026-01-02T03:04:05.000Z"));

  assert.deepEqual(status, {
    service: "claude-code-production-starter",
    status: "ok",
    timestamp: "2026-01-02T03:04:05.000Z",
  });
});

test("createStatus rejects invalid dates", () => {
  assert.throws(() => createStatus(new Date("invalid")), {
    name: "TypeError",
    message: "now must be a valid Date",
  });
});
