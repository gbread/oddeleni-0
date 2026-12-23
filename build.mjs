// Sestaví hru do docs/ – dva statické soubory pro GitHub Pages (fungují i dvojklikem na docs/index.html).
import { build } from 'esbuild'; import fs from 'node:fs'; import { createHash } from 'node:crypto';
const r = await build({ entryPoints: ['src/main.js'], bundle: true, minify: true, format: 'iife', target: 'es2022', outfile: 'docs/game.js', write: false, legalComments: 'eof' });
const js = r.outputFiles[0].contents; fs.mkdirSync('docs', { recursive: true }); fs.writeFileSync('docs/game.js', js); fs.writeFileSync('docs/.nojekyll', '');
const v = createHash('sha256').update(js).digest('hex').slice(0, 8); fs.writeFileSync('docs/index.html', fs.readFileSync('src/index.html', 'utf8').replace('game.js"', `game.js?v=${v}"`)); console.log('docs/game.js', (js.length / 1024 | 0) + ' kB');
