/* 第 8 章配图 */
(function(){
  /* 例 1：两类错误 */
  (function(){
    var g = function(m){ return function(x){ return Math.exp(-(x - m) * (x - m) / 8) / (2 * Math.sqrt(2 * Math.PI)); }; }, f0 = g(60), f1 = g(63);
    var P = dens('ferr', {f:f0, xr:[53, 70.5], yr:[0, 0.235], box:{x:30, y:30, w:380, h:140}, yl:' ', xl:'x̄', shade:[[62, 70.5, 'rej']], xt:[60, 62, 63], xAtBottom:true,
      marks:[[62, 'W：x̄ > 62', 0]]});
    var pts = [[53, 0]]; for (var i = 0; i <= 120; i++){ var x = 53 + 9 * i / 120; pts.push([x, f1(x)]); } pts.push([62, 0]);
    mk('polygon', {points:pts.map(function(p){ return P.X(p[0]).toFixed(1) + ',' + P.Y(p[1]).toFixed(1); }).join(' '), class:'beta'}, P.g);
    P.fn(f1, 'cv2p', 53, 70.5);
    P.text(57.2, 0.15, 'H_0：μ = 60', 'tval', 'end'); P.text(65.9, 0.15, 'H_1：μ = 63', 'tamber', 'start');
    P.text(53.3, 0.228, 'α = 0.1587（红）', 'tred', 'start'); P.text(53.3, 0.205, 'β ≈ 0.3085（琥珀）', 'tamber', 'start');
  })();
  /* 例 3：u 检验 */
  testFig('futest', {f:MF.phi, xr:[-3.9, 3.9], yr:[0, 0.46], box:{x:30, y:28, w:360, h:130}, rej:[[-3.9, -2.575], [2.575, 3.9]], xt:[0],
    crit:[[-2.575, '−2.575'], [2.575, '2.575', 14]], stat:[2.449, 'u = 2.449', -10], text:[[-3.25, 0.05, '0.005', 'tred'], [3.3, 0.05, '0.005', 'tred']]});
  /* 例 5：左侧 t 检验 */
  testFig('fttest', {f:function(x){ return MF.t(x, 15); }, xr:[-4.2, 4.2], yr:[0, 0.44], box:{x:30, y:28, w:360, h:130}, rej:[[-4.2, -1.7531]], xt:[0],
    crit:[[-1.7531, '−1.7531', -14]], stat:[-1, 't = −1'], text:[[-2.8, 0.05, '0.05', 'tred']]});
  /* 例 7：χ² 检验 */
  testFig('fchitest', {f:function(x){ return MF.chi2(x, 5); }, xr:[0, 18], yr:[0, 0.17], box:{x:40, y:28, w:350, h:130}, rej:[[0.001, 0.831], [12.833, 18]], xt:[5, 10],
    crit:[[0.831, '0.831', 22], [12.833, '12.833']], stat:[8, 'χ^{2} = 8'], text:[[15.4, 0.022, '0.025', 'tred'], [2.7, 0.012, '0.025', 'tred']]});
})();
