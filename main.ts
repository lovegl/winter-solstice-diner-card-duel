// 冬至夜食堂 · 汤圆牌局 — Winter Solstice Diner: Tangyuan Card Duel
// Entry for the make.fun "Make the best card game" bounty (best-card-game-20261218-0000).
//
// The game itself is game/index.html: one static file, no build step, no network
// requests, no dependencies. You duel the AI night guest 阿冬 in a warm solstice
// diner: read the order in the centre, click ingredient cards into the pot, and
// serve the dish when the order is complete. Serving scores the ingredients'
// points and costs the rival 2 patience. Special cards double a dish's score
// (撒葱花), restore your patience (热汤), or make the rival skip a turn (打烊).
// First to serve 5 dishes — or the last patience standing — wins the night.
//
// This program hands the game in: it copies game/ and screenshots/ beside this
// file into /output and writes /output/dossier.json with buildDossier from the
// kit's vendor/makefun-game.ts. Outside the grader, MAKEFUN_OUTPUT_DIR stands
// in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Serve the game locally with any static server, e.g. `python3 -m http.server`
// inside game/, then open http://localhost:8000.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's caps, as in the kit starter: game/ at most 993 entries and
// 48 MiB, paths at most 1000 bytes, at most 4 screenshots of 256 KiB each.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  console.log('dossier.json written');
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`main.ts: no dossier.json written: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
