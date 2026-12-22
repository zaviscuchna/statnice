// Postaví statickou verzi aplikace do docs/ pro GitHub Pages (bez opravování). Účty volá na serveru aplikace,
// adresu lze změnit proměnnou API (třeba API=http://127.0.0.1:8791/ pro zkoušku u sebe).
// Do index.html a sw.js dosadí verzi podle obsahu, stejně jako server.js, aby se v telefonech aktualizovala.
// Spuštění: node stavba.mjs
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const ZDROJ = fileURLToPath(new URL('./public/', import.meta.url));
const CIL = fileURLToPath(new URL('./docs/', import.meta.url));
const cti = p => fs.readFileSync(path.join(ZDROJ, p), 'utf8');

const API = process.env.API ?? 'https://statnice.impastory.com/';
const VER = createHash('sha1').update(['index.html', 'data.js', 'oprava.js', 'testy.js', 'graf.js', 'grafy.js', 'podrobne.js', 'vysvetli.js', 'sw.js'].map(cti).join('')).digest('hex').slice(0, 10);

fs.rmSync(CIL, { recursive: true, force: true });
fs.cpSync(ZDROJ, CIL, { recursive: true, filter: s => !s.endsWith('.DS_Store') });
for (const f of ['index.html', 'sw.js']) fs.writeFileSync(path.join(CIL, f), cti(f).replaceAll('__VER__', VER).replaceAll('__API__', API));
fs.writeFileSync(path.join(CIL, '.nojekyll'), '');

const n = fs.readdirSync(CIL, { recursive: true }).length;
console.log(`docs/ hotové: ${n} souborů, verze ${VER}, účty na ${API || 'stejné adrese'}`);
