/* 第 0 章配图 */
(function(){
  /* 左侧分位数 u_{0.95} */
  dens('fq', {f:MF.phi, xr:[-3.6, 3.6], yr:[0, 0.46], box:{x:30, y:24, w:380, h:140}, xl:'x', yl:'φ(x)',
    shade:[[-3.6, 1.645, 'hit'], [1.645, 3.6, 'rej']], xt:[-2, 0, 1.645], xf:function(v){ return v === -2 ? '−2' : String(v); },
    marks:[[1.645, 'u_{0.95}=1.645', 30]], text:[[0.7, 0.08, '面积 0.95', 'tval'], [2.75, 0.07, '0.05', 'tred']]});

  /* 6 只球取 2 只：15 种无序取法 */
  (function(){
    var svg = document.getElementById('fpairs'), s = new Sch(svg), names = ['黑_1', '黑_2', '白_1', '白_2', '红_1', '红_2'], x0 = 120, y0 = 46, c = 40;
    names.forEach(function(n, i){ s.text(x0 + i * c + c / 2, y0 - 10, n, 'ts', 'middle'); s.text(x0 - 10, y0 + i * c + c / 2 + 5, n, 'ts', 'end'); });
    for (var i = 0; i < 6; i++) for (var j = i + 1; j < 6; j++){
      var hl = i < 2 && j >= 2 && j < 4;
      mk('rect', {x:x0 + j * c + 2, y:y0 + i * c + 2, width:c - 4, height:c - 4, rx:4, class:hl ? 'hitl' : 'box-node'}, s.g);
    }
    s.text(x0 + 3.5 * c, y0 + 6 * c - 6, '青绿：1 黑 1 白，共 4 种', 'tval', 'middle');
    s.text(x0 + 0.1 * c, y0 + 4.6 * c, '共 C_6^2 = 15 种', 'ts', 'start');
  })();

  /* 区域 0<y<x^2 的两种切片 */
  function para(){ var p = [[0, 0]]; for (var i = 0; i <= 50; i++){ var x = i / 50; p.push([x, x * x]); } p.push([1, 0]); return p; }
  var cv = [{f:function(x){ return x * x; }, a:0, b:1}, {pts:[[1, 0], [1, 1]]}];
  region('fcut1', {xr:[0, 1.15], yr:[0, 1.1], box:{x:50, y:20, w:200, h:190}, poly:para(), curves:cv, text:[[0.3, 0.55, 'y=x^{2}', 'tblue', 'end']],
    strip:{x:0.7, y1:0, y2:0.49, lab:'y：0 → 0.49', ly:0.88, dx:-0.66}, xt:[0.7, 1], yt:[0.49, 1]});
  region('fcut2', {xr:[0, 1.15], yr:[0, 1.1], box:{x:50, y:20, w:200, h:190}, poly:para(), curves:cv, text:[[0.3, 0.55, 'y=x^{2}', 'tblue', 'end']],
    strip:{y:0.25, x1:0.5, x2:1, lab:'x：0.5 → 1', lx:0.04, dy:0.63}, xt:[0.5, 1], yt:[0.25, 1]});

  /* 对数似然 */
  (function(){
    var P = new Plot('floglik', {x:60, y:24, w:320, h:150}, [0, 5.2], [-10, -3]);
    P.axes({xt:[1, 2, 3, 4, 5], yt:[-9, -7, -5, -4.03], yf:function(v){ return nf(v, v === -4.03 ? 2 : 0); }, xl:'θ', yl:'ln L(θ)', grid:false});
    P.fn(function(t){ return 5 * Math.log(t) - 2.5 * (t + 1); }, 'cv', 0.3, 5.2);
    mk('line', {x1:P.X(2), y1:P.Y(-10), x2:P.X(2), y2:P.Y(-4.03), class:'qline'}, P.g);
    mk('line', {x1:P.X(0), y1:P.Y(-4.03), x2:P.X(2), y2:P.Y(-4.03), class:'qline'}, P.g);
    P.dot(2, -4.034);
    P.text(2.15, -3.55, '最大值点 θ = 2', 'tval', 'start');
  })();
})();
