import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Eleven days. The fern across the hall gets watered twice a week, and I heard her say she pities me. I've started a list.";

if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`line length ${LINE.length} is outside 1..140`);
}
if (/[\r\n]/.test(LINE)) {
  throw new Error("line must be a single line");
}

const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
const file = join(dir, "entry.txt");
writeFileSync(file, LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${file}`);
