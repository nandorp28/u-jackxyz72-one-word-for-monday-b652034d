import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "Mondawn";

if (WORD.length < 1 || WORD.length > 20) {
  throw new Error("entry must be 1 to 20 characters");
}
if (/\s/.test(WORD)) {
  throw new Error("entry must be a single word with no spaces");
}
if (!/^[A-Za-z]+$/.test(WORD)) {
  throw new Error("entry must contain letters only");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), WORD, "utf8");
