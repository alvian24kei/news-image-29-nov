// The World Today — Sunday, 29 November 2026
// Entry for make.fun's news-image-20261129 bounty.
// The program copies the front-page image this repository holds
// (entry.png, an original illustration drawn for this entry) to
// /output/entry.png. No network, no randomness: every run writes
// the same bytes.
import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

mkdirSync(outDir, { recursive: true });
const src = join(here, "entry.png");
const dst = join(outDir, "entry.png");
copyFileSync(src, dst);

// Verify the copy: same byte count as the source, so a truncated
// write can never pass silently. The copy is byte-for-byte, which
// is also what makes the two grading runs write identical bytes.
const inBytes = statSync(src).size;
const outBytes = statSync(dst).size;
if (inBytes !== outBytes) {
  throw new Error(`entry.png copy mismatch: ${inBytes} vs ${outBytes} bytes`);
}
console.log(`wrote ${dst} (${outBytes} bytes)`);
