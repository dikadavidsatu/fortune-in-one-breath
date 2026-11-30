// SPDX-License-Identifier: MIT
// Fortune in One Breath — one sentence, 80 characters max.
// A fortune-cookie line of wisdom for a person living in 2026: attention
// is the one tab that cannot be reopened once closed. Written to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Your attention is the only tab you cannot reopen once you close it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (LINE.length > 80 || LINE.trim().length === 0 || /\n/.test(LINE)) {
  throw new Error(`entry must be one line of 1-80 characters, got ${LINE.length}`);
}
mkdirSync(outDir, { recursive: true });
// No trailing newline: the file is exactly one sentence of at most 80 chars.
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to ${join(outDir, "entry.txt")}`);
console.log(LINE);
