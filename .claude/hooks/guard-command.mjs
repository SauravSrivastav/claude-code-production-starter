import { spawnSync } from "node:child_process";
import { preToolDecision, readHookInput } from "./lib.mjs";

const input = await readHookInput();
const command = input.tool_input?.command ?? "";

const destructivePatterns = [
  /\brm\s+-rf\s+(\/|~|\.\.)/,
  /\bgit\s+reset\s+--hard\b/,
  /\bgit\s+clean\s+-[a-z]*f/i,
  /\bgit\s+push\b.*\s--force(?:-with-lease)?\b/,
  /\bcurl\b.*\|\s*(?:ba)?sh\b/,
];

if (destructivePatterns.some((pattern) => pattern.test(command))) {
  console.log(
    JSON.stringify(
      preToolDecision("deny", "Blocked destructive command. Use a safer explicit workflow."),
    ),
  );
  process.exit(0);
}

const releaseCommand =
  /\bgit\s+push\b|\bnpm\s+publish\b|\bvercel\b.*\s--prod\b|\bdeploy\b/i.test(
    command,
  );

if (!releaseCommand) {
  console.log(JSON.stringify(preToolDecision("allow", "Command passed project guard.")));
  process.exit(0);
}

const verification = spawnSync("npm", ["run", "verify"], {
  cwd: process.env.CLAUDE_PROJECT_DIR ?? process.cwd(),
  encoding: "utf8",
  timeout: 110_000,
});

if (verification.status !== 0) {
  const details = `${verification.stdout ?? ""}\n${verification.stderr ?? ""}`.trim();
  console.log(
    JSON.stringify(
      preToolDecision(
        "deny",
        `Release command blocked because npm run verify failed.\n${details.slice(-3000)}`,
      ),
    ),
  );
} else {
  console.log(
    JSON.stringify(
      preToolDecision(
        "ask",
        "Verification passed. Human confirmation is still required for push or deployment.",
      ),
    ),
  );
}
