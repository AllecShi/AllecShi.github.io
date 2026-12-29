/* 第 8 章 功率放大电路 */
(function(){
'use strict';
var PI = Math.PI, TAU = 2 * PI;
function byId(id){ return document.getElementById(id); }
function label(p,x,y,t,cls,anchor){return rtext(p.g,x,y,t,cls || 't',anchor || 'start');}
function transistor(s,x,y,lower,name,state){
  var root=s.g;
  s.g=mk('g',{transform:'translate('+x+','+y+') scale(1.25,'+(lower?-1.25:1.25)+')'},root);
  s.bjt(0,0,{pnp:lower});
  s.g=root;
  s.text(x+39,y-(state?4:-5),name,'tb');
  if(state) s.text(x+39,y+18,state,state==='截止'?'ts':'tval');
  return {b:x-27.5, c:y+(lower?42.5:-42.5), e:y+(lower?-42.5:42.5)};
}
function loadLabel(s,x,y,rl){
  s.text(x-20,y+(rl?-6:5),'R_L','t','end');
  if(rl)s.text(x-20,y+20,rl,'tval','end');
}
function output(s,x,y,g,port,rl){
  s.node(x,y);s.R(x,y,x,g);
  loadLabel(s,x,(y+g)/2,rl);
  s.line(x,y,port,y);s.line(x,g,port,g);s.node(x,g);
  s.term(port,y);s.term(port,g);s.port(port,y,g,'u_o','r');
}
function phases(p,base){
  ['0','π/2','π','3π/2','2π'].forEach(function(t,i){label(p,p.X(i*PI/2),base,t,'ts','middle');});
}
function key(p,x,y,cls,t){
  mk('line',{x1:x,y1:y-5,x2:x+28,y2:y-5,class:cls},p.g);
  label(p,x+35,y,t,'t');
}
// Stack the three traces so that corresponding phases line up.
(function(){
  var names=['甲类','甲乙类','乙类'], angles=['360°','180° 到 360° 之间','180°'];
  [1.22,0.38,0].forEach(function(q,i){
    var y=28+111*i, p=new Plot('cls3',{x:105,y:y,w:290,h:68},[0,TAU],[0,2.4]);
    p.axes({grid:false});
    label(p,12,y+22,names[i],'tb');label(p,12,y+46,'i_C','t');
    label(p,400,y-9,angles[i],'tval','end');
    p.vline(PI,'cvdash');p.vline(TAU,'cvdash');
    if(q){p.hline(q,'cvdash');label(p,404,p.Y(q)+4,'I_{CQ}','ts');}
    p.fn(function(t){return Math.max(0,q+Math.sin(t));},'cv');
    if(i===2) finish(p,y+91);
  });
})();

// E is the only branching point between the emitter and the current sink.
function classA(id,numeric){
  var s=new Sch(id), t=transistor(s,182,100,false,'T');
  s.line(202,24,202,t.c);s.term(202,24);
  s.text(216,30,numeric?'+15 V':'+V_{CC}',numeric?'tval':'t');
  s.wire(t.b,100,86,100,86,156);
  s.vs(86,156,86,262);s.gnd(86,262);
  s.g.querySelectorAll('.pm').forEach(function(t){ t.setAttribute('x','65'); });
  s.text(54,214,'u_I','t','end');
  s.arrow(184,26,184,56,'i_C','red',154,47);
  s.line(202,t.e,202,178);s.node(202,178);s.text(187,173,'E','tb','end');
  s.arrow(223,130,223,163,'i_E','red',234,149);
  s.line(202,178,346,178);
  s.arrow(265,159,320,159,'i_L','red',282,147);
  s.isrc(202,178,202,286,{side:'l'});
  s.text(164,numeric?226:237,'I_{BIAS}','t','end');
  if(numeric)s.text(164,250,'1.85 A','tval','end');
  s.term(202,286);s.text(216,292,numeric?'−15 V':'−V_{EE}',numeric?'tval':'t');
  output(s,346,178,262,390,numeric?'8 Ω':'');s.gnd(346,262);
}
classA('aCir',false);classA('aCirN',true);
function trace(id,y,unit,yr,ticks,fn,cls){
  var p=new Plot(id,{x:66,y:y,w:340,h:90},[0,TAU],yr);
  p.axes({yl:unit,yt:ticks,yf:function(x){return (''+x).replace('-','−');},grid:false});
  [PI/2,PI,PI*1.5,TAU].forEach(function(x){p.vline(x,'grid');});
  p.fn(fn,cls,0,TAU,400);return p;
}
function finish(p,y){phases(p,y);label(p,437,y,'ωt','ts','middle');}
(function(){
  trace('aWave',32,'u_o / V',[-16,16],[-14.8,0,14.8],function(t){return 14.8*Math.sin(t);},'cv');
  var p=trace('aWave',172,'i_C / A',[0,4.25],[0,1.85,3.7],function(t){return 1.85*(1+Math.sin(t));},'cv2');
  p.hline(1.85,'cvdash');finish(p,286);
})();

// The current reference stays fixed as the conducting transistor changes.
function ocl(id,sign){
  var s=new Sch(id), a=sign>0,b=sign<0;
  var t1=transistor(s,164,106,false,'T_1',a?'导通':'截止');
  var t2=transistor(s,164,270,true,'T_2',b?'导通':'截止');
  s.term(184,22);s.line(184,26,184,t1.c);s.text(197,28,'+V_{CC}','t');
  s.term(184,354);s.line(184,t2.c,184,350);s.text(197,360,'−V_{CC}','t');
  s.wire(t1.b,106,104,106,104,270,t2.b,270);s.node(104,188);
  s.line(47,188,104,188);s.term(47,188);s.term(47,311);s.port(47,188,311,'u_i','l');s.gnd(47,311);
  s.line(184,t1.e,184,t2.e);s.node(184,188);s.text(171,181,'O','tb','end');
  s.line(184,188,324,188);
  output(s,324,188,311,394);s.gnd(324,311);
  if(sign){
    var ty=a?106:270, dy=a?1:-1;
    s.hl([[184,a?22:354],[184,ty-22.5*dy],[164,ty-7.5*dy],[164,ty+7.5*dy],[184,ty+22.5*dy],
      [184,188],[324,188],[324,311]],'path-hl2');
    if(a)s.arrow(164,23,164,63,'i_{C1}','red',120,48);
    else s.arrow(164,313,164,351,'i_{C2}','red',120,337);
    s.arrow(344,221,344,272,'i_L','red',354,250);
    s.text(324,163,a?'u_o > 0':'u_o < 0','tval','middle');
    s.text(300,351,a?'i_L ≈ i_{C1}':'i_L ≈ −i_{C2}','tval');
  }else{
    s.text(324,163,'u_o = 0','tval','middle');
    s.text(212,60,'U_{CE1Q} = V_{CC}','tval');
    s.text(270,351,'U_{CE2Q} = −V_{CC}','tval');
  }
}
ocl('oclQ',0);ocl('oclP',1);ocl('oclN',-1);
(function(){
  // At 8 V peak into 8 Ω the load current peaks at 1 A.
  var f=Math.sin;
  var p=trace('oclWave',30,'i_L / A',[-1.15,1.15],[-1,0,1],f,'cv');
  label(p,164,18,'上管导通','tred','middle');label(p,321,18,'下管导通','tblue','middle');
  var a=trace('oclWave',166,'i_{C1} / A',[0,1.2],[0,1],function(t){return Math.max(0,f(t));},'cv3');
  var b=trace('oclWave',292,'i_{C2} / A',[0,1.2],[0,1],function(t){return Math.max(0,-f(t));},'cv2');
  [p,a,b].forEach(function(q){q.vline(PI,'cvdash');});
  finish(b,406);
})();

(function(){
  var p=new Plot('oclLL',{x:88,y:41,w:317,h:191},[0,13.5],[0,1.85]);
  p.axes({xl:'u_{CE1}',yl:'i_{C1}',grid:false});
  // The upper characteristic passes exactly through A.
  [0.3,0.66,1,1.375,1.65].forEach(function(v){
    p.poly([[0,0],[0.35,v*0.73],[1,v],[13,v+0.06]],'cvthin');
  });
  p.poly([[0,1.5],[12,0]],'cv');
  p.poly([[0,1.375],[1,1.375],[1,0]],'cvdash');
  p.dot(1,1.375);p.dot(12,0);
  p.text(2.8,1.82,'A','tb');p.poly([[2.55,1.8],[1,1.375]],'cvdash');
  p.text(12.4,0.1,'Q','tb');
  p.text(-0.55,1.47,'V_{CC}/R_L','t','end');
  label(p,78,251,'0','ts','end');
  var s=new Sch('oclLL'), x0=p.X(1),x1=p.X(12);
  s.text(x0,257,'U_{CES}','t','middle');s.text(x1,257,'V_{CC}','t','middle');
  [x0,x1].forEach(function(x){s.line(x,267,x,296,'cvdash');});
  s.arrow((x0+x1)/2,282,x0+5,282,'','acc');s.arrow((x0+x1)/2,282,x1-5,282,'','acc');
  s.text((x0+x1)/2,313,'U_{om(max)} = V_{CC} − U_{CES}','tval','middle');
})();

// One set of calculations drives the graph and all three worked points.
(function(){
  var V=12,R=8, peak=2*V/PI;
  function po(u){return u*u/(2*R);}
  function pv(u){return 2*V*u/(PI*R);}
  function loss(u){return pv(u)-po(u);}
  var p=new Plot('pwrPlot',{x:45,y:60,w:348,h:202},[0,12],[0,12.5]);
  key(p,48,23,'cv','负载 P_o');key(p,178,23,'cv3','电源 P_V');key(p,308,23,'cv2','两管 P_T');
  p.axes({yl:'P / W',xt:[0,3,6,9,12],yt:[3,6,9,12]});
  label(p,219,307,'U_{om} / V','t','middle');
  p.fn(pv,'cv3');p.fn(po,'cv');p.fn(loss,'cv2');
  var keys=document.querySelectorAll('[data-amp]');
  var bar=byId('uom');
  function draw(u){
    var layer=p.clear();
    p.vline(u,'cvdash',layer);
    [[pv,'red'],[po,'accent'],[loss,'blue']].forEach(function(t){
      mk('circle',{cx:p.X(u),cy:p.Y(t[0](u)),r:5.2,style:'fill:var(--'+t[1]+');stroke:var(--surface);stroke-width:1.5'},layer);
    });
    var vals=[po(u),pv(u),loss(u),loss(u)/2];
    byId('ampValue').textContent=u.toFixed(2)+' V';
    byId('pwrOut').querySelectorAll('[data-w]').forEach(function(el,i){
      el.textContent=i===4?(u?(po(u)/pv(u)*100).toFixed(1)+'%':'—'):vals[i].toFixed(2)+' W';
    });
    keys.forEach(function(k){k.setAttribute('aria-pressed',Math.abs(u-Number(k.dataset.amp))<0.001?'true':'false');});
  }
  keys.forEach(function(k){k.addEventListener('click',function(){var u=Number(k.dataset.amp);bar.value=u;draw(u);});});
  bar.addEventListener('input',function(){draw(+bar.value);});
  draw(+bar.value);
  // Show the split of each watt between the load and both transistors in example 8.2.
  var s=new Sch('pwrCases'), x=94;
  key(s,105,22,'cv','负载');key(s,222,22,'cv2','两管合计');
  [6,peak,12].forEach(function(u,i){
    var y=56+64*i, w=po(u)*22, t=loss(u)*22;
    s.text(82,y+13,u.toFixed(2)+' V','t','end');
    mk('rect',{x:x,y:y,width:w,height:16,style:'fill:var(--accent)'},s.g);
    mk('rect',{x:x+w,y:y,width:t,height:16,style:'fill:var(--blue)'},s.g);
    s.text(x+w+t+9,y+14,pv(u).toFixed(2)+' W','tb');
    s.text(x,y+39,po(u).toFixed(2)+' W','tval');s.text(x+119,y+39,loss(u).toFixed(2)+' W','tblue');
  });
})();

function crossover(id,biased){
  var p=new Plot(id,{x:57,y:61,w:347,h:183},[0,TAU],[-2.4,2.4]);
  var delta=Math.asin(0.6/2);
  if(!biased){
    p.rect(PI-delta,-2.4,PI+delta,2.4,'zone-red');
    p.hline(0.6,'grid');p.hline(-0.6,'grid');
  }
  p.axes({yl:'u / V',yt:biased?[-2,0,2]:[-2,-0.6,0,0.6,2],yf:function(x){return String(x).replace('-','−');},grid:false});
  if(!biased){
    key(p,65,23,'input-wave','输入 u_i');key(p,198,23,'cv','输出 u_o');
    p.fn(function(t){return 2*Math.sin(t);},'input-wave');
    label(p,p.X(PI),50,'截止区','tred','middle');
  }else key(p,122,23,'cv','补偿后两条曲线重合');
  p.fn(function(t){
    var u=2*Math.sin(t);
    return biased?u:Math.sign(u)*Math.max(0,Math.abs(u)-0.6);
  },'cv',0,TAU,720);
  if(!biased)p.poly([[PI-delta,0],[PI+delta,0]],'cv3');
  finish(p,270);
}
crossover('xover',false);crossover('xbias',true);

// Each rheostat wiper is tied to the same end as on S20.
function rheostat(s,x,top,bot,lab,toTop){
  var y=(top+bot)/2, y0=toTop?top+8:bot-8;
  s.R(x,top,x,bot,{lab:lab,side:'r',off:6});
  s.node(x,y0);s.wire(x,y0,x-33,y0,x-33,y);
  s.arrow(x-33,y,x-11,y,'','ink');
}
function otl(id,numeric){
  var s=new Sch(id), l=134,x=266,a=217,g=398,b1=116,b2=318;
  var t1=transistor(s,x-20,b1,false,'T_1'),t2=transistor(s,x-20,b2,true,'T_2');
  s.line(l,28,348,28);s.node(x,28);s.term(348,28);
  s.text(361,34,numeric?'+12 V':'+V_{CC}',numeric?'tval':'t');
  rheostat(s,l,28,b1,'R_3',true);rheostat(s,l,b1,196,'R_1',false);
  s.D(l,196,l,248,{lab:'VD_1',side:'l',open:true,off:5});
  s.D(l,248,l,b2,{lab:'VD_2',side:'l',open:true,off:5});
  s.R(l,b2,l,g,{lab:'R_2',side:'l',off:6});s.node(l,g);
  s.C(38,b1,l,b1,{lab:'C',off:4});s.term(38,b1);s.pm(105,b1-17,'+');
  s.line(38,g,405,g);s.term(38,g);s.port(38,b1,g,'u_i','l');
  s.line(l,b1,t1.b,b1);s.line(l,b2,t2.b,b2);
  s.node(l,b1);s.node(l,b2);if(!numeric){s.text(184,b1-12,'B_1','tb');s.text(184,b2+24,'B_2','tb');}
  s.line(x,28,x,t1.c);s.line(x,t1.e,x,t2.e);s.line(x,t2.c,x,g);
  s.node(x,g);s.gnd(x,g);s.node(x,a);s.text(x-13,a-9,'A','tb','end');
  s.C(x,a,384,a,{lab:'C_L',off:11});s.pm(305,a-16,'+');s.pm(345,a-16,'-');
  s.line(384,a,405,a);s.port(405,a,g,'u_o','r');
  s.R(405,a,405,g);s.term(405,a);s.term(405,g);loadLabel(s,405,(a+g)/2,numeric?'8 Ω':'');
  if(numeric){
    s.text(159,b1-10,'B_1','tb');s.text(188,b1-10,'6.7 V','tval');
    s.text(159,b2+25,'B_2','tb');s.text(188,b2+25,'5.3 V','tval');
    s.text(221,a-9,'6 V','tval','end');
    s.text(405,a-19,'0 V','tval','middle');
    s.text(330,a+33,'U_{CL} = 6 V','tval','middle');
  } else {
    // The 1.4 V is measured across the complete R1–VD1–VD2 string.
    s.pm(198,b1+19,'+');s.pm(198,b2-19,'-');
    s.line(198,b1+32,198,179,'cvdash');s.line(198,248,198,b2-32,'cvdash');
    s.text(192,208,'U_{B1B2}','tval','middle');s.text(192,234,'≈ 1.4 V','tval','middle');
    s.text(331,a+33,'U_{CL}','tval','middle');
  }
}
otl('otlC',false);otl('otlN',true);
(function(){
  var a=trace('otlWave',33,'u_A / V',[0,12],[2,6,10],function(t){return 6+4*Math.sin(t);},'cv2');
  a.hline(6,'cvdash');
  var b=trace('otlWave',176,'u_o / V',[-6,6],[-4,0,4],function(t){return 4*Math.sin(t);},'cv');
  finish(b,292);
})();
})();
