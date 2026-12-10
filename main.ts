// Your Session Has Expired: The One-Line Version That Hurts — make.fun
// entry (Node 22, standard library only).
//
// Writes the entry text to /output/entry.txt. Deterministic: the same bytes
// on every run. Gate: UTF-8 text, 1 to 199 characters, exactly one line,
// no links, no wallet addresses.
// Verified output: 102 characters (102 bytes UTF-8, re-verified Dec 10, 2026).
//
// Run outside the grader's container with:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const ENTRY = `Your session has expired. Please log in again to continue losing the work you were just about to save.`;

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), ENTRY, 'utf8');
