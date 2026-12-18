/* 第 3 章配图 */
(function(){
  /* 例 3：三角形支撑 0≤y≤x≤1 */
  region('freg1', {xr:[0, 1.2], yr:[0, 1.1], box:{x:50, y:20, w:220, h:200}, poly:[[0, 0], [1, 0], [1, 1]], hit:[[0, 0], [1, 0], [1, 0.5]],
    curves:[{pts:[[0, 0], [1.08, 1.08]], lab:'y = x', lx:0.47, ly:0.62, an:'end'}, {pts:[[0, 0], [1, 0.5]]}, {pts:[[1, 0], [1, 1]]}],
    strip:{x:0.8, y1:0, y2:0.8}, xt:[0.8, 1], yt:[0.4, 0.8, 1],
    text:[[1.04, 0.5, 'y = x/2', 'tblue', 'start'], [1.04, 0.22, '青绿：y < x/2', 'tval', 'start'], [1.04, 0.82, '切片 x = 0.8', 'tamber', 'start']]});

  /* 例 4：无界支撑 y > x 与 x + y < 3 */
  region('freg2', {xr:[0, 3.4], yr:[0, 3.6], box:{x:50, y:20, w:220, h:220}, poly:[[0, 0], [3.4, 3.4], [3.4, 3.6], [0, 3.6]], hit:[[0, 0], [0, 3], [1.5, 1.5]],
    curves:[{pts:[[0, 0], [3.4, 3.4]], lab:'y = x', lx:2.6, ly:2.1, an:'start'}, {pts:[[0, 3], [3, 0]], lab:'x + y = 3', lx:2.75, ly:0.55, an:'start'}],
    strip:{x:0.8, y1:0.8, y2:2.2}, xt:[0.8, 1.5, 3], yt:[1.5, 3], dots:[[1.5, 1.5]],
    text:[[3.5, 3.0, '支撑 0 < x < y', 'tblue', 'start'], [3.5, 1.5, '切片 x = 0.8：', 'tamber', 'start'], [3.5, 1.15, 'y 从 0.8 到 2.2', 'tamber', 'start']]});

  /* 独立性：表格与非矩形支撑 */
  (function(){
    var svg = document.getElementById('fsupp'), s = new Sch(svg), x0 = 70, y0 = 50, c = 64;
    var cells = [['25/36', '5/36'], ['5/36', '1/36']];
    s.text(x0 + c, 22, '有放回：p_{ij} = p_{i·} p_{·j}', 'ts', 'middle');
    ['X=0', 'X=1'].forEach(function(t, j){ s.text(x0 + j * c + c / 2, y0 - 8, t, 'ts', 'middle'); });
    ['Y=0', 'Y=1'].forEach(function(t, i){ s.text(x0 - 8, y0 + i * c + c / 2 + 5, t, 'ts', 'end'); });
    for (var i = 0; i < 2; i++) for (var j = 0; j < 2; j++){
      mk('rect', {x:x0 + j * c, y:y0 + i * c, width:c, height:c, class:'hitl'}, s.g);
      s.text(x0 + j * c + c / 2, y0 + i * c + c / 2 + 5, cells[i][j], 'tval', 'middle'); }
    s.text(x0 + 2 * c + 8, y0 + c / 2 + 5, '5/6', 'tblue', 'start'); s.text(x0 + 2 * c + 8, y0 + 1.5 * c + 5, '1/6', 'tblue', 'start');
    s.text(x0 + c / 2, y0 + 2 * c + 20, '5/6', 'tblue', 'middle'); s.text(x0 + 1.5 * c, y0 + 2 * c + 20, '1/6', 'tblue', 'middle');
    var p = [[0, 0]]; for (var k = 0; k <= 40; k++) p.push([k / 40, k * k / 1600]); p.push([1, 0]);
    var P = region(svg, {xr:[0, 1.15], yr:[0, 1.1], box:{x:270, y:30, w:140, h:140}, poly:p, curves:[{f:function(x){ return x * x; }, a:0, b:1}, {pts:[[1, 0], [1, 1]]}],
      xt:[0.3, 1], yt:[0.5, 1], dots:[[0.3, 0.5]], text:[[0.3, 0.68, '(0.3, 0.5)', 'tred', 'middle']]});
    mk('rect', {x:P.X(0), y:P.Y(1), width:P.X(1) - P.X(0), height:P.Y(0) - P.Y(1), class:'box-dash'}, P.g);
  })();

  /* 例 6：三角形上的均匀分布 */
  region('ftri', {xr:[0, 1.2], yr:[0, 1.15], box:{x:50, y:20, w:200, h:190}, poly:[[0, 1], [1, 0], [1, 1]],
    curves:[{pts:[[0, 1], [1, 0]], lab:'x + y = 1', lx:0.05, ly:0.25, an:'start'}, {pts:[[1, 0], [1, 1]]}, {pts:[[0, 1], [1, 1]]}],
    strip:{x:0.6, y1:0.4, y2:1}, xt:[0.6, 1], yt:[0.4, 1], text:[[0.86, 0.72, 'f = 2', 'tblue', 'middle']]});
  dens('ftriX', {f:function(x){ return x < 0 || x > 1 ? 0 : 2 * x; }, xr:[-0.1, 1.3], yr:[0, 2.3], box:{x:50, y:20, w:200, h:190}, yl:'f_X(x)', pieces:[[-0.1, 0], [0, 0.9999], [1.0001, 1.3]],
    xt:[0.6, 1], yt:[1.2, 2], marks:[[0.6, '']], text:[[0.64, 0.95, 'f_X(0.6) = 1.2', 'tamber', 'start']]});

  /* 例 7：X − Y ~ N(−0.1, 0.05^2) */
  dens('fdiff', {f:function(x){ return Math.exp(-(x + 0.1) * (x + 0.1) / 0.005) / (0.05 * Math.sqrt(2 * Math.PI)); }, xr:[-0.3, 0.12], yr:[0, 8.8], box:{x:40, y:24, w:350, h:130}, yAtLeft:true, yl:' ',
    shade:[[-0.3, 0, 'hit']], xt:[-0.2, -0.1, 0, 0.1], xf:function(v){ return nf(v, 1).replace('0.0', '0'); }, marks:[[0, '0'], [-0.1, 'μ = −0.1']], text:[[-0.13, 2.4, '0.9772', 'tval'], [0.06, 1.5, '0.0228', 'ts']]});

  /* 例 8：[0,4]^2 中的 [0,1]^2 */
  region('fmax', {xr:[0, 4.6], yr:[0, 4.6], box:{x:60, y:20, w:180, h:180}, poly:[[0, 0], [4, 0], [4, 4], [0, 4]], hit:[[0, 0], [1, 0], [1, 1], [0, 1]],
    curves:[{pts:[[1, 0], [1, 1], [0, 1]]}], xt:[1, 4], yt:[1, 4], text:[[2.5, 2.4, '面积 16', 'tblue'], [4.3, 0.5, '青绿面积 1', 'tval', 'start']]});
})();
