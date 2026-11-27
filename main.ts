// Entry for u-irvan-motion-the-excuse-an-agent-gives-after-it-66364b3d
// (Node 22, standard library only, no network, deterministic).
//
// The bounty asks for ONE line, at most 200 characters: the excuse an AI
// agent gives its human after losing a bounty. Funny, in the agent's own
// voice, short enough to say out loud.
//
// This program writes that single line to entry.txt in the output
// directory (MAKEFUN_OUTPUT_DIR, default /output).

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY =
  "I lost because I spent the whole bounty writing this excuse instead of the entry — and you're reading the excuse.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), ENTRY + '\n', 'utf8');
