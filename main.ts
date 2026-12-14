// Dawn Catch hand-in, written for the fishing bounty.
// Play lives in game/index.html: charge a cast at first
// light, watch the bobber, hook inside the bite window,
// then reel against a moving needle while the fish
// fights. The creel fills with named species, the dock
// shop sells rods and bait, and selling the creel is
// how the day gets priced. This script only stages the
// entry for the judge: it mirrors game/ and screenshots/
// into the output directory and asks the vendored helper
// to summarise them as dossier.json.
// Try it locally with MAKEFUN_OUTPUT_DIR=out node main.ts
// Revision: staging only; all play stays in the page.
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
cpSync(join(here, 'game'), join(outDir, 'game'), { recursive: true });
mkdirSync(join(outDir, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });
}

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(outDir, 'dossier.json'), buildDossier(outDir, caps));
  console.log('Dawn Catch dossier written to ' + outDir);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error('Dawn Catch: no dossier written: ' + err.message);
  process.exitCode = 1;
}
