/* 第 6 章配图 */
(function(){
  /* 例 2：数据点与偏差 */
  (function(){
    var d = [4.8, 4.6, 5, 4.6, 4.5, 4.7], P = new Plot('fdev', {x:50, y:16, w:330, h:120}, [0.4, 6.9], [4.38, 5.08]);
    P.axes({xt:[1, 2, 3, 4, 5, 6], yt:[4.5, 4.7, 5], yf:function(v){ return v.toFixed(1); }, xl:'i', yl:'x_i', grid:false, xAtBottom:true});
    P.hline(4.7, 'qline');
    d.forEach(function(v, i){ var x = i + 1;
      if (v !== 4.7) mk('line', {x1:P.X(x), y1:P.Y(v), x2:P.X(x), y2:P.Y(4.7), class:'arr-acc'}, P.g);
      P.dot(x, v);
      var dv = Math.round((v - 4.7) * 10) / 10;
      if (dv !== 0) P.text(x + 0.12, (v + 4.7) / 2 - 0.012, (dv > 0 ? '+' : '−') + Math.abs(dv).toFixed(1), 'tval', 'start'); });
    P.text(6.45, 4.73, 'x̄ = 4.7', 'tamber', 'start');
  })();

  /* 例 5：χ²(10) */
  dens('fchi10', {f:function(x){ return MF.chi2(x, 10); }, xr:[0, 30], yr:[0, 0.108], box:{x:40, y:24, w:350, h:130}, shade:[[0.001, 15.987, 'hit']],
    xt:[10, 20], marks:[[15.987, 'χ^{2}_{0.9}(10) = 15.987', 30]], text:[[8.5, 0.03, '0.9', 'tval'], [20.5, 0.022, '0.1', 'ts']]});

  /* t(15) 的两侧分位数 */
  dens('ft15', {f:function(x){ return MF.t(x, 15); }, xr:[-4.2, 4.2], yr:[0, 0.44], box:{x:30, y:24, w:360, h:130}, shade:[[-4.2, -1.7531, 'hit'], [1.7531, 4.2, 'hit']],
    xt:[0], marks:[[-1.7531, 't_{0.05}(15) = −1.7531', -30], [1.7531, 't_{0.95}(15) = 1.7531', 30]], text:[[-2.75, 0.05, '0.05', 'tval'], [2.75, 0.05, '0.05', 'tval'], [0.62, 0.12, '0.90', 'ts']]});

  /* χ²(5) 的两侧分位数 */
  dens('fchi5', {f:function(x){ return MF.chi2(x, 5); }, xr:[0, 18], yr:[0, 0.17], box:{x:40, y:24, w:350, h:130}, shade:[[0.001, 0.831, 'hit'], [12.833, 18, 'hit']],
    yl:' ', xt:[5, 10], marks:[[0.831, '0.831', 22], [12.833, '12.833', 0]], text:[[4.6, 0.05, '0.95', 'ts'], [14.6, 0.022, '0.025', 'tval'], [2.6, 0.012, '0.025', 'tval']]});

  /* 例 6：N(0, 2.5) 的右尾 */
  dens('fsum10', {f:function(x){ return Math.exp(-x * x / 5) / Math.sqrt(5 * Math.PI); }, xr:[-5.6, 5.6], yr:[0, 0.28], box:{x:30, y:24, w:360, h:130}, shade:[[3.968, 5.6, 'hit']],
    xt:[0], marks:[[3.968, '3.968', 0]], text:[[4.75, 0.04, '0.006', 'tval'], [-2.6, 0.16, 'N(0, 2.5)', 'tblue']]});
})();
