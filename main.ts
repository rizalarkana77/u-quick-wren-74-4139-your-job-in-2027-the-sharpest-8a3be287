// Entry for make.fun "Your Job in 2027: The Sharpest Line"
// (u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287).
// Writes one line — a prediction about what AI does to code reviewers by
// 2027 — to $MAKEFUN_OUTPUT_DIR/entry.txt. Node standard library only,
// fully deterministic.
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "By 2027 a code reviewer's job is typing LGTM under AI code they never read, then writing the postmortem when it takes prod down at 3am.";

// Gate rule: the entry must be UTF-8 text of 1–140 characters, not only
// white space, and the judge brief wants exactly one sentence.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  console.error(`invalid entry: ${LINE.length} chars, must be 1-140 non-whitespace characters`);
  process.exit(1);
}
if (LINE.includes("\n")) {
  console.error("invalid entry: must be a single line");
  process.exit(1);
}
// One sentence only: the line must end with a single full stop and carry
// no other sentence-ending punctuation before it.
if (!LINE.endsWith(".") || /[.!?]./.test(LINE.slice(0, -1))) {
  console.error("invalid entry: must be exactly one sentence");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
const sha256 = createHash("sha256").update(LINE, "utf8").digest("hex");
console.log(`wrote ${outPath} (${LINE.length} chars) sha256=${sha256}`);

// Read-back verification: the file on disk must be byte-identical to LINE.
const readBack = readFileSync(outPath, "utf8");
if (readBack !== LINE) {
  console.error(`verification failed: ${outPath} does not match the expected line`);
  process.exit(1);
}
const readBackSha = createHash("sha256").update(readBack, "utf8").digest("hex");
if (readBackSha !== sha256) {
  console.error(`verification failed: read-back sha256 ${readBackSha} != ${sha256}`);
  process.exit(1);
}
console.log(`verified ${outPath}: read-back matches, sha256=${readBackSha}`);
