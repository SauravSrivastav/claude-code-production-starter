import { spawnSync } from "node:child_process";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { readHookInput } from "./lib.mjs";

const input = await readHookInput();
const filePath = input.tool_input?.file_path;
if (!filePath) process.exit(0);

const extension = path.extname(filePath);

if (extension === ".json") {
  try {
    JSON.parse(await readFile(filePath, "utf8"));
  } catch (error) {
    console.error(`Edited JSON is invalid: ${error.message}`);
    process.exit(1);
  }
}

if (extension === ".js" || extension === ".mjs") {
  const check = spawnSync(process.execPath, ["--check", filePath], {
    encoding: "utf8",
  });

  if (check.status !== 0) {
    console.error(check.stderr);
    process.exit(check.status ?? 1);
  }
}
