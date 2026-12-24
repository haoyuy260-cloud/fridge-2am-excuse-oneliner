import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE =
  "I moved your snacks; 2 a.m. you has a record and no alibi.";

const MAX_CHARS = 100;
const MAX_WORDS = 14;

function countWords(line: string): number {
  return line.trim().split(/\s+/).filter(Boolean).length;
}

function validate(line: string): void {
  if (line.length === 0) {
    throw new Error("Entry line must not be empty.");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(
      `Entry line is ${line.length} characters; limit is ${MAX_CHARS}.`,
    );
  }
  const words = countWords(line);
  if (words > MAX_WORDS) {
    throw new Error(`Entry line has ${words} words; limit is ${MAX_WORDS}.`);
  }
  if (line.includes("\n")) {
    throw new Error("Entry must be a single line.");
  }
}

function main(): void {
  validate(ENTRY_LINE);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });
  const outputPath = join(outputDir, "entry.txt");
  writeFileSync(outputPath, `${ENTRY_LINE}\n`, { mode: 0o644 });
  console.log(ENTRY_LINE);
  console.log(`chars=${ENTRY_LINE.length} words=${countWords(ENTRY_LINE)}`);
}

main();
