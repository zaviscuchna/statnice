// Server aplikace Státnice: posílá stránku a soubory, drží účty s postupem (ucty.js)
// a volitelně opravuje odpovědi přes Claude API.
// Opravování běží, jen když je nastavený ANTHROPIC_API_KEY. Zadání skládá server sám z otázek
// (public/oprava.js), takže ho nejde použít na nic jiného než na opravu odpovědi k otázce.
import http from 'node:http';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, extname, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import zlib from 'node:zlib';
import vm from 'node:vm';
import * as UC from './ucty.js';

const ROOT = fileURLToPath(new URL('./public/', import.meta.url));
const PORT = +process.env.PORT || 8791;
const MODEL = process.env.MODEL || 'claude-opus-5-5';
const KOD = (process.env.KOD || '').trim();
const DENNI_LIMIT = +process.env.DENNI_LIMIT || 400;   // oprav za den celkem
const LIMIT_NA_IP = +process.env.LIMIT_NA_IP || 80;    // oprav za den z jedné adresy
const OPRAVA_ZAPNUTA = !!process.env.ANTHROPIC_API_KEY;
// Odkud smí stránka volat účty (verze z GitHub Pages běží na jiné adrese než server).
const CORS = new Set((process.env.CORS ?? 'https://zaviscuchna.github.io').split(',').map(s => s.trim()).filter(Boolean));

// --- soubory: všechny do paměti (je jich málo), verze z obsahu ---
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
const TEXT = new Set(['.html', '.js', '.json', '.webmanifest', '.svg']);
function walk(dir) { return readdirSync(dir).flatMap(f => { const p = join(dir, f); return statSync(p).isDirectory() ? walk(p) : [p]; }); }
const raw = new Map(walk(ROOT).filter(p => TYPES[extname(p)]).map(p => ['/' + relative(ROOT, p).split(sep).join('/'), readFileSync(p)]));
const VER = createHash('sha1').update(['/index.html', '/data.js', '/oprava.js', '/testy.js', '/graf.js', '/grafy.js', '/podrobne.js', '/vysvetli.js', '/sw.js'].map(k => raw.get(k)).join('')).digest('hex').slice(0, 10);
const files = new Map();
for (const [k, buf0] of raw) {
  const ext = extname(k);
  let buf = buf0;
  if (k === '/index.html' || k === '/sw.js') buf = Buffer.from(buf.toString('utf8').replaceAll('__VER__', VER));
  const f = { buf, type: TYPES[ext], etag: '"' + createHash('sha1').update(buf).digest('hex').slice(0, 16) + '"' };
  if (TEXT.has(ext)) { f.br = zlib.brotliCompressSync(buf); f.gz = zlib.gzipSync(buf, { level: 9 }); }
  f.cache = k === '/index.html' || k === '/sw.js' ? 'no-cache'
    : ['/data.js', '/oprava.js', '/testy.js', '/graf.js', '/grafy.js', '/podrobne.js'].includes(k) ? 'public, max-age=31536000, immutable'
    : k.startsWith('/foto/') || k.startsWith('/fonts/') ? 'public, max-age=2592000'
    : 'public, max-age=86400';
  files.set(k, f);
}

// --- zadání oprav: stejný kód jako ve stránce ---
const ctx = vm.createContext({});
vm.runInContext(raw.get('/data.js').toString('utf8') + '\n;globalThis.TOPICS = TOPICS;', ctx);
vm.runInContext(raw.get('/oprava.js').toString('utf8') + '\n;globalThis.OPRAVA = OPRAVA;', ctx);
const OPRAVA = ctx.OPRAVA;

// --- limity v paměti, nulují se o půlnoci (UTC) a při restartu ---
let den = '', celkem = 0, naIp = new Map(), tokenyIn = 0, tokenyOut = 0;
function limit(ip) {
  const d = new Date().toISOString().slice(0, 10);
  if (d !== den) { den = d; celkem = 0; naIp = new Map(); tokenyIn = 0; tokenyOut = 0; }
  const n = naIp.get(ip) || 0;
  if (celkem >= DENNI_LIMIT || n >= LIMIT_NA_IP) return false;
  celkem++; naIp.set(ip, n + 1);
  return true;
}

let client = null, Anthropic = null;
async function claude() {
  if (!client) {
    ({ default: Anthropic } = await import('@anthropic-ai/sdk'));
    client = new Anthropic({ timeout: 120_000, maxRetries: 1 });
  }
  return client;
}
// Záložní model při odmítnutí umí jen Opus, Fable a Sonnet 5.5, ne Haiku.
const FALLBACK = /^claude-(opus-5|fable-5|sonnet-5-5)/.test(MODEL);
async function oprav(z, foto) {
  const c = await claude();
  const content = foto
    ? [{ type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: foto } }, { type: 'text', text: z.text }]
    : z.text;
  const req = {
    model: MODEL,
    max_tokens: 16000,
    system: z.system,
    output_config: { effort: z.rychle ? 'low' : 'medium', format: { type: 'json_schema', schema: z.schema } },
    messages: [{ role: 'user', content }],
  };
  if (FALLBACK) Object.assign(req, { betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default' });
  const r = await c.beta.messages.create(req);
  if (r.stop_reason === 'refusal') throw Object.assign(new Error('refusal'), { kod: 'odmitnuto', stav: 422 });
  if (r.stop_reason === 'max_tokens') throw Object.assign(new Error('max_tokens'), { kod: 'chyba', stav: 502 });
  const text = r.content.filter(b => b.type === 'text').map(b => b.text).join('');
  return { vysledek: JSON.parse(text), usage: r.usage, model: r.model };
}

// --- HTTP ---
const HEAD = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'same-origin',
  'Content-Security-Policy': "default-src 'self'; img-src 'self' data: blob:; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; connect-src 'self'; font-src 'self'; manifest-src 'self'; worker-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'",
};
function json(res, stav, obj) {
  const b = Buffer.from(JSON.stringify(obj));
  res.writeHead(stav, { ...HEAD, 'Content-Type': 'application/json', 'Cache-Control': 'no-store', 'Content-Length': b.length });
  res.end(b);
}
function body(req, max) {
  return new Promise((ok, ko) => {
    let n = 0; const parts = [];
    req.on('data', d => { n += d.length; if (n > max) { ko(Object.assign(new Error('velke'), { kod: 'velke', stav: 413 })); req.destroy(); } else parts.push(d); });
    req.on('end', () => ok(Buffer.concat(parts).toString('utf8')));
    req.on('error', ko);
  });
}
// Za proxy (Traefik v Coolify) nastav TRUST_PROXY=1. Bere se poslední adresa v X-Forwarded-For:
// tu připsala naše proxy, kdežto první si klient může podvrhnout a obejít tak limit.
const TRUST_PROXY = process.env.TRUST_PROXY === '1';
const ip = req => (TRUST_PROXY && String(req.headers['x-forwarded-for'] || '').split(',').pop().trim()) || req.socket.remoteAddress || '?';

// Účty: založení, přihlášení, odhlášení, smazání a synchronizace postupu.
const UCTY = new Set(['/api/ucet/novy', '/api/ucet/prihlasit', '/api/ucet/odhlasit', '/api/ucet/smazat', '/api/postup']);
async function ucty(req, res, path) {
  if (req.method !== 'POST') return json(res, 405, { chyba: 'chyba' });
  try {
    const auth = req.headers.authorization;
    if (path === '/api/ucet/odhlasit') return json(res, 200, UC.odhlasit(auth));
    if (path === '/api/ucet/smazat') return json(res, 200, UC.smazat(auth));
    let a;
    try { a = JSON.parse(await body(req, path === '/api/ucet/prihlasit' ? 10_000 : 1_500_000)); } catch (e) { throw e.kod ? e : Object.assign(e, { kod: 'chyba', stav: 400 }); }
    if (!a || typeof a !== 'object') return json(res, 400, { chyba: 'chyba' });
    if (path === '/api/ucet/novy') return json(res, 201, await UC.zalozit(a, ip(req)));
    if (path === '/api/ucet/prihlasit') return json(res, 200, await UC.prihlasit(a, ip(req)));
    return json(res, 200, UC.postup(auth, a));
  } catch (e) {
    if (!e.stav) console.log(JSON.stringify({ t: new Date().toISOString(), ucty: path, chyba: e.message }));
    return json(res, e.stav || 500, { chyba: e.kod || 'chyba' });
  }
}

async function api(req, res, path) {
  if (UCTY.has(path)) return ucty(req, res, path);
  if (path === '/api/stav') return json(res, 200, { oprava: OPRAVA_ZAPNUTA, kod: !!KOD, ucty: true });
  if (path !== '/api/oprav' || req.method !== 'POST') return json(res, 404, { chyba: 'nenalezeno' });
  if (!OPRAVA_ZAPNUTA) return json(res, 503, { chyba: 'vypnuto' });
  let a;
  try { a = JSON.parse(await body(req, 4_000_000)); } catch (e) { return json(res, e.stav || 400, { chyba: e.kod || 'chyba' }); }
  if (KOD && String(a.kod || '').trim() !== KOD) return json(res, 403, { chyba: 'kod' });
  const foto = typeof a.foto === 'string' && a.foto ? a.foto : null;
  if (foto && (foto.length > 3_500_000 || !foto.startsWith('/9j/') || !/^[A-Za-z0-9+/=]+$/.test(foto))) return json(res, 400, { chyba: 'image_rejected' });
  const druh = String(a.druh || '');
  const z = OPRAVA.zadani(druh, { id: String(a.id || ''), odpoved: String(a.odpoved || ''), dq: String(a.dq || ''), foto: !!foto });
  if (!z || (druh === 'graf' && !foto)) return json(res, 400, { chyba: 'chyba' });
  if (!limit(ip(req))) return json(res, 429, { chyba: 'limit' });
  const t0 = Date.now();
  try {
    const r = await oprav(z, druh === 'graf' || druh === 'zkouska' ? foto : null);
    tokenyIn += r.usage?.input_tokens || 0; tokenyOut += r.usage?.output_tokens || 0;
    // do logu jen počty, žádný obsah odpovědí
    console.log(JSON.stringify({ t: new Date().toISOString(), druh, ms: Date.now() - t0, model: r.model, in: r.usage?.input_tokens, out: r.usage?.output_tokens, dnes: celkem, tokenyIn, tokenyOut }));
    return json(res, 200, { vysledek: r.vysledek });
  } catch (e) {
    let kod = e.kod || 'chyba', stav = e.stav || 502;
    if (Anthropic && e instanceof Anthropic.RateLimitError) { kod = 'limit'; stav = 429; }
    else if (Anthropic && e instanceof Anthropic.AuthenticationError) { kod = 'vypnuto'; stav = 503; }
    console.log(JSON.stringify({ t: new Date().toISOString(), druh, chyba: kod, typ: e.constructor?.name, status: e.status, ms: Date.now() - t0 }));
    return json(res, stav, { chyba: kod });
  }
}

http.createServer(async (req, res) => {
  let path;
  try { path = decodeURIComponent(new URL(req.url, 'http://x').pathname); } catch (e) { res.writeHead(400); return res.end(); }
  if (path.startsWith('/api/')) {
    const o = req.headers.origin;
    if (o && CORS.has(o) && UCTY.has(path)) {
      res.setHeader('Access-Control-Allow-Origin', o);
      res.setHeader('Vary', 'Origin');
      if (req.method === 'OPTIONS') {
        res.writeHead(204, { 'Access-Control-Allow-Methods': 'POST', 'Access-Control-Allow-Headers': 'content-type, authorization', 'Access-Control-Max-Age': '86400' });
        return res.end();
      }
    }
    return api(req, res, path).catch(() => json(res, 500, { chyba: 'chyba' }));
  }
  if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405, HEAD); return res.end(); }
  if (path === '/zdravi') { res.writeHead(200, { ...HEAD, 'Content-Type': 'text/plain' }); return res.end('ok'); }
  const f = files.get(path === '/' ? '/index.html' : path);
  if (!f) { res.writeHead(404, { ...HEAD, 'Content-Type': 'text/plain; charset=utf-8' }); return res.end('Nenalezeno'); }
  const h = { ...HEAD, 'Content-Type': f.type, 'Cache-Control': f.cache, ETag: f.etag, Vary: 'Accept-Encoding' };
  if (req.headers['if-none-match'] === f.etag) { res.writeHead(304, h); return res.end(); }
  const ae = String(req.headers['accept-encoding'] || '');
  let out = f.buf;
  if (f.br && /\bbr\b/.test(ae)) { out = f.br; h['Content-Encoding'] = 'br'; }
  else if (f.gz && /\bgzip\b/.test(ae)) { out = f.gz; h['Content-Encoding'] = 'gzip'; }
  h['Content-Length'] = out.length;
  res.writeHead(200, h);
  res.end(req.method === 'HEAD' ? undefined : out);
}).listen(PORT, () => console.log(`Státnice běží na :${PORT}, verze ${VER}, opravování ${OPRAVA_ZAPNUTA ? 'zapnuté (' + MODEL + ')' : 'vypnuté'}${KOD ? ', s kódem' : ''}, účtů ${UC.pocetUctu()}`));
