// Turbo Tumble GP — entry program (Node 22, standard library only).
// The game is the static site in game/: a top-down kart racer with
// 1,728 procedurally generated track variants (12 biomes x 12 layouts x
// 12 conditions), 24 racers, 18 items, 96 kart parts and a 96-race
// championship, with no build step and no network. This program hands it
// in: it copies game/ and screenshots/ from beside this file into the
// output directory and writes dossier.json there with the vendored
// make.fun library, the summary the judge reads. In the grader the output
// is /output; locally, MAKEFUN_OUTPUT_DIR stands in for it:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Play locally with `node serve.ts`, then open http://localhost:8080.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// Caps mirror the scorer's: at most 4 screenshots of 256 KiB, game/ within
// 993 entries and 48 MiB, paths within 1000 bytes.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
console.log('Turbo Tumble GP: game/, screenshots/ and dossier.json written to ' + out);
