// Where the GPS Finally Gives Up — a one-line entry for make.fun.
// The program writes a single line — what a GPS says out loud at the
// moment it finally gives up on the driver — to /output/entry.txt.
// No dependencies, Node 22, standard library only.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY = "I stopped helping three turns ago. You didn't notice.";

// The gate scorer gives Valid 0 to an entry outside 1-200 characters,
// more than one line, or only whitespace — fail loudly instead of
// silently writing an invalid entry.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 200 ||
  ENTRY.includes('\n') ||
  ENTRY.trim().length === 0
) {
  throw new Error(
    `Invalid entry: must be a single line of 1-200 characters (got ${ENTRY.length}).`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), ENTRY, 'utf8');
