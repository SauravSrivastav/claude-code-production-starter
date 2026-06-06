import { readFile } from "node:fs/promises";

const jsonFiles = ["package.json", ".mcp.json", ".claude/settings.json"];
const errors = [];

for (const file of jsonFiles) {
  const content = await readFile(file, "utf8");
  const formatted = `${JSON.stringify(JSON.parse(content), null, 2)}\n`;
  if (content !== formatted) errors.push(`${file} is not canonically formatted`);
}

if (errors.length > 0) {
  console.error(errors.join("\n"));
  process.exit(1);
}

console.log("Formatting checks passed.");
