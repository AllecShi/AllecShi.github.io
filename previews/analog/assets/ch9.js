/* 第 9 章 信号处理与信号产生电路：绘图代码 */
(function(){
function tex(el, html){ el.innerHTML = html; if (window.renderMathInElement) renderMathInElement(el, {delimiters:[{left:'\\(', right:'\\)', display:false}], throwOnError:false}); }
function lg(x){ return Math.log(x) / Math.LN10; }
function db(re, im){ return 10 * lg(re * re + im * im); }
/* complex helpers: [re, im] */
function cdiv(a, b){ var d = b[0] * b[0] + b[1] * b[1]; return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d]; }

/* ---------- 9.1 five filter types ---------- */
(function(){
  var sv = document.getElementById('ftypes'); if (!sv) return;
  var nm = ['低通 LPF', '高通 HPF', '带通 BPF', '带阻 BEF', '全通 APF'];
  var ideal = [function(x){ return x < 1 ? 1 : 0; }, function(x){ return x > 1 ? 1 : 0; }, function(x){ return x > 0.7 && x < 1.4 ? 1 : 0; }, function(x){ return x > 0.7 && x < 1.4 ? 0 : 1; }, function(){ return 1; }];
  var real = [function(x){ return 1 / Math.sqrt(1 + Math.pow(x, 8)); }, function(x){ return 1 / Math.sqrt(1 + Math.pow(x, -8)); },
    function(x){ var q = 2.5, y = q * (x - 1 / x); return 1 / Math.sqrt(1 + y * y); }, function(x){ var q = 2.5, y = q * (x - 1 / x); return Math.abs(y) / Math.sqrt(1 + y * y); }, function(){ return 0.97; }];
  for (var k = 0; k < 5; k++){
    var p = new Plot(sv, {x:22 + k * 136, y:24, w:104, h:80}, [0, 2.2], [0, 1.25]);
    p.axes({xl:'', yl:'|A|', xt:[], yt:[], grid:false});
    p.fn(ideal[k], 'cvdash', 0, 2.1, 420); p.fn(real[k], 'cv', 0.02, 2.1, 300);
    p.text(1.1, -0.38, nm[k], 'ts', 'middle'); p.text(2.24, 0.06, 'ω', 'ts');
  }
})();

/* ---------- op-amp non-inverting stage shared by the filters: returns the + input point ---------- */
function nonInv(s, x, y, o){
  o = o || {}; var a = s.opamp(x, y, {plusTop:true});
  s.wire(a.m[0], a.m[1], a.m[0] - 10, a.m[1], a.m[0] - 10, y + 70); s.node(a.m[0] - 10, y + 70);
  s.R(a.m[0] - 10, y + 70, a.m[0] - 10, y + 125, {lab:'R_1', side:'r'}); s.gnd(a.m[0] - 10, y + 125);
  s.wire(a.m[0] - 10, y + 70, x + 30, y + 70); s.R(x + 30, y + 70, x + 90, y + 70, {lab:'R_f', side:'b'}); s.wire(x + 90, y + 70, x + 100, y + 70, x + 100, y); s.node(x + 100, y);
  s.line(a.o[0], a.o[1], x + 140, y); s.term(x + 140, y); s.text(x + 148, y + 5, 'u_o', 't');
  return a;
}

/* first-order low-pass */
(function(){
  var s = new Sch('lp1C'); var a = nonInv(s, 260, 90);
  s.term(40, a.p[1]); s.text(32, a.p[1] + 5, 'u_i', 't', 'end'); s.R(40, a.p[1], 150, a.p[1], {lab:'R'}); s.line(150, a.p[1], a.p[0], a.p[1]); s.node(180, a.p[1]);
  s.C(180, a.p[1], 180, 170, {lab:'C', side:'r'}); s.gnd(180, 170); s.text(186, a.p[1] - 8, 'u_p', 'ts');
  s.box(52, 40, 162, 160); s.text(133, 222, '无源 RC 低通', 'ts', 'middle'); s.box(220, 30, 216, 205); s.text(322, 254, '同相比例放大', 'ts', 'middle');
})();
/* bode plot of the first-order low-pass */
(function(){
  var sv = document.getElementById('lp1B'); if (!sv) return;
  var p = new Plot(sv, {x:70, y:20, w:480, h:170}, [-1, 2], [-42, 6]);
  p.axes({xl:'ω/ω_c', yl:'20lg|A/A_0| / dB', xt:[-1, 0, 1, 2], yt:[-40, -20, -3], xf:function(v){ return String(Math.pow(10, v)); }, xAtBottom:true});
  p.hline(0, 'cvthin');
  p.poly([[-1, 0], [0, 0], [2, -40]], 'cvdash');
  p.fn(function(x){ var w = Math.pow(10, x); return -10 * lg(1 + w * w); }, 'cv', -1, 2);
  p.dot(0, -3); p.text(-0.1, -9, '−3 dB', 'tred', 'end');
  p.text(1.05, -14, '−20 dB/十倍频', 'ts');
})();

/* second-order low-pass (Sallen-Key) and its high-pass dual */
function sk(id, hp){
  var s = new Sch(id), a = nonInv(s, 300, 110), py = a.p[1];
  s.term(30, py); s.text(22, py + 5, 'u_i', 't', 'end');
  var el = hp ? 'C' : 'R', el2 = hp ? 'R' : 'C';
  s[el](30, py, 120, py, {lab:el}); s.node(140, py); s.line(120, py, 140, py); s.text(140, py + 22, 'A', 'tb', 'middle');
  s[el](140, py, 230, py, {lab:el}); s.line(230, py, a.p[0], a.p[1]); s.node(250, py); s.text(254, py - 8, 'u_p', 'ts');
  s[el2](250, py, 250, py + 80, {lab:el2, side:'l'}); s.gnd(250, py + 80); s.node(420, 110);
  s.wire(140, py, 140, 30, 220, 30); s[el2](220, 30, 300, 30, {lab:el2}); s.wire(300, 30, 420, 30, 420, 110);
}
sk('lp2C', false); sk('hp2C', true);

/* demo: second-order low-pass, Q set by A_uf */
(function(){
  var sv = document.getElementById('lp2Q'); if (!sv) return;
  var p = new Plot(sv, {x:70, y:20, w:480, h:180}, [-1, 1], [-40, 22]);
  p.axes({xl:'ω/ω_c', yl:'20lg|A/A_0| / dB', xt:[-1, 0, 1], xtPad:23, yt:[-40, -20, 0, 10, 20], xf:function(v){ return String(Math.pow(10, v)); }, xAtBottom:true});
  function H(x, A){ var w = Math.pow(10, x), Q = 1 / (3 - A); return -db(1 - w * w, w / Q); }
  p.fn(function(x){ return H(x, 3 - 1 / Math.SQRT1_2); }, 'cvdash', -1, 1); p.text(-0.95, 3, '虚线：Q = 0.707', 'ts');
  bindSliders(['auf'], {auf:function(v){ return v.toFixed(2); }}, function(v){
    var d = p.clear(), Q = 1 / (3 - v.auf); p.fn(function(x){ return H(x, v.auf); }, 'cv', -1, 1, 400, d);
    var pk = Q > Math.SQRT1_2 ? 20 * lg(Q / Math.sqrt(1 - 1 / (4 * Q * Q))) : 0;
    tex(document.getElementById('lp2Out'), '\\(A_{uf}=' + v.auf.toFixed(2) + '\\)，\\(Q=\\dfrac{1}{3-A_{uf}}=' + Q.toFixed(2) + '\\)；在 \\(\\omega=\\omega_c\\) 处 \\(|A|=QA_0\\)，相对通带 \\(' + (20 * lg(Q)).toFixed(1) + '\\,\\mathrm{dB}\\)' + (pk > 0.05 ? '，峰值 ' + pk.toFixed(1) + ' dB' : '，曲线平缓'));
  });
})();

/* band-pass circuit (S10) */
(function(){
  var s = new Sch('bpC'), a = nonInv(s, 320, 110), py = a.p[1];
  s.term(30, py); s.text(22, py + 5, 'u_i', 't', 'end'); s.R(30, py, 120, py, {lab:'R'}); s.line(120, py, 150, py); s.node(150, py); s.text(140, py - 8, 'M', 'tb', 'end');
  s.C(150, py, 230, py, {lab:'C_1 = C'}); s.line(230, py, a.p[0], a.p[1]); s.node(260, py); s.text(267, py - 9, 'u_p', 'tval');
  s.wire(150, py, 150, py + 20); s.C(150, py + 20, 150, py + 90, {lab:'C', side:'l'}); s.gnd(150, py + 90);
  s.R(260, py, 260, py + 90, {lab:'R_3 = 2R', side:'l'}); s.gnd(260, py + 90); s.node(440, 110);
  s.wire(150, py, 150, 30, 230, 30); s.R(230, 30, 310, 30, {lab:'R_2 = R'}); s.wire(310, 30, 440, 30, 440, 110);
})();
(function(){
  var sv = document.getElementById('bpQ'); if (!sv) return;
  var p = new Plot(sv, {x:70, y:20, w:480, h:180}, [-1, 1], [-40, 3]);
  p.axes({xl:'ω/ω_0', yl:'20lg|A/A_0| / dB', xt:[-1, 0, 1], xtPad:23, yt:[-40, -20, -3], xf:function(v){ return String(Math.pow(10, v)); }, xAtBottom:true});
  p.hline(-3, 'cvthin');
  [0.5, 1, 2, 5, 10].forEach(function(Q, i){ p.fn(function(x){ var w = Math.pow(10, x), y = Q * (w - 1 / w); return -10 * lg(1 + y * y); }, i === 2 ? 'cv' : 'cvthin', -1, 1, 400); });
})();

/* band-stop: twin-T */
(function(){
  var s = new Sch('bsC'), a = nonInv(s, 330, 140), py = a.p[1];
  s.term(30, 160); s.text(22, 165, 'u_i', 't', 'end'); s.node(60, 160); s.line(30, 160, 60, 160);
  s.wire(60, 160, 60, 100); s.C(60, 100, 140, 100, {lab:'C', side:'b'}); s.node(150, 100); s.line(140, 100, 150, 100); s.C(150, 100, 230, 100, {lab:'C', side:'b'});
  s.wire(230, 100, 250, 100, 250, 200); s.node(250, py); s.line(250, py, a.p[0], a.p[1]);
  s.wire(60, 160, 60, 200); s.R(60, 200, 140, 200, {lab:'R'}); s.node(150, 200); s.line(140, 200, 150, 200); s.R(150, 200, 230, 200, {lab:'R'}); s.line(230, 200, 250, 200);
  s.C(150, 200, 150, 262, {lab:'2C', side:'r'}); s.gnd(150, 262);
  s.R(150, 100, 150, 40, {lab:'R/2', side:'r'}); s.wire(150, 40, 450, 40, 450, 140); s.node(450, 140);
  s.text(134, 86, 'a', 'tb'); s.text(132, 223, 'b', 'tb'); s.text(263, py - 10, 'u_p', 'tval');
})();
(function(){
  var sv = document.getElementById('bsP'); if (!sv) return;
  var p = new Plot(sv, {x:70, y:20, w:480, h:170}, [-1, 1], [-40, 3]);
  p.axes({xl:'ω/ω_0', yl:'20lg|A/A_0| / dB', xt:[-1, 0, 1], xtPad:23, yt:[-40, -20, -3], xf:function(v){ return String(Math.pow(10, v)); }, xAtBottom:true});
  [[0.5, 'cvthin'], [3, 'cv']].forEach(function(q){ p.fn(function(x){ var w = Math.pow(10, x), num = 1 - w * w, r = Math.abs(num) / Math.sqrt(num * num + w * w / (q[0] * q[0])); return Math.max(-40, 20 * lg(Math.max(r, 1e-3))); }, q[1], -1, 1, 600); });
  p.text(-0.55, -16, 'Q 小：阻带宽', 'ts', 'end'); p.text(0.12, -30, 'Q 大：阻带窄', 'tval');
})();

/* ---------- 9.2 oscillator block diagram ---------- */
(function(){
  var s = new Sch('oscBlk');
  mk('rect', {x:200, y:30, width:130, height:56, class:'body', rx:3}, s.g); s.text(265, 54, '基本放大电路', 't', 'middle'); s.text(265, 76, 'A', 'tb', 'middle');
  mk('rect', {x:200, y:130, width:130, height:56, class:'body', rx:3}, s.g); s.text(265, 154, '反馈网络（选频）', 't', 'middle'); s.text(265, 176, 'F', 'tb', 'middle');
  s.line(330, 58, 420, 58); s.node(420, 58); s.arrow(420, 58, 500, 58, '', 'ink'); s.text(470, 48, 'X_o', 't');
  s.line(420, 58, 420, 158); s.arrow(420, 158, 332, 158, '', 'ink');
  s.wire(200, 158, 110, 158, 110, 100); s.node(110, 100); s.text(96, 104, '2', 'ts', 'end'); s.node(110, 58); s.text(96, 62, '1', 'ts', 'end');
  s.line(110, 58, 125, 58); s.arrow(125, 58, 198, 58, '', 'ink'); s.text(140, 48, 'X_a', 't');
  mk('line', {x1:110, y1:100, x2:110, y2:62, class:'arr-red', style:'stroke-dasharray:5 4'}, s.g); s.text(118, 86, '1、2 相连', 'tred');
  s.text(115, 181, 'X_f', 'tval');
  s.text(265, 214, '1、2 断开：X_f = AF·X_a；若 X_f = X_a，把 1、2 接上后不需要外加输入', 'ts', 'middle');
})();

/* ---------- 9.2.1 Wien bridge oscillator ---------- */
function wien(id, o){
  o = o || {}; var v = o.v || {}, s = new Sch(id), a = s.opamp(340, 130, {plusTop:true}), py = a.p[1];
  /* Z1: R and C in series from the output (top wire) down to the + input */
  s.wire(230, 20, 460, 20, 460, 130); s.node(230, 20);
  s.R(230, 20, 230, 64, {lab:'R', val:v.r, side:'l'}); s.C(230, 64, 230, 100, {lab:'C', val:v.c, side:'l'}); s.line(230, 100, 230, py);
  s.node(230, py); s.line(230, py, a.p[0], a.p[1]); s.text(250, py - 8, 'u_f', 'tamber');
  /* Z2: R // C to ground */
  s.line(230, py, 230, 125); s.node(230, 125); s.wire(200, 125, 260, 125);
  s.R(200, 125, 200, 190, {lab:'R', side:'l'}); s.C(260, 125, 260, 190, {lab:'C', side:'r'}); s.wire(200, 190, 260, 190); s.node(230, 190); s.gnd(230, 190);
  s.text(162, 62, 'Z_1', 'tb', 'end'); s.text(162, 162, 'Z_2', 'tb', 'end');
  s.box(140, 8, 160, 205); s.text(220, 232, '串并联选频网络（正反馈）', 'ts', 'middle');
  /* non-inverting amplifier: R_f, R_1 */
  s.wire(a.m[0], a.m[1], 312, a.m[1], 312, 215); s.node(312, 215);
  s.R(312, 215, 312, 268, {lab:'R_1', val:v.r1, side:'r'}); s.gnd(312, 268);
  s.wire(312, 215, 370, 215); s.R(370, 215, 430, 215, {lab:'R_f', val:v.rf, side:'b'}); s.wire(430, 215, 460, 215, 460, 130); s.node(460, 130);
  s.line(a.o[0], a.o[1], 500, 130); s.term(500, 130); s.text(508, 135, 'u_o', 't');
  if (v.note) s.text(320, 296, v.note, 'tval', 'middle');
  return s;
}
wien('wienC'); wien('wienN', {v:{r:'10kΩ', c:'0.01μF', r1:'10kΩ', rf:'略大于 20kΩ', note:'f_0 = 1/(2πRC) ≈ 1.59 kHz'}});
(function(){
  var sv = document.getElementById('wienF'); if (!sv) return;
  var a = new Plot(sv, {x:70, y:15, w:480, h:90}, [-1, 1], [0, 0.4]), b = new Plot(sv, {x:70, y:150, w:480, h:100}, [-1, 1], [-95, 95]);
  a.axes({yl:'|F_u|', xt:[], yt:[1 / 3], yf:function(){ return '1/3'; }, xAtBottom:true, yAtLeft:true});
  a.fn(function(x){ var w = Math.pow(10, x), y = w - 1 / w; return 1 / Math.sqrt(9 + y * y); }, 'cv', -1, 1);
  b.axes({xl:'ω/ω_0', yl:'φ_f', xt:[-1, 0, 1], yt:[-90, 0, 90], xf:function(v){ return String(Math.pow(10, v)); }, yf:function(v){ return v + '°'; }, yAtLeft:true, xAtBottom:true}); b.hline(0, 'cvthin');
  b.fn(function(x){ var w = Math.pow(10, x), y = w - 1 / w; return -Math.atan2(y, 3) * 180 / Math.PI; }, 'cv', -1, 1);
  a.vline(0, 'cvdash'); b.vline(0, 'cvdash'); a.text(0.05, 0.37, 'ω = ω_0：|F_u| 最大 = 1/3', 'tval'); b.text(0.05, 30, 'φ_f = 0', 'tval');
})();
/* demo: start-up and amplitude */
(function(){
  var sv = document.getElementById('wienD'); if (!sv) return;
  var N = 24, p = new Plot(sv, {x:70, y:15, w:500, h:180}, [0, N], [-13, 13]);
  p.axes({xl:'t / 周期', yl:'u_o / V', xt:[6, 12, 18, 24], yt:[-12, -6, 6, 12], grid:false, xAtBottom:true}); p.hline(0, 'cvthin');
  p.hline(12, 'cvdash'); p.hline(-12, 'cvdash'); p.text(N, 12.6, '饱和 ±12 V', 'ts', 'end');
  bindSliders(['wA'], {wA:function(v){ return v.toFixed(2); }}, function(v){
    var d = p.clear(), sig = (v.wA - 3) / 2 * 2 * Math.PI;   /* growth per period: σT = (A−3)/(2RC)·2πRC */
    p.fn(function(t){ var u = 0.5 * Math.exp(sig * t) * Math.sin(2 * Math.PI * t); return Math.max(-12, Math.min(12, u)); }, 'cv', 0, N, 1600, d);
    var txt = v.wA < 3 ? '\\(A_{uf}F_u=' + (v.wA / 3).toFixed(3) + '\\lt1\\)：每个周期都变小，振荡衰减到零。' : (v.wA === 3 ? '\\(A_{uf}F_u=1\\)：幅度保持不变，但起振前的微小信号也只能保持微小。' : '\\(A_{uf}F_u=' + (v.wA / 3).toFixed(3) + '>1\\)：幅度逐周期增大，最后被饱和削顶，波形失真。需要稳幅环节把增益自动降回 3。');
    tex(document.getElementById('wienOut'), txt);
  });
})();

/* ---------- 9.2.3 LC: parallel resonance ---------- */
(function(){
  var s = new Sch('lcTank');
  s.isrc(60, 190, 60, 60, {lab:'İ_s', side:'l'}); s.wire(60, 60, 260, 60); s.wire(60, 190, 260, 190);
  s.node(260, 60); s.node(260, 190);
  s.C(160, 60, 160, 190, {lab:'C', side:'l'}); s.node(160, 60); s.node(160, 190);
  /* inductor drawn as four humps */
  var d = 'M260,60 L260,80'; for (var i = 0; i < 4; i++) d += ' a8,8 0 0 1 0,16'; d += ' L260,150';
  mk('path', {d:d, class:'w', style:'fill:none'}, s.g); s.text(276, 116, 'L', 't');
  s.R(260, 150, 260, 190, {lab:'R', side:'r'});
  s.port(300, 60, 190, 'U̇_o', 'r'); s.wire(260, 60, 300, 60); s.wire(260, 190, 300, 190); s.term(300, 60); s.term(300, 190);
  s.arrow(176, 84, 176, 120, '', 'red'); s.text(182, 106, 'İ_C', 'tred'); s.arrow(242, 84, 242, 120, '', 'red'); s.text(236, 106, 'İ_L', 'tred', 'end');
})();
(function(){
  var sv = document.getElementById('lcZ'); if (!sv) return;
  var a = new Plot(sv, {x:70, y:15, w:240, h:150}, [0.8, 1.2], [0, 1.1]), b = new Plot(sv, {x:440, y:15, w:230, h:150}, [0.8, 1.2], [-95, 95]);
  a.axes({xl:'ω/ω_0', yl:'|Z|/Z_0', xt:[0.9, 1, 1.1], yt:[0.5, 1], grid:false, yAtLeft:true}); b.axes({xl:'ω/ω_0', yl:'φ', xt:[0.9, 1, 1.1], yt:[-90, 0, 90], grid:false, yAtLeft:true, xAtBottom:true, yf:function(v){ return v + '°'; }}); b.hline(0, 'cvthin');
  [[10, 'cvthin'], [50, 'cv']].forEach(function(q){
    a.fn(function(w){ var y = q[0] * (w - 1 / w); return 1 / Math.sqrt(1 + y * y); }, q[1], 0.8, 1.2, 400);
    b.fn(function(w){ return -Math.atan(q[0] * (w - 1 / w)) * 180 / Math.PI; }, q[1], 0.8, 1.2, 400);
  });
  b.text(0.835, 26, '感性', 'ts'); b.text(1.16, -36, '容性', 'ts', 'end');
})();

/* three-point oscillator: AC equivalent */
function threePt(id, cap){
  var s = new Sch(id), t = s.bjt(200, 130, {lab:'T'});
  s.line(t.e[0], t.e[1], t.e[0], 200); s.gnd(t.e[0], 200);
  s.wire(t.b[0], t.b[1], 100, 130); s.wire(t.c[0], t.c[1], t.c[0], 60, 320, 60);
  function L(x, y1, y2, lab){ var d = 'M' + x + ',' + y1 + ' L' + x + ',' + (y1 + (y2 - y1 - 64) / 2); for (var i = 0; i < 4; i++) d += ' a8,8 0 0 1 0,16'; d += ' L' + x + ',' + y2; mk('path', {d:d, class:'w', style:'fill:none'}, s.g); s.text(x + 14, (y1 + y2) / 2 + 5, lab, 't'); }
  function Lh(x1, x2, y, lab){ var d = 'M' + x1 + ',' + y + ' L' + (x1 + (x2 - x1 - 64) / 2) + ',' + y; for (var i = 0; i < 4; i++) d += ' a8,8 0 0 1 16,0'; d += ' L' + x2 + ',' + y; mk('path', {d:d, class:'w', style:'fill:none'}, s.g); s.text((x1 + x2) / 2, y - 16, lab, 't', 'middle'); }
  if (cap){ s.C(320, 60, 320, 200, {lab:'C_1', side:'r'}); s.C(100, 130, 100, 200, {lab:'C_2', side:'l'}); Lh(100, 320, 24, 'L'); }
  else { L(320, 60, 200, 'L_1'); L(100, 130, 200, 'L_2'); s.C(100, 24, 320, 24, {lab:'C'}); }
  s.wire(100, 130, 100, 24); s.wire(320, 60, 320, 24); s.wire(100, 200, 320, 200);
  s.node(100, 130); s.node(320, 60); s.node(t.e[0], 200);
  s.text(175, 121, 'b', 'tb'); s.text(225, 90, 'c', 'tb'); s.text(225, 169, 'e', 'tb');
  // Both voltages are measured from the grounded tap. Parentheses indicate instantaneous changes.
  s.port(66, 130, 200, 'u_f', 'l'); s.port(353, 60, 200, 'u_o', 'r');
  s.line(66, 130, 100, 130); s.line(66, 200, 100, 200);
  s.line(320, 60, 353, 60); s.line(320, 200, 353, 200);
  [130, 200].forEach(function(y){s.term(66, y);}); [60, 200].forEach(function(y){s.term(353, y);});
  s.node(100, 200); s.node(320, 200);
  s.text(141, 119, '(+)', 'tamber'); s.text(264, 82, '(−)', 'tamber');
  if (!cap){
    // Dots at c and the e end of L2 give series-aiding polarity along c → e → b.
    s.node(306, 99); s.node(114, 192);
    s.text(272, 152, 'M', 'ts');
  }
}
threePt('tpL', false); threePt('tpC', true);

/* ---------- quartz crystal ---------- */
(function(){
  var s = new Sch('xtalEq');
  s.wire(40, 40, 220, 40); s.wire(40, 220, 220, 220); s.term(40, 40); s.term(40, 220);
  s.C(110, 40, 110, 220, {lab:'C_0', side:'l'}); s.node(110, 40); s.node(110, 220);
  s.C(220, 40, 220, 92, {lab:'C', side:'r'});
  var d = 'M220,92 L220,100'; for (var i = 0; i < 4; i++) d += ' a8,8 0 0 1 0,16'; d += ' L220,170'; mk('path', {d:d, class:'w', style:'fill:none'}, s.g); s.text(234, 136, 'L', 't');
  s.R(220, 170, 220, 220, {lab:'R', side:'r'}); s.node(220, 40); s.node(220, 220);
  s.text(110, 250, '静电容', 'ts', 'middle'); s.text(220, 250, '振动支路', 'ts', 'middle');
})();
(function(){
  var sv = document.getElementById('xtalX'); if (!sv) return;
  var p = new Plot(sv, {x:42, y:32, w:385, h:215}, [0.85, 1.25], [-1.35, 1.35]);
  p.axes({xl:'ω', yl:'X', xt:[], yt:[], grid:false});
  var r = 0.3;   /* C/C0 exaggerated so that ω_s and ω_p can be told apart */
  var wp = Math.sqrt(1 + r);
  p.fn(function(w){ var xs = w - 1 / w, x0 = -r / w; return xs * x0 / (xs + x0); }, 'cv', 0.85, wp - 0.004, 500);
  p.fn(function(w){ var xs = w - 1 / w, x0 = -r / w; return xs * x0 / (xs + x0); }, 'cv', wp + 0.004, 1.25, 300);
  p.vline(1, 'cvdash'); p.vline(wp, 'cvdash');
  p.text(1.01, 1.12, 'ω_s', 'tb'); p.text(wp + 0.01, 1.12, 'ω_p', 'tb'); p.dot(1, 0);
  p.text(0.92, -0.76, '容性', 't', 'middle'); p.text(1.055, 0.62, '感性', 'tval', 'middle'); p.text(1.201, -0.28, '容性', 't', 'middle');
})();

/* 例题读数直接使用题中的频率和元件值。 */
(function(){
  function graph(id,xr,yr,xt,yt,unit,fx,fy){
    var p=new Plot(id,{x:67,y:42,w:338,h:166},xr,yr);
    p.axes({xt:xt,yt:yt,xf:fx,yf:fy,yl:unit,grid:true,xAtBottom:true,yAtLeft:true,xtPad:25});
    return p;
  }
  function axis(p,title){rtext(p.g,235,257,title,'t','middle');}

  var fc=Math.round(1/(2*Math.PI*10000*1e-7));
  var a=graph('readLP1',[-1,1.25],[0,2.35],[-1,0,1],[0,1,2],'|A|',function(q){return (fc*Math.pow(10,q)).toFixed(q<0?1:0);});
  function lp(x){return 2/Math.sqrt(1+Math.pow(10,2*x));}
  a.fn(lp,'cv');a.dot(0,lp(0));a.dot(1,lp(1));
  a.text(0.13,1.55,'1.414','tval');a.text(1,0.51,'0.199','tval','middle');
  axis(a,'f / Hz（对数刻度）');
  var A=3-Math.SQRT2, f=1/(2*Math.PI*10000*1e-8)/1000;
  var b=graph('readLP2',[0,4],[0,2],[0,f,2*f],[0,0.5,1,1.5],'|A|',function(x){return x?x.toFixed(2):'0';});
  b.fn(function(x){return A/Math.sqrt(1+Math.pow(x/f,4));},'cv');
  b.dot(f,A/Math.SQRT2);
  b.poly([[0,A/Math.SQRT2],[f,A/Math.SQRT2],[f,0]],'cvdash');
  b.text(0.6,1.75,'A_0 = 1.586','tval');b.text(1.8,1.2,'1.121','tval');
  axis(b,'f / kHz');
  var f0=50,Q=2,lo=f0*(Math.sqrt(1+4*Q*Q)-1)/(2*Q),hi=lo+f0/Q;
  var c=graph('readBS',[15,90],[0,1.25],[lo,f0,hi],[0,1/Math.SQRT2,1],'|A| / A_0',function(x){return x===50?'50':x.toFixed(1);},function(x){return x===0||x===1?String(x):'0.707';});
  c.fn(function(x){var r=x/f0;return Math.abs(1-r*r)/Math.hypot(1-r*r,r/Q);},'cv',15,90,750);
  c.dot(lo,Math.SQRT1_2);c.dot(hi,Math.SQRT1_2);c.dot(f0,0);
  c.poly([[lo,0],[lo,Math.SQRT1_2],[hi,Math.SQRT1_2],[hi,0]],'cvdash');
  c.text(50,1.08,'带宽 25 Hz','tval','middle');axis(c,'f / Hz');
  var fr=1e7/(2*Math.PI)*1e-6;
  var d=graph('readLC',[fr-0.04,fr+0.04],[0,118],[fr-.03,fr,fr+.03],[0,50,100],'|Z| / kΩ',function(x){return x.toFixed(4);});
  d.fn(function(x){return 100/Math.hypot(1,100*(x/fr-fr/x));},'cv');
  d.dot(fr,100);d.text(fr+.004,102,'100 kΩ','tval');
  var left=fr*(Math.sqrt(40001)-1)/200;
  d.poly([[left,0],[left,70.71],[left+fr/100,70.71],[left+fr/100,0]],'cvdash');
  axis(d,'f / MHz');
})();

/* S27. Read the phase shift ladder from right to left. */
(function(){
  var s=new Sch('phaseRC'), a=s.opamp(198,246);
  s.wire(38,48,38,226);s.C(38,48,154,48,{lab:'C'});s.C(154,48,264,48,{lab:'C'});s.C(264,48,400,48,{lab:'C'});
  s.text(23,37,'u_f','tval');
  [[154,'u_2'],[264,'u_1']].forEach(function(n){
    s.R(n[0],48,n[0],128,{lab:'R',side:'r',off:4});s.gnd(n[0],128);
    s.node(n[0],48);s.text(n[0],30,n[1],'tval','middle');
  });
  s.R(38,226,154,226,{lab:'R'});s.node(154,226);s.line(154,226,a.m[0],a.m[1]);
  s.text(146,248,'N','tb','end');
  s.wire(a.p[0],a.p[1],154,266,154,295);s.gnd(154,295);
  s.wire(154,226,154,171,183,171);s.R(183,171,291,171,{lab:'R_f'});
  s.wire(291,171,328,171,328,246);s.node(328,246);
  s.line(a.o[0],a.o[1],435,246);s.line(400,246,400,48);s.node(400,246);
  s.term(435,246);s.text(443,251,'u_o','t');
  s.arrow(299,11,120,11,'','acc');
})();
})();
