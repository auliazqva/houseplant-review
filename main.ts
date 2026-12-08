// Houseplant Review — make.fun entry (program/v1, Node 22, standard library only).
//
// The entry is a single line: the one-line performance review a houseplant
// would write about its caretaker, in the plant's own voice. This program's
// one job is to write that line to /output/entry.txt exactly as written
// (no trailing newline), so the sealed gate scorer sees 1-199 characters
// of UTF-8 text.
//
// Run locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  'Two stars: the sun is great, the water is theoretical, and I have filed three complaints via yellowing leaves. HR never replies.';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });

// The gate counts characters: 1-199, UTF-8, not only whitespace.
const chars = [...LINE].length;
if (chars < 1 || chars > 199) {
  throw new Error(`entry is ${chars} characters, must be 1-199`);
}
writeFileSync(join(out, 'entry.txt'), LINE, 'utf8');
console.log(`wrote ${chars} characters to ${join(out, 'entry.txt')}`);
