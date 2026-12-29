(()=>{
const $=q=>document.querySelector(q), $$=q=>[...document.querySelectorAll(q)],key='probabilityB-learning-v2'
// 2026-12-18 the chapters were rewritten and some sections renumbered: carry earlier marks over to the new section ids once
try{if(!localStorage.getItem(key)){const o=JSON.parse(localStorage.getItem('probabilityB-learning-v1')||'null');if(o){const M={'0c':'0d','0d':'0c','0e':'0c','1d':'1e','2d':'2e','2e':'2g','3c':'3b','3d':'3e','6b':'6c','8b':'8c','8c':'8d'},n={};for(const k in o){if(k==='last'){n.last=M[o.last]||o.last;continue}const t=M[k]||k;n[t]=Object.assign(n[t]||{},o[k])}localStorage.setItem(key,JSON.stringify(n))}}}catch{}
let data={},mode='all'
function load(){try{data=JSON.parse(localStorage.getItem(key))||{}}catch{}}
function save(){try{localStorage.setItem(key,JSON.stringify(data))}catch{document.querySelectorAll('.notice').forEach(n=>n.textContent='当前浏览器不允许本地保存。')}}
load()
const find=k=>lessons.find(l=>l.id===k)
function link(k){
 const a=document.createElement('a'),v=find(k)
 a.className='pill';a.href='ch'+k[0]+'.html#s'+k;a.textContent=v.title;return a
}
function update(){
 const r=$('#studyResults'),q=$('#studySearch').value.trim().toLowerCase()
 r.replaceChildren()
 const items=lessons.filter(l=>(mode==='all'||data[l.id]?.[mode])&&(l.title+l.tags).toLowerCase().includes(q))
 if(q||mode!=='all'||$('#studyPanel').open)items.forEach(l=>r.append(link(l.id)))
 $('#progress').textContent='已掌握 '+lessons.filter(l=>data[l.id]?.master).length+'/'+lessons.length+' · 待复习 '+lessons.filter(l=>data[l.id]?.review).length
 $('#studyCount').textContent=items.length+' 节'
 const c=$('#continue');c.replaceChildren()
 if(find(data.last)){c.append('继续阅读 ',link(data.last))}
 $$('.mark').forEach(b=>{let is=!!data[b.dataset.id]?.[b.dataset.flag];b.setAttribute('aria-pressed',String(is));b.classList.toggle('on',is);b.textContent=(is?'已':'')+({star:'收藏',review:is?'列入复习':'待复习',master:'掌握'})[b.dataset.flag]})
}
$$('.mark').forEach(b=>b.onclick=()=>{
 load();const k=b.dataset.id,f=b.dataset.flag,x=data[k]??={}
 x[f]=!x[f];if(x[f]&&f==='master')x.review=false;if(x[f]&&f==='review')x.master=false
 data[k]=x;data.last=k;save();update()
})
$$('[data-mode]').forEach(b=>b.onclick=()=>{mode=b.dataset.mode;$$('[data-mode]').forEach(v=>v.classList.toggle('on',v===b));update()})
$('#studySearch').oninput=update;$('#studyPanel').ontoggle=update
function record(k){if(find(k)&&data.last!==k){load();data.last=k;save()}}
if(/^ch/.test(document.body.dataset.page)){
 function readHash(){record(location.hash.slice(2))}
 readHash();addEventListener('hashchange',readHash)
 let tm;addEventListener('scroll',()=>{clearTimeout(tm);tm=setTimeout(()=>{const h=$$('article h2[id^=s]').filter(e=>e.getBoundingClientRect().top<innerHeight*.42).sort((a,b)=>b.getBoundingClientRect().top-a.getBoundingClientRect().top)[0];if(h)record(h.id.slice(1))},350)},{passive:true})
}
addEventListener('pageshow',()=>{load();update()});addEventListener('storage',()=>{load();update()});update()
})()
;
(()=>{
const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s))
const key='probB-v2-'+document.body.dataset.page
const save=x=>{try{localStorage.setItem(key,JSON.stringify(x))}catch(e){if($('#storage'))$('#storage').textContent='浏览器未允许保存，本页刷新会丢失记录。'}}
let S={};try{S=JSON.parse(localStorage.getItem(key))||{}}catch(e){}
all('.finish').forEach(el=>{el.checked=!!S[el.id];el.onchange=()=>{S[el.id]=el.checked;save(S)}})
if($('#search')){
 const update=()=>{let n=0
 all('.row').forEach(row=>{row.hidden=!(row.textContent.toLowerCase().includes($('#search').value.trim().toLowerCase())&&(!$('#topic').value||row.dataset.cs.includes($('#topic').value))&&(!$('#paper').value||row.dataset.j===$('#paper').value));n+=!row.hidden})
 $('#count').textContent=n+' 题';all('.group').forEach(g=>g.hidden=!g.querySelector('.row:not([hidden])'))}
 $('#search').oninput=$('#topic').onchange=$('#paper').onchange=update
 $('#reset').onclick=()=>{$('#search').value=$('#topic').value=$('#paper').value='';update()};update()
}
function draw(el,d){el.innerHTML=katex.renderToString(d,{throwOnError:true})}
all('.lab').forEach(l=>{
 const r=l.querySelector('input'),out=l.querySelector('output'),svg=l.querySelector('svg'),g=l.dataset.kind
 r.oninput=()=>{
 const v=+r.value
 let txt='',path=''
 if(g==='bayes'){
 let p=v/1000,u=.99*p,b=.01*(1-p)
 txt='P(D)='+p.toFixed(3)+',\\quad P(D\\mid +)='+(u/(u+b)).toFixed(4)
 path='<rect x="15" y="28" width="390" height="35" rx="4" fill="var(--blue)"/><rect x="15" y="28" width="'+390*u/(u+b)+'" height="35" rx="4" fill="var(--accent)"/>'
 }else if(g==='cut'){
 let x=v/100,y=Math.min(x,1-x)
 path='<path d="M110 211 L310 211 L310 11 Z" fill="var(--blue)" opacity=".16"/><path d="M110 211 L210 111 L310 211 Z" fill="var(--accent)" opacity=".5"/><path d="M110 11 L310 211 M110 211 L310 11" stroke="var(--blue)" fill="none" stroke-width="2"/><path d="M'+(110+200*x)+' 211v-'+200*y+'" stroke="var(--amber)" stroke-width="5"/>'
 txt='x='+x.toFixed(2)+',\\quad 0\\le y\\le '+y.toFixed(2)
 }else{
 let n=v*v,w=1.96*10/v,d=w*8
 path='<path d="M10 42 H410" stroke="var(--ink)"/><path d="M'+(210-d)+' 42 H'+(210+d)+'" stroke="var(--accent)" stroke-width="8"/><circle cx="210" cy="42" r="6" fill="var(--amber)"/>'
 txt='n='+n+',\\quad ['+(50-w).toFixed(2)+',\\ '+(50+w).toFixed(2)+']'
 }
 svg.innerHTML=path;draw(out,txt)
 };r.oninput()
})
if(!$('#clock'))return
let tasks=all('.task'),body=document.body
function showTime(){
 let r=S.state==='run'?Math.ceil((S.end-Date.now())/1000):S.left??7200
 if(r<=0&&S.state==='run'){finish(true);return}
 $('#clock').textContent=[Math.floor(r/60),r%60].map(v=>String(v).padStart(2,'0')).join(':')
}
function report(){
 let done=S.state==='done',score=0,auto=0,max=0,un=0,bad=[],answers=0
 tasks.forEach(t=>{
 const i=t.id,o=S[i]||{},k=t.dataset.key,n=+t.dataset.pts,tag=t.querySelector('.status')
 if(o.val?.trim())answers++
 if(!done){tag.textContent='';return}
 if(k){
 const yes=o.val===k
 auto+=yes?n:0;max+=n
 tag.textContent=yes?'正确 +'+n:(o.val?'选择 '+o.val:'未作答')+' · 答案 '+k
 tag.className='status '+(yes?'good':'bad')
 if(!yes)bad.push(t)
 }else{
 if(o.pts==null||o.pts===''){un++;bad.push(t)}
 else{score+=Number(o.pts);if(+o.pts<n)bad.push(t)}
 }
 })
 $('#answered').textContent=answers+'/'+tasks.length+' 已记'
 $('#summary').textContent=done?'客观题 '+auto+'/'+max+' · 自评 '+score+'/'+(100-max)+' · 合计 '+(score+auto)+'/100'+(un?'（待评 '+un+' 题）':''):''
 $('#wrong').replaceChildren()
 if(done&&bad.length){
 $('#wrong').append('复盘与待评　')
 bad.forEach(t=>{let a=document.createElement('a');a.href='#'+t.id;a.className='pill';a.textContent=t.dataset.num+' '+t.dataset.label;$('#wrong').append(a)})
 }
}
function paint(){
 let running=S.state==='run',paused=S.state==='pause',done=S.state==='done'
 body.classList.toggle('running',running||paused);body.classList.toggle('paused',paused)
 $('#start').hidden=running||done;$('#start').textContent=paused?'继续':'开始计时'
 $('#pause').hidden=!running;$('#hand').hidden=done;$('#again').hidden=!done
 $('#message').textContent=paused?'计时已暂停，继续后显示题目。':done?(S.expired?'时间到，已自动交卷。':'已交卷。')+' 展开逐题解答，在填空和计算题下按卷面分值自评。':''
 tasks.forEach(t=>{
 let o=S[t.id]||{}
 t.querySelectorAll('input[type=radio]').forEach(b=>{b.checked=b.value===o.val;b.disabled=done||paused})
 let m=t.querySelector('textarea');if(m){m.value=o.val||'';m.readOnly=done||paused}
 let p=t.querySelector('.points');if(p){p.value=o.pts??'';p.closest('.grade').hidden=!done}
 if(!done)t.querySelector('.sol').open=false
 })
 report();showTime()
}
function finish(auto){S.left=auto?0:S.state==='run'?Math.max(0,Math.ceil((S.end-Date.now())/1000)):S.left??7200;S.state='done';S.expired=auto;save(S);paint()}
$('#start').onclick=()=>{S.end=Date.now()+1000*(S.left??7200);S.state='run';save(S);paint()}
$('#pause').onclick=()=>{S.left=Math.max(0,Math.ceil((S.end-Date.now())/1000));S.state='pause';save(S);paint()}
$('#hand').onclick=()=>{if(confirm('确认交卷并锁定当前作答？交卷后可对照解答自评。'))finish(false)}
$('#again').onclick=()=>{if(confirm('重新练习会清除本卷本次作答与成绩，是否继续？')){S={};save(S);paint();scrollTo(0,0)}}
tasks.forEach(t=>{t.addEventListener('input',e=>{
 const b=e.target;if(!b.matches('textarea,input'))return
 const o=S[t.id]??={}
 if(b.classList.contains('points')){if(b.value!=='')b.value=Math.min(+t.dataset.pts,Math.max(0,+b.value));o.pts=b.value}
 else o.val=b.value
 S[t.id]=o;save(S);report()
})})
paint();setInterval(showTime,500)
})();

;(function(){
const format=(v,n=6)=>Number(v.toFixed(n)).toString()
function tex(node,s){katex.render(s,node,{throwOnError:true,strict:false})}
function cdf(x){
 const t=1/(1+0.2316419*x)
 return 1-Math.exp(-x*x/2)/Math.sqrt(2*Math.PI)*t*(0.319381530+t*(-0.356563782+t*(1.781477937+t*(-1.821255978+1.330274429*t))))
}
document.querySelectorAll('.hwlab').forEach(l=>{
 const r=l.querySelector('input'),o=l.querySelector('output')
 function paint(){
  const v=+r.value
  if(l.dataset.kind==='power'){
   const weights=[1/3,1/6,1/2],a=[-5,-2,4].map((x,i)=>weights[i]*(x/18)**v),scale=48/Math.max(...a.map(Math.abs))
   l.querySelectorAll('[data-live=bar]').forEach((b,i)=>{
    const u=a[i]*scale;b.setAttribute('height',Math.abs(u));b.setAttribute('y',82-Math.max(u,0));b.setAttribute('fill',u<0?'var(--red)':'var(--accent)')
   })
   o.textContent=v+' 次幂 · 三项贡献 '+a.map(x=>format(x)).join('，')+'。合计 '+['','0','17/324','−11/5832'][v]+'。'
  }else if(l.dataset.kind==='slice'){
   const m=1-Math.abs(v)
   l.querySelector('[data-live=slice]').setAttribute('d','M'+(124+100*v)+' '+(122-100*m)+' v'+(200*m))
   tex(o,'x='+v+',\\quad '+format(-m)+'\\le y\\le '+format(m)+',\\quad f_X(x)='+format(m))
  }else{
   const p=[Math.max(0,1-600/v),2*cdf(Math.sqrt(v/600))-1]
   l.querySelectorAll('[data-live=prob]').forEach((b,i)=>b.setAttribute('width',249*p[i]))
   o.textContent=v+' 次 · 下界 '+p[0].toFixed(5)+' · 正态近似 '+p[1].toFixed(5)
  }
 }
 l.querySelectorAll('button').forEach(b=>b.onclick=()=>{r.value=b.dataset.value;paint()})
 r.addEventListener('input',paint);paint()
})
document.querySelectorAll('.hwcheck').forEach(f=>{
 const input=f.querySelector('input'),out=f.querySelector('output')
 f.onsubmit=e=>{
  e.preventDefault()
  const s=input.value.trim().replaceAll('−','-').replaceAll('／','/').replace(/\s/g,'')
  if(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:\/[+-]?\d+(?:\.\d*)?)?$/.test(s)){
   out.textContent='请填一个整数、小数或分数，例如 3/4。';return
  }
  const [n,d=1]=s.split('/').map(Number),x=n/d
  if(!Number.isFinite(x)){out.textContent='请检查分母和数值。';return}
  const right=Math.abs(x-Number(f.dataset.value))<Number(f.dataset.tol)
  out.className=right?'good':'bad'
  out.textContent=right?'答对了。再口述一遍你用到的条件，确认后手动标记掌握。':'再试一次。'+f.dataset.hint
 }
 input.oninput=()=>{out.textContent=''}
})
})()

// 课堂图解。几何计算使用原始数值，只在输出时取舍小数。
;(() => {
  const fmt = n => Number(n.toFixed(4))
  const graphs = {
    meet(draw, minutes) {
      const s = 3 * minutes
      draw('.meeting-band').setAttribute('d', 'M26 192H'+(26+s)+'L206 '+(12+s)+'V12H'+(206-s)+'L26 '+(192-s)+'Z')
      return '等待 '+minutes+' 分钟，角的直角边为 '+(60-minutes)+' 分钟，见面概率为 '+fmt(1-(1-minutes/60)**2)
    },
    cut(draw, value) {
      const x = 30 + 183*value/100, y = 185 - 168*value/100
      draw('.vs').setAttribute('d','M'+x+' 185V'+y)
      draw('.hs').setAttribute('d','M'+x+' '+y+'H213')
      const s = value/100
      return '固定 x = '+s+' 时，y 从 0 到 '+s+'。固定 y = '+s+' 时，x 从 '+s+' 到 1。'+((value===0||value===100)?'端点只展示边界极限。':'')
    },
    sum(draw, value) {
      const z = value/100, lo = Math.max(0,z-1), hi = Math.min(z,1)
      draw('.diag').setAttribute('d','M'+(21+152*lo)+' '+(166-152*hi)+'L'+(21+152*hi)+' '+(166-152*lo))
      draw('.pick').setAttribute('cx',212+66*z)
      draw('.pick').setAttribute('cy',166-142*(hi-lo))
      return 'z = '+z+'，积分下限 '+fmt(lo)+'，上限 '+fmt(hi)+'，密度为 '+fmt(hi-lo)
    }
  }
  document.querySelectorAll('.pdraw input[data-graph]').forEach(input => {
    const fig = input.closest('figure'), draw = s => fig.querySelector(s)
    function render() { draw('output').textContent = graphs[input.dataset.graph](draw,Number(input.value)) }
    input.addEventListener('input',render)
    render()
  })
})()
