const picker=document.querySelector('select')
let v=0
function design(n){
 v=n;picker.selectedIndex=n-1;document.body.className='v'+n+([1,3,5].includes(n)?' dark':'')
 history.replaceState(null,'','?v='+n+location.hash)
 const set=document.querySelector('#set')
 document.querySelector("article").append(document.querySelector(".intro"))
 set.innerHTML=['','<div class="stars"></div>','<div class="print"></div>','<div class="arch"></div>'.repeat(3),'<div class="detail"></div>','<div class="podium"></div>'][n]
 if(n===1)for(let i=0;i<120;i++)set.firstChild.insertAdjacentHTML('beforeend','<i style="left:'+Math.random()*100+'%;top:'+Math.random()*100+'%;animation-delay:-'+Math.random()*6+'s"></i>')
 if(n===4)set.firstChild.append(cards[mod4(Math.round(t))].firstChild.cloneNode(true))
 if(n===2)album()
 active=-1;render()
}
const $=q=>document.querySelector(q), stage=$('#stage'), reduced=matchMedia('(prefers-reduced-motion: reduce)'),mobile=matchMedia('(max-width:760px)')
const items=[
['Перлено бяло','Семейство','Една снимка. Цял живот.','#fff9ec','#fff7e2',123,17,391,491,116,150],
['Сатенено злато','Годишнина','Любовта през годините.','#d49a4e','#f2bf75',743,15,398,498,116,150],
['Черен гланц','Любимец','Верният поглед у дома.','#171618','#a6b69b',113,641,407,507,116,148],
['Сребристо','За двама','Началото на вашето „ние“.','#b2b4b6','#b1c6df',738,642,402,504,115,148]]
const side='M200 1 Q195 1 190 9L180 12L171 23Q159 23 151 36Q143 53 131 51Q125 39 118 51Q70 58 64 99Q25 121 34 166Q23 172 34 180Q42 194 24 207L15 226L4 239L1 250L7 261L17 270L25 291Q46 310 33 322Q24 327 35 339Q28 381 65 399Q76 438 119 450Q124 462 133 449Q145 448 151 463Q158 477 173 478L183 489L192 493L200 499'
let cards=[],dots=[],active=-1,t=0,dest=0,id=0,local=false
const mod4=n=>((n%4)+4)%4
const home=$('#home'),heroArticle=home.querySelector('article')
function rangeOfHero(){return Math.max(1,home.offsetHeight-heroArticle.offsetHeight)}
function heroVisible(){const box=home.getBoundingClientRect();return !document.hidden&&box.bottom>0&&box.top<innerHeight}
function phaseOpacity(value){return reduced.matches?1:Math.max(0,Math.min(1,(.5-Math.abs(value-Math.round(value)))*5))}
let lastRange=rangeOfHero(),settleTimer=0,lastScroll=scrollY
items.forEach(([finish,who,title,color,bg,x,y,w,h,rx,ry],i)=>{
let card=document.createElement('button');card.className='item';card.setAttribute('aria-label',finish+' · '+who)
card.innerHTML=`<svg viewBox="0 0 400 500"><defs><clipPath id="c${i}"><path d="${side}Z"/><path d="${side}Z" transform="translate(400 0) scale(-1 1)"/></clipPath><clipPath id="o${i}"><ellipse cx="200" cy="250" rx="${rx}" ry="${ry}"/></clipPath></defs><g clip-path="url(#c${i})"><image href="collection-optimized.webp" width="${1254*400/w}" height="${1254*500/h}" x="${-x*400/w}" y="${-y*500/h}" preserveAspectRatio="none"/><image class="personal" clip-path="url(#o${i})" x="80" y="100" width="240" height="300" preserveAspectRatio="xMidYMid slice"/></g></svg>`
card.onclick=()=>i===active?choose(i):go(i);stage.append(card);cards.push(card)
const d=document.createElement('button');d.innerHTML='<i style="--c:'+color+'"></i>';d.setAttribute('aria-label',finish);d.title=finish;d.onclick=()=>go(i);$('#swatches').append(d);dots.push(d)
})
function render(){
let current=mod4(Math.round(t)),m=mobile.matches,h=heroArticle.offsetHeight,r=Math.min(innerWidth*(m?.49:.32),h*(m?.31:.62))
if(!m&&[2,4].includes(v))r=Math.min(innerWidth*.205,h*.41);if(v===3)r=innerWidth*(m?.43:.345);if(v===5)r*=.83
cards.forEach((card,i)=>{
let theta=(i-t)*Math.PI/2,x=Math.sin(theta),z=Math.cos(theta),depth=(1-z)/2
card.style.transform=`translate(-50%,-50%) translate3d(${x*r}px,${depth*h*([0,-.17,.12,0,-.19,-.12][v]||0)}px,${-depth*r*1.45}px) rotateY(${-x*[0,32,28,8,42,22][v]}deg) scale(${1-depth*(m?.68:v===3?.28:.54)})`
card.style.opacity=Math.min(1,Math.max(0,(z+.65)/.65))
card.style.pointerEvents=z<-.65?'none':'auto'
if(card.tabIndex!==(z<-.65?-1:0))card.tabIndex=z<-.65?-1:0
})
// The displayed scene is the single source of truth for number, text, photo and light.
const opacity=phaseOpacity(t)
$('.rays').style.transform='translateX('+((current-1.5)*5)+'%)'
$('#line div').style.transform='scaleX('+((current+1)/4)+')'
const fadeScene=()=>{
 $('.intro').style.opacity=opacity
 document.querySelectorAll('.memory').forEach((el,j)=>{
  el.style.transition='none';el.style.opacity=j===current?opacity:0
 })
 const detail=$('.detail svg');if(detail)detail.style.opacity=opacity
}
if(active===current){fadeScene();return}
active=current;if($("#finish").options.length&&scrollY<=rangeOfHero()+1)syncShop(active)
if(v===4){let zoom=cards[active].firstChild.cloneNode(true);zoom.querySelectorAll("defs").forEach(d=>d.remove());$(".detail").replaceChildren(zoom)}
let [name,who,title,c,bg]=items[active]
$('#caption').textContent=name+'  ·  '+(local?'Твоята снимка':who)
$('h1').textContent=local?'Твоят личен портрет.':title
if(v===2)momentAt(active);else $(".kicker").textContent="Ръчно изработени портрети"
$('.intro').style.transition='none'
$('#tint').style.transition='none'
$('#counter b').textContent='0'+(active+1);$('#tint').style.background=bg
$('#scroll').textContent= "Виж изработката　↓"
dots.forEach((d,i)=>d.setAttribute('aria-pressed',i===active))
fadeScene()
}
let lastTick=0,velocity=0
function stopFrame(){if(id)cancelAnimationFrame(id);id=0;lastTick=velocity=0}
function schedule(){
 const visible=heroVisible()
 home.classList.toggle('motion-paused',!visible||reduced.matches)
 if(!visible){stopFrame();t=reduced.matches?Math.round(dest):dest;return}
 if(reduced.matches){stopFrame();t=Math.round(dest);render();return}
 if(!id)id=requestAnimationFrame(frame)
}
function frame(now){
 id=0
 if(!heroVisible()){schedule();return}
 const dt=lastTick?Math.min(.05,(now-lastTick)/1000):1/60
 lastTick=now
 // One critically damped clock; direction changes cannot overshoot the requested destination.
 const gap=t-dest,rate=15,decay=Math.exp(-rate*dt)
 if(gap*velocity>0)velocity=0
 const slope=velocity+rate*gap,next=dest+(gap+slope*dt)*decay
 velocity=(velocity-rate*slope*dt)*decay
 t=(gap*(next-dest)<=0)?dest:next
 if(reduced.matches||Math.abs(t-dest)<.0005&&Math.abs(velocity)<.01){
  t=reduced.matches?Math.round(dest):dest
  velocity=lastTick=0
 }else id=requestAnimationFrame(frame)
 render()
}
function cancelSettle(){if(settleTimer)clearTimeout(settleTimer);settleTimer=0}
function settleAt(value){
 cancelSettle()
 if(value>0&&value<3&&Math.abs(value-Math.round(value))>.003){
  settleTimer=setTimeout(()=>{
   settleTimer=0
   if(heroVisible()&&Math.abs(dest-value)<.003)go(Math.round(value))
  },180)
 }
}
function update(event){
 const range=rangeOfHero(),next=Math.max(0,Math.min(3,3*scrollY/range))
 if(!heroVisible()){cancelSettle();lastScroll=scrollY;lastRange=range;dest=next;schedule();return}
 if(event?.type==='resize'){
  // A browser toolbar or rotation must not select a different portrait.
  if(Math.abs(range-lastRange)>1&&Math.abs(scrollY-lastScroll)<2&&scrollY<=Math.max(range,lastRange)){
   lastRange=range
   scrollTo({top:Math.max(0,Math.min(3,dest))*range/3,behavior:'instant'})
   lastScroll=scrollY;schedule();return
  }
  lastRange=range
 }
 lastScroll=scrollY
 if(event?.type==='scroll'&&Math.abs(dest-next)<.003){
  // Ignore tiny scroll noise without cancelling the existing settle.
  if(!settleTimer)settleAt(dest)
  schedule();return
 }
 dest=next;settleAt(next);schedule()
}
function go(n){
 cancelSettle()
 const target=mod4(Math.round(n)),range=rangeOfHero()
 t+=4*Math.round((target-t)/4)
 velocity=lastTick=0
 dest=target
 scrollTo({top:target*range/3,behavior:'instant'})
 lastRange=range;lastScroll=scrollY
 schedule()
}
$('#prev').onclick=()=>go(Math.round(dest)-1)
$('#next').onclick=()=>go(Math.round(dest)+1)
addEventListener('scroll',update,{passive:true});addEventListener('resize',update)
document.addEventListener('visibilitychange',()=>{cancelSettle();update()})
reduced.addEventListener('change',()=>{cancelSettle();update()})
function controlBlocked(target){return !!target?.closest?.('input,textarea,select,summary,[contenteditable=true],a,dialog,button:not(.item):not(.arrow):not(#swatches button)')}
function insideHero(){return heroVisible()&&scrollY<=rangeOfHero()+1&&!document.querySelector('dialog[open]')}
addEventListener('keydown',e=>{
 if(e.defaultPrevented||!insideHero()||controlBlocked(e.target)||e.target!==document.body&&!home.contains(e.target))return
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();go(Math.round(dest)+(e.key==='ArrowRight'?1:-1))}
})
home.querySelectorAll('.section-menu a').forEach(link=>link.addEventListener('click',()=>{link.closest('details').open=false}))
let gesture=null,suppressClickUntil=0
heroArticle.addEventListener('touchstart',e=>{
 const touch=e.touches[0]
 gesture=e.touches.length===1&&insideHero()&&!controlBlocked(e.target)?{id:touch.identifier,x:touch.clientX,y:touch.clientY}:null
},{passive:true})
heroArticle.addEventListener('touchcancel',()=>{gesture=null},{passive:true})
heroArticle.addEventListener('touchend',e=>{
 const start=gesture;gesture=null
 if(!start||!insideHero())return
 const touch=Array.from(e.changedTouches).find(x=>x.identifier===start.id)
 if(!touch)return
 const dx=start.x-touch.clientX,dy=start.y-touch.clientY
 if(Math.abs(dx)>Math.max(48,1.35*Math.abs(dy))){suppressClickUntil=performance.now()+350;go(Math.round(dest)+Math.sign(dx))}
},{passive:true})
heroArticle.addEventListener('click',e=>{if(performance.now()<suppressClickUntil&&e.target.closest('.item')){e.preventDefault();e.stopImmediatePropagation()}},true)
function info(i){let d=$('dialog');d.querySelector('h2').textContent=[items[active][0],'Изработка','Стара снимка'][i];d.querySelector('p').textContent=['Избери снимка, за да я видиш в четирите покрития. Прегледът е локален и използва централно изрязване. Презареди страницата, за да върнеш примерните портрети.','Релефната рамка се отлива в калъп. Портретът се отпечатва с UV мастило върху вътрешния овал. Прозрачната смола покрива само снимката.','Снимай оригинала на дневна светлина без светкавица. Дръж телефона успоредно на снимката и остави краищата в кадъра. Тук можеш да прегледаш кадрирането преди ретуш.'][i];d.showModal()}
document.querySelectorAll('[data-info]').forEach(b=>b.onclick=()=>info(+b.dataset.info))
$('input').onchange=e=>{let f=e.target.files[0];if(!f)return;let chosen=$("#finish").value;let u=URL.createObjectURL(f);document.querySelectorAll('.personal').forEach(el=>el.setAttribute('href',u));local=true;document.body.dataset.photo=u;active=-1;render();syncShop(+chosen)}
update()
picker.onchange=()=>design(picker.selectedIndex+1)
design([1,2,3,4,5].includes(+location.search.slice(3))?+location.search.slice(3):2)
function album(){
 const page=$('.print')
 for(let i=0;i<4;i++){
 const layer=document.createElement('div')
 layer.className='memory'
 layer.style.setProperty('--x',i%2?'-75%':'-25%')
 layer.style.setProperty('--y',i>1?'-75%':'-25%')
 layer.innerHTML='<img alt="" src="archive-prints-optimized.webp">'
 page.append(layer)
 }
 page.append($('.intro'))
 $('.intro').setAttribute('aria-live','polite')
}
function momentAt(i){
 const [label,line,desc]=[
 ['Първото ни лято на море','Още чувам смеха ти.','Родители прегръщат засмяното си момче на брега'],
 ['Златна сватба','Още танцувам с теб.','Младоженци танцуват пред църквата'],
 ['Любимата ни разходка','Още веднъж, нали?','Малиноа тича през поляната с пръчка в уста'],
 ['Първата ни целувка','Дано не спира да вали.','Двама влюбени се целуват под чадър']
 ][i]
 document.querySelectorAll('.memory').forEach((el,j)=>{
 el.classList.toggle('on',j===i)
 if(local){el.classList.add('mine');el.firstChild.src=document.body.dataset.photo}
 el.firstChild.alt=i===j?desc:''
 })
 $('.kicker').textContent=local?'Твоята снимка в рамка':label
 $('h1').textContent=local?items[i][0]:line
}
const lines=['За всички наши лета.','Бих избрал теб отново.','За най-верния ми приятел.','Помниш ли онзи дъжд?']
const finishes=$('#finish'),note=$('textarea'),jump=q=>$(q).scrollIntoView()
items.forEach(([name,who],i)=>{
 finishes.add(new Option(name,i))
 const pos=(i%2*100)+'% '+(i>1?100:0)+'%'
 $('#products').insertAdjacentHTML('beforeend','<button><span style="background-position:'+pos+'"></span><strong>'+name+'</strong>'+who+'　↗</button>')
 $('#products').lastChild.onclick=()=>choose(i)
 $('#quotes').insertAdjacentHTML('beforeend','<button style="background-position:'+pos+'">'+lines[i]+'</button>')
 $('#quotes').lastChild.onclick=()=>{note.value=lines[i];choose(i)}
})
const lifeNotes=[
 'Обичах те още тогава.',
 'Първата ни прегръдка.',
 'С теб летях, татко!',
 'Пет свещички и една мечта.',
 'Първият звънец.',
 'Успяхме, мамо!',
 'Татко, пусни ме вече!',
 'Честит рожден ден, бабо!'
]
lifeNotes.forEach((text,i)=>{
 const card=document.createElement('button')
 const pos=[.6,50,99.4]
 card.type='button'
 card.textContent=text
 card.style.backgroundPosition='center, '+pos[i%3]+'% '+pos[Math.floor(i/3)]+'%'
 card.onclick=()=>{note.value=text;choose(+finishes.value)}
 $('#quotes').append(card)
})
function syncShop(i){
 finishes.value=i
 const fan=$('#preview')
 if(!fan.childElementCount){
  items.forEach(([name],index)=>{
   const button=document.createElement('button')
   button.type='button'
   button.setAttribute('aria-label',name)
   button.title=name
   const svg=cards[index].firstChild.cloneNode(true)
   svg.querySelector('defs').remove()
   button.append(svg)
   button.onclick=()=>syncShop(index)
   fan.append(button)
  })
 }
 Array.from(fan.children).forEach((button,index)=>{
  button.setAttribute('aria-pressed',index===i)
 })
 $('#reset').hidden=!local
 $('#sample em').textContent=note.value
}
function choose(i){syncShop(i);jump('#order')}
function layout(){
 $('#headline').textContent=['','Кого искаш да запазиш близо?','Четири рамки за семейния албум.','Избери своята рамка.','Цветът променя портрета.','Подарък за двама. Спомен за цял живот.'][v]
 const order=['','range gift past craft','past range gift craft','range craft past gift','craft range past gift','gift range past craft'][v].split(' ')
 order.forEach(q=>$('#shop').insertBefore($('#'+q),$('#order')))
}
picker.addEventListener('change',layout)
layout();syncShop(Math.max(active,0))
$('#scroll').onclick=()=>jump('#layers')
$('#caption').onclick=()=>choose(active)
$('header .cta').onclick=()=>syncShop(active)
finishes.onchange=()=>syncShop(+finishes.value)
note.oninput=()=>$('#sample em').textContent=note.value
$('#restore').onclick=()=>$('#prep').selectedIndex=1
$('input').addEventListener('change',()=>syncShop(+finishes.value))
$('#reset').onclick=()=>{
 URL.revokeObjectURL(document.body.dataset.photo);local=false;$('input').value=''
 document.querySelectorAll('.personal').forEach(el=>el.removeAttribute('href'))
 design(v);syncShop(+finishes.value)
}
$('form').onsubmit=e=>{
 e.preventDefault()
 let d=$('dialog'),msg=['MEMORIAL — Запитване',items[+finishes.value][0],$('#size').value,$('#prep').value,note.value,'Моля за цена, точни размери и срок.'].filter(Boolean).join('\n')
 d.innerHTML='<h2>Твоето запитване</h2><p style="white-space:pre-line;overflow-wrap:anywhere"></p>Това е чернова. Нищо не е изпратено. Приложи снимката отделно при изпращане.<br><a class="cta" download="Memorial.txt">Запази текста ↓</a> <button>Назад</button>'
 d.querySelector('p').textContent=msg;d.querySelector('a').href='data:text/plain;charset=utf-8,'+encodeURIComponent(msg)
 d.querySelector('button').onclick=()=>d.close();d.showModal()
}

const archive=$('#past'),scene=$('.archiveScene')
const beats=[...scene.querySelectorAll('small,h2,p,a')]
const clampArchive=x=>Math.max(0,Math.min(1,x))
let placePrints,archiveState=""
function revealArchive(){
 if(document.hidden)return
 const box=archive.getBoundingClientRect(),y=box.top
 const edge=box.bottom<0?"past":box.top>innerHeight?"before":"visible"
 const state=edge+":"+v+":"+reduced.matches
 if(edge!=="visible"&&archiveState===state)return
 archiveState=state
 const still=reduced.matches||v!==2
 const distance=scene.parentElement.offsetHeight-scene.offsetHeight
 const travel=still||distance<=0?1:clampArchive((innerHeight*.44-y)/(distance*.92+innerHeight*.44))
 placePrints?.(travel)
 beats.forEach((el,i)=>{
  const t=still?1:clampArchive((innerHeight*.73-y-i*innerHeight*.115)/(innerHeight*.33))
  el.style.opacity=t
  el.style.transform='translateY('+32*(1-t)+'px)'
  if(el.id==='restore')el.style.pointerEvents=t<.1?'none':''
 })
}
let paintPending=false
function queueArchive(){
 if(document.hidden||paintPending)return
 paintPending=true
 requestAnimationFrame(()=>{paintPending=false;revealArchive()})
}
addEventListener('scroll',queueArchive,{passive:true})
addEventListener('resize',queueArchive)
picker.addEventListener('change',queueArchive)
reduced.addEventListener('change',queueArchive)
 document.addEventListener('visibilitychange',()=>{archiveState='';queueArchive()})
document.fonts.ready.then(queueArchive)
revealArchive()

;(()=>{
 const group=document.querySelector('#past .album')
 const labels=['Пред църквата','Целувка под дъжда','Куче в полето','Заедно през годините','Влюбени','Сватбеният ден','Семейство на морето']
 const moments=['В очакване на бебето','Първата целувка на мама','Татко ме хвърля във въздуха','Петият рожден ден','Първият учебен ден','Дипломирането','Първото колело','Рожденият ден на баба','Три поколения заедно']
 moments.forEach((name,n)=>{
  const photo=document.createElement('i')
  photo.className='life'
  photo.style.backgroundPosition=[0.6,50,99.4][n%3]+'% '+[0.6,50,99.4][Math.floor(n/3)]+'%'
  group.append(photo)
  labels.push(name)
 })
 const order=[1,0,5,7,8,9,10,13,11,2,12,4,6,14,3,15]
 order.forEach((index,pos)=>{
  const photo=group.children[index],x=pos%4,y=Math.floor(pos/4)
  photo.style.left=(x*25-1.5)+'%'
  photo.style.top=(y*25-1.5)+'%'
  photo.style.rotate=[-7,4,-3,6,4,-5,6,-3,-5,6,-4,5,5,-4,6,-5][pos]+'deg'
  photo.style.transformOrigin=(x*33)+'% '+(y*33)+'%'
 })
 let current
 function show(photo){
  current?.classList.remove('inFront')
  current=photo
  current?.classList.add('inFront')
 }
 Array.from(group.children).forEach((photo,i)=>{
  photo.tabIndex=0
  photo.setAttribute('role','button')
  photo.setAttribute('aria-label',labels[i])
  photo.onpointermove=e=>{if(e.pointerType==='mouse'&&current!==photo)show(photo)}
  photo.onpointerleave=e=>{if(e.pointerType==='mouse'&&current===photo)show(null)}
  photo.onclick=e=>{if(e.pointerType!=='mouse')show(current===photo?null:photo)}
  photo.onfocus=()=>{if(photo.matches(':focus-visible'))show(photo)}
  photo.onblur=()=>{if(current===photo)show(null)}
  photo.onkeydown=e=>{
   if(e.key==='Escape')show(null)
   if(e.key==='Enter'||e.key===' '){e.preventDefault();show(current===photo?null:photo)}
  }
 })
 const prints=order.map(index=>group.children[index])
 archiveState=""
  placePrints=progress=>{
  prints.forEach((photo,i)=>{
   const t=clampArchive(progress*prints.length-i)
   if(photo.lastProgress===t)return
   photo.lastProgress=t
   if(t<1&&current===photo)show(null)
   photo.inert=t<1
   photo.classList.toggle('landing',t>0&&t<1)
   photo.style.opacity=Math.min(1,t*3)
   const k=(1-t)**2
   photo.style.setProperty('--drop',4+k*38+'px')
   photo.style.transform=t===1?'':`perspective(850px) translate3d(${(i%2?40:-40)*k}%,${-62*k}%,${165*k}px) rotateX(${-39*k}deg) rotateZ(${(i%2?21:-21)*k}deg)`
  })
 }
 revealArchive()
 document.addEventListener('pointerdown',e=>{if(current&&!group.contains(e.target))show(null)})
})()
