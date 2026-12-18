/* 第 4 章配图 */
(function(){
  /* 例 2：|z|φ(z) */
  dens('fabs', {f:function(z){ return Math.abs(z) * MF.phi(z); }, xr:[-3.6, 3.6], yr:[0, 0.3], box:{x:30, y:24, w:360, h:130}, yl:'|z|φ(z)', xl:'z',
    shade:[[-3.6, 0, 'hit'], [0, 3.6, 'hit']], xt:[-1, 1], xf:function(v){ return v < 0 ? '−1' : '1'; }, text:[[-1.15, 0.06, '0.399', 'tval'], [1.15, 0.06, '0.399', 'tval'], [2.6, 0.2, '合计 0.798', 'tval']]});

  /* 例 4：S = X + Y */
  region('fsum1', {xr:[0, 1.25], yr:[0, 1.2], box:{x:50, y:20, w:200, h:190}, poly:[[0, 1], [1, 0], [1, 1]],
    curves:[{pts:[[0, 1], [1, 0]]}, {pts:[[1, 0], [1, 1]]}, {pts:[[0, 1], [1, 1]]}], xt:[0.5, 1], yt:[0.5, 1],
    text:[[0.12, 0.3, 's = 1', 'tblue', 'start']]});
  (function(){
    var P = new Plot('fsum1', {x:50, y:20, w:200, h:190}, [0, 1.25], [0, 1.2]);
    [1.25, 1.5, 1.75].forEach(function(s){ mk('line', {x1:P.X(s - 1), y1:P.Y(1), x2:P.X(1), y2:P.Y(s - 1), class:'qline'}, P.g); P.text(1.03, s - 1 - 0.02, 's = ' + s, 'tamber', 'start'); });
  })();
  dens('fsum2', {f:function(s){ return s < 1 || s > 2 ? 0 : 2 * (2 - s); }, xr:[0.8, 2.3], yr:[0, 2.4], box:{x:50, y:20, w:200, h:190}, xl:'s', yl:'f_S(s)',
    pieces:[[0.8, 0.9999], [1.0001, 2.3]], shade:[[1, 2, 'zone-blue']], xt:[1, 2], yt:[2], marks:[[4 / 3, 'E(S) = 4/3', 12]], text:[[1.72, 1.15, '2(2 − s)', 'tblue', 'start']]});

  /* 例 5：均值点与偏差符号 */
  (function(){
    var P = region('fcov', {xr:[0, 1.2], yr:[0, 1.2], box:{x:60, y:20, w:200, h:200}, poly:[[0, 1], [1, 0], [1, 1]],
      curves:[{pts:[[0, 1], [1, 0]]}, {pts:[[1, 0], [1, 1]]}, {pts:[[0, 1], [1, 1]]}], xt:[2 / 3, 1], xf:function(v){ return v < 0.9 ? '2/3' : '1'; }, yt:[2 / 3, 1], yf:function(v){ return v < 0.9 ? '2/3' : '1'; },
      dots:[[2 / 3, 2 / 3]], text:[[1.06, 1.06, '+', 'tval', 'start'], [0.06, 1.08, '−', 'tred', 'middle'], [1.08, 0.04, '−', 'tred', 'start']]});
    P.vline(2 / 3, 'qline'); P.hline(2 / 3, 'qline');
    P.text(1.25, 0.66, '均值点 (2/3, 2/3)', 'tamber', 'start');
    P.text(1.25, 0.4, '顶点处 (x−2/3)(y−2/3)：', 'ts', 'start');
    P.text(1.25, 0.25, '(1,1) 为正，另两个为负', 'ts', 'start');
  })();

  /* 例 6：硬币 n = 4 */
  (function(){
    var P = new Plot('fcoin', {x:60, y:20, w:190, h:170}, [-0.6, 4.8], [-0.6, 4.8]), ps = [1, 4, 6, 4, 1];
    P.axes({xt:[0, 1, 2, 3, 4], yt:[0, 1, 2, 3, 4], xl:'x', yl:'y', grid:false, xAtBottom:true, yAtLeft:true});
    mk('line', {x1:P.X(0), y1:P.Y(4), x2:P.X(4), y2:P.Y(0), class:'qline'}, P.g);
    ps.forEach(function(c, k){ mk('circle', {cx:P.X(k), cy:P.Y(4 - k), r:4 + 9 * Math.sqrt(c / 6), class:'hitl'}, P.g);
      if (k > 0) P.text(k + 0.28, 4 - k + 0.25, c + '/16', 'tval', 'start'); });
    P.text(0.3, 4.3, '1/16', 'tval', 'start');
    P.text(4.9, 2.2, 'y = 4 − x', 'tamber', 'start');
    P.text(4.9, 1.5, 'ρ_{XY} = −1', 'tval', 'start');
  })();

  /* 例 7：三项的贡献 */
  (function(){
    var s = new Sch('fvar'), z = 250, k = 22, rowsA = [['a^{2}Var(X) = 4×1', 4, 'bar'], ['b^{2}Var(Y) = 1×4', 4, 'bar'], ['2ab·Cov(X,Y) = 2×2×(−1)×1', -4, 'set3'], ['Var(2X − Y)', 4, 'bar2']];
    mk('line', {x1:z, y1:14, x2:z, y2:150, class:'axis'}, s.g);
    rowsA.forEach(function(r, i){ var y = 22 + i * 34, w = r[1] * k;
      mk('rect', {x:w > 0 ? z : z + w, y:y, width:Math.abs(w), height:20, class:r[2]}, s.g);
      s.text(w > 0 ? z + w + 6 : z - 4 * k - 6, y + 15, (r[1] > 0 ? '' : '−') + Math.abs(r[1]), i === 3 ? 'tval' : (w > 0 ? 'tblue' : 'tred'), w > 0 ? 'start' : 'end');
      s.text(w > 0 ? z - 6 : z + 6, y + 15, r[0], i === 3 ? 'tval' : 'ts', w > 0 ? 'end' : 'start'); });
  })();

  /* 不相关但不独立：Y = X^2 */
  (function(){
    var P = new Plot('funcor', {x:60, y:20, w:220, h:160}, [-1.2, 1.2], [0, 1.2]);
    P.axes({xt:[-1, 1], xf:function(v){ return v < 0 ? '−1' : '1'; }, yt:[1 / 3, 1], yf:function(v){ return v < 0.5 ? '1/3' : '1'; }, xl:'x', yl:'y', grid:false});
    P.fn(function(x){ return x * x; }, 'cv', -1, 1);
    P.hline(1 / 3, 'qline');
    P.text(1.3, 0.9, 'Y = X^{2}', 'tblue', 'start');
    P.text(1.3, 0.36, 'E(Y) = 1/3', 'tamber', 'start');
  })();
})();
