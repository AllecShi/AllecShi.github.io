(function(data){
'use strict';
const {q,bank}=data;
const $=(s,r=document)=>r.querySelector(s), all=(s,r=document)=>Array.from(r.querySelectorAll(s));
const by=new Map(q.map(t=>[t.id,t])), types={判:'判断',单:'单选',多:'多选'};
const link=t=>'ch'+t.n+'.html#'+t.id;
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const label=t=>'第 '+t.n+' 章 · '+(t.ext?'题库':'作业')+types[t.k]+' '+t.num+'　'+t.tag;
const mem={},prefix='jg-b:1:';
function get(k){try{return JSON.parse(localStorage.getItem(prefix+k))}catch{return mem[k]}}
function set(k,v){mem[k]=v;try{localStorage.setItem(prefix+k,JSON.stringify(v))}catch{}}
const rate=t=>get('note:'+t.id);
const select=(v,b,k)=>v.includes(b)?v.replace(b,''):k==='多'?[...v,b].sort().join(''):b;
function paint(el,v,a=''){
 all('[data-val]',el).forEach(b=>{
  const s=b.dataset.val, on=v.includes(s);
  b.setAttribute('aria-pressed',on);
  b.classList.toggle('right',a.includes(s));
  b.classList.toggle('wrong',!!a&&on&&!a.includes(s));
 });
}
function refresh(){
 all('.item[data-key]').forEach(el=>all('[data-rate]',el).forEach(b=>b.setAttribute('aria-pressed',rate(by.get(el.id))===b.dataset.rate)));
 const track=$('#track');
 if(!track)return;
 let again=q.filter(t=>rate(t)==='again'),yes=q.filter(t=>rate(t)==='yes');
 const links=list=>list.map(t=>'<p><a href="'+link(t)+'">'+esc(label(t))+'</a></p>').join('');
 track.innerHTML='<p>逐题标记　待复习 '+again.length+'　·　已掌握 '+yes.length+' / '+q.length+'</p>'+
 (again.length?links(again):'<p class="small">在题目下点“待复习”加入清单，再点一次取消。点“已掌握”可移出待复习。侧栏的章节自测单独记录。</p>')+
 (yes.length?'<details><summary>查看已掌握的题目</summary>'+links(yes)+'</details>':'');
}
all('.item[data-key]').forEach(el=>{
 const t=by.get(el.id),out=$('.judgebar output',el);
 let v='';
 el.addEventListener('click',e=>{
  const b=e.target.closest('button');
  if(!b)return;
  if(b.dataset.val){
   v=select(v,b.dataset.val,t.soft&&t.k==='单'&&t.a.length>1?'多':t.k);paint(el,v);out.textContent='';
  }else if(b.matches('.doCheck')){
   if(!t.a){$('.solution',el).open=true;out.textContent='缺少判定条件，请看辨析';return}
   if(!v){out.textContent='请先作答';out.className='';return}
   paint(el,v,t.soft?'':t.a);
   const ok=v===t.a;
   out.className=ok?'good':'miss';
   out.textContent=t.soft?'已选 '+v+'，请对照下方辨析':ok?'答对了':'你选了 '+v+'，再看解析';
   if(t.soft)out.className='';
   $('.solution',el).open=true;
  }else if(b.dataset.rate){
   set('note:'+t.id,rate(t)===b.dataset.rate?'':b.dataset.rate);refresh();
  }
 });
});
all('[data-mode]').forEach(b=>{
 b.setAttribute('aria-pressed',b.dataset.mode==='study');
 b.onclick=()=>{
  all('[data-mode]').forEach(i=>i.setAttribute('aria-pressed',i===b));
  all('.solution').forEach(d=>d.open=b.dataset.mode==='study');
  if(b.dataset.mode==='try')all('.item[data-key]').forEach(el=>{
   all('[data-val][aria-pressed=true]',el).forEach(x=>x.click());paint(el,'');$('.judgebar output',el).textContent='';
  });
 };
});
refresh();window.addEventListener('pageshow',refresh);window.addEventListener('storage',refresh);
if($('#dia')){
 const d=$('#dia');
 d.oninput=()=>{const x=+d.value;$('#dread').textContent=x+' mm';$('.wire span').style.width=1500/x+'%';
 $('#nread').textContent='单边切除 ('+x+' − 15) ÷ 2 = '+((x-15)/2)+' mm，需要 '+(x-15)*25+' 格。'};
 d.oninput();
}
if($('#teeth')){
 const z=$('#teeth');z.oninput=()=>$('#feedout').textContent=z.value+' 齿，每转 '+(z.value*.05).toFixed(2)+' mm，每分钟 '+z.value*25+' mm';z.oninput();
}
const opts=o=>o.map((s,i)=>String.fromCharCode(65+i)+'　'+esc(s)).join('<br>');
if($('#results')){
 const showFilter=()=>['added','care','graded'].includes(location.hash.slice(1))?location.hash.slice(1):'all';
 const search=()=>{
  const f=showFilter();
  all('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.filter===f));
  const terms=$('#query').value.toLowerCase().trim().split(/\s+/),n=$('#which').value,k=$('#kind').value;
  const items=bank.filter(t=>(f==='all'||(f==='added'&&t.added)||(f==='care'&&t.skip)||(f==='graded'&&!t.skip))&&(!n||n==t.n)&&(!k||k===t.k)&&terms.every(s=>[t.k+t.no,types[t.k]+t.no,t.tag,t.t].join(' ').toLowerCase().includes(s)));
  $('#results').innerHTML='<p>找到 '+items.length+' 道题</p>'+items.map(t=>{
   let [title,...o]=t.t.split('|');
   return '<div class="indexrow"><div class="meta"><b>'+types[t.k]+' '+t.no+'</b>第 '+t.n+' 章 · '+t.tag+(t.ext?'　变式':'')+(t.added?'　<em>本次补入</em>':'')+(t.skip?'　<em>仅辨析</em>':'')+'</div><p><a href="'+link(t)+'">'+esc(title)+'　↗</a></p><details><summary>'+(o.length?'选项与':'')+'参考答案</summary>'+opts(o)+'<p>按题库顺序　<b>'+esc(t.verdict||t.a)+'</b>　<a href="'+link(t)+'">查看讲义</a></p><p class="small">'+esc(t.explain||by.get(t.id).why)+'</p></details></div>';
  }).join('');
 };
 all('[data-filter]').forEach(b=>b.onclick=()=>{location.hash=b.dataset.filter;search()});
 window.addEventListener('hashchange',search);
 all('.filters>*').forEach(el=>el.addEventListener('input',search));search();
}
const paper=$('#paper');if(!paper)return;
const names=['单','多','判'],quota=[30,5,30],chapters=[3,6,7,8,10],id=t=>t.k+t.no;
const pool=new Map(bank.filter(t=>!t.skip).map(t=>[id(t),t]));
const shuffle=a=>{for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[j],a[i]]=[a[i],a[j]]}return a};
function choose(){
 return names.flatMap((k,i)=>{
  let picked=[],seen=new Set();
  for(const n of chapters){
   let a=shuffle([...pool.values()].filter(t=>t.n===n&&t.k===k));
   let left=quota[i]/5;
   for(const t of a)if(!seen.has(t.id)&&left>0){picked.push(id(t));seen.add(t.id);left--}
  }
  for(const t of shuffle([...pool.values()]))if(t.k===k&&!seen.has(t.id)&&picked.length<quota[i]){picked.push(id(t));seen.add(t.id)}
  return shuffle(picked);
 });
}
let exam=get('exam'),clock,filter=false;
const save=()=>set('exam',exam);
const start=()=>{exam={ids:choose(),values:{},end:Date.now()+3600000,done:false};save();filter=false;show();window.scrollTo(0,0)};
const val=t=>exam.values[id(t)]||'',ok=t=>val(t)===t.a,points=t=>t.k==='判'?1:2;
function answerCount(){return exam.ids.filter(k=>exam.values[k]).length}
function tick(){
 const s=Math.max(0,Math.ceil((exam.end-Date.now())/1000));
 if(!s){finish();return}
 $('#time').textContent=[Math.floor(s/60),s%60].map(x=>String(x).padStart(2,'0')).join(':');
}
function finish(){clearInterval(clock);exam.done=true;save();show();window.scrollTo(0,0)}
function row(t,i){
 const [title,...o]=t.t.split('|'),d=exam.done,choices=o.length?o:['正确','错误'];
 const keys=choices.map((_,j)=>o.length?String.fromCharCode(65+j):'对错'[j]);
 return '<div id="ex'+i+'" class="item examq" data-i="'+i+'"><div class="meta"><b>'+(i+1)+' / 65　'+types[t.k]+'　'+points(t)+' 分</b>'+(d?'题库 '+id(t)+' · '+t.tag:'')+'</div><div class="stem">'+esc(title)+'</div>'+
 (d?'<div>'+opts(o)+'</div><p class="'+(ok(t)?'good':'miss')+'">你的作答　'+(val(t)||'未答')+'　·　参考答案　'+t.a+'</p><p>' +esc(t.explain||by.get(t.id).why)+'</p><a href="'+link(t)+'">回到讲义核对题意与解析 →</a>':
 '<div class="choices '+(o.length?'':'judge')+'">'+choices.map((s,j)=>'<button data-val="'+keys[j]+'" aria-pressed="'+val(t).includes(keys[j])+'"><i>'+keys[j]+'</i>'+esc(s)+'</button>').join('')+'</div>')+'</div>';
}
function show(){
 clearInterval(clock);
 if(!exam||!exam.ids.every(k=>pool.has(k))){
  paper.innerHTML='<p class="lead">60 分钟，65 题，满分 100 分。按题库选项顺序作答。每次从五章随机抽题，尽量均衡各章数量，实际试卷的章节比例未公布。</p><div class="key"><b>单选 30 × 2　多选 5 × 2　判断 30 × 1</b><p>练习中多选须全部选对才得分。点已选选项可取消。交卷后显示解析，未作答按零分计。</p></div><p>点击开始后计时，离开页面仍计时。用同一浏览器打开可续答，到时自动交卷。题库没有官方答案，供自测使用。</p><button class="primary" id="begin">开始模拟</button>';$('#begin').onclick=start;return;
 }
 const rows=exam.ids.map(k=>pool.get(k)),d=exam.done,wrong=rows.filter(t=>!ok(t));
 let score=100-wrong.reduce((a,t)=>a+points(t),0);
 paper.innerHTML=(d?'<div class="score">'+score+' / 100</div><p>'+names.map((k,i)=>types[k]+'答对 '+rows.filter(t=>t.k===k&&ok(t)).length+' / '+quota[i]).join('　')+'</p><p>错答 '+(wrong.length-65+answerCount())+'　·　未答 '+(65-answerCount())+'</p><div class="switches"><button class="primary" id="newexam">再做一套</button>'+(wrong.length?'<button id="wrong">'+(filter?'显示全部':'只看错答和未答')+'</button><button id="add">将这 '+wrong.length+' 题加入待复习</button>':'')+'</div>':
 '<div class="meter"><strong id="time"></strong><span id="cnt">已答 '+answerCount()+' / 65</span><a href="#jumps">题号</a><button class="primary" id="submit">交卷</button></div>')+
 '<div class="gridlinks" id="jumps" style="scroll-margin-top:100px">'+rows.map((t,i)=>filter&&ok(t)?'':'<a id="jump'+i+'" class="'+(d?(ok(t)?'good':'miss'):val(t)?'filled':'')+'" href="#ex'+i+'">'+(i+1)+'</a>').join('')+'</div>'+
 rows.map((t,i)=>filter&&ok(t)?'':row(t,i)).join('')+'<a href="#jumps">回到题号 ↑</a>';
 if(d){
  $('#newexam').onclick=start;
  if(wrong.length){
   $('#wrong').onclick=()=>{filter=!filter;show()};
   $('#add').onclick=()=>{wrong.forEach(t=>set('note:'+t.id,'again'));$('#add').outerHTML='<a href="index.html#queue">已加入，查看复习清单</a>'};
  }
 }else{
  $('#submit').onclick=()=>{if(confirm('还有 '+(65-answerCount())+' 题未作答。确认交卷并查看得分？'))finish()};
  clock=setInterval(tick,500);tick();
 }
}
paper.addEventListener('click',e=>{
 const b=e.target.closest('[data-val]');if(!b||exam.done)return;
 if(Date.now()>=exam.end){finish();return}
 const el=b.closest('.examq'),i=el.dataset.i,key=exam.ids[i],t=pool.get(key);
 exam.values[key]=select(val(t),b.dataset.val,t.k);save();paint(el,val(t));
 $('#cnt').textContent='已答 '+answerCount()+' / 65';$('#jump'+i).classList.toggle('filled',!!val(t));
});
window.addEventListener('pageshow',e=>{if(e.persisted){exam=get('exam');filter=false;show()}});
show();
})(window.METAL);
