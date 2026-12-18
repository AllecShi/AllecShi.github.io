/* 第 2 章配图 */
(function(){
  function seg(P, x1, y1, x2, y2, cls){ return mk('line', {x1:P.X(x1), y1:P.Y(y1), x2:P.X(x2), y2:P.Y(y2), class:cls || 'cdf'}, P.g); }
  function dot(P, x, y, open){ return mk('circle', {cx:P.X(x), cy:P.Y(y), r:3.8, class:open ? 'odot' : 'fdot'}, P.g); }

  /* 例 1：选项 A 与 B */
  (function(){
    var P = new Plot('fF4a', {x:40, y:20, w:220, h:140}, [-0.5, 2.6], [0, 1.15]);
    P.axes({xt:[Math.PI / 2], xf:function(){ return 'π/2'; }, yt:[1], xl:'x', yl:'F(x)', grid:false});
    seg(P, -0.5, 0, 0, 0); P.fn(Math.sin, 'cdf', 0, Math.PI / 2, 80); seg(P, Math.PI / 2, 1, 2.6, 1);
    mk('line', {x1:P.X(Math.PI / 2), y1:P.Y(0), x2:P.X(Math.PI / 2), y2:P.Y(1), class:'qline'}, P.g);
    var Q = new Plot('fF4b', {x:40, y:20, w:220, h:140}, [-0.3, 1.2], [0, 1.15]);
    Q.axes({xt:[0.5], xf:function(){ return '1/2'; }, yt:[1 / 3, 5 / 6, 1], yf:function(v){ return v < 0.4 ? '1/3' : v < 0.9 ? '5/6' : '1'; }, xl:'x', yl:'F(x)', grid:false});
    seg(Q, -0.3, 0, 0, 0); seg(Q, 0, 1 / 3, 0.5, 5 / 6); seg(Q, 0.5, 1, 1.2, 1);
    mk('line', {x1:Q.X(0.5), y1:Q.Y(5 / 6), x2:Q.X(0.5), y2:Q.Y(1), class:'qline'}, Q.g);
    dot(Q, 0, 0, true); dot(Q, 0, 1 / 3); dot(Q, 0.5, 5 / 6); dot(Q, 0.5, 1, true);
    Q.text(0.56, 0.62, '不右连续', 'tred', 'start');
  })();

  /* 例 2：阶梯分布函数 */
  cdfStep('fF3', {xr:[0, 5.2], xs:[1, 3, 4], Fs:[0.3, 0.5, 1], yt:[0.3, 0.5, 1], jlab:['0.3', '0.2', '0.5'], box:{x:50, y:20, w:330, h:150}});

  /* 例 3：射击序列 */
  (function(){
    var s = new Sch('fseq'), x0 = 90, dx = 56, y0 = 50, dy = 36;
    for (var j = 0; j < 4; j++) s.text(x0 + j * dx, 22, '第 ' + (j + 1) + ' 次', 'ts', 'middle');
    for (var k = 0; k < 3; k++){
      for (var j2 = 0; j2 < 4; j2++){ var miss = j2 === k;
        mk('circle', {cx:x0 + j2 * dx, cy:y0 + k * dy, r:12, class:miss ? 'set3' : (j2 === 3 ? 'hitl' : 'set')}, s.g);
        s.text(x0 + j2 * dx, y0 + k * dy + 5, miss ? '未' : '中', miss ? 'tred' : (j2 === 3 ? 'tval' : 'tblue'), 'middle'); }
      s.text(x0 + 3 * dx + 34, y0 + k * dy + 5, 'p^{3}(1−p)', 'ts', 'start');
    }
    s.text(x0 + 1.5 * dx, y0 + 3 * dy - 2, '合计 3p^{3}(1−p)', 'tval', 'middle');
  })();

  /* 例 4：练习卷 02 第三题 */
  var f02 = function(x){ return x < 0 ? 0 : x < 1 ? 2 * x / 3 : x < 3 ? 1 - x / 3 : 0; };
  dens('fd02', {f:f02, xr:[-0.3, 3.5], yr:[0, 0.82], box:{x:40, y:20, w:220, h:150}, shade:[[0, 1, 'hit'], [1, 3, 'zone-blue']],
    xt:[1, 3], yt:[2 / 3], yf:function(){ return '2/3'; }, text:[[0.68, 0.12, '1/3', 'tval'], [1.75, 0.18, '2/3', 'tblue']]});
  (function(){
    var F = function(x){ return x < 0 ? 0 : x < 1 ? x * x / 3 : x < 3 ? x - x * x / 6 - 0.5 : 1; };
    var P = new Plot('fF02', {x:40, y:20, w:220, h:150}, [-0.3, 3.6], [0, 1.15]);
    P.axes({xt:[1, 3], yt:[1 / 3, 1], yf:function(v){ return v < 0.5 ? '1/3' : '1'; }, xl:'x', yl:'F(x)', grid:false});
    P.fn(F, 'cdf', -0.3, 3.6, 200);
    mk('line', {x1:P.X(1), y1:P.Y(0), x2:P.X(1), y2:P.Y(1 / 3), class:'qline'}, P.g);
    mk('line', {x1:P.X(0), y1:P.Y(1 / 3), x2:P.X(1), y2:P.Y(1 / 3), class:'qline'}, P.g);
  })();

  /* 例 5：练习卷 03 第 17 题 */
  dens('fd17', {f:function(x){ return x < 0 ? 0 : x < 1 ? 0.5 : 1 / (2 * x * x); }, xr:[-0.3, 4.3], yr:[0, 0.66], box:{x:40, y:20, w:350, h:140},
    pieces:[[-0.3, -0.0001], [0, 4.3]], shade:[[0.5, 2, 'hit']], xt:[0.5, 1, 2], xf:function(v){ return v === 0.5 ? '1/2' : String(v); }, yt:[0.5], yf:function(){ return '1/2'; },
    text:[[0.75, 0.22, '1/4', 'tval'], [1.38, 0.1, '1/4', 'tval'], [2.9, 0.16, 'f(x) = 1/(2x^{2})', 'tblue']]});

  /* 例 6：指数分布的无记忆性 */
  (function(){
    var P = new Plot('fexp', {x:50, y:24, w:330, h:150}, [0, 520], [0, 1.1]);
    P.axes({xt:[100, 200, 300], yt:[1], xl:'t', yl:'P{X>t}', grid:false});
    P.fn(function(t){ return Math.exp(-0.001 * t); }, 'cv', 0, 520);
    [[100, '0.905'], [200, '0.819'], [300, '0.741']].forEach(function(p, i){ var v = Math.exp(-0.001 * p[0]);
      mk('line', {x1:P.X(p[0]), y1:P.Y(0), x2:P.X(p[0]), y2:P.Y(v), class:'qline'}, P.g); P.dot(p[0], v);
      P.text(p[0] + 7, v - 0.17, p[1], i === 1 ? 'tval' : 'ts', 'start'); });
    P.text(330, 0.3, '比值 0.741 ÷ 0.905 = 0.819', 'tval', 'start');
  })();

  /* 例 7：N(20, 40^2) 中 |x| ≤ 30 */
  var n17 = function(x){ return Math.exp(-(x - 20) * (x - 20) / 3200) / (40 * Math.sqrt(2 * Math.PI)); };
  dens('fn17', {f:n17, xr:[-110, 150], yr:[0, 0.0118], box:{x:40, y:24, w:370, h:140}, yAtLeft:true, yl:' ', shade:[[-30, 30, 'hit']], xt:[-30, 0, 30],
    xf:function(v){ return v < 0 ? '−30' : String(v); }, marks:[[20, 'μ = 20', 8]], text:[[-4, 0.0035, '0.4931', 'tval']]});

  /* 例 8：0.3 分位点 */
  dens('fq3', {f:MF.phi, xr:[-3.6, 3.6], yr:[0, 0.46], box:{x:30, y:24, w:360, h:130}, yl:'φ(x)', shade:[[-3.6, -0.524, 'hit']], xt:[0], marks:[[-0.524, '']],
    text:[[-1.55, 0.05, '0.3', 'tval'], [1.0, 0.08, '0.7', 'ts'], [-1.9, 0.33, 'u_{0.3} ≈ −0.524', 'tamber']]});

  /* 例 9：f_Y 的两段 */
  var fy = function(y){ return y < -3 ? 0 : y < -1 ? (y + 3) / 6 : y < 3 ? (3 - y) / 12 : 0; };
  dens('fY02', {f:fy, xr:[-4, 4], yr:[0, 0.44], box:{x:40, y:24, w:370, h:140}, yAtLeft:true, xl:'y', yl:'f_Y(y)', shade:[[-3, -1, 'hit'], [-1, 3, 'zone-blue']], xt:[-3, -1, 3],
    xf:function(v){ return v < 0 ? '−' + (-v) : String(v); }, yt:[1 / 3], yf:function(){ return '1/3'; }, marks:[[-1, 'x = 1 ↔ y = −1', 0]],
    text:[[-1.7, 0.04, '1/3', 'tval'], [0.5, 0.1, '2/3', 'tblue'], [-2.7, 0.28, '(y+3)/6', 'tval'], [1.9, 0.21, '(3−y)/12', 'tblue']]});
})();
