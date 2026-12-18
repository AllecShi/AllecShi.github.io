/* 第 7 章配图 */
(function(){
  /* 例 1：矩估计的反解 */
  (function(){
    var P = new Plot('fmom', {x:50, y:20, w:330, h:150}, [1, 6.3], [1, 4.3]);
    P.axes({xt:[2, 3, 4, 5, 6], yt:[1.5, 2, 3, 4], xl:'θ', yl:'μ_1', grid:false});
    P.fn(function(t){ return t / (t - 1); }, 'cv', 1.31, 6.3);
    mk('line', {x1:P.X(1), y1:P.Y(1.5), x2:P.X(3), y2:P.Y(1.5), class:'qline'}, P.g);
    mk('line', {x1:P.X(3), y1:P.Y(1.5), x2:P.X(3), y2:P.Y(1), class:'qline'}, P.g);
    P.dot(3, 1.5);
    P.text(3.15, 2.15, 'x̄ = 1.5 时', 'tval', 'start'); P.text(3.15, 1.78, '矩估计值为 3', 'tval', 'start');
    P.text(1.6, 3.6, 'μ_1 = θ/(θ − 1)', 'tblue', 'start');
  })();

  /* 例 3：对数似然 */
  (function(){
    var P = new Plot('fmle', {x:60, y:20, w:320, h:150}, [0.3, 5.2], [-31, -19.5]);
    P.axes({xt:[1, 1.5, 2, 3, 4, 5], yt:[-30, -25, -21], yf:function(v){ return nf(v, 0); }, xl:'θ', yl:'ln L(θ)', grid:false});
    P.fn(function(t){ return -10 * Math.log(2 * t) - 15 / t; }, 'cv', 0.5, 5.2);
    var m = -10 * Math.log(3) - 10;
    mk('line', {x1:P.X(1.5), y1:P.Y(-31), x2:P.X(1.5), y2:P.Y(m), class:'qline'}, P.g);
    P.dot(1.5, m);
    P.text(1.7, m + 0.6, '最大值点 θ = x̄/2 = 1.5', 'tval', 'start');
  })();

  /* 例 6：系数和 */
  (function(){
    var P = pmf('fcoef', {xs:[1, 2, 3, 4], ps:[0.9, 1, 2, 3], lab:['0.9', '1', '2', '3'], hl:[1], xr:[0.3, 4.7], yr:[0, 3.6], box:{x:50, y:20, w:300, h:130},
      xf:function(v){ return 'ABCD'[v - 1]; }, xl:'选项', yl:'系数和', yt:[1], bw:34});
    P.hline(1, 'qline');
  })();

  /* 例 8：枢轴量与区间 */
  (function(){
    var svg = document.getElementById('fci');
    dens(svg, {f:MF.phi, xr:[-3.6, 3.6], yr:[0, 0.45], box:{x:30, y:24, w:380, h:110}, yl:' ', shade:[[-1.96, 1.96, 'hit']], xt:[0], marks:[[-1.96, '−1.96'], [1.96, '1.96']], text:[[0.9, 0.12, '0.95', 'tval']]});
    var s = new Sch(svg), L = 30, W = 380, X = function(v){ return L + (v - 150) / 40 * W; }, y = 200;
    mk('line', {x1:X(150), y1:y, x2:X(190), y2:y, class:'axis'}, s.g);
    mk('rect', {x:X(158.632), y:y - 6, width:X(181.368) - X(158.632), height:12, rx:4, class:'hitl'}, s.g);
    mk('circle', {cx:X(170), cy:y, r:4.5, class:'node'}, s.g);
    s.text(X(158.632), y + 24, '158.632', 'tval', 'middle'); s.text(X(181.368), y + 24, '181.368', 'tval', 'middle'); s.text(X(170), y - 12, 'x̄ = 170', 't', 'middle');
    s.text(X(150), y + 24, 'μ', 't', 'start');
  })();

  /* 例 10：χ²(15) */
  dens('fci2', {f:function(x){ return MF.chi2(x, 15); }, xr:[0, 42], yr:[0, 0.085], box:{x:40, y:24, w:350, h:130}, yl:' ', shade:[[6.2621, 27.4884, 'hit']], xt:[15, 35],
    marks:[[6.2621, '6.2621', -6], [27.4884, '27.4884', 6]], text:[[15.5, 0.03, '0.95', 'tval'], [3.2, 0.012, '0.025', 'ts'], [31.5, 0.012, '0.025', 'ts']]});
})();
