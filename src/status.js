export function createStatus(now = new Date()) {
  if (!(now instanceof Date) || Number.isNaN(now.getTime())) {
    throw new TypeError("now must be a valid Date");
  }

  return {
    service: "claude-code-production-starter",
    status: "ok",
    timestamp: now.toISOString(),
  };
}
