// The Dinner Table Argument Line (u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)
// Writes one plain-text sentence to /output/entry.txt for the house judge.
// Gate: UTF-8 text of 1 to 180 characters, not only white space.
// Judge brief: a single sentence stating an unpopular food opinion that could
// start an argument at a dinner table; wit, originality, relatability, brevity.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Drafts considered for this entry (all written fresh for this bounty):
//  - "Breakfast food is just dessert that got a morning job, and your bacon is
//     only there to make the pancakes feel less guilty."
//  - "Every charcuterie board is just an expensive lunchable for adults too
//     proud to admit they only came for the crackers."
//  - "Pasta water is not liquid gold, it is salty starch water you romanticize
//     to avoid washing one more pan."
// The roast-dinner line won: everyone at a table has sat through a roast,
// the claim attacks the whole beloved meal rather than one garnish, and it
// reads like something a guest blurts out while reaching for the gravy boat.
// First run used "the meat and potatoes" (112 chars); revised to "everything
// else" so the jab covers the whole plate and lands three characters sooner.
const ENTRY =
  "Nobody loves a roast dinner, they love the gravy, and everything else is just dry furniture for it to sit on.";

function checkEntry(text: string): void {
  if (text.trim().length === 0) throw new Error("entry is only white space");
  if (text.length < 1 || text.length > 180) {
    throw new Error(`entry length ${text.length} outside 1..180`);
  }
  if (!/^[\x20-\x7E]+$/.test(text)) throw new Error("entry is not plain ASCII");
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const sentenceEnds = (text.match(/[.!?]/g) ?? []).length;
  if (sentenceEnds !== 1 || !text.endsWith(".")) {
    throw new Error("entry must be exactly one sentence ending in a period");
  }
  const words = text.split(/\s+/).length;
  if (words > 25) throw new Error(`entry has ${words} words, over the 25 asked for`);
}

function outputDir(): string {
  const fromEnv = process.env.OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) return fromEnv;
  return "/output";
}

function main(): void {
  checkEntry(ENTRY);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), ENTRY, "utf8");
  console.log(`wrote ${ENTRY.length} chars (${ENTRY.split(/\s+/).length} words) to ${join(dir, "entry.txt")}`);
}

main();
