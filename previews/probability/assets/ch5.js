/* 第 5 章配图 */
(function(){
  /* 例 1：切比雪夫的界与正态的真实概率 */
  var n200 = function(x){ return Math.exp(-(x - 200) * (x - 200) / 200) / (10 * Math.sqrt(2 * Math.PI)); };
  dens('fcheb', {f:n200, xr:[140, 262], yr:[0, 0.046], box:{x:40, y:24, w:350, h:130}, yAtLeft:true, yl:' ',
    shade:[[140, 170, 'rej'], [170, 230, 'hit'], [230, 262, 'rej']], xt:[170, 200, 230],
    text:[[200, 0.012, '0.9973', 'tval'], [151, 0.008, '0.0013', 'tred'], [249, 0.008, '0.0013', 'tred'], [252, 0.034, '界：外侧 ≤ 1/9', 'tred']]});

  /* 大数定律：硬币频率 */
  (function(){
    var P = new Plot('flln', {x:50, y:20, w:330, h:150}, [0, 400], [0, 1]);
    P.axes({xt:[100, 200, 300, 400], yt:[0.5, 1], xl:'n', yl:'频率', grid:false});
    var seed = 20261218, h = 0, pts = [];
    function rnd(){ seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; }
    for (var n = 1; n <= 400; n++){ if (rnd() < 0.5) h++; pts.push([n, h / n]); }
    P.fn(function(n){ return 0.5 + 1 / Math.sqrt(n); }, 'qline', 4, 400); P.fn(function(n){ return 0.5 - 1 / Math.sqrt(n); }, 'qline', 4, 400);
    P.hline(0.5, 'grid');
    P.poly(pts, 'cv');
    P.text(405, pts[399][1] + 0.06, nf(pts[399][1], 3), 'tval', 'end');
  })();

  /* 例 3：P(30) 与 N(30,30) */
  (function(){
    var P = new Plot('fclt', {x:50, y:20, w:350, h:150}, [13, 47], [0, 0.082]);
    P.axes({xt:[20, 25, 30, 35, 40], yt:[0.04, 0.08], xl:'k', yl:'P', grid:false});
    var lp = -30, w = P.X(1) - P.X(0);
    for (var k = 0; k <= 47; k++){ if (k > 0) lp += Math.log(30) - Math.log(k);
      if (k < 14 || k > 46) continue; var p = Math.exp(lp);
      mk('rect', {x:P.X(k) - w * 0.38, y:P.Y(p), width:w * 0.76, height:P.Y(0) - P.Y(p), class:'bar'}, P.g); }
    P.fn(function(x){ return Math.exp(-(x - 30) * (x - 30) / 60) / Math.sqrt(60 * Math.PI); }, 'cv', 13, 47);
    P.text(40, 0.062, 'N(30, 30)', 'tval', 'start');
    P.text(40, 0.05, 'P(30)', 'tblue', 'start');
  })();
})();
