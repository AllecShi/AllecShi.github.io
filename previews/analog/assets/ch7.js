/* 第 7 章 反馈放大电路：绘图代码 */
(function(){
/* instantaneous polarity mark (amber = voltage change, see the legend at 7.1.3) */
function P(s, x, y, sg, an){ return s.text(x, y, sg > 0 ? '(+)' : '(−)', 'tamber', an || 'middle'); }
function box(s, x, y, w, h, t1, t2){
  mk('rect', {x:x, y:y, width:w, height:h, class:'body', rx:3}, s.g);
  if (t2){ s.text(x + w / 2, y + h / 2 - 4, t1, 't', 'middle'); s.text(x + w / 2, y + h / 2 + 16, t2, 'tb', 'middle'); }
  else s.text(x + w / 2, y + h / 2 + 5, t1, 'tb', 'middle');
}
function sumNode(s, x, y){ mk('circle', {cx:x, cy:y, r:16, class:'body'}, s.g); s.line(x - 11, y - 11, x + 11, y + 11); s.line(x + 11, y - 11, x - 11, y + 11); }
/* PNP with the emitter on top (as drawn in the courseware); returns pins b / e (top) / c (bottom) */
function pnpUp(s, x, y, lab){
  var g0 = s.g; s.g = mk('g', {transform:'translate(0,' + (2 * y) + ') scale(1,-1)'}, g0);
  s.bjt(x, y, {pnp:true}); s.g = g0;
  if (lab) s.text(x + 34, y + 5, lab, 'tb');
  return {b:[x - 22, y], e:[x + 16, y - 34], c:[x + 16, y + 34]};
}

/* ---------- 7.1 block diagram: generic or with numbers ---------- */
function blockDiag(id, o){
  o = o || {}; var s = new Sch(id);
  s.arrow(18, 60, 132, 60, '', 'ink'); s.text(24, 50, o.xi || 'x_i', o.xi ? 'tval' : 't'); if (!o.xi) s.text(24, 82, '输入信号', 'ts');
  sumNode(s, 150, 60); s.text(124, 48, '+', 'tb', 'middle'); s.text(136, 100, '−', 'tb', 'middle');
  s.arrow(166, 60, 248, 60, '', 'ink'); s.text(207, 50, o.xid ? 'u_{id}' : 'x_{id}', o.xid ? 'tval' : 't', 'middle'); if (o.xid) s.text(207, 82, o.xid, 'tval', 'middle'); if (!o.xid) s.text(174, 82, '净输入', 'ts');
  box(s, 250, 30, 130, 60, o.A ? '基本放大电路' : '基本放大电路', o.A || 'A');
  s.line(380, 60, 480, 60); s.node(480, 60); s.arrow(480, 60, 612, 60, '', 'ink'); s.text(500, 50, o.xo || 'x_o', o.xo ? 'tval' : 't'); if (!o.xo) s.text(500, 82, '输出信号', 'ts');
  s.line(480, 60, 480, 150); s.arrow(480, 150, 382, 150, '', 'ink');
  box(s, 250, 120, 130, 60, '反馈网络', o.F || 'F');
  s.line(250, 150, 150, 150); s.arrow(150, 150, 150, 78, '', 'ink');
  s.text(162, 124, o.xf || 'x_f', o.xf ? 'tval' : 't'); if (!o.xf) s.text(140, 124, '反馈信号', 'ts', 'end');
  if (!o.xi){ s.text(315, 20, '信号正向传输 →', 'ts', 'middle'); s.text(315, 204, '← 反馈通路（信号反向传输）', 'ts', 'middle'); }
  return s;
}
blockDiag('blk');
blockDiag('exBlk', {xi:'u_i = 10 mV', xid:'≈ 99 μV', A:'A = 10⁴', xo:'u_o ≈ 990 mV', F:'F = 0.01', xf:'u_f ≈ 9.9 mV'});

/* ---------- 7.1 local and inter-stage feedback paths ---------- */
(function(){
  var s = new Sch('fbPath'), a1 = s.opamp(170, 120, {plusTop:false}), a2 = s.opamp(420, 140);
  s.term(40, a1.p[1]); s.text(30, a1.p[1] + 5, 'u_i', 't', 'end'); s.R(40, a1.p[1], 125, a1.p[1], {lab:'R_1', side:'b'}); s.line(125, a1.p[1], a1.p[0], a1.p[1]); s.node(140, a1.p[1]);
  s.wire(a1.m[0], a1.m[1], 144, a1.m[1], 144, 60, 266, 60, 266, 120); s.node(266, 120);
  s.line(a1.o[0], a1.o[1], 300, 120); s.R(300, 120, 380, 120, {lab:'R_3'}); s.line(380, 120, a2.m[0], a2.m[1]); s.node(390, 120);
  s.wire(390, 120, 390, 72, 440, 72); s.R(440, 72, 500, 72, {lab:'R_5'}); s.wire(500, 72, 524, 72, 524, 140); s.node(524, 140);
  s.line(a2.o[0], a2.o[1], 600, 140); s.term(600, 140); s.text(608, 145, 'u_o', 't');
  s.wire(a2.p[0], a2.p[1], 396, a2.p[1]); s.R(396, a2.p[1], 396, 200, {lab:'R_4', side:'l'}); s.gnd(396, 200);
  s.wire(570, 140, 570, 228, 380, 228); s.R(380, 228, 300, 228, {lab:'R_2'}); s.wire(300, 228, 140, 228, 140, a1.p[1]); s.node(570, 140);
  s.hl([[a1.m[0], a1.m[1]], [144, a1.m[1]], [144, 60], [266, 60], [266, 120]]);
  s.hl([[390, 120], [390, 72], [524, 72], [524, 140]]);
  s.hl([[570, 140], [570, 228], [140, 228], [140, a1.p[1]]], 'path-hl2');
  s.text(205, 50, '本级反馈（A_1）', 'tval', 'middle'); s.text(536, 100, '本级反馈（A_2）', 'tval');
  s.text(230, 252, '级间反馈：从 A_2 的输出回到 A_1 的输入', 'tred', 'middle');
})();

/* ---------- common-emitter stage with R_e (7.1.1 Q stability, 7.1.2 DC/AC, polarity) ---------- */
function ceRe(id, o){
  o = o || {}; var s = new Sch(id), v = o.v || {};
  s.wire(180, 30, 430, 30); s.term(430, 30); s.text(438, 35, v.vcc ? '+V_{CC} = ' + v.vcc : '+V_{CC}', 't');
  s.R(180, 30, 180, 129, {lab:'R_{b1}', val:v.rb1, side:'l'}); s.node(180, 30);
  s.R(300, 30, 300, 95, {lab:'R_c', val:v.rc, side:'l'}); s.node(300, 30);
  var t = s.bjt(284, 129, {lab:'T'});
  s.wire(150, 129, t.b[0], t.b[1]); s.node(180, 129);
  s.R(180, 129, 180, 240, {lab:'R_{b2}', val:v.rb2, side:'l'});
  s.R(300, 163, 300, 240, {lab:'R_e', val:v.re, side:o.ce ? 'l' : 'r'});
  if (o.ce){ s.node(300, 172); s.wire(300, 172, 352, 172); s.C(352, 172, 352, 240, {lab:'C_e', side:'r'}); }
  s.wire(70, 240, 450, 240); s.node(250, 240); s.gnd(250, 240); s.node(180, 240); s.node(300, 240); if (o.ce) s.node(352, 240);
  s.term(70, 129); s.term(70, 240); s.port(70, 129, 240, 'u_i', 'l'); s.C(70, 129, 150, 129, {lab:'C_{b1}'});
  s.node(300, 95); s.C(300, 95, 400, 95, {lab:'C_{b2}'}); s.wire(400, 95, 450, 95); s.term(450, 95); s.term(450, 240);
  s.R(450, 95, 450, 240, {lab:'R_L', side:'l'}); s.port(450, 95, 240, 'u_o', 'r');
  if (o.pol){ P(s, 222, 120, 1); P(s, 316, 178, 1, 'start'); P(s, 292, 116, -1, 'end'); s.text(288, 206, 'u_f = i_e R_e', 'tamber', 'end'); }
  if (o.num){ s.text(192, 120, 'U_B = 3 V', 'tval'); s.text(288, 200, 'U_E = 2.3 V', 'tval', 'end'); s.arrow(318, 150, 318, 166, '', 'red'); s.text(326, 162, 'I_E = 1 mA', 'tred'); }
  if (o.hlAC) s.hl(o.ce ? [[300, 163], [300, 172], [352, 172], [352, 240]] : [[300, 163], [300, 240]]);
  return s;
}
ceRe('reQ', {v:{vcc:'12 V', rb1:'30kΩ', rb2:'10kΩ', rc:'3kΩ', re:'2.3kΩ'}, num:true});
ceRe('dcA', {hlAC:true});
ceRe('dcB', {ce:true, hlAC:true});
ceRe('ceP', {pol:true});

/* ---------- 7.1.3 instantaneous polarity: negative vs positive ---------- */
function polAmp(id, pos){
  var s = new Sch(id), a = s.opamp(220, 110, {plusTop:pos}), top = pos ? a.p : a.m, bot = pos ? a.m : a.p;
  s.term(50, 90); s.text(42, 95, 'u_i', 't', 'end'); s.R(50, 90, 150, 90, {lab:'R_1', side:'b'}); s.line(150, 90, top[0], top[1]); s.node(175, 90);
  s.wire(175, 90, 175, 40, 240, 40); s.R(240, 40, 300, 40, {lab:'R_2'}); s.wire(300, 40, 330, 40, 330, 110); s.node(330, 110);
  s.line(a.o[0], a.o[1], 410, 110); s.term(410, 110); s.text(418, 115, 'u_o', 't');
  s.R(375, 110, 375, 190, {lab:'R_L'}); s.gnd(375, 190); s.node(375, 110);
  s.wire(bot[0], bot[1], 188, bot[1], 188, 190); s.gnd(188, 190);
  P(s, 70, 76, 1); P(s, 192, 82, 1); P(s, 342, 100, pos ? 1 : -1, 'start'); P(s, 314, 32, pos ? 1 : -1);
  s.hl([[330, 110], [330, 40], [175, 40], [175, 90]]);
  s.text(215, 222, pos ? '输出升高，推高同相端 → 正反馈' : '输出降低，抵消反相端的上升 → 负反馈', pos ? 'tred' : 'tval', 'middle');
  return s;
}
polAmp('polN', false); polAmp('polP', true);

/* ---------- 7.1.4 / 7.4 series vs parallel at the input (ri: show R_i and the resistance results) ---------- */
function spFig(id, ri){
  var s = new Sch(id);
  /* series (left) */
  s.vs(30, 115, 30, 175); s.text(12, 150, 'u_s', 't', 'end');
  s.wire(30, 115, 30, 50); s.R(30, 50, 110, 50, {lab:'R_s'}); s.line(110, 50, 170, 50);
  s.wire(30, 175, 30, 205, 150, 205, 150, 186, 170, 186);
  s.pm(108, 62, '+'); s.pm(108, 190, '-'); s.text(108, 128, 'u_i', 't', 'middle');
  mk('rect', {x:170, y:30, width:110, height:84, class:'body', rx:3}, s.g);
  if (ri){ s.wire(170, 50, 210, 50); s.wire(170, 96, 210, 96); s.R(210, 50, 210, 96, {lab:'R_i', side:'r'}); s.text(266, 80, 'A', 'tb', 'middle'); }
  else { s.text(232, 68, '基本放大', 't', 'middle'); s.text(232, 90, 'A', 'tb', 'middle'); }
  s.wire(170, 96, 150, 96, 150, 150, 170, 150);
  box(s, 170, 132, 110, 70, '反馈网络', 'F');
  s.pm(182, ri ? 64 : 57, '+'); s.pm(182, ri ? 86 : 100, '-'); s.text(144, 80, 'u_{id}', 'tval', 'end');
  s.text(182, 162, '+', 'tb', 'middle'); s.text(182, 196, '−', 'tb', 'middle'); s.text(144, 172, 'u_f', 'tval', 'end');
  s.arrow(52, 64, 92, 64, '', 'red'); s.text(72, 84, 'i_i', 'tred', 'middle');
  s.wire(280, 72, 305, 72, 305, 167, 280, 167); s.node(305, 72); s.arrow(305, 72, 330, 72, '', 'ink');
  s.text(165, 238, ri ? 'u_i = (1 + AF)u_{id}，R_{if} = (1 + AF)R_i' : '串联：u_i = u_{id} + u_f（KVL，电压相加）', ri ? 'tval' : 't', 'middle');
  /* parallel (right) */
  var X = 370;
  s.isrc(X, 205, X, 50, {lab:'i_s', side:'l'}); s.wire(X, 50, X + 175, 50); s.wire(X, 205, X + 160, 205);
  s.R(X + 50, 50, X + 50, 205, {lab:'R_s', side:'r'}); s.node(X + 50, 50); s.node(X + 50, 205);
  mk('rect', {x:X + 175, y:30, width:110, height:84, class:'body', rx:3}, s.g);
  if (ri){ s.wire(X + 175, 96, X + 210, 96); s.line(X + 175, 50, X + 210, 50); s.R(X + 210, 50, X + 210, 96, {lab:'R_i', side:'r'}); s.text(X + 266, 80, 'A', 'tb', 'middle'); }
  else { s.text(X + 237, 68, '基本放大', 't', 'middle'); s.text(X + 237, 90, 'A', 'tb', 'middle'); }
  s.wire(X + 175, 96, X + 160, 96, X + 160, 205); s.node(X + 160, 205); s.node(X + 160, 186);
  s.node(X + 120, 50); s.wire(X + 120, 50, X + 120, 150, X + 175, 150);
  box(s, X + 175, 132, 110, 70, '反馈网络', 'F'); s.line(X + 160, 186, X + 175, 186);
  s.arrow(X + 64, 38, X + 100, 38, '', 'red'); s.text(X + 82, 28, 'i_i', 'tred', 'middle');
  s.arrow(X + 132, 38, X + 168, 38, '', 'red'); s.text(X + 150, 28, 'i_{id}', 'tred', 'middle');
  s.arrow(X + 108, 84, X + 108, 124, '', 'red'); s.text(X + 102, 110, 'i_f', 'tred', 'end');
  s.wire(X + 285, 72, X + 310, 72, X + 310, 167, X + 285, 167); s.node(X + 310, 72); s.arrow(X + 310, 72, X + 330, 72, '', 'ink');
  s.text(X + 165, 238, ri ? 'i_i = (1 + AF)i_{id}，R_{if} = R_i /(1 + AF)' : '并联：i_i = i_{id} + i_f（KCL，电流相加）', ri ? 'tval' : 't', 'middle');
  return s;
}
spFig('sp'); spFig('rin', true);

/* ---------- 7.1.5 load-short test ---------- */
(function(){
  var s = new Sch('ldV'), a = s.opamp(200, 110);
  s.term(40, a.m[1]); s.text(32, a.m[1] + 5, 'u_i', 't', 'end'); s.R(40, a.m[1], 130, a.m[1], {lab:'R_1', side:'b'}); s.line(130, a.m[1], a.m[0], a.m[1]); s.node(160, a.m[1]);
  s.wire(160, a.m[1], 160, 40, 220, 40); s.R(220, 40, 280, 40, {lab:'R_f'}); s.wire(280, 40, 310, 40, 310, 110); s.node(310, 110);
  s.wire(a.p[0], a.p[1], 170, a.p[1], 170, 190); s.gnd(170, 190);
  s.line(a.o[0], a.o[1], 380, 110); s.node(350, 110); s.R(350, 110, 350, 190, {lab:'R_L'}); s.gnd(350, 190); s.term(380, 110); s.text(388, 115, 'u_o', 't');
  mk('polyline', {points:'350,110 316,110 316,190 350,190', class:'arr-red', style:'stroke-dasharray:5 4'}, s.g);
  s.text(306, 156, '短路', 'tred', 'end');
  s.text(200, 222, 'u_o = 0 → 输出引起的反馈电流为 0 → 电压反馈', 'tval', 'middle');
  var t = new Sch('ldI'), b = t.opamp(200, 110, {plusTop:true});
  t.term(40, b.p[1]); t.text(32, b.p[1] + 5, 'u_i', 't', 'end'); t.line(40, b.p[1], b.p[0], b.p[1]);
  t.wire(b.m[0], b.m[1], 160, b.m[1], 160, 175); t.node(160, 175);
  t.line(b.o[0], b.o[1], 330, 110); t.node(330, 110); t.R(330, 110, 330, 175, {lab:'R_L',side:'l'}); t.wire(330, 175, 160, 175);
  mk('polyline', {points:'330,110 390,110 390,175 330,175', class:'arr-red', style:'stroke-dasharray:5 4'}, t.g);
  t.text(380, 150, '短路', 'tred', 'end');
  t.R(160, 175, 160, 230, {lab:'R_f', side:'l'}); t.gnd(160, 230);
  t.arrow(406, 122, 406, 160, '', 'red'); t.text(413, 146, 'i_o', 'tred');
  t.arrow(292, 189, 240, 189, 'i_o', 'red', 260, 211);
  t.text(240, 262, 'R_L 短路后 i_o 仍流过 R_f，u_f = i_o R_f 仍在 → 电流反馈', 'tval', 'middle');
})();

/* ---------- 7.2 the four configurations (op-amp versions; o.v = numbers) ---------- */
function cfgVS(id, o){
  o = o || {}; var v = o.v || {}, s = new Sch(id), a = s.opamp(230, 110, {plusTop:true});
  s.term(70, a.p[1]); s.text(62, a.p[1] + 5, v.ui || 'u_i', v.ui ? 'tval' : 't', 'end'); s.line(70, a.p[1], a.p[0], a.p[1]);
  s.wire(a.m[0], a.m[1], 190, a.m[1], 190, 180); s.node(190, 180);
  s.R(190, 180, 190, 240, {lab:'R_1', val:v.r1, side:'l'}); s.gnd(190, 240);
  s.wire(190, 180, 250, 180); s.R(250, 180, 320, 180, {lab:'R_f', val:v.rf, side:'b'}); s.wire(320, 180, 345, 180, 345, 110); s.node(345, 110);
  s.line(a.o[0], a.o[1], 430, 110); s.node(395, 110); s.R(395, 110, 395, 190, {lab:'R_L'}); s.gnd(395, 190); s.term(430, 110); s.text(438, 115, v.uo || 'u_o', v.uo ? 'tval' : 't');
  s.text(202, 162, v.uf || 'u_f', v.uf ? 'tval' : 'tamber');
  if (!o.v){ P(s, 92, 80, 1); P(s, 200, 122, 1, 'end'); P(s, 356, 100, 1, 'start'); }
  s.hl([[345, 110], [345, 180], [190, 180], [190, a.m[1]], [a.m[0], a.m[1]]]);
  return s;
}
function cfgVP(id, o){
  o = o || {}; var s = new Sch(id), a = s.opamp(230, 130);
  s.isrc(60, 200, 60, 110, {lab:'i_s', side:'l'}); s.R(110, 110, 110, 200, {lab:'R_s', side:'r'});
  s.wire(60, 110, a.m[0], a.m[1]); s.wire(60, 200, 110, 200); s.node(85, 200); s.gnd(85, 200); s.node(110, 110); s.node(110, 200); s.node(185, 110);
  s.wire(a.p[0], a.p[1], 200, a.p[1], 200, 200); s.gnd(200, 200);
  s.wire(185, 110, 185, 50, 250, 50); s.R(250, 50, 320, 50, {lab:'R_f'}); s.wire(320, 50, 345, 50, 345, 130); s.node(345, 130);
  s.line(a.o[0], a.o[1], 430, 130); s.node(395, 130); s.R(395, 130, 395, 210, {lab:'R_L'}); s.gnd(395, 210); s.term(430, 130); s.text(438, 135, 'u_o', 't');
  s.arrow(126, 98, 160, 98, 'i_i', 'red', 132, 90); s.arrow(174, 96, 174, 62, '', 'red'); s.text(168, 84, 'i_f', 'tred', 'end');
  P(s, 200, 100, 1, 'start'); P(s, 356, 120, -1, 'start');
  s.hl([[345, 130], [345, 50], [185, 50], [185, 110]]);
  return s;
}
function cfgCS(id, o){
  o = o || {}; var s = new Sch(id), a = s.opamp(230, 110, {plusTop:true});
  s.term(50, a.p[1]); s.text(42, a.p[1] + 5, 'u_i', 't', 'end'); s.line(50, a.p[1], a.p[0], a.p[1]);
  s.wire(a.m[0], a.m[1], 190, a.m[1], 190, 190); s.node(190, 190);
  s.line(a.o[0], a.o[1], 360, 110); s.node(360, 110); s.R(360, 110, 360, 190, {lab:'R_L'}); s.wire(360, 190, 190, 190);
  s.R(190, 190, 190, 245, {lab:'R_f', side:'l'}); s.gnd(190, 245);
  s.arrow(346, 124, 346, 166, '', 'red'); s.text(338, 150, 'i_o', 'tred', 'end');
  s.text(204, 220, 'u_f = i_o R_f', 'tamber');
  s.text(329, 98, 'u_A', 't'); s.text(345, 210, 'B', 't');
  s.line(360, 110, 420, 110); s.line(360, 190, 420, 190); s.node(360, 190);
  s.term(420, 110); s.term(420, 190); s.port(420, 110, 190, 'u_o', 'r');
  P(s, 70, 80, 1); P(s, 372, 100, 1, 'start'); P(s, 200, 182, 1, 'start');
  s.hl([[360, 190], [190, 190], [190, a.m[1]], [a.m[0], a.m[1]]]);
  return s;
}
function cfgCP(id, o){
  o = o || {}; var v = o.v || {}, s = new Sch(id), a = s.opamp(240, 110);
  var y = a.m[1], top = 110, B = 206, end = 286, x = 400;
  if (v.us){
    s.term(54, y); s.text(44, y + 5, 'u_s', 't', 'end'); s.text(54, y - 18, v.us, 'tval', 'middle');
    s.R(54, y, 144, y, {lab:'R_s', val:v.rs, side:'b'}); s.line(144, y, a.m[0], y);
  } else {
    s.isrc(60, 180, 60, y, {lab:'i_s', side:'l'}); s.R(110, y, 110, 180, {lab:'R_s', side:'r'});
    s.wire(60, y, a.m[0], y); s.wire(60, 180, 110, 180); s.node(85, 180); s.gnd(85, 180); s.node(110, y);
  }
  s.node(190, y); s.text(190, y - 11, 'N', 'tb', 'middle');
  s.wire(a.p[0], a.p[1], 215, a.p[1], 215, 158); s.gnd(215, 158);
  s.line(a.o[0], top, 476, top); s.node(x, top); s.term(476, top);
  s.text(x, top - 14, v.va || 'A', v.va ? 'tval' : 'tb', 'middle');
  s.R(x, top, x, B, {lab:'R_L', val:v.rl}); s.node(x, B);
  s.line(x, B, 476, B); s.term(476, B); s.port(476, top, B, v.uo || 'u_o', 'r', v.uo ? 'tval' : 't');
  s.R(x, B, x, end, {lab:'R', val:v.r, side:'l'}); s.gnd(x, end);
  s.line(x, B, 320, B); s.R(320, B, 250, B, {lab:'R_f', val:v.rf, side:'b'}); s.wire(250, B, 190, B, 190, y);
  s.text(420, B - 10, 'B', 'tb');
  s.arrow(115, y - 14, 159, y - 14, '', 'red'); s.text(137, y - 24, v.ii || 'i_i', 'tred', 'middle');
  s.arrow(384, 124, 384, 186, '', 'red'); s.text(376, 168, v.io || 'i_o', 'tred', 'end');
  s.arrow(178, 118, 178, 180, '', 'red'); s.text(170, 158, v.if || 'i_f', 'tred', 'end');
  s.arrow(416, 222, 416, 270, '', 'red'); s.text(426, 253, v.ir || 'i_R', 'tred');
  if (v.vb) s.text(448, B + 21, v.vb, 'tval');
  if (!o.v){ P(s, 209, 80, 1, 'start'); P(s, 340, 98, -1); P(s, 447, 195, -1); }
  s.hl([[x, B], [190, B], [190, y]]);
}
cfgVS('cfgVS'); cfgVP('cfgVP'); cfgCS('cfgCS'); cfgCP('cfgCP');

/* ---------- 7.3 deep-feedback demo: A_f against A ---------- */
(function(){
  var sv = document.getElementById('afPlot'); if (!sv) return;
  var p = new Plot(sv, {x:70, y:20, w:500, h:170}, [1, 6], [0, 110]);
  p.axes({xl:'lg A', yl:'A_f', xt:[1, 2, 3, 4, 5, 6], yt:[25, 50, 75, 100], yAtLeft:true, xAtBottom:true});
  p.hline(100, 'cvdash'); p.text(1.05, 92, '1/F = 100', 'ts');
  p.fn(function(x){ var A = Math.pow(10, x); return A / (1 + A * 0.01); }, 'cv', 1, 6, 300);
  bindSliders(['afA'], {afA:function(v){ return '10^' + v.toFixed(1); }}, function(v){
    var A = Math.pow(10, v.afA), AF = A * 0.01, Af = A / (1 + AF), d = p.clear();
    p.dot(v.afA, Af, d);
    document.getElementById('afOut').innerHTML = '\\(A=' + (A >= 1000 ? A.toExponential(1).replace('e+', '\\times10^{') + '}' : A.toFixed(0)) + '\\)，反馈深度 \\(1+AF=' + (1 + AF).toFixed(AF < 10 ? 2 : 0) + '\\)，\\(A_f=' + Af.toFixed(2) + '\\)，与 \\(1/F=100\\) 相差 ' + (100 * (100 - Af) / 100).toFixed(1) + '%';
    if (window.renderMathInElement) renderMathInElement(document.getElementById('afOut'), {delimiters:[{left:'\\(', right:'\\)', display:false}], throwOnError:false});
  });
})();

/* ---------- 7.5 example: diff pair + op-amp + emitter follower (voltage series) ---------- */
(function(){
  var s = new Sch('ex43');
  s.wire(176, 30, 560, 30); s.term(560, 30); s.text(568, 35, '+V_{CC}', 't');
  s.wire(230, 300, 560, 300); s.term(560, 300); s.text(568, 305, '−V_{EE}', 't');
  var t1 = s.bjt(160, 190, {lab:'T_1'}), t2 = s.bjt(300, 190, {flip:true, lab:'T_2'});
  s.R(176, 30, 176, 100, {lab:'R_{c1}', side:'l'}); s.line(176, 100, t1.c[0], t1.c[1]); s.node(176, 30);
  s.R(284, 30, 284, 80, {lab:'R_{c2}', side:'r'}); s.line(284, 80, t2.c[0], t2.c[1]); s.node(284, 30);
  var a = s.opamp(360, 110, {plusTop:true});
  s.node(284, 90); s.wire(284, 90, a.p[0], a.p[1]);
  s.node(176, 130); s.wire(176, 130, a.m[0], a.m[1]);
  s.wire(t1.e[0], t1.e[1], 176, 240, 284, 240, 284, t2.e[1]); s.node(230, 240);
  s.isrc(230, 240, 230, 300, {lab:'I_1', side:'r'}); s.node(230, 300);
  s.wire(t1.b[0], t1.b[1], 90, 190); s.R(90, 190, 90, 245, {lab:'R_{b1}', side:'l'}); s.vs(90, 250, 90, 300); s.line(90, 245, 90, 250); s.gnd(90, 300); s.text(66, 280, 'u_s', 't', 'end');
  s.text(110, 180, 'u_i', 't');
  var t3 = s.bjt(480, 110, {lab:'T_3'});
  s.line(a.o[0], a.o[1], t3.b[0], t3.b[1]); s.line(t3.c[0], t3.c[1], t3.c[0], 30); s.node(t3.c[0], 30);
  s.line(t3.e[0], t3.e[1], 496, 190); s.node(496, 190); s.isrc(496, 190, 496, 300, {lab:'I_2', side:'l'}); s.node(496, 300);
  s.line(496, 190, 560, 190); s.term(560, 190); s.text(568, 195, 'u_o', 't');
  s.wire(t2.b[0], t2.b[1], 380, 190); s.node(350, 190); s.R(380, 190, 460, 190, {lab:'R_f',val:'18 kΩ'}); s.line(460, 190, 496, 190);
  s.R(350, 190, 350, 255, {lab:'R_{b2}',val:'2 kΩ', side:'r'}); s.gnd(350, 255);
  s.text(336, 214, 'u_f', 'tamber', 'end');
  s.arrow(455, 207, 406, 207, 'i_f', 'red', 426, 229); P(s, 300, 117, 1);
  P(s, 112, 210, 1); P(s, 190, 122, -1, 'start'); P(s, 446, 100, 1, 'middle'); P(s, 520, 182, 1, 'middle'); P(s, 365, 180, 1, 'middle');
  s.hl([[496, 190], [350, 190], [t2.b[0], t2.b[1]]]);
})();

/* ---------- 7.5 example: two-stage BJT, R_f from c2 to e1 (voltage series) ---------- */
(function(){
  var s = new Sch('ex45');
  s.wire(150, 30, 520, 30); s.term(520, 30); s.text(528, 35, '+V_{CC}', 't');
  s.R(150, 30, 150, 180, {lab:'R_{b1}', side:'l'}); s.node(150, 30); s.node(150, 180);
  var t1 = s.bjt(200, 180, {lab:'T_1'});
  s.line(150, 180, t1.b[0], t1.b[1]);
  s.term(60, 180); s.C(60, 180, 150, 180, {lab:'C_1'});
  s.R(216, 30, 216, 120, {lab:'R_{c1}', side:'l'}); s.line(216, 120, t1.c[0], t1.c[1]); s.node(216, 30); s.node(216, 130);
  var t2 = s.bjt(320, 130, {lab:'T_2'});
  s.line(216, 130, t2.b[0], t2.b[1]);
  s.R(336, 30, 336, t2.c[1], {lab:'R_{c2}', side:'r'}); s.node(336, 30);
  s.node(336, 96); s.node(384, 96); s.wire(t2.c[0], t2.c[1], 400, 96); s.C(400, 96, 460, 96, {lab:'C_2'}); s.line(460, 96, 500, 96);
  s.term(500, 96); s.R(500, 96, 500, 312, {lab:'R_L', side:'l'}); s.term(500, 312); s.port(500, 96, 312, 'u_O', 'r');
  s.wire(384, 96, 384, 225, 300, 225); s.R(300, 225, 230, 225, {lab:'R_f', val:'1.9 kΩ'}); s.line(230, 225, 216, 225);
  s.line(t1.e[0], t1.e[1], 216, 225); s.node(216, 225); s.R(216, 225, 216, 312, {lab:'R_{e1}',val:'100 Ω', side:'l'});
  s.arrow(289, 240, 236, 240, 'i_f', 'red', 258, 260);
  s.text(200, 237, 'u_f', 'tamber', 'end');
  s.line(t2.e[0], t2.e[1], 336, 248); s.R(336, 248, 336, 312, {lab:'R_{e2}', side:'l'}); s.node(336, 248); s.wire(336, 248, 420, 248); s.C(420, 248, 420, 312, {lab:'C_3', side:'r'});
  s.wire(60, 312, 500, 312); s.term(60, 312); s.port(60, 180, 312, 'u_I', 'l'); s.node(280, 312); s.gnd(280, 312);
  s.node(216, 312); s.node(336, 312); s.node(420, 312);
  P(s, 168, 168, 1); P(s, 196, 218, 1, 'end'); P(s, 228, 122, -1, 'start'); P(s, 350, 86, 1, 'start');
  s.hl([[384, 96], [384, 225], [216, 225]]);
})();

/* ---------- 7.5 example 5: R_e2 and R_f feed the same emitter node ---------- */
function ex46(id, v){
  var s = new Sch(id), numeric = !!v;
  v = v || {};
  function current(name, value, x1, y1, x2, y2, x, y, anchor){
    s.arrow(x1, y1, x2, y2, '', 'red');
    s.text(x, y, name + (numeric ? ' = ' + value + ' μA' : ''), 'tred', anchor);
  }
  // E is the junction above T2. Leave room on its lower lead for the sum current.
  var E = 116, C = 288, ground = 372;
  var t1 = s.bjt(220, 270, {lab:'T_1'}), t2 = pnpUp(s, 330, 208, 'T_2');
  s.line(236, 26, 560, 26); s.term(560, 26); s.text(568, 31, '+V_{CC}', 't');
  s.R(236, 26, 236, 106, {lab:'R_{c1}', side:'l'});
  s.line(236, 106, t1.c[0], t1.c[1]); s.node(236, 26);
  s.line(236, t2.b[1], t2.b[0], t2.b[1]); s.node(236, t2.b[1]);

  s.R(346, 26, 346, E, {lab:'R_{e2}', val:v.re2, side:'l'}); s.node(346, 26);
  s.wire(180, 270, 180, E, 248, E); s.R(248, E, 318, E, {lab:'R_f', val:v.rf});
  s.line(318, E, 346, E); s.line(346, E, t2.e[0], t2.e[1]); s.node(346, E);
  s.line(180, 270, t1.b[0], t1.b[1]); s.node(180, 270);
  s.hl([[346, E], [180, E], [180, 270]]);
  s.text(356, E + 4, 'E', 'tb');
  // The upper arrow is only the R_e2 current. In the stated i_b2 = 0 model,
  // i_o enters T2 below E and leaves its collector before splitting at C.
  current('i_{Re2}', v.ire, 364, 48, 364, 92, 374, 75);
  current('i_f', v.feedback, 262, E + 15, 304, E + 15, 283, E + 36, 'middle');
  current('i_o', v.io, 364, E + 17, 364, t2.e[1] - 3, 374, E + 40);
  s.line(t2.c[0], t2.c[1], 346, C); s.node(346, C); s.text(336, C + 5, 'C', 'tb', 'end');
  current('i_{c2}', v.io, 364, t2.c[1] + 2, 364, C - 9, 373, C - 20);

  s.R(346, C, 346, ground, {lab:'R_{c2}', val:v.rc2, side:'l'});
  s.C(346, C, 450, C, {lab:'C_3', side:'b'}); s.line(450, C, 540, C);
  s.R(540, C, 540, ground, {lab:'R_L', val:v.rl, side:'l'});
  s.port(540, C, ground, v.uo || 'u_o', 'r');
  current('i_{Rc2}', v.irc, 364, C + 22, 364, ground - 18, 374, 340);
  current('i_L', v.il, 477, C - 14, 519, C - 14, 498, C - 23, 'middle');

  s.line(t1.e[0], t1.e[1], 236, 314); s.node(236, 314);
  s.R(236, 314, 236, ground, {lab:'R_{e1}', side:'l'});
  s.line(236, 314, 286, 314); s.C(286, 314, 286, ground, {lab:'C_2', side:'l'});
  s.R(72, 270, 72, 316, {lab:'R_s', val:v.rs, side:'l'}); s.vs(72, 316, 72, ground);
  s.text(48, 349, 'u_s', 't', 'end'); if (numeric) s.text(48, 366, v.us, 'tval', 'end');
  s.line(72, 270, 96, 270); s.C(96, 270, 166, 270, {lab:'C_1'}); s.line(166, 270, 180, 270);
  s.line(72, ground, 540, ground); s.node(300, ground); s.gnd(300, ground); s.term(540, C); s.term(540, ground);
  [236, 286, 346].forEach(function(x){ s.node(x, ground); });
  current('i_i', v.ii, 111, 290, 151, 290, 131, 311, 'middle');
  if (!numeric){
    s.arrow(185, 284, 209, 284, 'i_{b1}', 'red', 186, 305);
    s.arrow(289, 194, 255, 194, 'i_{b2}', 'red', 264, 184);
  }
  if (numeric){
    s.text(166, 227, 'u_{b1} ≈ 0', 'tval', 'end');
    s.text(378, E + 4, v.ue, 'tval');
  } else {
    P(s, 168, 245, 1); P(s, 246, 227, -1, 'start');
    P(s, 378, E + 4, -1, 'start'); P(s, 293, C + 5, 1, 'start');
  }
}
ex46('ex46');
// mV / kΩ = μA. Compute both junctions from the same inputs as the worked example.
(function(){
  var us = 10, rs = 1, rf = 9, re2 = 1, rc2 = 4, rl = 4;
  var ii = us / rs, feedback = ii, ue = -feedback * rf;
  var ire = -ue / re2, io = ire + feedback, uo = io / (1 / rc2 + 1 / rl);
  ex46('ex46n', {
    rs:rs + ' kΩ', rf:rf + ' kΩ', re2:re2 + ' kΩ', rc2:rc2 + ' kΩ', rl:rl + ' kΩ',
    us:us + ' mV', ii:ii, feedback:feedback, ire:ire, io:io, irc:uo / rc2, il:uo / rl,
    ue:'u_{e2} = ' + String(ue).replace('-', '−') + ' mV', uo:'u_o = ' + (uo / 1000) + ' V'
  });
})();

/* numeric versions of the op-amp examples */
cfgVS('ex42', {v:{ui:'u_i = 0.1 V', r1:'10kΩ', rf:'90kΩ', uf:'u_f = 0.1 V', uo:'u_o = 1 V'}});
// kΩ and μA give mV. Compute signed currents with exactly the drawing's references.
(function(){
  var us = 100, rs = 10, rf = 10, r = 1, rl = 2;
  var ii = us / rs, feedback = ii, ub = -feedback * rf, ir = ub / r, io = ir - feedback;
  function amp(k, i){ return 'i_' + k + ' = ' + String(i).replace('-', '−') + ' μA'; }
  function volt(k, u){ return 'u_' + k + ' = ' + String(u / 1000).replace('-', '−') + ' V'; }
  cfgCP('ex44', {v:{us:'0.1 V', rs:rs+' kΩ', rf:rf+' kΩ', r:r+' kΩ', rl:rl+' kΩ',
    ii:amp('i',ii), if:amp('f',feedback), io:amp('o',io), ir:amp('R',ir),
    va:volt('A',ub + io*rl), vb:volt('B',ub), uo:volt('o',io*rl)}});
})();
})();
