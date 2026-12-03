// SPDX-License-Identifier: MIT
// Adulthood, Reviewed in One Sentence — make.fun bounty entry (revision).
// Writes the one-sentence product review of being an adult to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = fileURLToPath(new URL(".", import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(scriptDir, "output");

const reviewParts = [
  "One star:",
  "my bank charged me $35 for having $12,",
  "then emailed me budgeting tips.",
];
const review = reviewParts.join(" ");

// The bounty gate accepts 1-160 UTF-8 characters; refuse to emit anything
// outside that window so a bad edit fails loudly instead of scoring zero.
if (review.trim().length === 0 || review.length > 160) {
  throw new Error(`review length ${review.length} is outside the 1-160 gate`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), review + "\n", "utf8");
console.log(`wrote entry.txt (${review.length} chars) to ${outputDir}`);
