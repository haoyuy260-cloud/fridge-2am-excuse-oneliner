import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "I moved your snacks; 2 a.m. you has a record and no alibi.";

if (entry.length > 100) {
  throw new Error(`entry too long: ${entry.length}`);
}
if (entry.includes("\n")) {
  throw new Error("entry must be a single line");
}
const words = entry.trim().split(/\s+/).filter(Boolean);
if (words.length >= 15) {
  throw new Error(`entry must be fewer than 15 words: ${words.length}`);
}
if (entry.trim() !== entry || entry.length === 0) {
  throw new Error("entry must be non-empty without surrounding whitespace");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, { mode: 0o644 });
console.log(entry);
