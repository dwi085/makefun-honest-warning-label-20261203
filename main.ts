import { mkdirSync, writeFileSync } from "node:fs";

// The Most Honest Warning Label for Humans.
// One plain line, at most 25 words, written to be printed on the box
// of a human being. Deterministic: the same bytes on every run.
const LABEL =
  "WARNING: Contents require food, sleep, and regular reassurance, and will shut down without warning if denied any of the three.";

const outDir = "/output";

// Gate self-check, straight from RULES.txt: UTF-8 text of 1 to 180
// characters, a single line, at most 25 words, not only whitespace.
const words = LABEL.trim().split(/\s+/);
if (LABEL.length < 1 || LABEL.length > 180) {
  throw new Error(`label is ${LABEL.length} chars, gate allows 1-180`);
}
if (words.length > 25) {
  throw new Error(`label is ${words.length} words, gate allows at most 25`);
}
if (LABEL.includes("\n") || LABEL.trim().length === 0) {
  throw new Error("label must be one non-blank line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LABEL + "\n", "utf8");
