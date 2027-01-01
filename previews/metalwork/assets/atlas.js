/* 工程实习 · 按参数重绘各章示意图。所有坐标均为 SVG 用户单位。 */
(()=>{
'use strict';
const deg=Math.PI/180,rad=a=>deg*a,cos=a=>Math.cos(rad(a)),sin=a=>Math.sin(rad(a));
const pt=(x,y,r,a)=>[x+cos(a)*r,y+sin(a)*r];
const ns='http://www.w3.org/2000/svg';
const col=c=>!c?'none':c[0]==='#'?'url('+c+')':'var(--'+c+')';
const g='accent',gt='accent-soft',a='amber',at='warn-soft',b='blue',bt='n-tint',r='red',rt='p-tint',ink='ink',gray='muted',bg='surface',fill='surface2';
function board(svg){
 svg.replaceChildren();
 const el=(tag,attrs,root=svg)=>{
  const node=document.createElementNS(ns,tag);
  for(const [k,v]of Object.entries(attrs))node.setAttribute(k,v);
  root.append(node);return node;
 };
 const defs=el('defs',{}),pat=svg.id+'-sand';
 const stripe=el('pattern',{id:pat,width:8,height:8,patternUnits:'userSpaceOnUse'},defs);
 el('rect',{width:8,height:8,fill:col(fill)},stripe);
 el('path',{d:'M0 8L8 0',stroke:col(gray),opacity:.38,'stroke-width':1},stripe);
 function P(d,c=ink,w=2,f=null,dash=''){
  return el('path',{d,stroke:col(c),'stroke-width':w,fill:col(f),'stroke-dasharray':dash||'none','stroke-linejoin':'round','stroke-linecap':'round'});
 }
 const L=(x,y,u,v,c=ink,w=2,dash='')=>P('M'+x+' '+y+'L'+u+' '+v,c,w,null,dash);
 const dash=(x,y,u,v,c=gray)=>L(x,y,u,v,c,1.35,'6 5');
 const box=(x,y,width,height,c=g,f=gt,w=2,rx=1)=>el('rect',{x,y,width,height,rx,stroke:col(c),fill:col(f),'stroke-width':w});
 const circ=(cx,cy,radius,c=g,f=null,w=2)=>el('circle',{cx,cy,r:radius,stroke:col(c),fill:col(f),'stroke-width':w});
 const dot=(x,y,c=g,s=3.5)=>circ(x,y,s,c,c,1);
 const txt=(x,y,t,c=ink,size=16,weight=500,anchor='middle')=>{
  const n=el('text',{x,y,fill:col(c),'font-size':size,'font-weight':weight,'text-anchor':anchor});
  n.textContent=t;return n;
 };
 const arc=(x,y,s,from,to,c,w=2.4)=>P(`M${pt(x,y,s,from)} A${s} ${s} 0 ${Math.abs(to-from)>180?1:0} ${to>from?1:0} ${pt(x,y,s,to)}`,c,w);
 function head(x,y,angle,c,size=9){
  return P(`M${x} ${y} L${pt(x,y,size,angle+156)} L${pt(x,y,size,angle-156)} Z`,c,.8,c);
 }
 function arrow(x,y,u,v,c=b,w=2.6,both=false){
  const theta=Math.atan2(v-y,u-x)/deg,sz=Math.min(9,Math.hypot(u-x,v-y)*.36);
  L(x,y,u,v,c,w);head(u,v,theta,c,sz);if(both)head(x,y,theta+180,c,sz);
 }
 const dim=(x,y,u,v,c=b)=>arrow(x,y,u,v,c,1.7,true);
 function turn(x,y,s,start,end,c=b,w=3){
  arc(x,y,s,start,end,c,w);head(...pt(x,y,s,end),end+(end>start?90:-90),c,11);
 }
 return {P,L,dash,box,circ,dot,txt,arc,arrow,dim,turn,el,sand:'#'+pat};
}
const sketches={
 core({P,box,L,txt,dash,arrow,sand},v){
  const cut=v===2;
  if(!cut){
   box(18,37,384,185,gray,sand);
   L(18,130,53,130,gray,1.4);L(367,130,402,130,gray,1.4);
   P('M53 105H104V63H316V105H367V155H316V197H104V155H53Z',ink,2,bg);
   txt(210,24,'砂型剖面',ink,17,600);
   txt(210,246,v?'两端支承，中间留芯':'两端小凹槽是芯座',gray);
  }else{
   box(104,63,212,42,g,gt);box(104,155,212,42,g,gt);
   txt(210,27,'清除芯砂后的铸件',ink,17,600);
   txt(210,246,'剖开看，上下两块是同一圈孔壁',gray);
  }
  if(v===1)box(53,105,314,50,a,at,2.4);
  if(v===0){
   txt(210,135,'型腔',g,19,700);arrow(135,164,80,139,b);arrow(285,164,340,139,b);
  }else{
   txt(210,136,cut?'通孔':'型芯',cut?g:a,18,700);
   if(cut){arrow(44,130,137,130);arrow(286,130,373,130)}
  }
  if(v!==0){txt(210,90,cut?'铸件外壁':'待充填区',g);txt(210,182,cut?'铸件外壁':'待充填区',g)}
  return ['取出模样，外轮廓留在砂里。','芯砂占据的地方不会被金属填满。','清掉砂芯，原来放芯的位置就是通孔。'][v];
 },
 riser({P,txt,arrow,circ,L},v){
  const fed=v===2;
  P('M18 120H117V86H234V120H400V158H234V205H117V158H18Z',g,2.4,gt);
  if(fed){
   P('M147 86V22H205V86',g,2,gt);L(148,86,204,86,gt,3);
   P('M160 38Q176 72 192 38V112Q214 117 214 144Q214 183 176 183Q137 183 137 144Q137 117 160 112Z',a,1.5,at);
   arrow(176,68,176,132,r,3);txt(291,41,'冒口内下沉',r);arrow(238,35,194,37,r,1.6);
   txt(311,86,'液态补给通道',a);L(214,81,190,81,a,1.6);
   txt(178,163,'热节',a);
  }else if(v===0){
   P('M29 133H131V101H220V133H389V145H220V190H131V145H29Z',a,1.6,at);
   txt(176,151,'热节',a,17,700);txt(174,48,'厚处冷却较慢',a);arrow(175,57,175,92,a);
  }else{
   P('M163 116Q184 103 192 129L183 141L197 153L173 172L162 149L154 135Z',r,1.8,bg);
   circ(175,141,42,r,null,1.5).setAttribute('stroke-dasharray','5 5');
   txt(175,46,'厚处留下缩孔',r,17,600);arrow(175,57,175,98,r);
  }
  txt(319,198,'薄翼先凝固',g);arrow(319,177,319,160,g,1.6);
  txt(207,241,['同一件铸件，厚薄不同','补液通道已断','冒口晚凝固，向厚处补液'][v],ink,16,600);
  return ['比较厚薄先后，先找最后凝固的部位。','金属收缩而没有液体补入，内部可能留下空腔。','冒口和热节之间的金属要能继续流动。'][v];
 },
 rake({P,L,arc,txt,arrow,dash,dot},gamma){
  const alpha=10,beta=90-alpha-gamma,x=127,y=205,ray=(d,t)=>pt(x,y,d,t);
  const top=ray(146,gamma-90),rear=ray(247,-alpha);
  P('M12 156H75L127 205H407V244H12Z',g,1.8,gt);
  P(`M127 205L${top}H375L${rear}Z`,g,2.2,gt);
  P(`M75 156 Q${x+sin(gamma)*74-24} 137 ${x+sin(gamma)*103-22} ${y-cos(gamma)*103} C${x+sin(gamma)*103-20} 50 69 57 68 91 L49 88 C50 30 ${x+sin(gamma)*103+8} 29 ${ray(103,gamma-90)} L127 205Z`,a,1.8,at);
  L(x,y,...top,a,3.4);L(x,y,...rear,b,3.4);
  dash(127,205,127,29,gray);dash(127,205,407,205,gray);
  arc(x,y,70,-90,gamma-90,a,3.6);arc(x,y,120,-alpha,0,b,3.6);
  arc(x,y,44,gamma-90,-alpha,g,2.2);
  txt(128,20,'基面',gray);
  txt(42,119,'切屑',a,16,600);
  txt(303,47,'前刀面',a,16,600);arrow(262,45,top[0]+3,top[1]+4,a,1.6);
  txt(271,107,'楔角 '+beta+'°',g,18,700);
  txt(270,141,'主后刀面',b,16,600);
  arrow(280,148,282,175,b,1.5);
  txt(47,185,'前角',a,16,700);arrow(76,179,125,139,a,1.6);
  txt(340,195,'后角',b,15,600);arrow(314,192,251,195,b,1.4);
  txt(67,234,'工件',g);txt(308,234,'切削平面',ink);dot(127,205,ink,3);
  return '前角 '+gamma+'° ＋ 楔角 '+beta+'° ＋ 后角 10° ＝ 90°';
 },
 depth({box,P,circ,txt,dim,L,dash,arrow},d){
  const ap=(20-d)/2,ri=4*d,x=142,y=126;
  circ(x,y,80,a,at,2);circ(x,y,ri,g,gt,2);
  dash(47,126,236,126);dash(142,34,142,218);
  dim(31,46,31,206,ink);L(26,46,140,46,gray,1);L(26,206,140,206,gray,1);
  txt(71,26,'原直径 20 mm',a,16,600);
  txt(140,247,'车后直径 '+d+' mm',g,16,600);
  arrow(x,y,...pt(x,y,ri,42),g);
  const R=pt(x,y,80,-42),S=pt(x,y,ri,-42);
  L(...S,...R,r,5);P(`M${R}L228 46H253`,r,1.6);
  txt(323,51,'单边 '+ap+' mm',r,16,700);
  box(252,105,150,42,g,gt);P('M306 147L343 170H294Z',a,2,at);
  dash(249,126,405,126);
  txt(328,93,'沿轴向走刀',ink);
  arrow(375,188,270,188,b,3);
  txt(323,216,'每转进给量',b,16,600);
  return '单边切入 '+ap.toFixed(2)+' mm，横向进刀 '+Math.round(ap/.02)+' 格。';
 },
 width({P,L,dim,arc,txt,dash,arrow,dot},v){
  const angle=[45,60,75,90][v],c=cos(angle),s=sin(angle),h=120,dx=h*c/s,x=136,y=187,f=36;
  const start=[x,y],end=[x+dx,y-h];
  P(`M${start}L${end}h-36L100 187Z`,null,0,at);
  L(40,67,388,67,gray,1.4);L(40,187,388,187,gray,1.4);
  dash(100,187,100+dx,67,ink);
  L(...start,...end,a,4);
  dim(49,67,49,187,r);
  txt(70,35,'待加工面',gray);txt(337,212,'已加工面',gray);
  txt(23,105,'背',r,15,700);txt(23,124,'吃',r,15,700);txt(23,143,'刀',r,15,700);txt(23,162,'量',r,15,700);
  const p=[x+dx*.52,y-h*.52],q=[p[0]-f*s*s,p[1]-f*c*s];
  dim(...q,...p,b);dot(...p,b,2);dot(...q,b,2);
  const edge=[x+dx*.8,y-h*.8];
  P(`M${edge}L288 92H305`,a,1.6);
  txt(353,97,'沿刃量宽',a,16,600);
  const mid=[(p[0]+q[0])/2,(p[1]+q[1])/2];
  P(`M${mid}L284 132H305`,b,1.5);
  txt(353,137,'垂直量厚',b,16,600);
  arc(x,y,36,-angle,0,g,2.5);arrow(136,187,278,187,g);
  txt(245,175,'进给',g);
  dim(100,216,136,216,b);L(100,193,100,221,b,1);L(136,193,136,221,b,1);
  txt(117,242,'每转 0.30 mm',b,15);txt(265,36,'主偏角 '+angle+'°',g,17,700);
  return '宽 '+(1/s).toFixed(3)+' mm　×　厚 '+(.30*s).toFixed(3)+' mm　≈　0.30 mm²';
 },
 drive({P,L,box,txt,arrow,dash},v){
  const c1=v?gray:g,c2=v?g:gray;
  box(20,78,84,113,ink,fill);txt(62,140,'进给箱',ink,17,600);
  box(104,97,292,12,c1,v?fill:gt);
  box(104,159,292,12,c2,v?gt:fill);
  for(let x=108;x<388;x+=10)L(x,170,x+6,160,c2,1.3);
  arrow(120,v?148:87,239,v?148:87,g);
  box(250,66,92,131,g,gt);box(269,35,54,31,g,fill);
  P('M267 35H225L238 19H306V35Z',a,1.7,at);
  txt(296,137,'溜板箱',g,16,700);
  box(270,v?156:94,52,18,g,bg,2,3);
  if(v)for(let i=277;i<=314;i+=8)L(i,158,i+3,172,g,1.4);
  txt(162,61,'光杠',c1,17,600);txt(159,203,'丝杠',c2,17,600);
  txt(375,49,'刀架',ink);L(350,45,326,45,ink,1.3);
  txt(214,240,v?'开合螺母配合丝杠':'普通走刀由光杠传动',g,17,600);
  return v?'车螺纹 ｜ 每一转都要与导程对应。':'车外圆或端面 ｜ 光杠把运动传给溜板箱。';
 },
 chuck({P,circ,box,L,arrow,dash,txt,el,dot},v){
  const x=145,y=129;
  circ(x,y,111,gray,fill);circ(x,y,100,gray,bg,1.4);circ(x,y,82,gray,null,.9);
  if(v)box(x-28,y-48,78,78,a,at,2);else circ(x,y,42,a,at);
  for(const angle of v?[0,90,180,270]:[-90,30,150]){
   const k=v?({0:50,90:30,180:28,270:48})[angle]:42;
   const rot=`rotate(${angle} ${x} ${y})`;
   const jaw=box(x+k,y-14,97-k,28,g,gt,2);jaw.setAttribute('transform',rot);
   const h=box(x+k,y-14,10,28,g,g,1);h.setAttribute('transform',rot);
   if(!v||angle===0)arrow(...pt(x,y,92,angle),...pt(x,y,k+14,angle),b,2.8);
  }
  dash(20,y,269,y);dash(x,6,x,249);dot(x,y,ink,3);
  if(v)dot(x+11,y-9,r,3.5);
  txt(336,79,v?'各爪独立':'三爪同步',g,18,700);
  txt(336,117,v?'方形示例':'圆棒示例',a);
  txt(336,158,v?'偏心可调':'自动定心',ink);
  txt(336,194,v?'红点为件心':'十字为轴心',gray,15);
  return v?'看右侧蓝箭头，调一只爪，其他爪可保持不动。':'三支箭头都指向同一中心。';
 },
 saw({P,L,txt,dim,box,dot},v){
  const pitch=v?14:42;
  box(176,132,65,75,g,gt);
  let teeth='M14 65H406V105H398';
  const points=[];
  for(let j=0; j<(v?27:9);j++){
   const x=398-j*pitch;
   teeth+=` L${x-pitch*.37} 132L${x-pitch} 105`;
   if(x-pitch*.37>=176&&x-pitch*.37<=241)points.push(x-pitch*.37);
  }
  P(teeth+'H14Z',ink,1.7,fill);
  for(const x of points)dot(x,132,r,4);
  txt(210,91,'锯条',ink,17,600);
  txt(210,179,'薄壁',g);
  txt(210,33,v?'齿距小 · 接触齿较多':'齿距大 · 接触齿较少',ink,17,700);
  dim(176,222,241,222,g);txt(208,247,'相同厚度',g);
  txt(321,175,'红点为接触齿',r,15,600);
  return '这个位置有 '+points.length+' 个齿尖接触薄壁。'+(v?'切削力由更多锯齿分担。':'单齿负担较大。');
 },
 filing({P,L,box,arrow,txt},v){
  box(28,51,364,140,gray,fill,1.8,4);
  if(!v){
   for(let i=33;i<285;i+=18)L(i,185,i+106,57,g,1.15);
   for(let i=33;i<285;i+=18)L(i,57,i+106,185,a,1.15);
   arrow(71,165,142,77,b,3.5);arrow(261,79,333,165,b,3.5);
  }else{
   for(let i=40;i<382;i+=13)L(i,61,i,180,g,1.25);
   const x=v===1?180:91,y=v===1?62:95,w=v===1?49:213,h=v===1?108:49;
   box(x,y,w,h,a,at,2.3,3);
   if(v===1){
    for(let i=69;i<153;i+=9)L(185,i+11,224,i,a,1.3);
    box(195,170,18,14,a,at);box(191,185,26,36,a,at,1.7,6);
   }else{
    for(let i=99;i<283;i+=10)L(i,139,i+12,100,a,1.3);
    box(305,113,15,12,a,at);box(320,108,59,22,a,at,2,7);
   }
   arrow(62,171,62,75,b,3.7);
  }
  txt(210,30,['先后换向 · 留下交叉纹','锉刀顺着工作行程','锉刀横放，向前平推'][v],ink,17,600);
  txt(210,246,['先去余量，观察高低','最后锉平，统一纹路','余量小或顺向受阻'][v],g,16,600);
  return ['先沿一组斜线锉，再换向检查旧纹是否消失。','长轴与锉削运动方向大致一致。','长轴与推进方向大致垂直。'][v];
 },
 drill({P,box,L,dash,txt,arrow},v){
  const color=i=>i===v?g:gray, tone=i=>i===v?gt:fill;
  box(21,91,100,64,color(0),tone(0));
  box(121,100,28,46,gray,fill,1.5);
  box(149,85,197,76,color(1),tone(1));
  for(let x=153;x<330;x+=46){
   if(x+48>346)break;
   P(`M${x} 85Q${x+5} 127 ${x+34} 161H${x+48}Q${x+20} 127 ${x+15} 85Z`,color(1),1.5,v===1?g:bg);
  }
  P('M346 85L370 123L346 161Z',color(2),2,tone(2));
  L(346,85,369,123,v===2?r:gray,3);L(369,123,346,161,v===2?r:gray,3);
  txt(70,65,'柄部',color(0),16,600);txt(135,42,'颈部',gray);L(135,53,135,95,gray,1.4);
  txt(241,64,'导向部分',color(1),17,600);
  txt(357,42,'切削部分',color(2),16,600);L(357,52,357,93,color(2),1.5);
  P('M149 174V187H370V174M259 187V198',ink,1.4);
  txt(259,221,'工作部分',ink,17,600);
  if(v===0)arrow(69,186,69,157,b);
  if(v===1)arrow(318,125,183,125,b,3.5);
  if(v===2)arrow(403,123,374,123,b);
  return ['夹头夹持柄部，颈部连接两端。','箭头示意切屑向柄部一侧排出。','钻尖处的切削刃参与切削，槽面延伸到这里。'][v];
 },
 millcut({P,box,L,dash,dim,txt},v){
  const ap=[3,6,3][v],ae=[6,6,13][v],left=260-8*ae,base=119+ap*8;
  P(`M${left} ${base}H260V119H390V222H${left}Z`,g,2.1,gt);
  box(100,base-106,160,106,ink,fill,2);
  for(let x=105;x<=222;x+=38)P(`M${x} ${base-2} Q${x+30} ${base-42} ${x+20} ${base-104}`,gray,3);
  box(left,119,260-left,base-119,a,at,1.9);
  dash(180,16,180,109);
  txt(64,28,'刀轴',gray,15);L(89,24,174,24,gray,1.4);
  txt(329,82,'原表面',g);L(330,90,330,116,g,1.6);
  L(262,base,290,base,r,1.3);dim(284,119,284,base,r);
  txt(337,base-4,'深 '+ap+' mm',r,16,600);
  L(left,base+5,left,208,a,1.6);L(260,base+5,260,208,a,1.6);dim(left,200,260,200,a);
  txt(210,248,'径向宽度 '+ae+' mm',a,17,600);
  txt(56,177,'刀底',ink,15);P(`M77 172L101 ${base+4}`,ink,1.4);
  return '橙色为本刀去除的截面。深 '+ap+' mm，宽 '+ae+' mm。';
 },
 tooth({P,L,txt,circ,turn,box,arrow},z){
  const x=111,y=99;
  circ(x,y,65,g,gt);circ(x,y,23,g,bg);
  for(let j=0;j<z;j++){
   let d=90+360*j/z,c=j===0?r:g;
   P(`M${pt(x,y,55,d-7)}L${pt(x,y,78,d-4)}L${pt(x,y,78,d+5)}L${pt(x,y,55,d+8)}Z`,c,1.6,c);
  }
  turn(x,y,42,165,347,b,2.5);
  txt(289,48,z+' 齿铣刀',ink,18,700);
  txt(289,83,'每齿 0.05 mm',r);txt(289,115,'每转 '+(z*.05).toFixed(2)+' mm',g);
  txt(289,147,'每分 '+z*25+' mm',b);
  for(let j=0;j<z;j++)box(30+36*j,194,34,19,j?g:r,j?gt:rt,1.6);
  arrow(30,228,29+36*z,228,b,2);
  txt(210,250,'铣刀转一圈时工作台移动的距离',ink,15);
  return '每转 '+z+' × 0.05 = '+(z*.05).toFixed(2)+' mm，每分钟 '+z*25+' mm。';
 },
 indexing({P,L,circ,txt,turn,dot},v){
  const x=122,y=130,step=360/28;
  circ(x,y,108,gray,fill,1.8);
  circ(x,y,65,g,bg,1.5);
  if(v)turn(x,y,73,-90,-90+v*step,g,3);
  for(let i=0;i<28;i++){
   const t=-90+step*i,clr=i===v&&v?r:i===0?b:i<=v?g:gray;
   circ(...pt(x,y,89,t),i===0||i===v?6.5:5.5,clr,i<=v?clr:bg,1.6);
  }
  L(x,y,...pt(x,y,54,-90+v*step),v?r:b,3.4);
  dot(x,y,ink,5);
  txt(320,49,'28 孔圈',ink,18,700);
  txt(320,88,'蓝点为起始孔',b);
  txt(320,119,v?'红点为当前孔':'起点记作 0',v?r:ink);
  txt(320,168,'跨 '+v+' 个孔距',g,17,700);
  txt(320,207,'还差 '+(20-v)+' 格',ink,16);
  return v===20?'5 整圈再走 20 个孔距，完成一次七等分。':'整圈已走完。余量已走 '+v+'/28 圈，目标为 20/28 圈。';
 },
 coords({P,L,txt,dot,dash,arrow,dim},v){
  const scale=x=>37+15.5*x,init=scale(8),end=scale(v?20:12);
  arrow(17,161,405,161,ink,1.9);
  for(let i=0;i<=22;i++){
   const x=scale(i);L(x,161,x,i%4?167:173,ink,1.6);
   if(i%4===0)txt(x,195,String(i),ink,15);
  }
  txt(396,188,'X',ink);
  txt(210,25,v?'G91  G01  X12.':'G90  G01  X12.',g,19,700);
  const ref=v?init:scale(0);
  dim(ref,60,end,60,a);
  dash(ref,60,ref,161,a);dash(end,60,end,161,r);
  txt(210,234,v?'从当前位置再增加 12 mm':'从工件零点量到 12 mm',a,16,600);
  txt(init-25,118,'起点',b);txt(end+25,118,'终点',r);
  arrow(init,139,end,139,g,3);
  dot(init,161,b,5);dot(end,161,r,5);
  return v?'从 8 到 20，实际走 12 mm。':'从 8 到 12，实际走 4 mm。';
 },
 offset({P,L,box,dash,arrow,txt,circ,dot},v){
  const right=v%2===0,left=v<2,side=left===right?-1:1;
  const y=129+side*45;
  dash(22,129,398,129,ink);
  arrow(right?72:348,129,right?348:72,129,ink,3.1);
  L(59,y,360,y,g,1.8,'7 4');
  circ(212,y,45,g,gt,2.8);dot(212,y,r,4);
  L(212,y,212,129,r,1.9);dot(212,129,ink,3.5);
  txt(212,22,(left?'G41 · 左补偿':'G42 · 右补偿')+'　'+(right?'向右走':'向左走'),ink,17,600);
  txt(96,y-10,'刀心轨迹',g);txt(315,y-10,'刀具半径',r);
  L(269,y-5,218,y+side*-10,r,1.4);
  txt(96,129-side*28+5,'编程直线',ink);
  txt(210,246,'从正 Z 端俯视',gray,15);
  return '沿行进方向看，刀心在'+(left?'左':'右')+'侧，即画面的'+(side<0?'上':'下')+'方。';
 },
 arcs({P,L,arrow,turn,txt,circ,dash,dot},v){
  const x=144,y=135,R=91;
  circ(x,y,R,gray,null,1.6).setAttribute('stroke-dasharray','5 5');
  dash(x,y,235,y);dash(x,y,x,44);
  turn(x,y,R,0,v?270:-90,g,4.6);
  arrow(229,135,153,135,a,2.6);
  dot(x,y,ink,4);dot(235,135,b,5);dot(144,44,r,4);
  txt(144,25,'E 终点',r,16,600);txt(106,140,'O 圆心',ink);
  txt(198,159,'I = −10',a,15);txt(280,141,'S 起点',b,16,600);
  txt(323,54,v?'G02':'G03',g,22,700);txt(323,86,v?'顺时针 270°':'逆时针 90°',g,16,600);
  txt(321,194,'J = 0',a,16);txt(321,228,'圆心在起点左边',gray,15);
  return (v?'G02':'G03')+' X10. Y20. I-10. J0.';
 }
};
for(const panel of document.querySelectorAll('[data-sketch]')){
 const name=panel.dataset.sketch,svg=panel.querySelector('svg'),readout=panel.querySelector('.gread');
 const input=panel.querySelector('input'),buttons=[...panel.querySelectorAll('[data-variant]')];
 function paint(value){
  const caption=sketches[name](board(svg),value);
  readout.textContent=caption;
  if(input)panel.querySelector('output').textContent=value+input.dataset.unit;
  for(const button of buttons)button.setAttribute('aria-pressed',String(+button.dataset.variant===value));
  panel.dataset.state=value;
 }
 if(input)input.addEventListener('input',()=>paint(+input.value));
 for(const button of buttons)button.addEventListener('click',()=>paint(+button.dataset.variant));
 paint(input?+input.value:+buttons.find(btn=>btn.getAttribute('aria-pressed')==='true').dataset.variant);
}
})();
