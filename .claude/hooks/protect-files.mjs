import path from "node:path";
import { preToolDecision, readHookInput } from "./lib.mjs";

const input = await readHookInput();
const filePath = input.tool_input?.file_path ?? "";
const normalized = filePath.replaceAll("\\", "/");
const basename = path.basename(normalized);

const protectedFile =
  basename === ".env" ||
  (basename.startsWith(".env.") && basename !== ".env.example") ||
  basename === "CLAUDE.local.md" ||
  normalized.endsWith("/.claude/settings.local.json");

if (protectedFile) {
  console.log(
    JSON.stringify(
      preToolDecision(
        "deny",
        `Protected local or credential file cannot be edited: ${filePath}`,
      ),
    ),
  );
} else {
  console.log(JSON.stringify(preToolDecision("allow", "File is not protected.")));
}
