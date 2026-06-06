import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

const roots = ["src", "test", "scripts", ".claude/hooks"];
const errors = [];

async function filesUnder(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const entryPath = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...(await filesUnder(entryPath)));
    if (entry.isFile()) files.push(entryPath);
  }

  return files;
}

for (const root of roots) {
  for (const file of await filesUnder(root)) {
    if (!/\.(js|mjs)$/.test(file)) continue;
    const content = await readFile(file, "utf8");

    if (content.includes("\t")) errors.push(`${file}: tabs are not allowed`);
    if (content.split("\n").some((line) => line.endsWith(" "))) {
      errors.push(`${file}: trailing whitespace`);
    }
  }
}

if (errors.length > 0) {
  console.error(errors.join("\n"));
  process.exit(1);
}

console.log("Lint checks passed.");
