// Zadání pro opravování odpovědí. Stejný soubor používá stránka (na claude.ai) i server aplikace,
// aby server skládal zadání sám z otázek a nikdo ho nemohl použít na nic jiného.
var OPRAVA = (function () {
  const T = {};
  TOPICS.forEach(t => { T[t.id] = t; });
  const label = t => (t.o === 'mikro' ? 'Mikro ' : 'Makro ') + t.c;
  const plain = s => String(s).replace(/\*\*/g, '').replace(/_([A-Za-z0-9*€])/g, '$1');

  // id kartičky: m2.j, m2.v, m2.g (nebo m2.g1 u nakresleného grafu), m2.b0, m2.p1, m2.d0, m2.q3
  function card(id) {
    const m = /^((?:m|ma)\d{1,2})\.(j|v|g\d{0,2}|[pbdq]\d{1,2})$/.exec(String(id || ''));
    if (!m || !T[m[1]] || T[m[1]].chybi) return null;
    const t = T[m[1]], k = m[2][0], i = +m[2].slice(1);
    if (k === 'j') return { t, kind: 'j' };
    if (k === 'v') return t.v.length ? { t, kind: 'v' } : null;
    if (k === 'g') return t.g.length ? { t, kind: 'g' } : null;
    if (k === 'b') return t.b[i] ? { t, kind: 'b', h: t.b[i][0], a: t.b[i][1] } : null;
    if (k === 'q') return t.q[i] ? { t, kind: 'q', q: t.q[i][0], a: t.q[i][1] } : null;
    return null;
  }
  function qa(c) {
    if (c.kind === 'j') return ['O čem otázka je? Jádro odpovědi jednou dvěma větami.', c.t.j];
    if (c.kind === 'b') return [c.h + ': co sem patří?', c.a.join(' ')];
    if (c.kind === 'q') return [c.q, c.a];
    if (c.kind === 'v') return ['Vzorce k otázce', c.t.v.join('; ')];
    return ['Které grafy k otázce patří?', c.t.g.join('; ')];
  }
  const ref = t => plain(JSON.stringify({ jadro: t.j, osnova: t.b, vzorce: t.v, grafy: t.g, opravy_zapisku: t.p, navic: t.d, otazky: t.q }));

  const RULES = 'Jsi zkoušející u státní závěrečné zkoušky z ekonomie (bakalářský obor, VŠTE České Budějovice). Hodnotíš věcný obsah, ne styl ani pravopis. Odpověď může být nadiktovaná, přepis řeči proto může mít chyby. Uznej i jinou správnou formulaci a správné věci navíc, které v podkladech nejsou. Věcné chyby jasně pojmenuj a napiš, jak je to správně. Piš česky, stručně a tykej.';
  const RULES_EX = 'Jsi člen komise u státní závěrečné zkoušky z ekonomie (bakalářský obor, VŠTE České Budějovice). Student odpovídá na vylosovanou otázku, odpověď je nadiktovaná nebo napsaná a přepis řeči může mít chyby. Hodnoť jako přísný, ale férový zkoušející: definice, osnova, mechanismy, grafy, příklady z praxe a souvislosti. Známkuj A (výborně) až F (nedostatečně). Uznej i správné věci navíc, které v podkladech nejsou. Piš česky, stručně a tykej.';
  const FMT_CARD = 'Odpověz jen JSON: {"hodnoceni": 0, 1 nebo 2, "dobre": "jedna věta, co je správně (nebo prázdný řetězec)", "chybi": ["podstatná věc, která chybí"], "chyby": ["co je špatně a jak je to správně"]}. 2 = správně ve všech podstatných bodech, 1 = částečně, 0 = špatně nebo skoro nic. V každém seznamu nejvýš 3 položky.';
  const FMT_EX = 'Odpověz jen JSON: {"znamka": "A" až "F", "shrnuti": "2 až 3 věty celkového dojmu", "dobre": ["co bylo dobře"], "chybi": ["podstatné body, které chyběly"], "chyby": ["věcné chyby a jak je to správně"], "graf": "jaký graf k otázce patří a jak ho student zvládl", "doplnujici": "jedna doplňující otázka, kterou by položila komise"}. Seznamy nejvýš 5 položek.';
  const FMT_DQ = 'Odpověz jen JSON: {"hodnoceni": 0, 1 nebo 2, "komentar": "2 až 3 věty: co bylo dobře, co chybělo a jak by zněla dobrá odpověď"}. 2 = správně, 1 = částečně, 0 = špatně.';

  const S = { type: 'string' }, L = { type: 'array', items: { type: 'string' } };
  const obj = p => ({ type: 'object', properties: p, required: Object.keys(p), additionalProperties: false });
  const SCHEMA = {
    karta: obj({ hodnoceni: { type: 'integer', enum: [0, 1, 2] }, dobre: S, chybi: L, chyby: L }),
    zkouska: obj({ znamka: { type: 'string', enum: ['A', 'B', 'C', 'D', 'E', 'F'] }, shrnuti: S, dobre: L, chybi: L, chyby: L, graf: S, doplnujici: S }),
    doplnujici: obj({ hodnoceni: { type: 'integer', enum: [0, 1, 2] }, komentar: S })
  };

  // Vrací zadání, nebo null, když vstup nedává smysl. a = { id, odpoved, foto (true/false), dq }
  function zadani(druh, a) {
    const ans = String(a.odpoved || '').trim();
    if (druh === 'karta') {
      const c = card(a.id);
      if (!c || !ans) return null;
      const [q, r] = qa(c);
      return { druh, schema: SCHEMA.karta, rychle: true, system: RULES,
        text: `Opravuješ krátkou odpověď na kartičku k otázce ${label(c.t)} (${c.t.n}).\n\nKartička: ${plain(q)}\n\nVzorová odpověď z přepisu zápisků: ${plain(r)}\n\nOdpověď studenta: """${ans.slice(0, 4000)}"""\n\n${FMT_CARD}` };
    }
    if (druh === 'graf') {
      const c = card(a.id);
      if (!c || c.kind !== 'g' || !a.foto) return null;
      return { druh, schema: SCHEMA.karta, rychle: false, system: RULES,
        text: `Student nakreslil rukou graf k otázce ${label(c.t)} (${c.t.n}) a poslal fotku. K otázce patří tyto grafy: ${c.t.g.map(plain).join('; ')}.\n\nZkontroluj na fotce: který graf to je, popis os, tvar a polohu křivek, rovnováhu nebo průsečíky, posuny a popisky. Když fotka není čitelná nebo na ní graf není, napiš to do "chyby" a dej hodnocení 0.\n\n${FMT_CARD}` };
    }
    const t = T[a.id];
    if (!t || t.chybi || !ans) return null;
    if (druh === 'zkouska') {
      return { druh, schema: SCHEMA.zkouska, rychle: false, system: RULES_EX,
        text: `Otázka: ${label(t)} – ${t.n}\n\nPodklady (přepis zápisků s opravami a doplňky, JSON): ${ref(t)}\n\nOdpověď studenta: """${ans.slice(0, 15000)}"""${a.foto ? '\n\nStudent přiložil fotku grafu, který k odpovědi nakreslil. Zhodnoť ho v poli "graf".' : ''}\n\n${FMT_EX}` };
    }
    if (druh === 'doplnujici') {
      const dq = String(a.dq || '').trim().slice(0, 600);
      if (!dq) return null;
      return { druh, schema: SCHEMA.doplnujici, rychle: true, system: RULES_EX,
        text: `Otázka: ${label(t)} – ${t.n}\n\nPodklady (JSON): ${ref(t)}\n\nDoplňující otázka komise: ${dq}\n\nOdpověď studenta: """${ans.slice(0, 6000)}"""\n\n${FMT_DQ}` };
    }
    return null;
  }
  return { T, label, plain, card, qa, zadani };
})();
