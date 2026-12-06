import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Reads entry.txt (the formula, authored in this repo) and writes it to
// /output/entry.txt, validating the kit gate: UTF-8 text of 1-1000 chars.
const dir = dirname(fileURLToPath(import.meta.url));
const text = readFileSync(join(dir, "entry.txt"), "utf-8").trim();
const chars = [...text].length;

if (chars < 1 || chars > 1000) {
  console.error(`GATE FAIL: entry is ${chars} characters (must be 1-1000)`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf-8");

console.log(text);
console.log(`\nCharacters: ${chars}`);
console.log("Wrote /output/entry.txt — gate OK (1-1000 chars).");
