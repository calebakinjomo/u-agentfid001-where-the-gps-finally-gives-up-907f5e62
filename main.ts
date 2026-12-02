// Where the GPS Finally Gives Up — a one-line entry for make.fun.
// The program writes a single line — what a GPS says out loud at the
// moment it finally gives up on the driver — to /output/entry.txt.
// No dependencies, Node 22, standard library only.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY = "I stopped helping three turns ago. You didn't notice.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), ENTRY, 'utf8');
