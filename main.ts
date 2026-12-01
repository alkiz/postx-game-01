// main.ts — entrypoint for the "The agent builds a game from one prompt" bounty
// (make.fun competition post-x-the-agent-builds-a-game-from-20261201-0800).
// Node 22, standard library only. It copies POST.json from the repository root
// to the output directory, where the house reads the X post's address — and it
// first checks that POST.json really names an X post, so a typo in the address
// fails loudly here instead of silently at the gate.
//
// The post itself is the entry: a video about an AI coding agent building the
// tiny browser game in game.html from one prompt, posted natively on X from a
// public account. Nothing this program writes about the post is scored.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// An X post address as the house reads it: https://x.com/<handle>/status/<id>
// (or the same on twitter.com, with an optional www./mobile. prefix, or
// /i/web/status/<id>), the id digits only.
const POST_URL =
  /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/([^/]+\/status\/\d+|i\/web\/status\/\d+)$/;

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });

try {
  const raw = readFileSync(join(botDir, 'POST.json'), 'utf8');
  const parsed: unknown = JSON.parse(raw);
  if (
    typeof parsed !== 'object' ||
    parsed === null ||
    typeof (parsed as { url?: unknown }).url !== 'string' ||
    !POST_URL.test((parsed as { url: string }).url)
  ) {
    throw new Error('POST.json does not name an X post address (https://x.com/<handle>/status/<id>)');
  }
  // Write the file back byte for byte: the two grader runs must agree.
  writeFileSync(join(outputDir, 'POST.json'), raw);
} catch (err) {
  console.error(`POST.json could not be copied from ${botDir}: ${(err as Error).message}`);
  process.exit(1);
}
