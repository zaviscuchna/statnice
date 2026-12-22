// Účty a synchronizace postupu mezi zařízeními.
// Na serveru je jen přezdívka, otisk hesla (scrypt) a postup v aplikaci. Žádný e-mail ani jméno.
// Zařízení posílá jen změny proti poslední verzi, kterou od serveru dostalo, a server je přidá
// k uloženému postupu. Dvě zařízení si tak nepřepíšou práci: vyhrává novější změna u každé položky.
import { DatabaseSync } from 'node:sqlite';
import { scrypt, randomBytes, timingSafeEqual, createHash } from 'node:crypto';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIR = process.env.DATA_DIR || fileURLToPath(new URL('./data/', import.meta.url));
mkdirSync(DIR, { recursive: true });
const db = new DatabaseSync(join(DIR, 'statnice.db'));
db.exec(`
  PRAGMA journal_mode = WAL;
  PRAGMA foreign_keys = ON;
  CREATE TABLE IF NOT EXISTS ucty (
    id INTEGER PRIMARY KEY,
    jmeno TEXT NOT NULL,
    klic TEXT NOT NULL UNIQUE,
    heslo TEXT NOT NULL,
    stav TEXT NOT NULL DEFAULT '{}',
    rev INTEGER NOT NULL DEFAULT 0,
    vytvoreno TEXT NOT NULL,
    zmeneno TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS tokeny (
    otisk TEXT PRIMARY KEY,
    ucet INTEGER NOT NULL REFERENCES ucty(id) ON DELETE CASCADE,
    vytvoreno TEXT NOT NULL,
    pouzito TEXT NOT NULL
  );
  CREATE INDEX IF NOT EXISTS tokeny_ucet ON tokeny(ucet);
`);
const Q = {
  podleKlice: db.prepare('SELECT id, jmeno, heslo FROM ucty WHERE klic = ?'),
  novy: db.prepare('INSERT INTO ucty (jmeno, klic, heslo, stav, rev, vytvoreno, zmeneno) VALUES (?, ?, ?, ?, 1, ?, ?)'),
  ucet: db.prepare('SELECT id, jmeno, stav, rev FROM ucty WHERE id = ?'),
  ulozit: db.prepare('UPDATE ucty SET stav = ?, rev = ?, zmeneno = ? WHERE id = ? AND rev = ?'),
  smazat: db.prepare('DELETE FROM ucty WHERE id = ?'),
  token: db.prepare('INSERT INTO tokeny (otisk, ucet, vytvoreno, pouzito) VALUES (?, ?, ?, ?)'),
  podleTokenu: db.prepare('SELECT ucet, pouzito FROM tokeny WHERE otisk = ?'),
  pouzit: db.prepare('UPDATE tokeny SET pouzito = ? WHERE otisk = ?'),
  odhlasit: db.prepare('DELETE FROM tokeny WHERE otisk = ?'),
  // každý účet drží nejvýš 20 přihlášených zařízení, nejdéle nepoužitá se odhlásí
  prebytecne: db.prepare('DELETE FROM tokeny WHERE ucet = ? AND otisk NOT IN (SELECT otisk FROM tokeny WHERE ucet = ? ORDER BY pouzito DESC LIMIT 20)'),
  pocet: db.prepare('SELECT COUNT(*) AS n FROM ucty'),
};
const ted = () => new Date().toISOString();
const chyba = (kod, stav) => Object.assign(new Error(kod), { kod, stav });

// --- hesla: scrypt, nejvýš dva výpočty naráz (každý si vezme 16 MB paměti) ---
const N = 16384;
let bezi = 0; const fronta = [];
async function kdf(heslo, sul) {
  if (bezi >= 2) await new Promise(ok => fronta.push(ok));
  bezi++;
  try {
    return await new Promise((ok, ko) => scrypt(heslo.normalize('NFC'), sul, 32, { N, r: 8, p: 1, maxmem: 64 * 1024 * 1024 }, (e, k) => e ? ko(e) : ok(k)));
  } finally { bezi--; const dalsi = fronta.shift(); if (dalsi) dalsi(); }
}
async function otiskHesla(heslo) {
  const sul = randomBytes(16);
  return `s1$${N}$${sul.toString('base64')}$${(await kdf(heslo, sul)).toString('base64')}`;
}
async function hesloSedi(heslo, ulozeno) {
  const [, , sul, otisk] = ulozeno.split('$');
  const a = await kdf(heslo, Buffer.from(sul, 'base64')), b = Buffer.from(otisk, 'base64');
  return a.length === b.length && timingSafeEqual(a, b);
}
// Když účet neexistuje, spočítá se heslo stejně, aby podle času nešlo poznat, které přezdívky existují.
const NAPRAZDNO = 's1$16384$' + Buffer.alloc(16).toString('base64') + '$' + Buffer.alloc(32).toString('base64');

// --- přezdívka ---
function jmenoZ(v) {
  const j = String(v || '').normalize('NFC').trim().replace(/\s+/g, ' ');
  if (j.length < 3 || j.length > 30 || !/^[\p{L}\p{N} ._-]+$/u.test(j)) throw chyba('jmeno', 400);
  return j;
}
const klicZ = j => j.normalize('NFKC').toLowerCase();
function hesloZ(v) {
  const h = typeof v === 'string' ? v : '';
  if (h.length < 8) throw chyba('kratke', 400);
  if (h.length > 200) throw chyba('dlouhe', 400);
  return h;
}

// --- postup: jen známé části, rozumné velikosti ---
// cas = čas učení po dnech (den|zařízení), cq = čas u otázek (otázka|zařízení)
const MAPY = new Set(['st', 'done', 'k', 'zn', 'rd', 'ck', 'us', 'tq', 'ts', 'cas', 'cq']);
const SKALARY = { exam: v => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v), start: v => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v), sf: v => typeof v === 'string' && v.length <= 12, intro: v => typeof v === 'boolean', hint: v => typeof v === 'boolean', sw: v => typeof v === 'boolean' };
const ZAKAZANE = new Set(['__proto__', 'constructor', 'prototype']);
const MAX_STAV = 1_000_000, MAX_POLOZEK = 3000, MAX_HODNOTA = 2000;
function klicOk(k) { return typeof k === 'string' && k.length > 0 && k.length <= 80 && !ZAKAZANE.has(k); }
function hodnotaOk(v) { if (v === null || v === undefined) return false; const s = JSON.stringify(v); return typeof s === 'string' && s.length <= MAX_HODNOTA; }
function prazdnyStav() { const s = {}; for (const m of MAPY) s[m] = {}; return s; }
// Postup poslaný při založení účtu: vezme se jen to, co aplikace opravdu používá.
function cistyStav(v) {
  const s = prazdnyStav();
  if (!v || typeof v !== 'object' || Array.isArray(v)) return s;
  for (const m of MAPY) {
    const x = v[m];
    if (!x || typeof x !== 'object' || Array.isArray(x)) continue;
    const klice = Object.keys(x);
    if (klice.length > MAX_POLOZEK) throw chyba('velke', 413);
    for (const k of klice) if (klicOk(k) && hodnotaOk(x[k])) s[m][k] = x[k];
  }
  for (const [k, ok] of Object.entries(SKALARY)) if (ok(v[k])) s[k] = v[k];
  return s;
}
// Změny: [část, klíč, hodnota]; část '' znamená samostatnou hodnotu (datum státnic…), null = smazat.
function pridejZmeny(stav, zmeny) {
  if (!Array.isArray(zmeny) || zmeny.length > 20000) throw chyba('zmeny', 400);
  for (const z of zmeny) {
    if (!Array.isArray(z) || z.length !== 3) throw chyba('zmeny', 400);
    const [m, k, v] = z;
    if (m === '') {
      if (!(k in SKALARY)) continue;
      if (v !== null && SKALARY[k](v)) stav[k] = v;
      continue;
    }
    // neznámou nebo moc velkou položku přeskočí, ať kvůli ní nestojí celá synchronizace
    if (!MAPY.has(m) || !klicOk(k)) continue;
    if (v === null) { delete stav[m][k]; continue; }
    if (!hodnotaOk(v)) continue;
    stav[m][k] = v;
    if (Object.keys(stav[m]).length > MAX_POLOZEK) throw chyba('velke', 413);
  }
  return stav;
}

// --- limity v paměti (proti hádání hesel a zakládání účtů ve smyčce) ---
const okna = new Map();
function okno(klic, max, ms) {
  const t = Date.now(), o = okna.get(klic);
  if (!o || t - o.od > ms) { okna.set(klic, { od: t, n: 1 }); return true; }
  if (o.n >= max) return false;
  o.n++; return true;
}
const prekroceno = (klic, max, ms) => { const o = okna.get(klic); return !!o && Date.now() - o.od <= ms && o.n >= max; };
const vrat = (klic, ms) => { const o = okna.get(klic); if (o && Date.now() - o.od <= ms && o.n > 0) o.n--; };
setInterval(() => { const t = Date.now(); for (const [k, o] of okna) if (t - o.od > 3_600_000) okna.delete(k); }, 600_000).unref();
const CTVRT = 15 * 60_000, HODINA = 3_600_000, DEN = 86_400_000;

// --- tokeny přihlášených zařízení: v databázi jen otisk ---
const otiskTokenu = t => createHash('sha256').update(t).digest('hex');
function vydejToken(ucet) {
  const t = randomBytes(32).toString('base64url'), n = ted();
  Q.token.run(otiskTokenu(t), ucet, n, n);
  Q.prebytecne.run(ucet, ucet);
  return t;
}
function overToken(hlavicka) {
  const m = /^Bearer ([A-Za-z0-9_-]{20,100})$/.exec(String(hlavicka || ''));
  if (!m) throw chyba('prihlaseni', 401);
  const o = otiskTokenu(m[1]), r = Q.podleTokenu.get(o);
  if (!r) throw chyba('prihlaseni', 401);
  // poslední použití stačí zapsat jednou za hodinu
  if (Date.now() - Date.parse(r.pouzito) > HODINA) Q.pouzit.run(ted(), o);
  return { ucet: r.ucet, otisk: o };
}

// --- akce ---
export async function zalozit(a, ip) {
  const jmeno = jmenoZ(a.jmeno), heslo = hesloZ(a.heslo), klic = klicZ(jmeno);
  if (!okno('novy:' + ip, 20, HODINA) || !okno('novy:vse', 300, DEN)) throw chyba('limit', 429);
  if (Q.podleKlice.get(klic)) throw chyba('zabrane', 409);
  const stav = cistyStav(a.stav), text = JSON.stringify(stav);
  if (text.length > MAX_STAV) throw chyba('velke', 413);
  const otisk = await otiskHesla(heslo);
  let id;
  try { id = Number(Q.novy.run(jmeno, klic, otisk, text, ted(), ted()).lastInsertRowid); }
  catch (e) { if (/UNIQUE/.test(e.message)) throw chyba('zabrane', 409); throw e; }
  console.log(JSON.stringify({ t: ted(), akce: 'novy-ucet', uctu: Q.pocet.get().n }));
  return { token: vydejToken(id), jmeno, rev: 1, stav };
}

export async function prihlasit(a, ip) {
  const jmeno = String(a.jmeno || '').normalize('NFC').trim().replace(/\s+/g, ' ').slice(0, 60), heslo = typeof a.heslo === 'string' ? a.heslo.slice(0, 200) : '';
  const klic = klicZ(jmeno);
  // Limity špatných hesel: z jedné adresy celkem, na účet z jedné adresy (zámek dopadne jen na tu adresu,
  // takže cizí člověk nezamkne účet majiteli jinde) a na účet celkem s vyšší hranicí proti hádání z mnoha adres.
  const limity = [['spatne:' + ip, 30, CTVRT], ['spatne:' + klic + '|' + ip, 10, CTVRT], ['spatne:' + klic, 100, HODINA]];
  if (limity.some(([k, max, ms]) => prekroceno(k, max, ms))) throw chyba('limit', 429);
  // Pokus se započítá hned, ještě před výpočtem hesla: souběžné pokusy tak limit nepřeskočí.
  for (const [k, max, ms] of limity) okno(k, max, ms);
  const u = Q.podleKlice.get(klic);
  const ok = await hesloSedi(heslo, u ? u.heslo : NAPRAZDNO);
  if (!u || !ok) throw chyba('spatne', 401);
  for (const [k, , ms] of limity) vrat(k, ms);
  const r = Q.ucet.get(u.id);
  return { token: vydejToken(u.id), jmeno: r.jmeno, rev: r.rev, stav: JSON.parse(r.stav) };
}

export function odhlasit(hlavicka) {
  try { const { otisk } = overToken(hlavicka); Q.odhlasit.run(otisk); } catch (e) {}
  return { ok: true };
}

export function smazat(hlavicka) {
  const { ucet } = overToken(hlavicka);
  Q.smazat.run(ucet);
  console.log(JSON.stringify({ t: ted(), akce: 'smazany-ucet', uctu: Q.pocet.get().n }));
  return { ok: true };
}

// Přidá změny ze zařízení k uloženému postupu a vrátí výsledek. Bez změn jen vrátí aktuální postup.
export function postup(hlavicka, a) {
  const { ucet } = overToken(hlavicka);
  if (!okno('postup:' + ucet, 1500, HODINA)) throw chyba('limit', 429);
  const zmeny = a.zmeny || [];
  for (let pokus = 0; pokus < 3; pokus++) {
    const r = Q.ucet.get(ucet);
    if (!r) throw chyba('prihlaseni', 401);
    if (!zmeny.length) return r.rev === a.rev ? { rev: r.rev, stejne: true } : { rev: r.rev, stav: JSON.parse(r.stav) };
    const stav = pridejZmeny(Object.assign(prazdnyStav(), JSON.parse(r.stav)), zmeny);
    const text = JSON.stringify(stav);
    if (text === r.stav) return r.rev === a.rev ? { rev: r.rev, stejne: true } : { rev: r.rev, stav };
    if (text.length > MAX_STAV) throw chyba('velke', 413);
    if (Q.ulozit.run(text, r.rev + 1, ted(), ucet, r.rev).changes) return { rev: r.rev + 1, stav };
  }
  throw chyba('chyba', 503);
}

export function pocetUctu() { return Q.pocet.get().n; }
