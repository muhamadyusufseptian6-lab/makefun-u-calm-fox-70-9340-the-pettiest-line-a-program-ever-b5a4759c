import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryPath = join(outputDir, "entry.txt");

// The winning line, composed in this build session after mock-judging
// three candidates against two top-1 anchors (both orders, margin >= 3).
const EXPECTED =
  "My streak app erased 214 days because I opened it at 12:02 AM instead of 11:59 PM.";

const FORBIDDEN = ["make.fun", "bounty", "entry", "grading", "fee", "workflow"];

let failures = 0;
function check(name, ok, detail = "") {
  console.log(`${ok ? "PASS" : "FAIL"}: ${name}${detail ? ` — ${detail}` : ""}`);
  if (!ok) failures += 1;
}

check("entry.txt exists", existsSync(entryPath), entryPath);
if (!existsSync(entryPath)) {
  console.log(`${failures} failure(s)`);
  process.exit(1);
}

const text = readFileSync(entryPath, "utf8");

check("UTF-8 text, non-blank", text.trim().length > 0);
check("1-140 chars (kit gate)", text.length >= 1 && text.length <= 140, `${text.length} chars`);
check("one line", text.split("\n").length === 1, `${text.split("\n").length} line(s)`);
check("no leading/trailing whitespace", text === text.trim());
check("matches expected line", text === EXPECTED);

const lower = text.toLowerCase();
for (const word of FORBIDDEN) {
  check(`no forbidden word "${word}"`, !lower.includes(word));
}

console.log(failures === 0 ? "ALL TESTS PASSED" : `${failures} failure(s)`);
process.exit(failures === 0 ? 0 : 1);
