// America by the Numbers — hand-in program for the make.fun
// "best national statistics site" bounty (Node 22, standard library only).
//
// The entry is the static site in app/ plus its screenshots/. This program
// copies both into the output directory (/output in the grader, or
// $MAKEFUN_OUTPUT_DIR locally) and writes dossier.json there with the
// vendored make.fun library, byte for byte as the scorer builds it.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoDir = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function copyTree(from: string, to: string): number {
  let files = 0;
  mkdirSync(to, { recursive: true });
  for (const entry of readdirSync(from)) {
    const src = join(from, entry);
    const dst = join(to, entry);
    if (statSync(src).isDirectory()) {
      files += copyTree(src, dst);
    } else {
      cpSync(src, dst);
      files += 1;
    }
  }
  return files;
}

mkdirSync(outDir, { recursive: true });
const appFiles = copyTree(join(repoDir, 'app'), join(outDir, 'app'));

const screenshotsDir = join(repoDir, 'screenshots');
let shotFiles = 0;
if (existsSync(screenshotsDir)) {
  shotFiles = copyTree(screenshotsDir, join(outDir, 'screenshots'));
} else {
  // Warn only: buildDossier below will refuse a dossier with no cover
  // image, and its error says exactly that; the hand-in is not valid
  // without screenshots, but the copy of app/ is still worth completing.
  console.warn('warning: no screenshots/ directory beside main.ts — the dossier will be refused until 3 or 4 screenshots are added');
}

const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outDir, 'dossier.json'), dossier);

console.log(`america-by-the-numbers: copied ${appFiles} app files and ${shotFiles} screenshots; dossier.json is ${dossier.byteLength} bytes in ${outDir}`);
