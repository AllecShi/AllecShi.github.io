/* 概率统计 B — figure helpers shared by all chapters (load after common.js).
   Colour convention (legend in ch0): blue = given distribution / sets / boundaries, teal (acc) = the probability asked for,
   amber dashed = a position (quantile, cut point, integration strip), red = rejection region. */

function $svg(id){ return typeof id === 'string' ? document.getElementById(id) : id; }
function mathf(){ return {
  phi: function(x){ return Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI); },
  lgam: function(z){ var g = 7, c = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
    if (z < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * z)) - this.lgam(1 - z);
    z -= 1; var x = c[0]; for (var i = 1; i < g + 2; i++) x += c[i] / (z + i); var t = z + g + 0.5;
    return 0.5 * Math.log(2 * Math.PI) + (z + 0.5) * Math.log(t) - t + Math.log(x); },
  chi2: function(x, k){ if (x <= 0) return 0; return Math.exp((k / 2 - 1) * Math.log(x) - x / 2 - (k / 2) * Math.log(2) - this.lgam(k / 2)); },
  t: function(x, n){ return Math.exp(this.lgam((n + 1) / 2) - this.lgam(n / 2) - 0.5 * Math.log(n * Math.PI) - (n + 1) / 2 * Math.log(1 + x * x / n)); }
}; }
var MF = mathf();

/* ---------- Venn diagram ----------
   o.sets: [{cx, cy, r, lab, lx, ly, cls}] (2 or 3 circles), o.omega: [x, y, w, h]
   o.fill: list of membership patterns to shade in teal, e.g. ['10'] = A only, ['11'] = AB, ['00'] = outside both
   o.text: [[x, y, str, cls, anchor]] extra labels (numbers, probabilities) */
function venn(id, o){
  var svg = $svg(id), s = new Sch(svg), n = o.sets.length, om = o.omega, uid = svg.id;
  var defs = mk('defs', {}, svg);
  o.sets.forEach(function(c, i){ var cp = mk('clipPath', {id:uid + '-c' + i}, defs); mk('circle', {cx:c.cx, cy:c.cy, r:c.r}, cp);
    var m = mk('mask', {id:uid + '-m' + i, maskUnits:'userSpaceOnUse', x:om[0] - 5, y:om[1] - 5, width:om[2] + 10, height:om[3] + 10}, defs);
    mk('rect', {x:om[0] - 5, y:om[1] - 5, width:om[2] + 10, height:om[3] + 10, fill:'#fff'}, m); mk('circle', {cx:c.cx, cy:c.cy, r:c.r, fill:'#000'}, m); });
  (o.fill || []).forEach(function(pat){
    var g = s.g;
    for (var i = 0; i < n; i++) if (pat[i] === '1') g = mk('g', {'clip-path':'url(#' + uid + '-c' + i + ')'}, g);
    for (var j = 0; j < n; j++) if (pat[j] === '0') g = mk('g', {mask:'url(#' + uid + '-m' + j + ')'}, g);
    mk('rect', {x:om[0], y:om[1], width:om[2], height:om[3], class:'hit'}, g);
  });
  mk('rect', {x:om[0], y:om[1], width:om[2], height:om[3], rx:6, class:'omega'}, s.g);
  rtext(s.g, om[0] + 8, om[1] + 20, 'Ω', 't');
  var cls = ['set', 'set2', 'set3'];
  o.sets.forEach(function(c, i){ mk('circle', {cx:c.cx, cy:c.cy, r:c.r, class:c.cls || cls[i]}, s.g);
    if (c.lab) rtext(s.g, c.lx, c.ly, c.lab, i === 0 ? 'tblue' : i === 1 ? 'tamber' : 'tred', 'middle'); });
  (o.text || []).forEach(function(t){ rtext(s.g, t[0], t[1], t[2], t[3] || 'ts', t[4] || 'middle'); });
  return s;
}

/* ---------- probability tree (total probability / Bayes) ----------
   o.items: [{lab:'A_1', p:'0.1', q:'0.2', v:'0.02'}]  p = P(A_i) on the first branch, q = P(B|A_i), v = the product
   o.leaf: label at the end of each second branch ('B'); o.hl: index drawn teal (Bayes numerator); o.total: text under the last row
   layout: o.x1 (where node labels start), o.lw (node label width), o.bl (second branch length), o.leafw, o.rowH, o.top */
function tree(id, o){
  var svg = $svg(id), s = new Sch(svg), N = o.items.length, rowH = o.rowH || 50, top = o.top || 30, x0 = 16,
      x1 = o.x1 || 120, lw = o.lw || 34, bl = o.bl || 120, leafw = o.leafw || 22, y0 = top + (N - 1) * rowH / 2;
  mk('circle', {cx:x0, cy:y0, r:4, class:'node'}, s.g);
  o.items.forEach(function(it, i){
    var y = top + i * rowH, hl = o.hl === i, xe = x1 - 8;
    mk('line', {x1:x0 + 4, y1:y0, x2:xe, y2:y, class:'br'}, s.g);
    rtext(s.g, x1 - 14, y < y0 - 1 ? y - 8 : y > y0 + 1 ? y + 18 : y - 8, it.p, 'tblue', 'end');
    rtext(s.g, x1, y + 5, it.lab, 't', 'start');
    var b1 = x1 + lw, b2 = b1 + bl;
    mk('line', {x1:b1, y1:y, x2:b2, y2:y, class:hl ? 'br2' : 'br'}, s.g);
    rtext(s.g, (b1 + b2) / 2, y - 7, it.q, hl ? 'tval' : 'tblue', 'middle');
    rtext(s.g, b2 + 6, y + 5, o.leaf || 'B', 't', 'start');
    rtext(s.g, b2 + 6 + leafw, y + 5, '→ ' + it.v, hl ? 'tval' : 'ts', 'start');
  });
  if (o.total) rtext(s.g, x1 + lw + bl + 6, top + (N - 1) * rowH + 30, o.total, 'tval', 'start');
  return s;
}

/* ---------- discrete distribution: bars ----------
   o.xs, o.ps (numbers), o.lab (labels over bars, default p), o.hl: indices drawn teal, o.box, o.yr */
function pmf(id, o){
  var b = o.box || {x:50, y:20, w:300, h:130}, xr = o.xr || [o.xs[0] - 1, o.xs[o.xs.length - 1] + 1], yr = o.yr || [0, Math.max.apply(null, o.ps) * 1.25];
  var P = new Plot(id, b, xr, yr);
  P.axes({xt:o.xs, yt:o.yt || [], xl:o.xl || 'x', yl:o.yl || 'P', grid:false, xf:o.xf});
  var w = o.bw || Math.min(28, b.w / (xr[1] - xr[0]) * 0.45);
  o.xs.forEach(function(x, i){ var hl = (o.hl || []).indexOf(i) >= 0;
    mk('rect', {x:P.X(x) - w / 2, y:P.Y(o.ps[i]), width:w, height:P.Y(0) - P.Y(o.ps[i]), class:hl ? 'bar2' : 'bar'}, P.g);
    rtext(P.g, P.X(x), P.Y(o.ps[i]) - 6, o.lab ? o.lab[i] : String(o.ps[i]), hl ? 'tval' : 'ts', 'middle'); });
  return P;
}

/* ---------- step distribution function ----------
   o.xs: jump points, o.Fs: value of F from each jump on (F before xs[0] is 0), labels o.flab */
function cdfStep(id, o){
  var b = o.box || {x:50, y:20, w:320, h:140}, xr = o.xr, yr = [0, 1.12];
  var P = new Plot(id, b, xr, yr);
  P.axes({xt:o.xs, yt:o.yt || [], yf:o.yf, xl:'x', yl:'F(x)', grid:false});
  var pts = [[xr[0], 0]].concat(o.xs.map(function(x, i){ return [x, i ? o.Fs[i - 1] : 0]; }));
  var prev = 0, xs = o.xs;
  mk('line', {x1:P.X(xr[0]), y1:P.Y(0), x2:P.X(xs[0]), y2:P.Y(0), class:'cdf'}, P.g);
  xs.forEach(function(x, i){ var F = o.Fs[i], xe = i < xs.length - 1 ? xs[i + 1] : xr[1];
    mk('line', {x1:P.X(x), y1:P.Y(F), x2:P.X(xe), y2:P.Y(F), class:'cdf'}, P.g);
    mk('line', {x1:P.X(x), y1:P.Y(prev), x2:P.X(x), y2:P.Y(F), class:'qline'}, P.g);
    mk('circle', {cx:P.X(x), cy:P.Y(prev), r:3.6, class:'odot'}, P.g);
    mk('circle', {cx:P.X(x), cy:P.Y(F), r:3.6, class:'fdot'}, P.g);
    if (o.flab && o.flab[i]) rtext(P.g, P.X(xe) - 4, P.Y(F) - 7, o.flab[i], 'ts', 'end');
    if (o.jlab && o.jlab[i]) rtext(P.g, P.X(x) + 6, P.Y((prev + F) / 2) + 4, o.jlab[i], 'tval', 'start');
    prev = F; });
  return P;
}

/* ---------- a density with a shaded area ----------
   o.f, o.xr, o.yr, o.shade: [[a, b, cls]], o.xt, o.yt, o.marks: [[x, label]] amber dashed verticals, o.text: [[x, y, str, cls, anchor]] (data coords) */
function dens(id, o){
  var b = o.box || {x:50, y:20, w:330, h:140};
  var P = new Plot(id, b, o.xr, o.yr);
  (o.shade || []).forEach(function(sh){ var a = sh[0], c = sh[1], n = 160, pts = [[a, 0]];
    for (var i = 0; i <= n; i++){ var x = a + (c - a) * i / n; pts.push([x, o.f(x)]); } pts.push([c, 0]);
    mk('polygon', {points:pts.map(function(p){ return P.X(p[0]).toFixed(1) + ',' + P.Y(Math.min(p[1], o.yr[1])).toFixed(1); }).join(' '), class:sh[2] || 'hit'}, P.g); });
  P.axes({xt:o.xt || [], yt:o.yt || [], xf:o.xf, yf:o.yf, xl:o.xl || 'x', yl:o.yl || 'f(x)', grid:false, xAtBottom:o.xAtBottom, yAtLeft:o.yAtLeft});
  (o.pieces || [[o.xr[0], o.xr[1]]]).forEach(function(pc){ P.fn(o.f, 'cv', pc[0], pc[1], o.n || 300); });
  (o.marks || []).forEach(function(m){ mk('line', {x1:P.X(m[0]), y1:P.Y(0), x2:P.X(m[0]), y2:P.b.y + 6, class:'qline'}, P.g);
    if (m[1]) rtext(P.g, P.X(m[0]) + (m[2] || 0), P.b.y + 2, m[1], 'tamber', 'middle'); });
  (o.text || []).forEach(function(t){ P.text(t[0], t[1], t[2], t[3] || 'ts', t[4] || 'middle'); });
  return P;
}

/* ---------- a region in the plane (joint densities) ----------
   o.xr, o.yr, o.box, o.poly: points of the support (data coords), o.hit: points of the region asked for,
   o.curves: [{f, a, b, lab, lx, ly}] boundary curves y = f(x), o.strip: {x, y1, y2} vertical or {y, x1, x2} horizontal integration strip */
function region(id, o){
  var b = o.box || {x:50, y:20, w:240, h:200};
  var P = new Plot(id, b, o.xr, o.yr);
  function pg(pts, cls){ return mk('polygon', {points:pts.map(function(p){ return P.X(p[0]).toFixed(1) + ',' + P.Y(p[1]).toFixed(1); }).join(' '), class:cls}, P.g); }
  if (o.poly) pg(o.poly, 'zone-blue');
  if (o.hit) pg(o.hit, 'hit');
  P.axes({xt:o.xt || [], yt:o.yt || [], xf:o.xf, yf:o.yf, xl:'x', yl:'y', grid:false});
  (o.curves || []).forEach(function(c){
    if (c.f) P.fn(c.f, 'bnd', c.a, c.b, 200); else P.poly(c.pts, 'bnd');
    if (c.lab) P.text(c.lx, c.ly, c.lab, c.cls || 'tblue', c.an || 'start'); });
  if (o.strip){ var st = o.strip, w = 0.025 * (o.xr[1] - o.xr[0]);
    if (st.x !== undefined){ P.rect(st.x - w, st.y1, st.x + w, st.y2, 'strip'); if (st.lab) P.text(st.x + (st.dx || 0.04), st.ly, st.lab, 'tamber', 'start'); }
    else { var h = 0.025 * (o.yr[1] - o.yr[0]); P.rect(st.x1, st.y - h, st.x2, st.y + h, 'strip'); if (st.lab) P.text(st.lx, st.y + (st.dy || 0.05), st.lab, 'tamber', 'start'); } }
  (o.text || []).forEach(function(t){ P.text(t[0], t[1], t[2], t[3] || 'ts', t[4] || 'middle'); });
  (o.dots || []).forEach(function(d){ mk('circle', {cx:P.X(d[0]), cy:P.Y(d[1]), r:3.2, class:'node'}, P.g); });
  return P;
}

/* ---------- test statistic against its reference density ----------
   o.f density, o.xr, o.yr, o.rej: [[a, b]] rejection intervals, o.stat: [value, label], o.crit: [[x, label]] */
function testFig(id, o){
  var P = dens(id, {f:o.f, xr:o.xr, yr:o.yr, box:o.box, shade:(o.rej || []).map(function(r){ return [r[0], r[1], 'rej']; }), xt:o.xt, xf:o.xf,
    xl:o.xl || 'x', yl:o.yl || ' ', marks:o.crit, text:o.text, xAtBottom:true});
  /* the observed statistic: a teal segment from the axis up to the curve, an arrow and its value under the axis */
  if (o.stat){ var x = P.X(o.stat[0]), y0 = P.Y(0);
    mk('line', {x1:x, y1:y0, x2:x, y2:P.Y(o.f(o.stat[0])), class:'br2'}, P.g);
    mk('line', {x1:x, y1:y0 + 26, x2:x, y2:y0 + 5, class:'arr-acc', 'marker-end':P.mk.acc}, P.g);
    rtext(P.g, x + (o.stat[2] || 0), y0 + 42, o.stat[1], 'tval', 'middle'); }
  return P;
}
