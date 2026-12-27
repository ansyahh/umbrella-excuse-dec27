// The umbrella's defence, in the one sentence the bounty allows.
//
// Voice notes while drafting: the excuse has to sound almost reasonable
// for half a second. A generic "the wind was strong" is not an excuse,
// it is weather reporting. What makes it shameless is the umbrella
// presenting its own cheapness and neglect as a contract the owner
// signed: four dollars, a bent rib ignored for years, then one gust
// taken broadside. The owner is the one who broke the terms.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I survived a hundred drizzles on a $4 frame and a rib you bent in 2024, so when you finally took me broadside into a real storm, folding over your good shoes was not betrayal, it was retirement.";

const MAX_CHARS = 200;

function assertOneSentence(text: string): void {
  if (text.trim().length === 0) throw new Error("excuse is empty");
  if (text.length > MAX_CHARS) {
    throw new Error(`excuse is ${text.length} chars, limit is ${MAX_CHARS}`);
  }
  if (/[\r\n]/.test(text)) throw new Error("excuse must be a single line");
  if (text !== text.trim()) throw new Error("excuse must not have edge spaces");
  if (/\s{2,}/.test(text)) throw new Error("excuse must use single spaces");
  const terminators = text.match(/[.!?]+(?=\s|$)/g) ?? [];
  if (terminators.length !== 1 || !text.endsWith(".")) {
    throw new Error("excuse must be exactly one sentence ending in a period");
  }
}

function main(): void {
  assertOneSentence(EXCUSE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
}

main();
