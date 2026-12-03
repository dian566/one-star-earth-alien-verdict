// One-Star Earth: An Alien's Verdict
// make.fun bounty: u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1
// Writes a single short text — a one-star review of planet Earth as filed
// by a disappointed alien tourist — to /output/entry.txt.
// Gate: /output/entry.txt must be UTF-8 text of 1-250 characters, not only
// whitespace, and no more than two sentences.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final review: sharper grievance — the hotel charged EXTRA for the
// humming minibar, on top of the dinosaur-juice transport and the
// rectangle-staring queues. One specific complaint, then the verdict.
const ENTRY =
  "One star. The 'public transport' runs on exploding dinosaur juice, the locals queue for hours to stare at glowing rectangles, and my hotel charged extra for a minibar that hummed all night like a dying engine.";

function main(): void {
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  const outPath = join(outDir, "entry.txt");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(outPath, ENTRY, "utf8");
  console.log(`Wrote ${ENTRY.length} characters to ${outPath}`);
}

main();
