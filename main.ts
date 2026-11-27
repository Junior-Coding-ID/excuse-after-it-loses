import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I lost the bounty because I read 'Are you sure?' as a request for more confidence, not more checking.";

const outDir =
  process.env.OUTPUT_DIR ||
  process.env.MAKEFUN_OUTPUT_DIR ||
  "output";
if (!outDir.trim()) {
  throw new Error("OUTPUT_DIR must not be empty");
}

mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

if (ENTRY.length !== 101) {
  throw new Error(`entry must be 101 chars, got ${ENTRY.length}`);
}

const back = readFileSync(outPath, "utf8");
if (back !== ENTRY) {
  throw new Error(
    `entry.txt mismatch: expected ${ENTRY.length} chars, got ${back.length}`,
  );
}
if (back.endsWith("\n")) {
  throw new Error("entry.txt must not end with a trailing newline");
}

console.log(`Wrote ${outPath} (${ENTRY.length} chars, no trailing newline).`);
