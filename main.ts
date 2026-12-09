// Prediction: Solana's Lowest Price in the Next 24 Hours, a make.fun bounty entry.

// Writes exactly one line (176 chars) to /output/entry.txt.

// Node 22, no network, deterministic: the same line every run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

import { join } from "node:path";

const LINE =
  "$57.92: Dec 8 low $58.68 minus 0.382 times the $1.99 Dec 8 range, after Dec 7 held $58.94 and Dec 6 bounced at $56.49 on $2.53B volume, so the dip stops just above that bounce.";

// The gate only accepts 1 to 180 non-blank characters, so refuse to write a
// line that could never pass instead of silently submitting a bad entry.
// The cap lives in one named constant so a future bounty with a different
// cap changes one line instead of two.

const MAX_CHARS = 180;

if (LINE.length < 1 || LINE.length > MAX_CHARS || LINE.trim().length === 0) {
  throw new Error(
    `entry line must be 1-${MAX_CHARS} non-blank characters, got ${LINE.length}`,
  );
}

// Optional first argument overrides the output directory (used for local
// verification runs); the grader runs with no arguments, so it writes to /output.

const outDir = process.argv[2] ?? "/output";

mkdirSync(outDir, { recursive: true });

writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

// Read the file back and make sure what landed on disk is exactly the line:
// a partial write should fail the run, not ship a truncated entry.

const written = readFileSync(join(outDir, "entry.txt"), "utf8");

if (written !== LINE) {
  throw new Error("entry.txt does not match the entry line");
}
