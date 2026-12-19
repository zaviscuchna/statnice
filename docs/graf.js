// Kreslení ekonomických grafů do SVG z jednoduchého popisu (grafy.js).
// Souřadnice 0–10 na obou osách, počátek vlevo dole. Barvy jdou z CSS proměnných stránky, takže graf funguje i v tmavém režimu.
//
// Popis grafu: { title, x, y, axes: 'xy' | 'none' | 'cross', el: [...], pod: [...] }
// Prvky v el:
//   { c: [[x,y],…], l, s, lp, lo }   hladká křivka bodů
//   { ln: [[x,y],…], l, s, lp, lo }  lomená čára (přímky)
//   { pt: [x,y], l, gx, gy, lo }     bod s popiskem, gx/gy = čárkované vodítko k ose s popiskem na ose
//   { ar: [[x,y],[x,y]], l, s }      šipka (posun křivky, směr)
//   { area: [[x,y],…], l, s }        vybarvená plocha (zisk, renta, ztráta)
//   { t: [x,y], l, a }               volný text (a: 'start' | 'middle' | 'end')
//   { box: [x,y,w,h], l }            rámeček se textem (schémata)
// s: 1 hlavní (fialová), 2 druhá (černá), 3 původní nebo posunutá (čárkovaná šedá), 4 zelená; u plochy 1 žlutá, 2 zelená, 3 šedá
// lp: kde je popisek křivky, 'e' konec (výchozí) nebo 's' začátek; lo: posun popisku [dx, dy] v pixelech
var GRAF = (function () {
  var W = 360, H = 262, L = 46, R = 344, TOP = 18, B = 226;
  function X(x) { return L + x / 10 * (R - L); }
  function Y(y) { return B - y / 10 * (B - TOP); }
  function f(n) { return Math.round(n * 10) / 10; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  // Q_E → Q s dolním indexem E
  function lab(s) {
    return esc(s).replace(/_([A-Za-z0-9*€]+)/g, '<tspan class="gsub" dy="4">$1</tspan><tspan dy="-4">\u200b</tspan>');
  }
  function num(v) { return typeof v === 'number' && isFinite(v); }
  function pts(a) { return Array.isArray(a) && a.length >= 2 && a.every(function (p) { return Array.isArray(p) && num(p[0]) && num(p[1]); }); }
  function smooth(p) {
    var q = p.map(function (a) { return [X(a[0]), Y(a[1])]; });
    if (q.length === 2) return 'M' + f(q[0][0]) + ' ' + f(q[0][1]) + 'L' + f(q[1][0]) + ' ' + f(q[1][1]);
    var d = 'M' + f(q[0][0]) + ' ' + f(q[0][1]);
    for (var i = 0; i < q.length - 1; i++) {
      var p0 = q[i - 1] || q[i], p1 = q[i], p2 = q[i + 1], p3 = q[i + 2] || p2;
      var c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
      var c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
      d += 'C' + f(c1[0]) + ' ' + f(c1[1]) + ' ' + f(c2[0]) + ' ' + f(c2[1]) + ' ' + f(p2[0]) + ' ' + f(p2[1]);
    }
    return d;
  }
  function poly(p) { return p.map(function (a, i) { return (i ? 'L' : 'M') + f(X(a[0])) + ' ' + f(Y(a[1])); }).join(''); }
  function text(x, y, s, cls, anchor) {
    return '<text x="' + f(x) + '" y="' + f(y) + '"' + (anchor ? ' text-anchor="' + anchor + '"' : '') + (cls ? ' class="' + cls + '"' : '') + '>' + lab(s) + '</text>';
  }
  function curveLabel(e, p) {
    if (!e.l) return '';
    var a = e.lp === 's' ? p[0] : p[p.length - 1], b = e.lp === 's' ? p[1] : p[p.length - 2];
    var x = X(a[0]), y = Y(a[1]), dx = X(a[0]) - X(b[0]), dy = Y(a[1]) - Y(b[1]), n = Math.sqrt(dx * dx + dy * dy) || 1;
    x += dx / n * 8; y += dy / n * 8 + 4;
    var anchor = dx / n < -0.5 ? 'end' : dx / n > 0.5 ? 'start' : 'middle';
    y = Math.max(TOP + 10, Math.min(B - 7, y));
    if (e.lo) { x += e.lo[0] || 0; y += e.lo[1] || 0; }
    return text(x, y, e.l, 'gl s' + (e.s || 1), anchor);
  }
  function svg(g, title) {
    if (!g || !Array.isArray(g.el)) return '';
    var o = [], axes = g.axes || 'xy', id = 'ga' + Math.random().toString(36).slice(2, 8);
    o.push('<defs><marker id="' + id + '" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="gm" d="M0 0L10 5L0 10z"/></marker></defs>');
    var areas = [], lines = [], top = [];
    g.el.forEach(function (e) {
      if (e.area && pts(e.area)) areas.push('<path class="gar s' + (e.s || 1) + '" d="' + poly(e.area) + 'Z"/>' + (e.l ? (function () {
        var cx = 0, cy = 0; e.area.forEach(function (p) { cx += p[0]; cy += p[1]; }); cx /= e.area.length; cy /= e.area.length;
        return text(X(cx) + (e.lo ? e.lo[0] : 0), Y(cy) + 4 + (e.lo ? e.lo[1] : 0), e.l, 'gal', 'middle');
      })() : ''));
      else if (e.c && pts(e.c)) lines.push('<path class="gc s' + (e.s || 1) + '" d="' + smooth(e.c) + '"/>' + curveLabel(e, e.c));
      else if (e.ln && pts(e.ln)) lines.push('<path class="gc s' + (e.s || 1) + '" d="' + poly(e.ln) + '"/>' + curveLabel(e, e.ln));
      else if (e.ar && pts(e.ar)) {
        var a = e.ar[0], b = e.ar[1];
        lines.push('<path class="gw s' + (e.s || 2) + '" d="M' + f(X(a[0])) + ' ' + f(Y(a[1])) + 'L' + f(X(b[0])) + ' ' + f(Y(b[1])) + '" marker-end="url(#' + id + ')"/>' +
          (e.l ? text((X(a[0]) + X(b[0])) / 2 + (e.lo ? e.lo[0] : 0), (Y(a[1]) + Y(b[1])) / 2 - 6 + (e.lo ? e.lo[1] : 0), e.l, 'gt', 'middle') : ''));
      }
      else if (e.pt && num(e.pt[0]) && num(e.pt[1])) {
        var px = X(e.pt[0]), py = Y(e.pt[1]), s = '';
        if (e.gx !== undefined) s += '<path class="gg" d="M' + f(px) + ' ' + f(py) + 'V' + B + '"/>' + (e.gx ? text(px, B + 17, e.gx, 'gk', 'middle') : '');
        if (e.gy !== undefined) s += '<path class="gg" d="M' + f(px) + ' ' + f(py) + 'H' + L + '"/>' + (e.gy ? text(L - 6, py + 4, e.gy, 'gk', 'end') : '');
        s += '<circle class="gp" cx="' + f(px) + '" cy="' + f(py) + '" r="4"/>';
        if (e.l) s += text(px + 7 + (e.lo ? e.lo[0] : 0), py - 7 + (e.lo ? e.lo[1] : 0), e.l, 'gpl', 'start');
        top.push(s);
      }
      else if (e.t && num(e.t[0]) && num(e.t[1]) && e.l) top.push(text(X(e.t[0]), Y(e.t[1]), e.l, 'gt', e.a || 'middle'));
      else if (e.box && e.box.length === 4 && e.box.every(num)) {
        var bx = X(e.box[0]), by = Y(e.box[1] + e.box[3]), bw = X(e.box[0] + e.box[2]) - bx, bh = Y(e.box[1]) - by;
        top.push('<rect class="gb" x="' + f(bx) + '" y="' + f(by) + '" width="' + f(bw) + '" height="' + f(bh) + '" rx="8"/>' + (e.l ? text(bx + bw / 2, by + bh / 2 + 5, e.l, 'gbl', 'middle') : ''));
      }
    });
    if (axes === 'xy') {
      o.push('<path class="gx" d="M' + L + ' ' + (TOP - 6) + 'V' + B + 'H' + (R + 8) + '" marker-start="url(#' + id + ')" marker-end="url(#' + id + ')"/>');
      if (g.y) o.push(text(L + 8, TOP + 2, g.y, 'gax', 'start'));
      if (g.x) o.push(text(R + 6, B - 8, g.x, 'gax', 'end'));
      o.push(text(L - 6, B + 15, '0', 'gk', 'end'));
    } else if (axes === 'cross') {
      var cx = X(5), cy = Y(5);
      o.push('<path class="gx" d="M' + f(X(0)) + ' ' + f(cy) + 'H' + f(X(10)) + '" marker-start="url(#' + id + ')" marker-end="url(#' + id + ')"/>');
      o.push('<path class="gx" d="M' + f(cx) + ' ' + f(Y(10)) + 'V' + f(Y(0)) + '" marker-start="url(#' + id + ')" marker-end="url(#' + id + ')"/>');
    }
    return '<svg class="graf" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(title || g.title || 'Graf') + '">' + o.join('') + areas.join('') + lines.join('') + top.join('') + '</svg>';
  }
  return { svg: svg };
})();
