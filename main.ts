// Your Fridge Light Saw Everything at 3 A.M.
// Slug: u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d
// Gate: entry.txt UTF-8, 1-160 chars, single line.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I'm the 3 A.M. fridge light: I saw you eat the last lasagna corner whispering 'just checking it's safe' — blame your brother at breakfast; I never snitch.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
