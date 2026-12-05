import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The pettiest line, drafted and mock-judged in this session:
// a streak app wiping 214 days of effort over a three-minute miss —
// two exact clock times carry the whole joke, and the closing
// ("instead of 11:59 PM") is where the pettiness lands.
const LINE =
  "My streak app erased 214 days because I opened it at 12:02 AM instead of 11:59 PM.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate guard: the kit only judges entry.txt of 1-140 UTF-8 chars,
// one line, non-blank. Refuse loudly here rather than shipping a
// file the sealed scorer would reject.
if (LINE.length < 1 || LINE.length > 140) {
  console.error(`line is ${LINE.length} chars, must be 1-140`);
  process.exit(1);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  console.error("line must be a single line");
  process.exit(1);
}
if (LINE !== LINE.trim()) {
  console.error("line has leading or trailing whitespace");
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length}-char line to ${join(outputDir, "entry.txt")}`);
