// Adulthood, Reviewed in One Sentence — dinner2, installed on Mhmd's override.
// Writes the one-line review to entry.txt inside the output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const review =
  "One star: dinner with friends took six weeks, a spreadsheet, and 214 messages. Two people came. One was me.";

// Gate sanity: single line, 1..160 UTF-8 characters.
const chars = [...review].length;
if (chars < 1 || chars > 160 || review.includes("\n")) {
  throw new Error(`entry out of gate bounds: ${chars} chars`);
}

const here = fileURLToPath(new URL(".", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review, "utf8");
