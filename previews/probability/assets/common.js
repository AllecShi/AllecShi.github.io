/* 概率统计 B 讲义 — shared runtime (from the physics template): nav, KaTeX, widgets, SVG drawing + plot helpers.
   Plain script (no modules, no fetch) so pages work when opened from file://  */
var CHAPTERS=[{"n": 1, "file": "ch0.html", "title": "记号与预备知识", "prefix": "0　", "desc": "你要能把一句话翻成区间，把区间画成图，再把图写回积分。每节先用纸遮住解法，写出下一行，再点开检查。"}, {"n": 2, "file": "ch1.html", "title": "随机事件与概率", "prefix": "1　", "desc": "抽到次品后追查来源，需要先写清你已经知道什么。用集合整理题意，再决定分母，比从文字里直接找乘法更可靠。"}, {"n": 3, "file": "ch2.html", "title": "随机变量及其分布", "prefix": "2　", "desc": "一个数可以从有限几个点抽出，也可以落在连续区间。前者把概率分给点，后者把概率分给面积，分布函数把两类问题统一起来。"}, {"n": 4, "file": "ch3.html", "title": "多维随机变量", "prefix": "3　", "desc": "把二维题想成一张表。离散时每格存一个概率，连续时每个小格的概率约为密度乘小格面积。选对行、列和切线，就能从同一张图读出不同问题。"}, {"n": 5, "file": "ch4.html", "title": "数字特征", "prefix": "4　", "desc": "同一份联合分布可以回答位置、波动和共同变化三个问题。先决定要平均的量，再乘上对应的概率权重。"}, {"n": 6, "file": "ch5.html", "title": "大数定律与中心极限定理", "prefix": "5　", "desc": "“至少有多大”可能只要求一个保证，“趋向哪个数”关注均值，“近似服从什么分布”关注波动。先分清题目要的是界、极限还是近似值。"}, {"n": 7, "file": "ch6.html", "title": "数理统计的基本概念", "prefix": "6　", "desc": "概率题给你模型，让你算数据出现的概率。统计题给你一批数据，要求你判断模型中的未知量。连接两者的是统计量在重复抽样中的分布。"}, {"n": 8, "file": "ch7.html", "title": "参数估计", "prefix": "7　", "desc": "点估计给出一个猜测值，区间估计还要描述抽样波动。遇到陌生密度，先辨认参数控制的是指数、尺度，还是允许取值的边界。"}, {"n": 9, "file": "ch8.html", "title": "假设检验", "prefix": "8　", "desc": "先决定什么样的数据会让你怀疑原假设，再计算样本离原假设有多远。方向写反，计算完全正确也可能得出相反的判断。"}, {"n": 17, "file": "lx1.html", "title": "练习卷 01", "prefix": "", "desc": ""}, {"n": 18, "file": "lx2.html", "title": "练习卷 02", "prefix": "", "desc": ""}, {"n": 19, "file": "lx3.html", "title": "练习卷 03", "prefix": "", "desc": ""}, {"n": 20, "file": "lx4.html", "title": "练习卷 04", "prefix": "", "desc": ""}, {"n": 21, "file": "lx5.html", "title": "练习卷 05", "prefix": "", "desc": ""}, {"n": 10, "file": "map.html", "title": "真题逐题索引", "prefix": "", "desc": ""}, {"n": 11, "file": "table.html", "title": "公式与查表", "prefix": "", "desc": ""}, {"n": 12, "file": "exam1.html", "title": "2020–21 · 1 · B", "prefix": "", "desc": ""}, {"n": 13, "file": "exam2.html", "title": "2023–24 · 1 · A", "prefix": "", "desc": ""}, {"n": 14, "file": "exam3.html", "title": "2024–25 · 2 · A", "prefix": "", "desc": ""}, {"n": 15, "file": "exam4.html", "title": "2024–25 · 2 · B", "prefix": "", "desc": ""}, {"n": 16, "file": "exam5.html", "title": "2025–26 · 1 · B", "prefix": "", "desc": ""}];

var SVGNS = 'http://www.w3.org/2000/svg';
/* numeric versions of main figures, drawn while the matching derivation is open: NUMFIG[id] = function(svgId){...} */
var NUMFIG = {};
function mk(tag, attrs, parent){
  var e = document.createElementNS(SVGNS, tag);
  for (var k in attrs) if (attrs[k] !== undefined && attrs[k] !== null) e.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(e);
  return e;
}
/* text with simple sub/superscripts: "V_{CC}", "R_b", "x^{2}" */
/* a prime outside any {…} group is written as a superscript, the way TeX sets k′, d′, O′ */
function primeSup(str){ var o = '', dep = 0; for (var i = 0; i < str.length; i++){ var c = str[i]; if (c === '{') dep++; else if (c === '}') dep--; o += (c === '′' && dep === 0) ? '^{′}' : c; } return o; }
function rtext(parent, x, y, str, cls, anchor){
  str = primeSup(String(str));
  var t = mk('text', {x:x, y:y, class:cls||'t', 'text-anchor':anchor||'start'}, parent);
  var re = /_\{([^}]*)\}|_([A-Za-z0-9'+−])|\^\{([^}]*)\}|\^([A-Za-z0-9])|([^_^]+)/g, m, off = 0, st = {num:false, unit:false};
  while ((m = re.exec(String(str))) !== null){
    var sub = m[1] !== undefined ? m[1] : m[2];
    var sup = m[3] !== undefined ? m[3] : m[4];
    if (sub !== undefined){ var s = mk('tspan', {dy: 4 - off, 'font-size':'0.74em'}, t); mathRun(s, sub, st, true); off = 4; }
    else if (sup !== undefined){ var s2 = mk('tspan', {dy: -6 - off, 'font-size':'0.74em'}, t); mathRun(s2, sup, st, false); off = -6; }
    else { var n = mk('tspan', {dy: -off}, t); mathRun(n, m[5], st, false); off = 0; }
  }
  return t;
}
/* typeset a label the way TeX would, with KaTeX's own fonts: variables in math italic (KaTeX_Math),
   numbers, operators, units and sin/cos/ln upright (KaTeX_Main); Chinese stays in the body font.
   st carries context across sub/superscripts: a word after "number + space" is a unit ("2.5×10^{−5} T") */
var MFN = /^(arctan|arcsin|arccos|sin|cos|tan|cot|ln|lg|exp|max|min|Var|Cov|Exp)/;
/* after "/" only unambiguous units count as units; a single letter (x/m, q/T, k/m) stays a variable unless written `m` */
var MUNIT = /^(cm|mm|km|nm|μm|ms|mA|mT|mV|Hz|kHz|MHz|rad|kg|Wb|Gs)$/;
function mathRun(parent, str, st, isSub){
  var re = /`([^`]*)`|([⺀-鿿＀-￯　-〿]+)|([A-Za-zα-ωΑ-ΩϕϑĀ̄]+)|([0-9]+(?:\.[0-9]+)?)|(\s+)|([\s\S])/g, m, segs = [];
  function push(txt, c){ var l = segs[segs.length - 1]; if (l && l.c === c) l.t += txt; else segs.push({t:txt, c:c}); }
  while ((m = re.exec(str)) !== null){
    if (m[1] !== undefined){ push(m[1], 'mn'); st.unit = true; st.num = st.slash = st.cjk = false; continue; }   // `A/m`: written upright on purpose
    m = [m[0], m[2], m[3], m[4], m[5], m[6]];
    var cjk = st.cjk; st.cjk = false;
    if (m[1]){ push(m[1], ''); st.num = st.unit = st.slash = false; st.cjk = true; }
    else if (m[3]){ push(m[3], 'mn'); st.num = true; st.unit = st.sp = st.slash = false; }
    else if (m[4]){ push(m[4], ''); if (st.num) st.sp = true; st.unit = st.slash = false; }
    else if (m[5]){ var ch = m[5];
      push(ch, 'mn');
      st.slash = ch === '/';
      if (ch === '/' && cjk) st.unit = true;   // 匝/m
      if (!(ch === '/' && st.unit)){ st.unit = false; if (!/[×.·−\-°′']/.test(ch)) st.num = false; }   // "×10^{…}" keeps the number going; "A/m" keeps the unit going
      st.sp = false; continue; }
    else { var w = m[2], sl = st.slash; st.slash = false;
      if (/^Id[lS]$/.test(w)){ push('I', 'mi'); push('d', 'mn'); push(w[2], 'mi'); st.num = false; continue; }      // current element I dl
      if ((((st.num && st.sp) || st.unit) && /^[A-Za-zμΩ]+$/.test(w) && !MFN.test(w)) || (sl && MUNIT.test(w))){ push(w, 'mn'); st.unit = true; st.num = false; st.sp = false; continue; }   // unit after "number " or in "x/cm"
      if (st.num && w === 'π'){ push(w, 'mi'); continue; }                                                           // "100π rad/s"
      st.num = false;
      var f = w.match(MFN);
      if (f){ push(f[1], 'mn'); w = w.slice(f[1].length); }
      else if (isSub && w.length > 2 && /^[a-z]+$/.test(w)){ push(w, 'mn'); continue; }                             // R_{max}, V_{CC}: word subscripts upright
      else if (w.length > 1 && w[0] === 'd' && /^d[A-Za-zΑ-Ωα-ω]$/.test(w)){ push('d', 'mn'); w = w.slice(1); }        // dl, dB, dΦ: upright d
      /* a letter followed by a combining macron (x̄, X̄) or the precomposed Ā: drawn with an overline, like \bar */
      for (var i = 0; i < w.length; i++){ var c = w[i];
        if (c === '̄') continue;
        if (c === 'Ā'){ segs.push({t:'A', c:'mi ov'}); continue; }
        if (w[i + 1] === '̄'){ segs.push({t:c, c:'mi ov'}); continue; }
        push(c, /[Α-Ω]/.test(c) ? 'mn' : 'mi'); }
    }
  }
  segs.forEach(function(sg){ if (!sg.c){ parent.appendChild(document.createTextNode(sg.t)); return; } var e = mk('tspan', {class:sg.c}, parent); e.textContent = sg.t; });
}
function addMarkers(svg){
  if (svg.__mk) return svg.__mk;
  var id = svg.id || ('s' + Math.random().toString(36).slice(2, 8));
  svg.id = id;
  var defs = mk('defs', {}, svg), names = {};
  ['ink', 'red', 'blue', 'acc', 'amber', 'green', 'violet'].forEach(function(c){
    /* slim notched head; the line ends inside the head so its square end never shows at the tip */
    var m = mk('marker', {id: id + '-' + c, viewBox:'0 0 12 8', refX:8, refY:4, markerWidth:7, markerHeight:4.67, orient:'auto-start-reverse'}, defs);
    mk('path', {d:'M0,0.4 L12,4 L0,7.6 L3,4 z', class:'mk-' + c}, m);
    names[c] = 'url(#' + id + '-' + c + ')';
  });
  svg.__mk = names;
  return names;
}

/* ===== Schematic drawing ===== */
function Sch(svgOrId){
  this.svg = typeof svgOrId === 'string' ? document.getElementById(svgOrId) : svgOrId;
  this.mk = addMarkers(this.svg);
  this.g = mk('g', {}, this.svg);
}
Sch.prototype = {
  line: function(x1, y1, x2, y2, cls){ return mk('line', {x1:x1, y1:y1, x2:x2, y2:y2, class:cls||'w'}, this.g); },
  wire: function(){ var a = arguments, pts = []; for (var i = 0; i < a.length; i += 2) pts.push(a[i] + ',' + a[i+1]);
    return mk('polyline', {points:pts.join(' '), class:'w'}, this.g); },
  hl: function(pts, cls){ return mk('polyline', {points:pts.map(function(p){return p.join(',');}).join(' '), class:cls||'path-hl'}, this.g); },
  text: function(x, y, s, cls, anchor){ return rtext(this.g, x, y, s, cls, anchor); },
  node: function(x, y){ return mk('circle', {cx:x, cy:y, r:3.2, class:'node'}, this.g); },
  term: function(x, y){ return mk('circle', {cx:x, cy:y, r:3.8, class:'term'}, this.g); },
  pm: function(x, y, s){ var t = mk('text', {x:x, y:y + 5, class:'pm', 'text-anchor':'middle'}, this.g); t.textContent = s === '-' ? '−' : s; return t; },
  gnd: function(x, y){ this.line(x, y, x, y + 8); this.line(x - 11, y + 8, x + 11, y + 8); this.line(x - 7, y + 12, x + 7, y + 12); this.line(x - 3, y + 16, x + 3, y + 16); },
  arrow: function(x1, y1, x2, y2, lab, color, lx, ly){
    color = color || 'red';
    mk('line', {x1:x1, y1:y1, x2:x2, y2:y2, class:'arr-' + color, 'marker-end':this.mk[color === 'acc' ? 'acc' : color]}, this.g);
    if (lab) rtext(this.g, lx !== undefined ? lx : (x1 + x2) / 2 + 6, ly !== undefined ? ly : (y1 + y2) / 2 - 6, lab, 't' + (color === 'acc' ? 'val' : color));
  },
  box: function(x, y, w, h){ return mk('rect', {x:x, y:y, width:w, height:h, class:'box-dash', rx:4}, this.g); },
  /* generic two-terminal element: body drawn in local coords along +x, centered */
  _two: function(x1, y1, x2, y2, L, body, o, hw){
    hw = hw || 7;
    var dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy), ux = dx / len, uy = dy / len, mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
    this.line(x1, y1, mx - ux * L / 2, my - uy * L / 2);
    this.line(mx + ux * L / 2, my + uy * L / 2, x2, y2);
    var g = mk('g', {transform:'translate(' + mx + ',' + my + ') rotate(' + (Math.atan2(dy, dx) * 180 / Math.PI) + ')'}, this.g);
    body(g);
    o = o || {};
    var vert = Math.abs(uy) > 0.5, side = o.side || (vert ? 'r' : 't'), off = o.off || 0;
    var lab = o.lab, val = o.val;
    if (vert){
      var xx = side === 'r' ? mx + hw + 7 + off : mx - hw - 7 - off, an = side === 'r' ? 'start' : 'end';
      if (lab && val){ rtext(this.g, xx, my - 3, lab, 't', an); rtext(this.g, xx, my + 15, val, 'tval', an); }
      else if (lab) rtext(this.g, xx, my + 5, lab, 't', an);
      else if (val) rtext(this.g, xx, my + 5, val, 'tval', an);
    } else {
      var yy = side === 't' ? my - hw - 7 - off : my + hw + 17 + off;
      var txt = [lab, val].filter(Boolean);
      if (lab) rtext(this.g, mx - (val ? 4 : 0), yy, lab, 't', val ? 'end' : 'middle');
      if (val) rtext(this.g, mx + (lab ? 4 : 0), yy, val, 'tval', lab ? 'start' : 'middle');
    }
    return {mx:mx, my:my, ux:ux, uy:uy, vert:vert, side:side};
  },
  /* dimension line with end ticks; label offset (dx,dy) from the middle */
  dim: function(x1, y1, x2, y2, lab, dx, dy, anchor){
    mk('line', {x1:x1, y1:y1, x2:x2, y2:y2, class:'dim', 'marker-start':this.mk.ink, 'marker-end':this.mk.ink}, this.g);
    if (lab) rtext(this.g, (x1 + x2) / 2 + (dx || 0), (y1 + y2) / 2 + (dy === undefined ? -6 : dy), lab, 'ts', anchor || 'middle');
  },
  /* filled polygon / circle helpers */
  poly: function(pts, cls){ return mk('polygon', {points:pts.map(function(p){ return p.join(','); }).join(' '), class:cls || 'body'}, this.g); },
  circ: function(x, y, r, cls){ return mk('circle', {cx:x, cy:y, r:r, class:cls || 'body'}, this.g); },
  path: function(d, cls, mkEnd){ return mk('path', {d:d, class:cls || 'w', 'marker-end':mkEnd ? this.mk[mkEnd] : null}, this.g); },
  /* small dot (particle / point) */
  pt: function(x, y, lab, dx, dy, cls){ mk('circle', {cx:x, cy:y, r:3.4, class:'node'}, this.g); if (lab) rtext(this.g, x + (dx === undefined ? 7 : dx), y + (dy === undefined ? -6 : dy), lab, cls || 't', (dx || 7) < 0 ? 'end' : 'start'); }
};

/* ===== small utilities ===== */
/* fixed decimals with a real minus sign; never a bare leading dot */
function nf(v, d){ d = d === undefined ? 2 : d; var s = Math.abs(v).toFixed(d); return (v < 0 && +s !== 0 ? '−' : '') + s; }
/* several lines of text */
function rows(s, x, y, arr, cls, an, dy){ arr.forEach(function(t, i){ if (t) s.text(x, y + i * (dy || 21), t, (typeof cls === 'object' ? cls[i] : cls) || 'ts', an); }); }
Sch.prototype.vec = function(x1, y1, x2, y2, c, lab, lx, ly, an){
  this.arrow(x1, y1, x2, y2, '', c);
  if (lab) this.text(lx === undefined ? x2 + 6 : lx, ly === undefined ? y2 + 5 : ly, lab, c === 'acc' ? 'tval' : 't' + c, an);
};

/* ===== Plot helper ===== */
function Plot(svgOrId, box, xr, yr){
  this.svg = typeof svgOrId === 'string' ? document.getElementById(svgOrId) : svgOrId;
  this.mk = addMarkers(this.svg);
  this.b = box; this.xr = xr; this.yr = yr;
  this.g = mk('g', {}, this.svg);
  this.d = mk('g', {}, this.svg);
}
Plot.prototype = {
  X: function(v){ var b = this.b; return b.x + (v - this.xr[0]) / (this.xr[1] - this.xr[0]) * b.w; },
  Y: function(v){ var b = this.b; return b.y + b.h - (v - this.yr[0]) / (this.yr[1] - this.yr[0]) * b.h; },
  axes: function(o){
    o = o || {}; var b = this.b, self = this, g = this.g;
    var ax = (this.yr[0] <= 0 && this.yr[1] >= 0 && !o.xAtBottom) ? this.Y(0) : b.y + b.h;
    var ay = (this.xr[0] <= 0 && this.xr[1] >= 0 && !o.yAtLeft) ? this.X(0) : b.x;
    (o.xt || []).forEach(function(v){ if (o.grid !== false) mk('line', {x1:self.X(v), y1:b.y, x2:self.X(v), y2:b.y + b.h, class:'grid'}, g);
      /* o.xtShift: label just right of its tick, for plots whose vertical segments sit exactly on the ticks */
      var sh = o.xtShift; rtext(g, self.X(v) + (sh ? 4 : 0), ax + 16, o.xf ? o.xf(v) : String(v), 'ts', sh ? 'start' : 'middle'); });
    (o.yt || []).forEach(function(v){ if (o.grid !== false) mk('line', {x1:b.x, y1:self.Y(v), x2:b.x + b.w, y2:self.Y(v), class:'grid'}, g);
      /* y axis through the middle: labels go to the left edge of the plot, clear of the curves */
      rtext(g, (ay > b.x + 1 ? b.x : ay) - 6, self.Y(v) + 4, o.yf ? o.yf(v) : String(v), 'ts', 'end'); });
    mk('line', {x1:b.x - 4, y1:ax, x2:b.x + b.w + 10, y2:ax, class:'axis', 'marker-end':this.mk.ink}, g);
    mk('line', {x1:ay, y1:b.y + b.h + 4, x2:ay, y2:b.y - 10, class:'axis', 'marker-end':this.mk.ink}, g);
    if (o.xl) rtext(g, b.x + b.w + 16, ax - 4, o.xl, 't');
    if (o.yl) rtext(g, ay + 8, b.y - 2, o.yl, 't');
    return this;
  },
  /* sample f over [a,b]; values outside y-range break the path */
  fn: function(f, cls, a, bnd, n, layer){
    a = a === undefined ? this.xr[0] : a; bnd = bnd === undefined ? this.xr[1] : bnd; n = n || 400;
    var d = '', pen = false, lo = this.yr[0] - (this.yr[1] - this.yr[0]) * 0.02, hi = this.yr[1] + (this.yr[1] - this.yr[0]) * 0.02;
    for (var i = 0; i <= n; i++){ var x = a + (bnd - a) * i / n, y = f(x);
      if (!isFinite(y) || y < lo || y > hi){ pen = false; continue; }
      d += (pen ? 'L' : 'M') + this.X(x).toFixed(1) + ',' + this.Y(y).toFixed(1); pen = true; }
    return mk('path', {d:d, class:cls || 'cv'}, layer || this.g);
  },
  poly: function(pts, cls, layer){ var self = this;
    return mk('polyline', {points:pts.map(function(p){ return self.X(p[0]).toFixed(1) + ',' + self.Y(p[1]).toFixed(1); }).join(' '), class:cls || 'cv'}, layer || this.g); },
  text: function(x, y, s, cls, anchor, layer){ return rtext(layer || this.g, this.X(x), this.Y(y), s, cls || 'ts', anchor); },
  dot: function(x, y, layer){ return mk('circle', {cx:this.X(x), cy:this.Y(y), r:6, class:'dot'}, layer || this.d); },
  rect: function(x1, y1, x2, y2, cls, layer){ return mk('rect', {x:this.X(Math.min(x1, x2)), y:this.Y(Math.max(y1, y2)), width:Math.abs(this.X(x2) - this.X(x1)), height:Math.abs(this.Y(y2) - this.Y(y1)), class:cls || 'zone'}, layer || this.g); },
  vline: function(x, cls, layer){ return mk('line', {x1:this.X(x), y1:this.b.y, x2:this.X(x), y2:this.b.y + this.b.h, class:cls || 'cvdash'}, layer || this.g); },
  hline: function(y, cls, layer){ return mk('line', {x1:this.b.x, y1:this.Y(y), x2:this.b.x + this.b.w, y2:this.Y(y), class:cls || 'cvdash'}, layer || this.g); },
  clear: function(){ this.d.innerHTML = ''; return this.d; }
};

/* ===== Slider binding: <input type=range id=..> + <output for=..> ===== */
/* text written by scripts that contains \( … \): typeset it like the rest of the page */
var TEXOPT = {delimiters:[{left:'\\[', right:'\\]', display:true}, {left:'\\(', right:'\\)', display:false}], throwOnError:false, strict:false};
function setTex(el, str){ el.textContent = str; if (window.renderMathInElement) renderMathInElement(el, TEXOPT); }
/* slider readouts: fmt[id](value) returns TeX (without delimiters) */
function bindSliders(ids, fmt, cb){
  function run(){ var v = {}; ids.forEach(function(id){ var el = document.getElementById(id); v[id] = parseFloat(el.value);
      var out = document.querySelector('output[for="' + id + '"]'); if (out) setTex(out, '\\(' + (fmt && fmt[id] ? fmt[id](v[id]) : el.value) + '\\)'); });
    cb(v); }
  ids.forEach(function(id){ document.getElementById(id).addEventListener('input', run); });
  run();
  return run;
}

/* ===== Page init: nav, toc, widgets, KaTeX ===== */
function initPage(chNum){
  // loose text / inline tags directly inside a figure panel -> one block, so the wide two-column grid keeps them together
  document.querySelectorAll('article .panel').forEach(function(p){
    var INL = /^(B|I|EM|STRONG|SPAN|A|SUB|SUP|CODE|BR)$/, run = [];
    function flush(){ if (!run.length) return; if (run.some(function(n){ return n.nodeType === 1 || n.textContent.trim(); })){
      var w = document.createElement('div'); w.className = 'ptext'; run[0].before(w); run.forEach(function(n){ w.appendChild(n); }); } run = []; }
    Array.prototype.slice.call(p.childNodes).forEach(function(n){ if (n.nodeType === 3 || (n.nodeType === 1 && INL.test(n.tagName))) run.push(n); else flush(); });
    flush();
  });
  var here = CHAPTERS.filter(function(c){ return c.n === chNum; })[0];
  var idx = CHAPTERS.indexOf(here), prev = idx > 0 ? CHAPTERS[idx - 1] : null, next = here && idx < CHAPTERS.length - 1 ? CHAPTERS[idx + 1] : null;
  // sidebar (desktop: fixed on the left, no top bar; phones: slides in from a slim top bar)
  try { var th = localStorage.getItem('probabilityB-theme'); if (th) document.documentElement.setAttribute('data-theme', th); } catch(e){}
  var layout = document.querySelector('.layout');
  var side = document.querySelector('nav.toc');
  if (!side){ side = document.createElement('nav'); layout.insertBefore(side, layout.firstChild); }
  side.className = 'sidebar'; side.setAttribute('aria-label', '目录');
  var hs = document.querySelectorAll('article h2[id]');
  var html = '<div class="sb-book">练习卷导学 · 图解自学讲义</div><a class="sb-title" href="index.html">概率统计 B</a>' +
    '<a class="sb-home' + (chNum === 0 ? ' on' : '') + '" href="index.html">首页 · 学习路线</a><div class="sb-group-t">章节</div><ol>';
  CHAPTERS.forEach(function(c){
    var cur = c.n === chNum;
    html += '<li' + (cur ? ' class="cur"' : '') + '><a class="sb-ch" href="' + c.file + '"><span>' + c.prefix + c.title + '</span></a>';
    if (cur){ html += '<div class="sb-secs">' + Array.prototype.map.call(hs, function(h){
        var n = h.querySelector('.n'), t = h.innerHTML.replace(/<span class="n">[^<]*<\/span>/, '').replace(/<a [^>]*class="src"[^>]*>[^<]*<\/a>/g, '').trim();
        return '<a href="#' + h.id + '">' + (n ? '<span class="sn">' + n.textContent + '</span>' : '') + '<span>' + t + '</span></a>'; }).join('') + '</div>'; }
    html += '</li>';
  });
  html += '</ol>';
  html += '<div class="sb-tools"><div>外观：<button type="button" id="themeBtn"></button></div>' +
    '<div class="sb-cols" id="sbCols" hidden>栏数：<button type="button" data-c="1">1</button><button type="button" data-c="2">2</button><button type="button" data-c="3">3</button>' +
    '<button type="button" class="lock" title="锁定栏数（缩放时也保持）" aria-pressed="false"></button></div></div>';
  side.innerHTML = html;
  var themeBtn = document.getElementById('themeBtn');
  function thGet(){ try { return localStorage.getItem('probabilityB-theme'); } catch(e){ return null; } }
  function thLabel(){ var t = thGet(); themeBtn.textContent = t === 'dark' ? '深色' : t === 'light' ? '浅色' : '跟随系统'; }
  themeBtn.addEventListener('click', function(){
    var t = thGet(), nt = t === null ? 'light' : t === 'light' ? 'dark' : null;
    if (nt) document.documentElement.setAttribute('data-theme', nt); else document.documentElement.removeAttribute('data-theme');
    try { nt ? localStorage.setItem('probabilityB-theme', nt) : localStorage.removeItem('probabilityB-theme'); } catch(e){}
    thLabel(); });
  thLabel();
  var links = side.querySelectorAll('.sb-secs a');
  if (links.length){
    var io = new IntersectionObserver(function(ents){ ents.forEach(function(en){ if (en.isIntersecting){
      links.forEach(function(a){ var on = a.getAttribute('href') === '#' + en.target.id; a.classList.toggle('on', on);
        if (on && side.scrollHeight > side.clientHeight){ var r = a.getBoundingClientRect(), sr = side.getBoundingClientRect(); if (r.top < sr.top || r.bottom > sr.bottom) a.scrollIntoView({block:'nearest'}); } }); } }); }, {rootMargin:'-10% 0px -80% 0px'});
    hs.forEach(function(h){ io.observe(h); });
  }
  // phone top bar
  var bar = document.createElement('div'); bar.className = 'topbar';
  bar.innerHTML = '<button type="button" class="menu" aria-expanded="false">目录</button><span>' + (here ? here.prefix + here.title : '概率统计 B') + '</span>';
  document.body.insertBefore(bar, document.body.firstChild);
  var mask = document.createElement('div'); mask.className = 'sb-mask'; document.body.appendChild(mask);
  var menu = bar.querySelector('.menu');
  function setOpen(v){ document.body.classList.toggle('sb-open', v); menu.setAttribute('aria-expanded', v ? 'true' : 'false'); }
  menu.addEventListener('click', function(){ setOpen(!document.body.classList.contains('sb-open')); });
  mask.addEventListener('click', function(){ setOpen(false); });
  side.addEventListener('click', function(e){ if (e.target.closest('a')) setOpen(false); });

  // prev / next at the bottom of the article
  var art = document.querySelector('article');
  if (art && here){
    var pn = document.createElement('nav'); pn.className = 'page-nav'; pn.setAttribute('aria-label', '上一章 / 下一章');
    pn.innerHTML = (prev ? '<a class="pv" href="' + prev.file + '"><small>上一页</small>' + prev.prefix + prev.title + '</a>' : '<a class="pv" href="index.html"><small>返回</small>首页 · 学习路线</a>') +
      (next ? '<a class="nx" href="' + next.file + '"><small>下一页</small>' + next.prefix + next.title + '</a>' : '<span></span>');
    art.appendChild(pn);
  }
  // very wide screens (or a page zoomed far out): each numbered section (h2) becomes a card and the
  // cards are laid out in 2-3 columns, every next card going into the currently shortest column.
  // Done before KaTeX so moving the sections touches a light DOM and forces no extra layout.
  document.body.dataset.cols = '1';
  if (art && chNum > 0 && !document.body.dataset.nomason) masonry(art);

  // slide refs: <a class="src" data-s="48">S48</a> (chapter = this page) or data-s="2:48"
  function slideUrl(spec){ var p = String(spec).split(':'); var ch = p.length > 1 ? p[0] : chNum, s = p.length > 1 ? p[1] : p[0]; return {ch:+ch, s:+s, url:'img/ch' + ch + '/s' + s + '.jpg'}; }
  var lb = null, cur = null;
  /* prev / next step through the slides this page cites (a range S31–S33 counts every page in it);
     chapters that publish only the cited slides rely on this, the older ones keep their full set */
  var REFS = [], seen = {};
  function addRef(ch, s){ var k = ch + ':' + s; if (!seen[k]){ seen[k] = 1; REFS.push({ch:ch, s:s}); } }
  document.querySelectorAll('.src[data-s], figure.sl[data-s]').forEach(function(a){ var u = slideUrl(a.dataset.s); addRef(u.ch, u.s);
    var t = a.nextSibling, b = t && t.nextSibling;
    if (t && t.nodeType === 3 && t.nodeValue === '–' && b && b.nodeType === 1 && b.classList.contains('src')){ var v = slideUrl(b.dataset.s); if (v.ch === u.ch) for (var i = u.s + 1; i < v.s; i++) addRef(u.ch, i); } });
  REFS.sort(function(a, b){ return a.ch - b.ch || a.s - b.s; });
  function refIdx(){ for (var i = 0; i < REFS.length; i++) if (REFS[i].ch === cur.ch && REFS[i].s === cur.s) return i; return -1; }
  function openLB(spec){
    cur = slideUrl(spec);
    if (refIdx() < 0){ addRef(cur.ch, cur.s); REFS.sort(function(a, b){ return a.ch - b.ch || a.s - b.s; }); }   // a page opened from the full gallery
    if (!lb){ lb = document.createElement('div'); lb.className = 'lightbox'; lb.hidden = true;
      lb.innerHTML = '<img alt="课件页"><div class="bar"><button type="button" data-d="-1">上一页</button><span class="lbn"></span><button type="button" data-d="1">下一页</button><button type="button" data-x="1">关闭 (Esc)</button></div>';
      document.body.appendChild(lb);
      lb.addEventListener('click', function(e){ var t = e.target;
        if (t.dataset.d){ var i = Math.min(REFS.length - 1, Math.max(0, refIdx() + (+t.dataset.d))); if (REFS[i]) openLB(REFS[i].ch + ':' + REFS[i].s); }
        else if (t.dataset.x || t === lb) lb.hidden = true; });
      document.addEventListener('keydown', function(e){ if (lb.hidden) return; if (e.key === 'Escape') lb.hidden = true;
        if (e.key === 'ArrowRight') lb.querySelector('[data-d="1"]').click(); if (e.key === 'ArrowLeft') lb.querySelector('[data-d="-1"]').click(); });
    }
    var ri = refIdx(); lb.querySelector('img').src = cur.url; lb.querySelector('.lbn').textContent = '第' + cur.ch + '章 课件 第' + cur.s + '页（本页引用 ' + (ri + 1) + ' / ' + REFS.length + '）'; lb.hidden = false;
    lb.querySelector('[data-d="-1"]').disabled = ri <= 0; lb.querySelector('[data-d="1"]').disabled = ri >= REFS.length - 1;
  }
  document.querySelectorAll('.src[data-s]').forEach(function(a){ if (!a.textContent.trim()) a.textContent = '课件 S' + String(a.dataset.s).split(':').pop();
    a.setAttribute('role', 'button'); a.tabIndex = 0;
    a.addEventListener('click', function(e){ e.preventDefault(); openLB(a.dataset.s); });
    a.addEventListener('keydown', function(e){ if (e.key === 'Enter') openLB(a.dataset.s); }); });
  // inline slide figures: <figure class="sl" data-s="48">caption</figure>
  document.querySelectorAll('figure.sl[data-s]').forEach(function(f){ var u = slideUrl(f.dataset.s), cap = f.innerHTML;
    f.innerHTML = '<img loading="lazy" src="' + u.url + '" alt="课件第' + u.s + '页"><figcaption>课件 S' + u.s + (cap ? '：' + cap : '') + '</figcaption>';
    f.querySelector('img').addEventListener('click', function(){ openLB(f.dataset.s); }); });
  // full gallery
  document.querySelectorAll('details.gallery').forEach(function(d){
    d.addEventListener('toggle', function(){ if (!d.open || d.__done) return; d.__done = true; var c = here, h = '';
      for (var i = 1; i <= c.slides; i++) h += '<div><img loading="lazy" src="img/ch' + c.n + '/s' + i + '.jpg" data-s="' + i + '" alt="S' + i + '"><span>S' + i + '</span></div>';
      var box = document.createElement('div'); box.className = 'gal'; box.innerHTML = h; d.appendChild(box);
      box.addEventListener('click', function(e){ if (e.target.dataset.s) openLB(e.target.dataset.s); }); }); });

  // reveal steps
  document.querySelectorAll('.reveal').forEach(function(r){
    var steps = r.querySelectorAll('.rs'), k = 0;
    steps.forEach(function(s, i){ s.hidden = true; var sn = document.createElement('span'); sn.className = 'sn'; sn.textContent = '第' + (i + 1) + '步'; s.insertBefore(sn, s.firstChild); });
    var c = document.createElement('div'); c.className = 'rctl';
    c.innerHTML = '<button type="button" class="nx">先自己想，再看第 1 步</button><button type="button" class="al">显示全部</button><button type="button" class="rz">收起</button>';
    r.appendChild(c);
    function upd(){ steps.forEach(function(s, i){ s.hidden = i >= k; });
      var nx = c.querySelector('.nx'); nx.disabled = k >= steps.length; nx.textContent = k >= steps.length ? '已全部显示' : (k === 0 ? '先自己想，再看第 1 步' : '下一步（第 ' + (k + 1) + ' / ' + steps.length + ' 步）');
      setTimeout(function(){ fitSvgs(r); wideMath(r); }, 0); }
    c.querySelector('.nx').onclick = function(){ k = Math.min(steps.length, k + 1); upd(); };
    c.querySelector('.al').onclick = function(){ k = steps.length; upd(); };
    c.querySelector('.rz').onclick = function(){ k = 0; upd(); };
    upd();
  });
  // tabs
  document.querySelectorAll('.tabs').forEach(function(t){
    var btns = t.querySelectorAll(':scope > .tabbar > button'), pans = t.querySelectorAll(':scope > .tab');
    function show(i){ btns.forEach(function(b, j){ b.classList.toggle('on', i === j); }); pans.forEach(function(p, j){ p.hidden = i !== j; }); if (t.__on) t.__on(i); }
    btns.forEach(function(b, i){ b.type = 'button'; b.onclick = function(){ show(i); }; });
    show(0);
  });
  // quiz
  document.querySelectorAll('.q[data-a]').forEach(function(q){
    var a = +q.dataset.a, ex = q.querySelector('.qex'), bs = q.querySelectorAll('.opts button');
    var hint = document.createElement('div'); hint.className = 'qhint'; hint.hidden = true; q.appendChild(hint);
    if (ex) ex.hidden = true;
    bs.forEach(function(b, i){ b.type = 'button'; b.onclick = function(){ bs.forEach(function(x){ x.classList.remove('right', 'wrong'); });
      if (i === a){ b.classList.add('right'); if (ex){ ex.hidden = false; setTimeout(function(){ wideMath(ex); }, 0); } hint.hidden = true; }
      else { b.classList.add('wrong'); hint.hidden = false; hint.textContent = '✗ 不对，再想想。' + (q.dataset.hint || '回到上面对应的图看看。'); if (ex) ex.hidden = true; } }; });
  });
  // KaTeX
  if (window.renderMathInElement){
    renderMathInElement(document.body, {delimiters:[{left:'\\[', right:'\\]', display:true}, {left:'\\(', right:'\\)', display:false}], throwOnError:false, strict:false,
      ignoredTags:['script', 'noscript', 'style', 'textarea', 'pre', 'code', 'option', 'svg']});
  }
  // subscripts in text written by scripts (readouts, buttons): U_BE -> U<sub>BE</sub>
  fixSubs(document.body);
  // phones: figures always fit the screen width; tap one to see it large (scrollable)
  document.querySelectorAll('.fig').forEach(function(f){
    var svgs = f.querySelectorAll(':scope > svg'); if (!svgs.length) return;
    var h = document.createElement('div'); h.className = 'zoomhint'; h.textContent = '点图放大查看'; svgs[svgs.length - 1].after(h);
    svgs.forEach(function(sv){ sv.addEventListener('click', function(e){
      if (!matchMedia('(max-width:700px)').matches) return;
      var z = document.createElement('div'); z.className = 'figzoom';
      z.innerHTML = '<div class="fzbar"><span>左右滑动查看全图</span><button type="button">关闭</button></div>';
      var c = sv.cloneNode(true); c.removeAttribute('id'); c.style.cursor = 'zoom-out'; z.appendChild(c);
      document.body.appendChild(z); document.body.style.overflow = 'hidden';
      function close(){ z.remove(); document.body.style.overflow = ''; }
      z.querySelector('button').onclick = close; c.onclick = close; }); });
  });
  // grow each figure's viewBox so no label is cut off at the edge (lazily: only figures near the screen)
  fitLazy();
  if (art && art.__relay) art.__relay();
  // a derivation tagged data-fig/data-draw relabels the main figure with numbers while it is open
  document.querySelectorAll('details[data-fig][data-draw]').forEach(function(d){
    var svg = document.getElementById(d.dataset.fig), f = NUMFIG[d.dataset.draw], saved = null;
    if (!svg || !f) return;
    d.addEventListener('toggle', function(){
      if (d.open){
        if (!saved) saved = {html:svg.innerHTML, vb:svg.getAttribute('viewBox'), mk:svg.__mk};
        svg.innerHTML = ''; svg.__mk = null; svg.setAttribute('viewBox', d.dataset.vb); f(svg.id); svg.classList.add('numon');
      } else if (saved){
        svg.innerHTML = saved.html; svg.__mk = saved.mk; svg.setAttribute('viewBox', saved.vb); svg.classList.remove('numon');
      }
      setTimeout(function(){ fitSvgs(svg.parentNode); }, 0);
    });
  });
  /* opening a fold / switching a tab: re-fit only the figures inside it */
  document.querySelectorAll('.tabs > .tabbar > button, details').forEach(function(b){ var scope = b.tagName === 'DETAILS' ? b : b.closest('.tabs');
    b.addEventListener(b.tagName === 'DETAILS' ? 'toggle' : 'click', function(){ setTimeout(function(){ fitSvgs(scope); wideMath(scope); }, 0); }); });
  /* text written later by scripts (readouts, buttons): fix subscripts in what was added / changed only.
     Attached after masonry so moving the sections around is not re-scanned. */
  new MutationObserver(function(ms){
    var set = new Set();
    ms.forEach(function(m){
      if (m.type === 'characterData'){ if (m.target.parentNode) set.add(m.target.parentNode); return; }
      m.addedNodes.forEach(function(n){
        if (n.nodeType === 3){ if (n.parentNode) set.add(n.parentNode); }
        else if (n.nodeType === 1 && !(n.classList && (n.classList.contains('sec') || n.classList.contains('mcol') || n.classList.contains('mason')))) set.add(n);
      });
    });
    set.forEach(function(el){ fixSubs(el); });
  }).observe(document.body, {childList:true, subtree:true, characterData:true});
  /* formulas too wide for their line (phones): checked once the page has been laid out, and again when the width changes */
  var wmW = 0; function wmAll(){ if (window.innerWidth === wmW) return; wmW = window.innerWidth; wideMath(document); }
  if (document.readyState === 'complete') setTimeout(wmAll, 0); else addEventListener('load', function(){ setTimeout(wmAll, 0); });
  var wmT; addEventListener('resize', function(){ clearTimeout(wmT); wmT = setTimeout(wmAll, 200); });
  if (location.hash){ var t0 = document.getElementById(location.hash.slice(1)); if (t0) setTimeout(function(){ t0.scrollIntoView(); }, 50); }
}

function masonry(art){
  var h2s = Array.prototype.slice.call(art.querySelectorAll(':scope > h2'));
  if (h2s.length < 3) return;
  var box = document.createElement('div'); box.className = 'mason'; h2s[0].before(box);
  var secs = h2s.map(function(h){
    var sec = document.createElement('section'); sec.className = 'sec'; box.appendChild(sec);
    var n = h;
    while (n){ var nx = n.nextSibling; sec.appendChild(n); n = nx;
      if (n && n.nodeType === 1 && (n.tagName === 'H2' || n.classList.contains('page-nav'))) break; }
    return sec;
  });
  var cur = 0, KEY = 'probabilityB-cols', locked = null, manual = 0;
  try { locked = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch(e){}
  /* recommended: one column until the page is really wide; phones always one */
  /* matchMedia instead of innerWidth: reading innerWidth on a phone forces a full layout of the page mid-script */
  function mq(w){ return matchMedia('(min-width:' + w + 'px)').matches; }
  function rec(){ return mq(3600) ? 3 : (mq(2400) ? 2 : 1); }
  function want(){ if (!mq(900)) return 1; return locked ? locked : (manual || rec()); }
  var ui = document.getElementById('sbCols'), LOCK = '<svg viewBox="0 0 16 16" width="14" height="14"><rect x="3" y="7" width="10" height="7" rx="1.5" fill="currentColor"/><path d="M5 7V5a3 3 0 0 1 6 0' + '%' + '" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
  function sync(){
    if (!ui) return; ui.hidden = false;
    ui.querySelectorAll('[data-c]').forEach(function(b){ b.classList.toggle('on', +b.dataset.c === cur); });
    var lk = ui.querySelector('.lock'); lk.classList.toggle('on', !!locked); lk.setAttribute('aria-pressed', locked ? 'true' : 'false');
    lk.innerHTML = LOCK.replace('%', locked ? 'v2' : 'v0'); lk.title = locked ? '已锁定为 ' + locked + ' 栏，点击解锁' : '锁定栏数（缩放时也保持）';
  }
  function save(){ try { if (locked) localStorage.setItem(KEY, JSON.stringify(locked)); else localStorage.removeItem(KEY); } catch(e){} }
  if (ui){
    ui.querySelectorAll('[data-c]').forEach(function(b){ b.addEventListener('click', function(){
      var n = +b.dataset.c; if (locked){ locked = n; save(); } else manual = n; lay(); }); });
    ui.querySelector('.lock').addEventListener('click', function(){
      if (locked){ manual = locked; locked = null; } else { locked = cur; manual = 0; } save(); sync(); });
  }
  function lay(){
    var n = want(); document.body.dataset.cols = String(n); if (n === cur){ sync(); return; } cur = n;
    box.innerHTML = ''; box.className = 'mason' + (n > 1 ? ' on' : '');
    if (n === 1){ secs.forEach(function(sec){ box.appendChild(sec); }); }
    else {
      var cols = []; for (var i = 0; i < n; i++){ var c = document.createElement('div'); c.className = 'mcol'; box.appendChild(c); cols.push(c); }
      secs.forEach(function(sec){ var c = cols.reduce(function(a, b){ return b.offsetHeight < a.offsetHeight ? b : a; }); c.appendChild(sec); });
    }
    if (n > 1 || secs.__laid) fitLazy(); secs.__laid = true; sync();
  }
  lay();
  /* multi-column: balance the columns again once formulas are typeset (heights change) */
  art.__relay = function(){ if (cur > 1){ cur = 0; lay(); } };
  /* zooming / resizing drops a choice that was not locked and goes back to the recommended count */
  var tm, lastW = null; addEventListener('load', function(){ lastW = window.innerWidth; });
  window.addEventListener('resize', function(){ clearTimeout(tm); tm = setTimeout(function(){
    if (window.innerWidth === lastW) return; lastW = window.innerWidth; manual = 0; lay(); }, 150); });
}


/* ===== text subscripts written at runtime ===== */
var SUB_RE = /([A-Za-z0-9)α-ωΑ-Ω'])(?:_\{([^}]*)\}|_([A-Za-z0-9']+)|\^\{([^}]*)\})/;
var SUB_SKIP = 'svg,script,style,.katex,textarea,option,sub,sup';
function fixSubs(root){
  if (!root || root.nodeType !== 1 || !root.isConnected || root.closest(SUB_SKIP)) return;
  /* skip whole KaTeX / SVG subtrees at once instead of testing every text node with closest() */
  var w = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {acceptNode: function(n){
    if (n.nodeType === 1) return n.matches(SUB_SKIP) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_SKIP;
    return SUB_RE.test(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP; }}), n, todo = [];
  while ((n = w.nextNode())) todo.push(n);
  todo.forEach(function(n){
    var f = document.createDocumentFragment(), s = n.nodeValue, m;
    while ((m = SUB_RE.exec(s))){
      f.appendChild(document.createTextNode(s.slice(0, m.index + 1)));
      var sub = m[2] !== undefined ? m[2] : m[3], e = document.createElement(sub !== undefined ? 'sub' : 'sup');
      e.textContent = sub !== undefined ? sub : m[4]; f.appendChild(e);
      s = s.slice(m.index + m[0].length);
    }
    f.appendChild(document.createTextNode(s));
    n.parentNode.replaceChild(f, n);
  });
}
/* ===== make the viewBox big enough for everything drawn ===== */
/* batched: all style writes, then all measurements, then all viewBox writes, so the page is laid out once, not once per figure */
function fitList(svgs){
  svgs = svgs.filter(function(svg){ return !svg.closest('.katex'); });
  /* --vw = drawing width: CSS caps the on-screen scale so small and wide figures read at a similar size */
  svgs.forEach(function(svg){ svg.classList.add('sz'); svg.style.setProperty('--vw', svg.viewBox.baseVal.width); svg.style.setProperty('--vh', svg.viewBox.baseVal.height); });
  var todo = [];
  svgs.forEach(function(svg){
    if (!svg.getBoundingClientRect().width) return;
    var vb = svg.viewBox.baseVal, b; try { b = svg.getBBox(); } catch(e){ return; }
    if (!b.width) return;
    var x0 = Math.min(vb.x, b.x - 4), y0 = Math.min(vb.y, b.y - 4), x1 = Math.max(vb.x + vb.width, b.x + b.width + 4), y1 = Math.max(vb.y + vb.height, b.y + b.height + 4);
    if (x0 < vb.x || y0 < vb.y || x1 > vb.x + vb.width || y1 > vb.y + vb.height) todo.push([svg, [x0, y0, x1 - x0, y1 - y0]]);
  });
  todo.forEach(function(t){ var svg = t[0];
    svg.setAttribute('viewBox', t[1].map(function(v){ return +v.toFixed(1); }).join(' '));
    svg.style.setProperty('--vw', svg.viewBox.baseVal.width); svg.style.setProperty('--vh', svg.viewBox.baseVal.height); });
}
function fitSvgs(root){
  if (!root) return;
  var list = Array.prototype.slice.call(root.querySelectorAll('article svg[viewBox]'));
  if (root.matches && root.matches('article svg[viewBox]')) list.push(root);
  fitList(list);
}
/* load time: set the size variables on every figure (cheap), measure each one only when it comes near the screen */
var FIT_IO = null;
function fitLazy(){
  var all = Array.prototype.slice.call(document.querySelectorAll('article svg[viewBox]')).filter(function(s){ return !s.closest('.katex'); });
  all.forEach(function(svg){ svg.classList.add('sz'); svg.style.setProperty('--vw', svg.viewBox.baseVal.width); svg.style.setProperty('--vh', svg.viewBox.baseVal.height); });
  if (!window.IntersectionObserver){ fitList(all); return; }
  /* measure only after the math fonts used in labels have loaded, otherwise widths are those of the fallback font */
  if (!fitLazy.fonts) fitLazy.fonts = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('italic 14px KaTeX_Math'), document.fonts.load('14px KaTeX_Main')]).catch(function(){}) : Promise.resolve();
  fitLazy.fonts.then(function(){ observeFit(all); });
}
function observeFit(all){
  if (FIT_IO) FIT_IO.disconnect();
  FIT_IO = new IntersectionObserver(function(es){
    var vis = es.filter(function(e){ return e.isIntersecting; }).map(function(e){ return e.target; });
    vis.forEach(function(s){ FIT_IO.unobserve(s); });
    if (vis.length) fitList(vis);
  }, {rootMargin:'800px 0px'});
  all.forEach(function(s){ FIT_IO.observe(s); });
}

/* ===== an inline formula wider than its line: give it a line of its own that scrolls sideways (formulas never wrap) ===== */
function wideMath(root){
  var ks = Array.prototype.filter.call(root.querySelectorAll('.katex'), function(k){ return !k.parentNode.closest('.katex-display, svg, .tbl, .sidebar'); });
  ks.forEach(function(k){ k.classList.remove('kwide'); });
  var hit = ks.filter(function(k){
    var w = k.offsetWidth; if (!w) return false;
    var box = k.parentNode.closest('p, li, dd, summary, button, .cap, .ptext, .qt, .qex, .rs, .step, h1, h2, h3, h4, div');
    return box && w > box.clientWidth - 4;
  });
  hit.forEach(function(k){ k.classList.add('kwide'); });
}
