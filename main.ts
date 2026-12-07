// One Line, No Mercy: Roast Your Codebase
// Writes exactly one original roast line of a messy codebase to entry.txt.
// Deterministic, standard library only, no network, no clock.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Six files are named final_v2_REAL_ACTUAL.js, and the only thing this repo ever finished was lying about being finished.";

// Gate self-check: 1-180 chars, single line, not only whitespace, no
// control characters other than plain spaces.
if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(`roast line must be 1-180 chars, got ${LINE.length}`);
}
if (LINE.trim().length === 0 || /[\n\r\t\x00-\x1f]/.test(LINE)) {
  throw new Error("roast line must be a single non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
