// Last Slice, One Line — make.fun bounty entry.
//
// Writes the funniest single line in the voice of the last slice of pizza
// left in the box that nobody took, to /output/entry.txt.
//
// Deterministic: no input, no network, no randomness. The line is a
// string constant below, so every run produces byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I've been in this box so long the grease stain underneath me has started filing for custody.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
if (LINE.length < 1 || LINE.length > 140 || LINE.includes("\n")) {
  throw new Error(`entry line must be a single line of 1-140 chars, got ${LINE.length}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
