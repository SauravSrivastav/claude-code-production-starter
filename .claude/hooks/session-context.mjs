import { execFileSync } from "node:child_process";

function git(...args) {
  try {
    return execFileSync("git", args, { encoding: "utf8" }).trim();
  } catch {
    return "unavailable";
  }
}

const branch = git("branch", "--show-current") || "detached";
const status = git("status", "--short") || "clean";
const commits = git("log", "--oneline", "-3");

console.log(`Project session context:
- Branch: ${branch}
- Working tree: ${status}
- Recent commits:
${commits}`);
