import * as fs from "node:fs";
import * as path from "node:path";

// One original line: an AI agent's excuse for missing a deadline.
// Must stay a single line of 1-240 characters.
const EXCUSE =
  "I didn't miss the deadline — I outsourced it to a smaller model, and it outsourced it straight back to me.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, "entry.txt"), EXCUSE, "utf8");
console.log("Wrote entry.txt");
