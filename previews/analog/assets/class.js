/* 模电课堂配图。复用课件元件和正负号，数值由题设给出。 */
(function(){
'use strict';
const $=id=>document.getElementById(id);
function draw(id,fn){
  if(!$(id))return;
  const s=new Sch(id),t=(x,y,l,c='t',a='middle')=>s.text(x,y,l,c,a);
  fn(s,t);
}
function pins(s,x,y,a,b,lab,side){
  s.term(x,a);s.term(x,b);s.port(x,a,b,lab,side);
}
draw('splitFig',(s,t)=>{
  [36,326].forEach((x,j)=>{
    const y=45,b=147;
    s.wire(x,y,x+193,y);s.wire(x,b,x+193,b);
    if(j)s.ccs(x,b,x,y);else s.isrc(x,b,x,y);
    s.node(x+94,y);s.node(x+94,b);
    s.R(x+94,y,x+94,b,{lab:j?'R_o':'R_s',val:j?'4 kΩ':'9 kΩ',side:'l'});
    s.R(x+193,y,x+193,b,{lab:j?'R_L':'R_i',val:'1 kΩ',side:'l'});
    s.arrow(x+115,33,x+169,33,'','red');t(x+142,22,j?'i_o':'i_i','tred');
    t(x+65,172,j?'20 i_i':'i_s = 1 mA','tval');
  });
});
draw('zGroup',(s,t)=>{
  [55,191,327,476].forEach((x,j)=>{
    t(x+14,24,['(a)','(b)','(c)','(d)'][j],'tb');
    s.wire(x,53,x+65,53);s.wire(x,199,x+65,199);
    s.term(x+65,53);s.term(x+65,199);
    if(j===3){
      s.Z(x,53,x,199,{lab:'1',side:'l'});s.Z(x+46,199,x+46,53,{lab:'2'});
      s.node(x+46,53);s.node(x+46,199);
    }else{
      s.Z(x,j===0?126:53,x,j===0?53:126,{lab:j===2?'2':'1'});
      s.Z(x,j===1?126:199,x,j===1?199:126,{lab:j===2?'1':'2'});
    }
    s.pm(x+79,53,'+');s.pm(x+79,199,'−');t(x+30,224,'U_o','tval');
  });
});
draw('zWave',(s,t)=>{
  pins(s,50,0,52,196,'u_i','l');s.R(50,52,158,52,{lab:'R'});s.wire(158,52,214,52);
  s.Z(158,52,158,124,{lab:'1'});s.Z(158,196,158,124,{lab:'2'});s.node(158,52);s.node(158,196);
  s.node(158,124);s.wire(50,196,214,196);pins(s,214,0,52,196,'u_o','r');t(131,225,'U_Z = 8 V','tval');
  const p=new Plot('zWave',{x:322,y:36,w:226,h:170},[0,Math.PI*2],[-18,18]);
  p.axes({xl:'ωt',yl:'V',xt:[],yt:[-15,-8.7,8.7,15]});
  [-8.7,8.7].forEach(v=>p.hline(v,'cvdash'));
  p.fn(x=>15*Math.sin(x),'cvdash');p.fn(x=>Math.max(-8.7,Math.min(8.7,15*Math.sin(x))),'cv');
  let q=Math.asin(8.7/15);
  [q,Math.PI-q,Math.PI+q,Math.PI*2-q].forEach(x=>mk('circle',{cx:p.X(x),cy:p.Y(15*Math.sin(x)),r:3,style:'fill:var(--amber)'},p.g));
});
draw('zRange',(s,t)=>{
  pins(s,90,0,58,185,'10 V','l');s.R(90,58,215,58,{lab:'R'});
  s.wire(215,58,428,58);s.wire(90,185,428,185);pins(s,428,0,58,185,'U_o','r');
  s.Z(231,185,231,58,{lab:'D_Z',val:'6 V',side:'l'});s.R(360,58,360,185,{lab:'R_L',val:'600 Ω'});
  [231,360].forEach(x=>{s.node(x,58);s.node(x,185)});
  s.arrow(119,78,166,78,'I_R','red',137,99);s.arrow(253,75,253,111,'I_Z','red',262,109);
  s.arrow(272,43,335,43,'I_o','red',297,30);t(231,212,'5 ~ 25 mA','tval');
  const bar=$('zAdjust');
  function update(){
    let r=+bar.value,ir=4000/r,z=ir-10,vo=6000/(r+600);
    const text=vo<=6?'开路分压为 '+vo.toFixed(2)+' V，未进入稳压区，按截止处理。':('按 6 V 试算，电阻电流 '+ir.toFixed(2)+' mA，负载取走 10 mA，稳压管分得 '+z.toFixed(2)+' mA。'+(z>25?'超过上限，电阻太小。':z<5?'低于下限，稳压无保证。':'满足题设电流范围。'));
    bar.nextElementSibling.textContent=r+' Ω';$('zLive').textContent=text;
  }
  bar.addEventListener('input',update);update();
});


draw('graphLoad',(s,t)=>{
 const x=v=>50+30*v,y=i=>219-30*i;
 s.arrow(50,219,470,219,'','ink');s.arrow(50,219,50,15,'','ink');
 t(30,20,'mA','ts');t(475,243,'V','ts');
 [0,3,6,12].forEach(v=>t(x(v),239,String(v),'ts'));
 [3,4,6].forEach(i=>t(33,y(i)+4,String(i),'ts'));
 s.line(x(0),y(4),x(12),y(0),'cv2');s.line(x(0),y(6),x(6),y(0),'cv');
 s.line(x(0),y(3),x(3),y(3),'cvdash');s.line(x(3),y(0),x(3),y(3),'cvdash');s.node(x(3),y(3));
 t(164,116,'Q','tb');t(360,46,'直流 · 12 V / 4 mA','tblue');t(360,76,'交流 · 6 V / 6 mA','tval');
 t(360,108,'Q (3 V, 3 mA)','t');t(360,136,'I_B = 60 μA','t');
});
draw('satCircuit',(s,t)=>{
 s.wire(153,40,358,40);s.node(278,40);s.term(358,40);t(372,45,'+12 V','tval','start');
 s.R(153,40,153,139,{lab:'R_b',val:'620 kΩ',side:'l'});s.bjt(262,139);
 s.R(278,40,278,105,{lab:'R_c',val:'3 kΩ'});s.wire(278,173,278,224);
 s.wire(153,139,240,139);s.node(153,139);t(212,129,'b');t(254,101,'c');t(298,184,'e');
 s.vs(42,139,42,224,{lab:'u_s',side:'l'});s.R(42,139,104,139,{val:'1 kΩ'});s.C(104,139,153,139);
 s.C(278,105,389,105);s.node(278,105);s.wire(389,105,487,105);s.R(409,105,409,224,{lab:'R_L',val:'3 kΩ'});
 s.wire(42,224,487,224);s.node(409,105);s.node(409,224);s.node(278,224);s.gnd(278,224);
 pins(s,487,0,105,224,'u_o','r');s.pm(183,156,'+');t(183,187,'u_i');s.pm(183,209,'−');
});
function dividerStage(id,p){
 draw(id,(s,t)=>{
 const c=262,e=c,b=128,mid=148,top=33,bottom=270;
 s.bjt(c-16,mid);s.wire(b,mid,c-38,mid);s.node(b,mid);t(199,138,'b');
 s.wire(c,top,365,top);s.term(365,top);t(378,38,p.v,'tval','start');
 s.R(c,top,c,114,{lab:'R_c',val:p.rc,side:'l'});s.node(c,114);t(278,98,'c');
 s.R(b,mid,b,bottom,{lab:'R_{b2}',val:p.bot,side:'l'});s.C(64,mid,b,mid);
 s.wire(64,bottom,405,bottom);s.node(b,bottom);s.node(e,bottom);s.gnd(e,bottom);
 if(p.split){
   s.R(b,top,c,top,{val:'10 kΩ'});s.node(b,top);s.C(44,33,44,78);s.wire(44,33,b,33);s.gnd(44,78);
   s.R(e,182,e,226,{val:'200 Ω',side:'l'});s.R(e,226,e,bottom,{val:'1 kΩ',side:'l'});
 }else{
   s.wire(b,top,c,top);s.R(e,182,e,bottom,{val:'2 kΩ',side:'l',lab:'R_e'});
 }
 s.node(c,top);s.R(b,top,b,mid,{lab:'R_{b1}',val:p.top});
 if(p.rs){s.R(64,mid,64,213,{val:p.rs,side:'l'});s.vs(64,213,64,bottom,{lab:'u_s',side:'l'})}
 else pins(s,64,0,mid,bottom,'u_i','l');
 s.C(c,114,350,114);s.wire(350,114,405,114);
 if(!p.two){
   const yp=p.split?226:182;
   s.wire(e,yp,308,yp);s.node(e,yp);s.C(308,yp,308,bottom,{lab:'C_e',side:'l'});s.node(308,bottom);
   s.R(368,114,368,bottom,{val:p.rl,side:'l'});s.node(368,114);s.node(368,bottom);
   pins(s,405,0,114,bottom,'u_o','r');
 }else{
   s.C(e,182,354,182);s.node(e,182);s.wire(354,182,405,182);
   s.term(405,114);s.term(405,182);s.term(405,bottom);t(376,101,'u_{o1}','tval');t(376,169,'u_{o2}','tval');
   s.pm(421,114,'+');s.pm(421,182,'+');s.pm(421,bottom,'−');
 }
 });
}
dividerStage('partDC',{split:true,v:'+12 V',rc:'3 kΩ',rl:'3 kΩ',top:'20 kΩ',bot:'10 kΩ'});
dividerStage('fullDC',{v:'+16 V',rc:'3.3 kΩ',rl:'6.2 kΩ',rs:'0.5 kΩ',top:'50 kΩ',bot:'20 kΩ'});
dividerStage('twoCE',{two:true,v:'+10 V',rc:'2 kΩ',rs:'2 kΩ',top:'20 kΩ',bot:'15 kΩ'});
draw('ac25',(s,t)=>{
 s.wire(52,51,243,51);s.wire(52,165,486,165);s.wire(315,51,486,51);s.gnd(278,165);
 pins(s,52,0,51,165,'u_i','l');pins(s,486,0,51,165,'u_o','r');
 [104,181,243,371,441].forEach((x,k)=>{
   s.R(x,51,x,165,{val:['60 kΩ','20 kΩ','r_{be}','3 kΩ','6 kΩ'][k],side:k===1||k===0?'l':'r'});
   if(k!==2)s.node(x,51);s.node(x,165);
 });
 s.ccs(315,51,315,165,{side:'r'});s.node(315,165);
 t(313,32,'βi_b','tred');s.arrow(183,36,218,36,'','red');t(238,39,'i_b','tred');
});
function acDeg(s,t,two){
 s.wire(55,52,215,52);s.wire(55,201,495,201);s.wire(323,52,495,52);
 s.R(118,52,118,201,{lab:'R_B',val:two?'8.57 kΩ':'6.67 kΩ',side:'l'});s.node(118,52);s.node(118,201);
 s.R(215,52,215,132,{lab:'r_{be}',val:two?'1.625 kΩ':'1.413 kΩ',side:'l'});s.wire(215,132,323,132);
 s.ccs(323,52,323,132,{lab:'βi_b',side:'l'});s.node(267,132);s.node(267,201);
 s.R(267,132,267,201,{val:two?'2 kΩ':'200 Ω',side:'l'});s.gnd(267,201);
 s.R(423,52,423,201,{lab:two?'R_c':"R_L'",val:two?'2 kΩ':'1.5 kΩ'});s.node(423,52);s.node(423,201);
 s.arrow(143,35,195,35,'','red');t(212,38,'i_b','tred');
 s.arrow(289,147,289,184,'i_e','red',299,173);t(250,121,'e','tval');
 pins(s,55,0,52,201,'u_i','l');pins(s,495,0,52,201,two?'u_{o1}':'u_o','r');
 if(two){s.wire(323,132,362,132);s.term(362,132);s.pm(376,132,'+');t(376,165,'u_{o2}');s.pm(376,187,'−');s.node(323,132);s.term(362,201)}
}
draw('degFig',(s,t)=>acDeg(s,t,false));draw('twoAC',(s,t)=>acDeg(s,t,true));
draw('cascode',(s,t)=>{
 s.bjt(184,184,{lab:'T_1'});s.bjt(216,96,{flip:true,lab:'T_2'});
 s.wire(200,150,200,130);s.node(200,140);t(221,144,'x','tval');
 s.wire(238,96,300,96);s.gnd(300,96);
 s.wire(77,184,162,184);s.wire(77,227,399,227);s.wire(200,218,200,227);s.node(200,227);s.gnd(200,227);
 s.wire(200,62,200,40,399,40);s.R(350,40,350,227,{val:'2 kΩ',side:'l'});s.node(350,40);s.node(350,227);
 pins(s,77,0,184,227,'u_i','l');pins(s,399,0,40,227,'u_o','r');
 t(85,59,'β = 99','tval');t(85,84,'r_{be} = 2 kΩ','tval');t(85,114,'R_{i2} = 20 Ω','tval');
});


draw('gmFig',(s,t)=>{
 s.fet(121,137);s.R(139,32,139,103,{val:'2 kΩ',side:'l'});
 s.wire(139,32,186,32);s.term(186,32);t(195,37,'+10 V','tval','start');
 s.wire(139,103,210,103);s.node(139,103);
 s.wire(38,147,95,147);s.wire(139,171,139,187);s.wire(38,187,210,187);s.gnd(139,187);s.node(139,187);
 pins(s,38,0,147,187,'u_G','l');pins(s,210,0,103,187,'u_D','r');
 const p=new Plot('gmFig',{x:292,y:39,w:146,h:148},[0,4],[0,5]);
 p.axes({xl:'V',yl:'mA',xt:[1,3],yt:[2,4]});p.fn(x=>Math.pow(Math.max(x-1,0),2)/2,'cv');
 s.line(p.X(2.1),p.Y(.2),p.X(4),p.Y(4),'cv2');s.node(p.X(3),p.Y(2));t(420,135,'Q');
});
draw('rcFig',(s,t)=>{
 [49,345].forEach((x,i)=>{
 pins(s,x,0,59,163,'u_i','l');pins(s,x+166,0,59,163,'u_o','r');
 s[i?'C':'R'](x,59,x+102,59,{val:i?'10 nF':'10 kΩ'});s.wire(x+102,59,x+166,59);s.wire(x,163,x+166,163);
 s[i?'R':'C'](x+102,59,x+102,163,{val:i?'10 kΩ':'10 nF',side:'l'});s.node(x+102,59);s.node(x+102,163);
 t(x+84,190,i?'(b) 取电阻电压':'(a) 取电容电压','tb');
 });
});

[15,16,17].forEach(n=>draw('d5'+n,(s,t)=>{
 const one=n===16, tail=n===17;
 s.wire(200,30,400,30);s.node(300,30);s.term(300,30);t(300,20,tail?'+9 V':'+12 V','tval');
 [200,400].forEach((x,k)=>{
  s.R(x,30,x,111,{lab:'R_c',val:one?'20 kΩ':tail?'4.7 kΩ':'10 kΩ',side:k?'r':'l'});s.node(x,111);
  s.bjt(k?416:184,145,{flip:!!k,lab:k?'T_2':'T_1'});
  let a=k?438:162,b=k?540:60;
  if(tail)s.R(a,145,b,145,{val:'100 Ω'});else s.wire(a,145,b,145);
  s.term(b,145);
  if(tail&&k){s.wire(b,145,b,183);s.gnd(b,183)}
  else {s.pm(b,166,'+');t(b,191,tail?'20 mV':k?'u_{i2}':'u_{i1}','tval');s.pm(b,214,'−');s.term(b,230);s.gnd(b,230)}
  s.wire(x,179,x,215);
  if(one)s.wire(x,215,300,215);else s.R(x,215,300,215,{val:'50 Ω'});
 });
 if(one){
   s.wire(200,111,119,111,119,44,39,44);s.term(39,44);
   s.node(80,44);s.R(80,44,80,103,{val:'12 kΩ',side:'l'});s.gnd(80,103);
   t(53,31,'u_o','tval');s.pm(24,44,'+');s.pm(57,105,'−');
 }else{
   s.R(200,111,400,111,{lab:'R_L',val:'10 kΩ'});
   s.pm(222,93,'+');s.pm(378,93,'−');t(300,61,'u_o','tval');
 }
 s.node(300,215);
 if(tail)s.isrc(300,215,300,301,{val:'1.2 mA'});
 else s.R(300,215,300,301,{lab:'R_e',val:one?'10 kΩ':'5.1 kΩ'});
 s.term(300,301);t(300,326,tail?'−9 V':'−6 V','tval');
 s.arrow(266,238,266,282,'I_{Σ}','red',226,264);
}));

draw('swapFig',(s,t)=>{
 s.opamp(173,110);s.term(68,90);s.wire(68,90,157,90);t(86,75,'U_R = 1 V','tval');
 s.R(47,180,141,180,{lab:'R_1',val:'10 kΩ'});s.wire(141,180,141,130,157,130);
 s.R(141,180,272,180,{side:'b',lab:'R_2',val:'20 kΩ'});s.node(141,180);
 s.wire(255,110,294,110);s.node(272,110);s.wire(272,110,272,180);
 s.term(294,110);t(279,96,'u_o','tval');s.term(47,180);t(30,185,'u_i');
 t(182,253,'u_o = ±6 V','tval');
 const x=a=>382+12*a, y=a=>98-10*a, z=a=>203-4*a;
 [98,203].forEach(v=>s.arrow(375,v,620,v,'','ink'));
 [144,240].forEach((v,i)=>s.arrow(382,v,382,i?162:20,'','ink'));t(354,25,'u_i / V','ts');t(350,165,'u_o / V','ts');
 [4.5,-1.5].forEach(v=>{s.line(x(0),y(v),x(18),y(v),'cvdash');t(368,y(v)+4,String(v),'ts')});
 [[0,0,6,6],[6,6,15,-3],[15,-3,18,0]].forEach(a=>s.line(x(a[0]),y(a[1]),x(a[2]),y(a[3]),'cv2'));
 [4.5,13.5].forEach((v,k)=>{s.line(x(v),y(k?-1.5:4.5),x(v),236,'cvdash');s.node(x(v),y(k?-1.5:4.5));t(x(v),253,String(v),'ts')});
 [6,-6].forEach(v=>t(365,z(v)+5,String(v),'ts'));t(592,253,'t / ms','ts');
 [[0,-6,4.5,-6],[4.5,-6,4.5,6],[4.5,6,13.5,6],[13.5,6,13.5,-6],[13.5,-6,18,-6]].forEach(a=>s.line(x(a[0]),z(a[1]),x(a[2]),z(a[3]),'cv'));
});

draw('loopFig',(s,t)=>{
 [0,343].forEach((x,j)=>{
   s.opamp(119+x,94,{plusTop:true});s.wire(x+36,74,x+103,74);s.term(x+36,74);t(x+51,58,'u_i','tval');
   s.wire(x+103,114,x+87,114,x+87,166);s.node(x+87,166);t(x+66,160,'B','tb');
   s.wire(x+201,94,x+255,94);s.node(x+255,94);t(x+255,77,'A','tb');
   if(!j){
     s.R(x+87,166,x+216,166,{lab:'R_f',val:'4 kΩ',side:'b'});s.wire(x+216,166,x+216,94);s.node(x+216,94);
     s.R(x+255,94,x+255,235,{lab:'R_L',val:'2 kΩ'});s.gnd(x+255,235);
   }else{
     s.R(x+255,94,x+255,166,{lab:'R_L',val:'2 kΩ'});s.wire(x+255,166,x+87,166);
   }
   s.R(x+87,166,x+87,235,{lab:'R_1',val:'1 kΩ',side:'l'});s.gnd(x+87,235);
   s.arrow(x+233,103,x+233,134,'i_L','red',x+229,151);
   t(x+161,281,j?'(b) 从负载下端返回':'(a) 从负载上端分压返回','tb');
 });
});

draw('pwrReal',(s,t)=>{
 s.bjt(117,72,{lab:'T_1'});let g=s.g;
 s.g=mk('g',{transform:'translate(0 358) scale(1 -1)'},g);s.bjt(117,179,{pnp:true});s.g=g;
 s.wire(95,72,57,72,57,179,95,179);s.wire(57,125,37,125);s.term(37,125);s.node(57,125);t(31,114,'u_i','tval');
 t(161,184,'T_2','tb');s.term(133,38);s.term(133,213);t(133,23,'+12 V','tval');t(133,235,'−12 V','tval');
 s.wire(133,106,133,145);s.node(133,125);s.wire(133,125,229,125);s.term(229,125);t(223,110,'u_o','tval');
 s.R(213,125,213,216,{val:'8 Ω'});s.node(213,125);s.gnd(213,216);
 const p=new Plot('pwrReal',{x:348,y:44,w:196,h:158},[0,12],[0,2.1]);p.axes({xl:'V',yl:'W',xt:[],yt:[1,1.82]});
 const u=24/Math.PI,f=x=>12*x/(8*Math.PI)-x*x/32;
 for(let i=0;i<117;i++)s.line(p.X(i/10),p.Y(f(i/10)),p.X((i+1)/10),p.Y(f((i+1)/10)),'cv');
 [u,11.7].forEach((v,i)=>{s.line(p.X(v),p.Y(0),p.X(v),p.Y(f(v)),'cvdash');s.node(p.X(v),p.Y(f(v)));t(p.X(v),225,i?'11.7':'7.64','ts')});
 t(466,37,'单管平均功耗','tb');
});
draw('nineRC',(s,t)=>{
 s.R(42,79,129,79,{val:'10 kΩ'});s.term(42,79);t(31,106,'u_i','tval');s.C(129,79,129,185,{val:'10 nF',side:'l'});s.gnd(129,185);s.node(129,79);
 s.opamp(185,99,{plusTop:true});s.wire(129,79,169,79);s.wire(169,119,162,119,162,163,268,163,268,99,267,99);
 s.node(268,99);s.wire(268,99,294,99);s.term(294,99);t(287,84,'u_o','tval');
 s.term(362,79);t(362,107,'u_o','tval');s.R(362,79,437,79,{val:'10 kΩ'});s.C(437,79,510,79,{val:'10 nF'});
 s.wire(510,79,604,79);s.term(604,79);t(603,64,'u_{+}','tval');
 s.R(510,79,510,185,{val:'10 kΩ',side:'l'});s.C(561,79,561,185,{val:'10 nF'});
 [510,561].forEach(x=>{s.node(x,79);s.gnd(x,185)});t(167,222,'(a) 有源低通','tb');t(489,222,'(b) 文氏桥的正反馈支路','tb');
});
draw('trough',(s,t)=>{
 const x=a=>61+a*19,y=a=>166-(a-13)*42;
 s.arrow(61,166,490,166,'','ink');s.arrow(61,166,61,12,'','ink');t(42,21,'V','ts');t(495,193,'ms','ts');
 [13.57,14,15.57].forEach(v=>{s.line(x(0),y(v),x(21),y(v),'cvdash');t(33,y(v)+4,String(v),'ts')});
 [0,10].forEach(v=>{s.line(x(v),y(15.57),x(v+10),y(13.57),'cv');s.line(x(v+10),y(13.57),x(v+10),y(15.57),'cv');t(x(v+10),187,String(v+10),'ts');
  s.line(x(v+7.85),y(14),x(v+10),y(13.57),'cv3');});
 t(269,32,'每 10 ms 补充一次电荷','tb');t(60,187,'0','ts');t(316,112,'14 V 界限','tval');
});


draw('firstFig',(s,t)=>{
 [70,374].forEach((x,i)=>{
   const p=x+139;
   s.term(x,38);t(x,24,'+12 V','tval');s.R(x,38,x,121,{val:'3 kΩ',side:'l'});s.R(x,121,x,207,{val:'6 kΩ',side:'l'});
   s.wire(x,121,p,121);s.wire(x,207,p,207);s.node(x,121);s.gnd(x,207);s.node(x,207);
   t(x-16,125,'A','tval');s.arrow(x+24,54,x+24,98,'','red');t(x+40,80,'I','tred');
   if(i){s.R(x+80,121,x+80,207,{val:'3 kΩ',side:'l'});s.node(x+80,121);s.node(x+80,207);s.arrow(x+103,136,x+103,184,'','red');s.arrow(x+22,136,x+22,184,'','red')}
   pins(s,p,0,121,207,'u_o','r');t(p,63,i?'接入负载':'端口开路','tb');
 });
});
if($('findLesson')){
 const search=$('findLesson'),ch=$('chapterFilter'),lessons=[...document.querySelectorAll('.roll')];
 const filter=()=>{
   let count=0;
   const words=search.value.toLowerCase().trim().split(/\s+/);
   lessons.forEach(r=>{
     r.hidden=!!((ch.value&&r.dataset.ch!==ch.value)||!words.every(w=>r.textContent.toLowerCase().includes(w)));
     if(!r.hidden)count++;
   });
   $('found').textContent=count?count+' 节':'未找到，试试其他关键词';
 };
 search.addEventListener('input',filter);ch.addEventListener('change',filter);
 window.addEventListener('hashchange',()=>{
   let e=$(location.hash.slice(1));if(!e||!e.closest('.roll[hidden]'))return;
   ch.value=search.value='';filter();e.scrollIntoView();
 });
}
if($('training')){
 let end=0,remaining=0,tick=null;
 function clear(){clearInterval(tick);tick=null}
 function message(v){$('clockNote').textContent=v}
 function display(){
   const n=Math.max(0,Math.ceil((end-Date.now())/1000));
   $('displayTime').textContent=String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
   if(!n){clear();$('pauseClock').disabled=true;message('时间到，圈出未完成的小问，再核对解答。')}
 }
 function start(ms){clear();end=Date.now()+ms;$('pauseClock').disabled=false;$('pauseClock').textContent='暂停';display();tick=setInterval(display,200)}
 $('read60').onclick=()=>{start(60000);message('圈条件、认电路、列所求。')};
 $('start80').onclick=()=>{
   const n=+$('duration').value;
   if(!Number.isInteger(n)||n<5||n>360){message('请填写 5 到 360 之间的整数分钟数。');$('duration').focus();return}
   start(n*48000);message('本轮 '+(n*0.8).toFixed(1)+' 分钟。先独立完成，再打开答案。');
 };
 $('pauseClock').onclick=()=>{
   if(!tick){start(remaining);return}
   remaining=Math.max(0,end-Date.now());clear();$('pauseClock').textContent='继续';
 };
 $('stopClock').onclick=()=>{clear();$('displayTime').textContent='--:--';$('pauseClock').textContent='暂停';$('pauseClock').disabled=true;message('计时已重置。')};
}

draw('examBjt',(s,t)=>{
 s.wire(153,40,358,40);s.node(278,40);s.term(358,40);t(372,45,'+12 V','tval','start');
 s.R(153,40,153,139,{lab:'R_b',val:'565 kΩ',side:'l'});s.bjt(262,139);
 s.R(278,40,278,105,{lab:'R_c',val:'3 kΩ'});s.wire(278,173,278,224);
 s.wire(153,139,240,139);s.node(153,139);t(212,129,'b');t(254,101,'c');t(298,184,'e');
 s.vs(42,139,42,224,{lab:'u_s',side:'l'});s.R(42,139,104,139,{val:'1 kΩ'});s.C(104,139,153,139);
 s.C(278,105,389,105);s.node(278,105);s.wire(389,105,487,105);s.R(409,105,409,224,{lab:'R_L',val:'6 kΩ'});
 s.wire(42,224,487,224);s.node(409,105);s.node(409,224);s.node(278,224);s.gnd(278,224);
 pins(s,487,0,105,224,'u_o','r');s.pm(183,156,'+');t(183,187,'u_i');s.pm(183,209,'−');
});
draw('examAC',(s,t)=>{
 s.wire(52,51,243,51);s.wire(52,165,486,165);s.wire(315,51,486,51);s.gnd(278,165);
 pins(s,52,0,51,165,'u_i','l');pins(s,486,0,51,165,'u_o','r');
 [118,251,371,441].forEach((x,k)=>{
   s.R(x,51,x,165,{val:['565 kΩ','1.5 kΩ','3 kΩ','6 kΩ'][k],side:k===1?'l':'r'});
   if(k!==1)s.node(x,51);s.node(x,165);
 });
 s.ccs(315,51,315,165,{side:'r'});s.node(315,165);
 t(313,32,'100i_b','tred');s.arrow(161,36,208,36,'','red');t(232,39,'i_b','tred');
});


function series(s,pts,cls){
 for(let i=1;i<pts.length;i++)s.line(...pts[i-1],...pts[i],cls);
}
draw('examD',(s,t)=>{
 s.D(49,57,173,57,{lab:'D_1'});s.D(49,125,173,125,{lab:'D_2'});
 s.wire(173,125,173,57,270,57);s.node(173,57);s.term(49,57);s.term(49,125);t(32,62,'u_i');t(25,130,'3 V','tval');t(174,43,'A','tb');
 s.R(213,57,213,168,{val:'1 kΩ'});s.node(213,57);s.gnd(213,168);
 s.term(270,57);t(270,86,'u_o','tval');
 const p=new Plot('examD',{x:360,y:41,w:183,h:125},[0,2*Math.PI],[-7,7]);
 p.axes({xl:'ωt',yl:'V',xt:[],yt:[-6,3,6]});p.fn(x=>6*Math.sin(x),'cv2');p.hline(3,'cvdash');t(449,192,'输入与参考','tb');
});
draw('diodeSol',(s,t)=>{
 const p=new Plot('diodeSol',{x:68,y:31,w:397,h:139},[0,Math.PI*2],[-6,7]);
 p.axes({xl:'ωt',yl:'V',xt:[],yt:[6,3,-6]});p.fn(x=>6*Math.sin(x),'cvdash');
 [0.7,0].forEach(u=>p.fn(x=>Math.max(6*Math.sin(x),3)-u,u?'cv':'cv2'));
 [1,5].forEach(v=>{const a=p.X(v*Math.PI/6);s.line(a,p.Y(3),a,174,'cvdash');t(a,195,v===1?'π/6':'5π/6','ts')});
 t(388,57,'3 V','tblue');t(390,100,'2.3 V','tval');
});
draw('examDiff',(s,t)=>{
 s.wire(186,33,414,33);s.term(300,33);t(300,21,'+9 V','tval');
 [186,414].forEach((x,i)=>{
  s.R(x,33,x,114,{lab:'R_c',val:'3 kΩ',side:i?'r':'l'});
  s.bjt(i?430:170,148,{flip:!!i,lab:i?'T_2':'T_1'});s.wire(x,182,x,195,300,195);
  const b=i?516:84,d=i?452:148,c=i?482:118;
  s.wire(b,148,d,148);s.term(b,148);t(b,172,i?'u_{i2}':'u_{i1}','tval');
  s.wire(x,114,c,114);s.node(x,114);s.term(c,114);t(c,98,i?'u_{c2}':'u_{c1}','tval');
 });
 s.node(300,195);s.R(300,195,300,266,{val:'5 kΩ',lab:'R_e'});s.term(300,266);t(300,288,'−10.7 V','tval');
 s.pm(228,109,'+');s.pm(372,109,'−');t(300,114,'u_{od}','tb');
});
draw('examLin',(s,t)=>{
 s.opamp(203,144,{lab:'1'});s.opamp(470,164,{lab:'2'});
 s.term(44,124);t(23,129,'u_1');s.R(44,124,146,124,{val:'10 kΩ'});
 s.term(44,204);t(23,209,'u_2');s.R(44,204,146,204,{val:'20 kΩ'});
 s.wire(146,204,146,124,187,124);s.node(146,124);t(130,150,'N','tb');
 s.term(167,164);s.wire(167,164,187,164);t(188,202,'1 V','tval');
 s.wire(146,124,146,53);s.R(146,53,306,53,{val:'20 kΩ'});
 s.wire(306,53,306,144,285,144);s.node(306,144);t(305,171,'A','tb');
 s.C(306,144,423,144,{val:'0.1 μF'});s.node(423,144);s.wire(423,144,454,144);
 s.wire(423,144,423,53);s.R(423,53,581,53,{val:'10 kΩ',lab:'R_f'});
 s.wire(581,53,581,164,552,164);s.node(581,164);s.wire(581,164,607,164);s.term(607,164);t(605,191,'u_o','tval');
 s.wire(454,184,431,184,431,214);s.gnd(431,214);
});
draw('linAns',(s,t)=>{
 [89,194].forEach((b,i)=>{
   s.arrow(41,b,469,b,'','ink');s.arrow(141,b+12,141,b-64,'','ink');
   t(79,b-63,i?'u_o / V':'u_A / V','ts');t(469,b+22,'ms','ts');t(126,b-28,i?'1':'2','ts');
 });
 series(s,[[45,46],[141,46],[358,89],[447,89]],'cv2');
 series(s,[[45,194],[141,194],[141,151],[358,151],[358,194],[447,194]],'cv');
 s.line(358,89,358,208,'cvdash');t(141,225,'0','ts');t(358,225,'2','ts');
});
draw('examNon',(s,t)=>{
 [0,301].forEach((x,j)=>{
   s.opamp(x+126,106,{plusTop:true});
   s.wire(x+208,106,x+255,106);s.term(x+255,106);t(x+258,130,'u_o','tval');
   s.wire(x+110,126,x+80,126);s.term(x+80,126);t(x+53,131,'1 V','tval');
   if(j){
    s.R(x+22,86,x+98,86,{val:'10 kΩ',side:'b'});s.node(x+98,86);s.wire(x+98,86,x+98,35);s.R(x+98,35,x+231,35,{val:'20 kΩ'});s.wire(x+231,35,x+231,106);s.node(x+231,106);
   }else s.wire(x+22,86,x+98,86);
   s.wire(x+98,86,x+110,86);s.term(x+22,86);t(x+22,69,'u_i','tval');t(x+139,193,j?'(b) 正反馈':'(a) 开环','tb');
 });
});
draw('nonAns',(s,t)=>{
 [0,1].forEach(k=>{
  const y=k?230:79,lo=y+40,hi=y-40,x=v=>95+18*v;
  s.arrow(19,y,223,y,'','ink');s.arrow(95,y+61,95,y-68,'','ink');t(212,y+24,'u_i','ts');
  t(45,y-57,'u_o / V','ts');t(40,lo+20,k?'双门限':'单门限','tb');
  const a=k?4.5:1,b=k?-1.5:1,c=k?'cv':'cv2';
  series(s,[[26,lo],[x(a),lo],[x(a),hi],[208,hi]],c);
  if(k)series(s,[[x(a),hi],[x(b),hi],[x(b),lo],[x(a),lo]],c);
  s.arrow(x(a),y+17,x(a),y-15,'','acc');
  if(k){s.arrow(x(b),y-18,x(b),y+14,'','acc');t(x(b)-19,y+21,'−1.5','ts')}
  t(x(a)+(k?-20:17),y+25,String(a),'ts');t(119,hi-9,'+6','ts');t(117,lo+21,'−6','ts');
  const xt=v=>325+15*v,start=k?4.5:1,end=k?13.5:11;
  s.arrow(314,y,628,y,'','ink');s.arrow(325,y+54,325,y-57,'','ink');t(613,y+21,'ms','ts');
  series(s,[[325,lo],[xt(start),lo],[xt(start),hi],[xt(end),hi],[xt(end),lo],[xt(18),lo]],c);
  t(303,hi+5,'+6','ts');t(303,lo+6,'−6','ts');t(xt(start),lo+21,String(start),'ts');t(xt(end),lo+21,String(end),'ts');
 });
});
draw('examFB',(s,t)=>{
 s.bjt(170,148);s.R(34,148,122,148,{val:'1 kΩ'});s.wire(122,148,148,148);s.node(122,148);s.term(34,148);t(32,172,'u_s','tval');
 s.wire(122,148,122,48);s.R(122,48,237,48,{val:'47 kΩ',lab:'R_f'});s.wire(237,48,237,114,186,114);s.node(237,114);
 s.wire(237,114,285,114);s.term(285,114);t(285,97,'u_o','tval');
 s.wire(186,182,186,217);s.gnd(186,217);s.R(237,114,237,217,{val:'2 kΩ'});s.gnd(237,217);
 s.opamp(446,105,{plusTop:true});s.wire(367,85,430,85);s.term(367,85);t(367,68,'u_i','tval');
 s.wire(430,125,406,125,406,164,564,164);s.node(406,164);s.R(406,164,406,227,{val:'1 kΩ',side:'l'});s.gnd(406,227);
 s.wire(528,105,564,105);s.node(564,105);s.node(564,164);s.R(564,105,564,164,{lab:'R_L',val:'2 kΩ'});t(564,86,'A','tb');t(564,189,'B','tb');
 t(161,254,'(a) 共射极','tb');t(487,254,'(b) 运放','tb');
});
draw('examPower',(s,t)=>{
 s.bjt(146,74,{lab:'T_1'});let g=s.g;s.g=mk('g',{transform:'translate(0 356) scale(1 -1)'},g);s.bjt(146,178,{pnp:true});s.g=g;
 s.term(162,40);s.term(162,212);t(162,22,'+15 V','tval');t(162,237,'−15 V','tval');
 s.wire(124,74,86,74,86,178,124,178);s.wire(86,126,54,126);s.term(54,126);s.node(86,126);t(52,108,'u_i','tval');
 s.wire(162,108,162,144);s.node(162,126);s.wire(162,126,361,126);s.node(301,126);s.R(301,126,301,209,{val:'8 Ω',lab:'R_L',side:'l'});s.wire(301,209,361,209);s.gnd(301,209);
 pins(s,361,0,126,209,'u_o','r');t(190,183,'T_2','tb');t(311,55,'U_{CES} = 1 V','tval');t(311,82,'U_m = 8 V','tval');
});
draw('examRC',(s,t)=>{
 s.opamp(316,153);s.wire(398,153,546,153);s.node(490,153);s.term(546,153);t(544,135,'u_o','tval');
 s.wire(300,133,246,133,246,63);s.node(246,63);s.R(246,63,490,63,{val:'19 kΩ',lab:'R_f'});s.wire(490,63,490,153);
 s.R(89,63,246,63,{val:'10 kΩ',lab:'R_1'});s.gnd(89,63);
 s.wire(300,173,177,173,177,247);s.node(177,247);s.wire(177,247,78,247);
 s.C(78,247,78,310,{val:'10 nF',side:'l'});s.gnd(78,310);s.R(177,247,177,310,{val:'20 kΩ',side:'l'});s.gnd(177,310);
 s.C(177,247,321,247,{val:'10 nF'});s.R(321,247,490,247,{val:'20 kΩ'});s.wire(490,247,490,153);
});


if($('paperTally')){
 const questions=[...document.querySelectorAll('.lab[id^=paper]')];
 function tally(){
  const yes=questions.filter(x=>x.dataset.rate==='yes').length;
  const retry=questions.filter(x=>x.dataset.rate==='redo').length;
  $('paperTally').textContent='掌握 '+yes+'/8'+(retry?' · 再练 '+retry:'');
 }
 questions.forEach((q,i)=>{
  const head=q.querySelector('.exh'),rate=document.createElement('select');
  rate.setAttribute('aria-label','第 '+(i+1)+' 题自评');
  rate.innerHTML='<option value="">待做</option><option value="redo">再练</option><option value="yes">掌握</option>';
  head.append(rate);
  const key='analog-practice-20261229-'+i;
  try{rate.value=localStorage.getItem(key)||''}catch{}
  function sync(){
    q.dataset.rate=rate.value;
    document.querySelector('.paperTools a[href="#'+q.id+'"]').dataset.rate=rate.value;
    tally();
  }
  rate.onchange=()=>{try{localStorage.setItem(key,rate.value)}catch{}sync()};sync();
  q.querySelector('.rz').click();
 });
 const small=$('smallTime');
 new MutationObserver(()=>{small.textContent=$('displayTime').textContent==='--:--'?'计时':$('displayTime').textContent}).observe($('displayTime'),{childList:true});
}

function follow(){
 const el=$(location.hash.slice(1));
 if(el&&el.matches('details[id^=hw7]')){el.open=true;setTimeout(()=>el.scrollIntoView({block:'start'}),55)}
}
window.addEventListener('hashchange',follow);follow();
document.querySelectorAll('svg[data-lesson]').forEach(svg=>fixSubs(svg));
if(document.querySelector('svg[data-lesson]'))requestAnimationFrame(()=>fitList([...document.querySelectorAll('svg[data-lesson]')]));
})();
