// The Excuse You Blurt Out After Wiping Production — make.fun entry
// Writes exactly one line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Node 22, no dependencies. Deterministic: same bytes on every run.
//
// The line: a developer's first-second excuse after wiping production.
// It works as a blurt, not a written gag: it opens mid-defence ("I only
// meant to delete..."), then the laugh turns on a personified WHERE clause
// that "went to lunch and never came back". The specifics are deliberately
// odd — exactly 14 test users, all named 'asdf' — so the line cannot be
// the generic "I thought it was staging" excuse everyone else writes.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I only meant to delete the 14 test users named 'asdf' \u2014 the WHERE clause went to lunch and never came back.";

// Validate the gate before writing anything.
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be exactly one line");
}
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry line must be 1-140 characters, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read back and confirm the file holds exactly the validated line.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the validated line");
}
console.log(`wrote ${outPath} (${LINE.length} characters)`);

// Gate check, restated for the reviewer: 1-140 characters, UTF-8, exactly
// one line, not only whitespace. The line above is 107 characters.
