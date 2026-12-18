/* 第 1 章配图 */
(function(){
  var C3 = [{cx:115, cy:95, r:60, lab:'A', lx:50, ly:42}, {cx:185, cy:95, r:60, lab:'B', lx:250, ly:42}, {cx:150, cy:150, r:60, lab:'C', lx:232, ly:222}];
  venn('fv3a', {omega:[10, 10, 280, 230], sets:C3, fill:['000', '100', '010', '001', '110', '101', '011'], text:[[150, 120, 'ABC', 'ts']]});
  venn('fv3b', {omega:[10, 10, 280, 230], sets:C3, fill:['000']});
  venn('fv1c', {omega:[10, 10, 380, 210], sets:[{cx:150, cy:110, r:75, lab:'A', lx:90, ly:48}, {cx:250, cy:110, r:75, lab:'B', lx:310, ly:48}, {cx:200, cy:110, r:62, lab:'C', lx:200, ly:198, cls:'set3'}],
    fill:['111'], text:[[200, 115, 'AB', 'tval']]});
  venn('fdiv', {omega:[10, 10, 380, 200], sets:[{cx:160, cy:115, r:78}, {cx:240, cy:115, r:78}], fill:['10', '11', '01'],
    text:[[125, 120, '18', 'tval'], [200, 120, '2', 'tval'], [275, 120, '12', 'tval'], [128, 28, '5 的倍数：20 个', 'tblue'], [272, 28, '7 的倍数：14 个', 'tamber'], [52, 196, '其余 68', 'ts']]});
  tree('flot', {items:[{lab:'第一人中', p:'5/30', q:'4/29', v:'20/870'}, {lab:'第一人未中', p:'25/30', q:'5/29', v:'125/870'}],
    leaf:'小明中', x1:96, lw:82, bl:104, leafw:50, rowH:62, total:'合计 145/870 = 1/6'});
  tree('ftree1', {items:[{lab:'A_1', p:'0.1', q:'0.2', v:'0.02'}, {lab:'A_2', p:'0.82', q:'0.1', v:'0.082'}, {lab:'A_3', p:'0.08', q:'0.05', v:'0.004'}],
    hl:0, x1:120, lw:34, bl:130, rowH:52, total:'P(B) = 0.106'});
  tree('ftree2', {items:[{lab:'A_0', p:'0.09', q:'0', v:'0'}, {lab:'A_1', p:'0.36', q:'0.2', v:'0.072'}, {lab:'A_2', p:'0.41', q:'0.6', v:'0.246'}, {lab:'A_3', p:'0.14', q:'1', v:'0.14'}],
    hl:3, x1:120, lw:34, bl:130, rowH:48, total:'P(B) = 0.458'});

  /* 条件概率：把 Ω 画成线段 */
  (function(){
    var s = new Sch('fcond'), L = 30, W = 380, X = function(v){ return L + W * v; };
    mk('rect', {x:X(0), y:50, width:W * 0.4, height:34, class:'set'}, s.g);
    mk('rect', {x:X(0.4), y:50, width:W * 0.6, height:34, class:'set2'}, s.g);
    mk('rect', {x:X(0.4), y:58, width:W * 0.375, height:18, class:'hitl'}, s.g);
    s.text(X(0.2), 40, 'A：2/5', 'tblue', 'middle'); s.text(X(0.7), 40, 'Ā：3/5', 'tamber', 'middle');
    s.text(X(0.4 + 0.1875), 71, 'BĀ：3/8', 'tval', 'middle');
    s.text(X(0.5), 118, 'P(B|Ā) = (3/8) ÷ (3/5) = 5/8', 'tval', 'middle');
  })();

  /* 独立与互不相容：单位正方形 */
  (function(){
    var s = new Sch('find'), S = 150;
    function sq(x0, y0, title){ mk('rect', {x:x0, y:y0, width:S, height:S, class:'omega'}, s.g); s.text(x0 + S / 2, y0 - 10, title, 't', 'middle'); }
    var x0 = 40, y0 = 34;
    mk('rect', {x:x0, y:y0, width:S * 0.4, height:S, class:'set'}, s.g);
    mk('rect', {x:x0, y:y0 + S * 0.4, width:S, height:S * 0.6, class:'set2'}, s.g);
    mk('rect', {x:x0, y:y0 + S * 0.4, width:S * 0.4, height:S * 0.6, class:'hit'}, s.g);
    sq(x0, y0, '独立');
    s.text(x0 + S * 0.2, y0 + S * 0.7 + 5, '0.24', 'tval', 'middle');
    s.text(x0 + S * 0.2, y0 + 22, 'A', 'tblue', 'middle'); s.text(x0 + S * 0.72, y0 + S * 0.7 + 5, 'B', 'tamber', 'middle');
    s.text(x0 + S * 0.2, y0 + S + 20, '0.4', 'tblue', 'middle'); s.text(x0 + S + 8, y0 + S * 0.7 + 5, '0.6', 'tamber', 'start');
    var x1 = 250;
    mk('rect', {x:x1, y:y0, width:S * 0.4, height:S, class:'set'}, s.g);
    mk('rect', {x:x1 + S * 0.55, y:y0, width:S * 0.3, height:S, class:'set2'}, s.g);
    sq(x1, y0, '互不相容');
    s.text(x1 + S * 0.2, y0 + S / 2 + 5, 'A', 'tblue', 'middle'); s.text(x1 + S * 0.7, y0 + S / 2 + 5, 'B', 'tamber', 'middle');
    s.text(x1 + S * 0.2, y0 + S + 20, '0.4', 'tblue', 'middle'); s.text(x1 + S * 0.7, y0 + S + 20, '0.3', 'tamber', 'middle');
  })();

  /* 至少一人译出 */
  (function(){
    var s = new Sch('fatl'), boxes = [['甲译不出', '0.8'], ['乙译不出', '0.5'], ['丙译不出', '0.5'], ['都译不出', '0.2'], ['至少一人', '0.8']], ops = ['×', '×', '=', '→'];
    boxes.forEach(function(b, i){ var x = 8 + i * 87, last = i === 4;
      mk('rect', {x:x, y:24, width:70, height:62, rx:6, class:last ? 'hitl' : 'box-node'}, s.g);
      s.text(x + 35, 48, b[0], 'ts', 'middle'); s.text(x + 35, 72, b[1], last ? 'tval' : 'tblue', 'middle');
      if (i < 4) s.text(x + 78.5, 60, ops[i], 't', 'middle'); });
    s.text(8 + 4 * 87 + 35, 108, '1 − 0.2', 'tval', 'middle');
  })();
})();
