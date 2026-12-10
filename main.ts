// u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29
// make.fun entry (program/v1, Node 22).
// The program writes exactly one text — one funny line about the moment a phone dies at 1% battery — to
// /output/entry.txt (gate: UTF-8 text, 1 to 140 characters, not only white space).
// Deterministic: no network, no clock, no randomness, no dependencies.
// The text is a fixed string, so every run writes identical bytes.
// The kicker lands in the final clause ("now they think I'm dead"): the cut-off text reads as dying words, so the phone dying mid-sentence is what makes the group chat believe it.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "My phone died at 1% mid-text, so my last words to my group chat were 'guys I think I'm' — and now they think I'm dead.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Clear only the contents of the output dir, never the dir itself.
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
