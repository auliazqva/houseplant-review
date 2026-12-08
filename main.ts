// Houseplant Review — a make.fun program/v1 entry.
//
// The houseplant writes its one-line performance review of the human who
// looks after it, in the plant's own voice. This program has exactly one
// job: write that line to entry.txt, byte for byte, with no trailing
// newline, so the sealed gate scorer reads a single UTF-8 line of 1-199
// characters.
//
// Run it locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Node 22 or later, standard library only. No network, no secrets,
// no dependencies.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const REVIEW =
  'Two stars: the sun is great, the water is theoretical, and I have filed three complaints via yellowing leaves. HR never replies.';

// The gate counts characters, not bytes: the line must be 1-199
// characters long, and must not be only whitespace.
const length = [...REVIEW].length;
if (length < 1 || length > 199) {
  throw new Error(`review is ${length} characters, must be 1-199`);
}
if (REVIEW.trim().length === 0) {
  throw new Error('review must not be only whitespace');
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const target = join(outDir, 'entry.txt');
writeFileSync(target, REVIEW, 'utf8');
// Read it back and confirm the file holds exactly the reviewed line:
// a write that silently truncated or re-encoded the text must fail here,
// not in front of the gate scorer.
if (readFileSync(target, 'utf8') !== REVIEW) {
  throw new Error('written entry does not match the review line');
}
console.log(`wrote ${length} characters to ${target}`);
console.log(`preview: ${REVIEW}`);
