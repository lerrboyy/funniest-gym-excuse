// The Funniest Gym Excuse — make.fun bounty
// u-ronigrv-the-funniest-gym-excuse-59c7324c
//
// Writes the entry line to /output/entry.txt (or $OUTPUT_DIR/entry.txt).
// The line is the product: one excuse for skipping the gym today, judged
// head to head by the house judge. The file must be UTF-8, 1-200 chars,
// a single line, no trailing newline.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line. Three concrete purchases stack up as the preparation for
// going to the gym, then the payoff reframes the spending itself as the
// workout: the bank account has decided the exercise already happened.
const ENTRY_LINE =
  "I bought a gym membership, a water bottle, and new trainers, and my bank account says I've already exercised enough this month.";

// Fail fast on the gate before touching disk: the sealed scorer only judges
// UTF-8 text of 1-200 characters that is not only whitespace, on one line.
if (
  ENTRY_LINE.length < 1 ||
  ENTRY_LINE.length > 200 ||
  ENTRY_LINE.trim().length === 0 ||
  ENTRY_LINE.includes("\n")
) {
  console.error(
    `Entry line fails the gate: ${ENTRY_LINE.length} chars, ` +
      `whitespace-only=${ENTRY_LINE.trim().length === 0}, ` +
      `multiline=${ENTRY_LINE.includes("\n")}`,
  );
  process.exit(1);
}

const outputDir = process.env.OUTPUT_DIR?.trim() || "/output";

// Create the output directory (recursive). Never remove it: on the grader
// it is a mount point, so only its contents are ever touched.
mkdirSync(outputDir, { recursive: true });

const outPath = join(outputDir, "entry.txt");
writeFileSync(outPath, ENTRY_LINE, "utf8");

// Verify what actually landed on disk is byte-exact to the line.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY_LINE) {
  console.error("entry.txt on disk does not match the entry line");
  process.exit(1);
}
console.log(`Wrote ${outPath} (${ENTRY_LINE.length} chars)`);
