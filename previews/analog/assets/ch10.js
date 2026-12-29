/* 第 10 章 小功率直流稳压电源：绘图代码 */
(function(){
function tex(el, html){ el.innerHTML = html; if (window.renderMathInElement) renderMathInElement(el, {delimiters:[{left:'\\(', right:'\\)', display:false}], throwOnError:false}); }
/* vertical coil: four humps between y1 and y2, bulging right (r=1) or left (r=0) */
function coil(s, x, y1, y2, r){
  var L = 64, a = (y2 - y1 - L) / 2, d = 'M' + x + ',' + y1 + ' L' + x + ',' + (y1 + a);
  for (var i = 0; i < 4; i++) d += ' a8,8 0 0 ' + r + ' 0,16';
  d += ' L' + x + ',' + y2; mk('path', {d:d, class:'w', style:'fill:none'}, s.g);
}
/* transformer: primary at x, secondary at x+34; returns the four terminals */
function xfmr(s, x, y1, y2, lab){
  coil(s, x, y1, y2, 1); coil(s, x + 34, y1, y2, 0);
  s.line(x + 14, y1 + 8, x + 14, y2 - 8); s.line(x + 20, y1 + 8, x + 20, y2 - 8);
  if (lab !== false) s.text(x + 17, y1 - 6, 'Tr', 'ts', 'middle');
  return {p1:[x, y1], p2:[x, y2], s1:[x + 34, y1], s2:[x + 34, y2]};
}
function mains(s, t){
  s.wire(t.p1[0], t.p1[1], 30, t.p1[1]); s.wire(t.p2[0], t.p2[1], 30, t.p2[1]); s.term(30, t.p1[1]); s.term(30, t.p2[1]);
  s.text(22, (t.p1[1] + t.p2[1]) / 2 - 4, '~220 V', 'ts', 'end'); s.text(22, (t.p1[1] + t.p2[1]) / 2 + 14, '50 Hz', 'ts', 'end');
}
/* full bridge: AC at left / right vertex, + at top, − at bottom */
function bridge(s, cx, cy, h){
  h = h || 46;
  var T = [cx, cy - h], B = [cx, cy + h], L = [cx - h, cy], R = [cx + h, cy];
  s.D(L[0], L[1], T[0], T[1], {}); s.D(R[0], R[1], T[0], T[1], {}); s.D(B[0], B[1], L[0], L[1], {}); s.D(B[0], B[1], R[0], R[1], {});
  [T, B, L, R].forEach(function(p){ s.node(p[0], p[1]); });
  return {T:T, B:B, L:L, R:R};
}
/* simplified bridge symbol (courseware "简化画法") */
function bridgeBox(s, cx, cy){
  var h = 34; mk('path', {d:'M' + cx + ',' + (cy - h) + ' L' + (cx + h) + ',' + cy + ' L' + cx + ',' + (cy + h) + ' L' + (cx - h) + ',' + cy + ' Z', class:'body'}, s.g);
  s.D(cx, cy + 13, cx, cy - 13, {});
  return {T:[cx, cy - h], B:[cx, cy + h], L:[cx - h, cy], R:[cx + h, cy]};
}

/* ---------- 10.1 block diagram with waveforms ---------- */
(function(){
  var sv = document.getElementById('blocks'); if (!sv) return; var s = new Sch(sv);
  var nm = ['电源变压器', '整流电路', '滤波电路', '稳压电路'], xs = [100, 255, 410, 565];
  s.arrow(10, 50, 48, 50, '', 'ink'); s.text(10, 40, 'u_1', 't');
  xs.forEach(function(x, i){ mk('rect', {x:x - 52, y:26, width:104, height:48, class:'body', rx:4}, s.g); s.text(x, 55, nm[i], 't', 'middle');
    if (i < 3) s.arrow(x + 52, 50, xs[i + 1] - 54, 50, '', 'ink'); });
  s.arrow(617, 50, 660, 50, '', 'ink'); s.text(640, 40, 'u_o', 't', 'middle');
  ['u_2', 'u_R', 'u_F'].forEach(function(l, i){ s.text((xs[i] + xs[i + 1]) / 2, 40, l, 't', 'middle'); });
  var lab = ['u_1：220 V 交流', 'u_2：降压后的交流', 'u_R：单向脉动', 'u_F：纹波减小', 'u_o：稳定直流'];
  var fs = [function(t){ return 1.0 * Math.sin(t); }, function(t){ return 0.55 * Math.sin(t); }, function(t){ return 0.55 * Math.abs(Math.sin(t)); },
    function(t){ var p = t % Math.PI; return 0.5 + 0.06 * Math.cos(2 * p); }, function(){ return 0.45; }];
  for (var k = 0; k < 5; k++){
    var p = new Plot(sv, {x:22 + k * 138, y:100, w:104, h:64}, [0, 4 * Math.PI], [-1.05, 1.05]);
    p.axes({xt:[], yt:[], grid:false}); p.fn(fs[k], 'cv', 0, 4 * Math.PI, 300);
    p.text(2 * Math.PI, -1.55, lab[k], 'ts', 'middle');
  }
})();

/* ---------- 10.2 half-wave rectifier ---------- */
(function(){
  var s = new Sch('hwC'), t = xfmr(s, 90, 50, 170); mains(s, t);
  s.D(t.s1[0], 50, 230, 50, {lab:'D'}); s.wire(230, 50, 290, 50); s.wire(t.s2[0], 170, 290, 170);
  s.R(290, 50, 290, 170, {lab:'R_L', side:'l'}); s.port(290, 50, 170, 'u_L', 'r'); s.term(290, 50); s.term(290, 170);
  s.text(140, 116, 'u_2', 't'); s.pm(138, 64, '+'); s.pm(138, 160, '-');
  s.arrow(240, 38, 272, 38, '', 'red'); s.text(256, 30, 'i_D = i_L', 'tred', 'middle');
})();
function rectW(id, full, U2){
  var sv = document.getElementById(id); if (!sv) return;
  var T = 4 * Math.PI, pk = Math.SQRT2 * U2, top = new Plot(sv, {x:70, y:24, w:500, h:80}, [0, T], [-pk * 1.15, pk * 1.15]), bot = new Plot(sv, {x:70, y:149, w:500, h:90}, [0, T], [0, pk * 1.2]);
  top.axes({yl:'u_2 / V', xt:[], yt:[-pk, pk], yf:function(v){ return (v > 0 ? '' : '−') + Math.abs(v).toFixed(1); }, grid:false, xAtBottom:false});
  top.fn(function(t){ return pk * Math.sin(t); }, 'cv', 0, T, 300);
  var avg = (full ? 0.9 : 0.45) * U2;
  bot.axes({xl:'ωt', yl:'', xt:[], yt:[avg, pk], yf:function(v){ return v.toFixed(1); }, grid:false});
  bot.text(0.25, pk * 1.35, 'u_L / V', 't');
  bot.fn(function(t){ var v = pk * Math.sin(t); return full ? Math.abs(v) : Math.max(0, v); }, 'cv2', 0, T, 400);
  bot.hline(avg, 'cvdash'); bot.text(T / 2, -pk * 0.23, '平均值 ' + avg.toFixed(1) + ' V = ' + (full ? '0.9' : '0.45') + 'U_2', 'tval', 'middle');
  if (full){ [0, 1, 2, 3].forEach(function(k){ bot.text((k + 0.5) * Math.PI, pk * 1.10, k % 2 ? 'D_2、D_4' : 'D_1、D_3', 'ts', 'middle'); }); }
}
rectW('hwW', false, 10); rectW('brW', true, 10);

/* ---------- full-wave (centre tap) ---------- */
(function(){
  var s = new Sch('fwC'), t = xfmr(s, 90, 40, 200); mains(s, t);
  s.wire(t.s1[0], 40, 170, 40); s.wire(t.s2[0], 200, 170, 200); s.node(t.s1[0], 120); s.line(t.s1[0], 120, 150, 120);
  s.D(170, 40, 260, 40, {lab:'D_1'}); s.D(170, 200, 260, 200, {lab:'D_2', side:'b'});
  s.wire(260, 40, 290, 40, 290, 200, 260, 200); s.node(290, 40);
  s.line(290, 40, 350, 40); s.line(150, 120, 350, 120);
  s.R(350, 40, 350, 120, {lab:'R_L', side:'l'}); s.port(350, 40, 120, 'u_L', 'r');
  s.term(350, 40); s.term(350, 120);
  s.text(147, 84, 'u_{2a}', 't'); s.text(147, 166, 'u_{2b}', 't');
  s.pm(139, 53, '+'); s.pm(139, 107, '-'); s.pm(139, 134, '-'); s.pm(139, 185, '+');
  s.text(164, 111, 'O', 'tb'); s.text(150, 31, 'a', 'tb'); s.text(150, 221, 'b', 'tb');
  s.arrow(304, 25, 343, 25, 'i_L', 'red', 315, 16);
})();

/* ---------- bridge ---------- */
(function(){
  var s = new Sch('brC'), t = xfmr(s, 90, 50, 210); mains(s, t); var b = bridge(s, 250, 130, 50);
  s.wire(t.s1[0], 50, 140, 50, 140, 130, b.L[0], b.L[1]);
  s.wire(t.s2[0], 210, 330, 210, 330, 130, b.R[0], b.R[1]);
  s.wire(b.T[0], b.T[1], b.T[0], 30, 420, 30); s.wire(b.B[0], b.B[1], b.B[0], 250, 420, 250);
  s.R(420, 30, 420, 250, {lab:'R_L', side:'l'}); s.port(420, 30, 250, 'u_L', 'r'); s.term(420, 30); s.term(420, 250);
  s.text(204, 91, 'D_1', 'ts', 'end'); s.text(296, 91, 'D_2', 'ts'); s.text(296, 180, 'D_3', 'ts'); s.text(204, 180, 'D_4', 'ts', 'end');
  s.text(163, 151, 'a', 'tb', 'end'); s.text(338, 140, 'b', 'tb');
  s.text(156, 87, 'u_2', 't'); s.pm(156, 50, '+'); s.pm(156, 196, '-');
  s.arrow(337, 17, 383, 17, 'i_L', 'red', 392, 22);
  s.arrow(150, 116, 185, 116, 'i_1', 'red', 168, 108);
  s.hl([[140, 130], [b.L[0], b.L[1]], [b.T[0], b.T[1]], [250, 30], [420, 30], [420, 250], [250, 250], [b.B[0], b.B[1]], [b.R[0], b.R[1]], [330, 130]], 'path-hl2');
  s.text(256, 286, '正半周（a 为 +）：a → D_1 → R_L → D_3 → b', 'tred', 'middle');
})();

/* ---------- 10.3 capacitor filter ---------- */
(function(){
  var s = new Sch('cfC'), t = xfmr(s, 90, 50, 190); mains(s, t); var b = bridgeBox(s, 230, 120);
  s.wire(t.s1[0], 50, 150, 50, 150, 120, b.L[0], b.L[1]); s.wire(t.s2[0], 190, 310, 190, 310, 120, b.R[0], b.R[1]);
  s.wire(b.T[0], b.T[1], 230, 40, 420, 40); s.wire(b.B[0], b.B[1], 230, 210, 420, 210);
  s.text(164, 82, 'u_2', 't'); s.pm(164, 51, '+'); s.pm(164, 175, '-');
  s.text(177, 142, 'a', 'tb'); s.text(286, 142, 'b', 'tb');
  s.pm(245, 83, '+'); s.pm(245, 163, '-');
  s.arrow(262, 26, 306, 26, 'i_d', 'red', 277, 18);
  s.arrow(365, 26, 404, 26, 'i_L', 'red', 380, 18);
  s.arrow(331, 56, 331, 94, 'i_C', 'red', 310, 82);
  s.C(350, 40, 350, 210, {lab:'C', side:'l'}); s.pm(364, 112, '+'); s.pm(364, 140, '-'); s.node(350, 40); s.node(350, 210);
  s.R(420, 40, 420, 210, {lab:'R_L', side:'l'}); s.port(420, 40, 210, 'u_L', 'r'); s.term(420, 40); s.term(420, 210);
})();
(function(){
  var sv = document.getElementById('cfPlot'); if (!sv) return;
  var N = 3, p = new Plot(sv, {x:70, y:27, w:500, h:180}, [0, N], [0, 1.6]);
  p.axes({xl:'t / T', yl:'u / U_2', xt:[1, 2, 3], yt:[0.9, 1.2, 1.414], yf:function(v){ return v === 1.414 ? '√2' : v.toFixed(1); }});
  p.fn(function(t){ return Math.SQRT2 * Math.abs(Math.sin(2 * Math.PI * t)); }, 'cvdash', 0, N, 600);
  function sim(r){   /* r = R_L C / T, ideal diodes and source */
    var n = 3000, dt = (N + 2) / n, u = 0, pts = [], sum = 0, cnt = 0, mn = 9;
    for (var i = 0; i <= n; i++){ var t = i * dt - 2, v = Math.SQRT2 * Math.abs(Math.sin(2 * Math.PI * t));
      u = r > 0 ? Math.max(v, u * Math.exp(-dt / r)) : v;
      if (t >= 0){ pts.push([t, u]); sum += u; cnt++; if (t > N - 1) mn = Math.min(mn, u); } }
    return {pts:pts, avg:sum / cnt, mn:mn};
  }
  bindSliders(['tau'], {tau:function(v){ return v.toFixed(1); }}, function(v){
    var d = p.clear(), r = sim(v.tau); p.poly(r.pts, 'cv', d);
    tex(document.getElementById('cfOut'), '\\(\\tau_d=R_LC=' + v.tau.toFixed(1) + 'T\\)：平均值 \\(U_L\\approx' + r.avg.toFixed(2) + 'U_2\\)，纹波峰峰值约 \\(' + (Math.SQRT2 - r.mn).toFixed(2) + 'U_2\\)（理想二极管、电源内阻为零时的结果）');
  });
})();

/* ---------- 10.4 series feedback regulator ---------- */
function serReg(id, o){
  o = o || {}; var v = o.v || {}, s = new Sch(id);
  s.term(40, 40); s.port(40, 40, 314, v.ui || 'U_I', 'l'); s.term(40, 314);
  var t = s.bjt(300, 74, {lab:'T'});
  s.wire(40, 40, t.c[0], 40);
  s.wire(t.e[0], t.e[1], t.e[0], 130, 430, 130);
  /* reference: R from U_I, D_Z to ground */
  s.R(100, 40, 100, 140, {lab:'R', val:v.r, side:'l'}); s.node(100, 40); s.node(100, 150); s.line(100, 140, 100, 150);
  s.Z(100, 244, 100, 150, {lab:'D_Z', side:'l'}); s.line(100, 244, 100, 314);
  s.text(110, 174, 'U_{REF}', 'tval'); if (v.vref) s.text(121, 194, v.vref, 'tval');
  var a = s.opamp(185, 110, {plusTop:true});
  s.wire(100, 150, 150, 150, 150, a.p[1], a.p[0], a.p[1]);
  s.wire(a.o[0], a.o[1], 272, 110, 272, 74, t.b[0], t.b[1]);
  s.wire(a.m[0], a.m[1], 166, a.m[1], 166, 222, 320, 222);
  s.arrow(320, 222, 360, 222, '', 'ink'); s.text(180, 213, v.uf || 'U_F', 'tamber');
  s.R(370, 130, 370, 191, {lab:'R_1', val:v.r1, side:'l'});
  s.R(370, 191, 370, 253, {lab:'R_P', val:v.rp, side:'r'});
  s.R(370, 253, 370, 314, {lab:'R_2', val:v.r2, side:'l'}); s.node(370, 130);
  s.line(40, 314, 470, 314); s.node(370, 314); s.node(430, 314); s.node(100, 314);
  s.R(430, 130, 430, 314, {lab:'R_L', side:'r'}); s.node(430, 130); s.line(430, 130, 470, 130); s.term(470, 130); s.term(470, 314); s.port(470, 130, 314, v.uo || 'U_O', 'r');
  s.text(100, 339, '基准', 'ts', 'middle'); s.text(210, 339, '比较放大', 'ts', 'middle'); s.text(300, 339, '调整管', 'ts', 'middle'); s.text(377, 339, '取样', 'ts', 'middle');
  return s;
}
serReg('serC');
serReg('serN', {v:{ui:'U_I = 24 V', vref:'6 V', r1:'300Ω', rp:'300Ω', r2:'300Ω', uo:'U_O = 12 V', uf:'U_F = 6 V'}});

/* ---------- 10.5 three-terminal regulators ---------- */
function threeT(id, o){
  o = o || {}; var v = o.v || {}, s = new Sch(id);
  mk('rect', {x:150, y:30, width:110, height:50, class:'body', rx:3}, s.g); s.text(205, 61, v.chip || 'LM317', 'tb', 'middle');
  s.term(40, 55); s.port(40, 55, 250, v.vi || 'U_I', 'l'); s.line(40, 55, 150, 55); s.text(138, 44, '输入', 'ts', 'end');
  s.line(260, 55, 340, 55); s.text(272, 44, '输出', 'ts'); s.node(340, 55);
  s.line(205, 80, 205, 150); s.text(195, 103, v.p2 || '调整端', 'ts', 'end'); s.node(340, 150);
  s.R(340, 55, 340, 150, {lab:'R_1', val:v.r1, side:'r'}); s.wire(205, 150, 340, 150);
  s.R(340, 150, 340, 250, {lab:'R_2', val:v.r2, side:'r'}); s.wire(40, 250, 420, 250); s.term(40, 250); s.node(205, 250); s.gnd(205, 250); s.node(340, 250);
  s.line(340, 55, 420, 55); s.term(420, 55); s.term(420, 250); s.port(420, 55, 250, v.vo || 'U_O', 'r');
  s.arrow(322, 82, 322, 120, '', 'red'); s.text(316, 106, v.i1 || 'I_1', 'tred', 'end');
  s.arrow(322, 180, 322, 220, '', 'red'); s.text(316, 206, v.i2 || 'I_2', 'tred', 'end');
  s.arrow(250, 140, 290, 140, '', 'red'); s.text(270, 132, v.ia || 'I_{adj}', 'tred', 'middle');
  if (v.v1) s.text(354, 137, v.v1, 'tval');
  if (v.v2) s.text(354, 235, v.v2, 'tval');
  if (v.chip) s.text(230, 289, '输出设定值  12 V + 8 V = 20 V', 'tval', 'middle');
  return s;
}
threeT('lm317');
threeT('ex7812', {v:{chip:'7812', vi:'U_I = 20 V', p2:'公共端', r1:'3kΩ', r2:'2kΩ', i1:'I_1 = 4 mA', i2:'I_2 = 4 mA', ia:'I_W ≈ 0', v1:'12 V', v2:'8 V'}});
})();
