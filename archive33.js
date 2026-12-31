const picker=document.querySelector('select')
let v=0
function design(n){
 v=n;picker.selectedIndex=n-1;document.body.className='v'+n+([1,3,5].includes(n)?' dark':'')
 if(location.search!=='?v='+n)history.replaceState(null,'','?v='+n+location.hash)
 const set=document.querySelector('#set')
 if(n!==2)document.querySelector("article").append(document.querySelector(".intro"))
 if(n!==2||!set.querySelector(".print"))set.innerHTML=['','<div class="stars"></div>','<div class="print"></div>','<div class="arch"></div>'.repeat(3),'<div class="detail"></div>','<div class="podium"></div>'][n]
 if(n===1)for(let i=0;i<(mobile.matches?36:78);i++)set.firstChild.insertAdjacentHTML('beforeend','<i style="left:'+Math.random()*100+'%;top:'+Math.random()*100+'%;animation-delay:-'+Math.random()*6+'s"></i>')
 if(n===4)set.firstChild.append(cards[(Math.round(t)+4)%4].firstChild.cloneNode(true))
 if(n===2)album()
 active=-1;render()
}
const $=q=>document.querySelector(q), stage=$('#stage'), reduced=matchMedia('(prefers-reduced-motion: reduce)'),mobile=matchMedia('(max-width:760px)')
const home=$('#home'),hero=home.querySelector('article'),rays=$('.rays'),progressLine=$('#line div')
// Cache layout before inserting the carousel. ResizeObserver refreshes it after layout.
let heroWidth=innerWidth,heroHeight=hero.offsetHeight||innerHeight
let homeTravel=Math.max(0,home.offsetHeight-heroHeight),homeRange=homeTravel*5/6
let titleMotion,homeY=scrollY
const items=[
['Перлено бяло','Семейство','Една снимка. Цял живот.','#fff9ec','#fff7e2',123,17,391,491,116,150],
['Сатенено злато','Годишнина','Любовта през годините.','#d49a4e','#f2bf75',743,15,398,498,116,150],
['Черен гланц','Любимец','Верният поглед у дома.','#171618','#a6b69b',113,641,407,507,116,148],
['Сребристо','За двама','Началото на вашето „ние“.','#b2b4b6','#b1c6df',738,642,402,504,115,148]]

let memories=[],cards=[],dots=[],active=-1,t=0,dest=0,id=0
items.forEach(([finish,who,title,color,bg,x,y,w,h,rx,ry],i)=>{
let card=stage.children[i]||document.createElement('button');card.className='item';card.setAttribute('aria-label',finish+' · '+who)
if(!card.firstChild){
 card.innerHTML=portraitArt(i)
 // The rear portrait starts fully occluded. Let visible frames decode first.
 if(i===2&&!homeY)for(const img of card.querySelectorAll('image[href]')){
  img.dataset.pending=img.getAttribute('href')
  img.removeAttribute('href')
 }
}
card.rim=card.querySelector(".rim")
card.onclick=()=>i===active?(portraitForms.select(0),choose(i)):go(i);if(!card.parentNode)stage.append(card);cards.push(card)
const d=document.createElement('button');d.innerHTML='<i style="--c:'+color+'"></i>';d.setAttribute('aria-label',finish);d.title=finish;d.onclick=()=>go(i);$('#swatches').append(d);dots.push(d)
})
let rearReady=!!homeY
function prepareRear(){
 if(rearReady)return
 rearReady=true
 for(const img of cards[2].querySelectorAll('image[data-pending]')){
  img.setAttribute('href',img.dataset.pending)
  delete img.dataset.pending
 }
}
if(!homeY){
 const warm=()=>{if(window.requestIdleCallback)requestIdleCallback(prepareRear,{timeout:500});else prepareRear()}
 if(document.readyState==='complete')warm()
 else addEventListener('load',warm,{once:true})
}
function render(){
if(t&&!rearReady)prepareRear()
let current=(Math.round(t)+4)%4,m=mobile.matches,r=Math.min(heroWidth*(m?.49:.32),heroHeight*(m?.31:.62))
if(!m&&[2,4].includes(v))r=Math.min(heroWidth*.205,heroHeight*.41);if(v===3)r=heroWidth*(m?.43:.345);if(v===5)r*=.83
cards.forEach((card,i)=>{
let theta=(i-t)*Math.PI/2,x=Math.sin(theta),z=Math.cos(theta),depth=(1-z)/2
if(v===2&&memories[i]){
 // Blend just the neighbouring photos on the same timeline as the rotation.
 const delta=Math.abs(i-t)%4
 const blend=Math.max(0,Math.min(1,(.68-Math.min(delta,4-delta))/.36))
 const opacity=blend*blend*(3-2*blend)
 if(memories[i].alpha!==opacity){
  memories[i].alpha=opacity
  memories[i].style.opacity=opacity
 }
}
if(z<-.65&&card.style.opacity==='0')return
card.style.transform=`translate(-50%,-50%) translate3d(${x*r}px,${depth*heroHeight*([0,-.17,.12,0,-.19,-.12][v]||0)}px,${-depth*r*1.45}px) rotateY(${-x*[0,32,28,8,42,22][v]}deg) scale(${1-depth*(m?.68:v===3?.28:.54)})`
const rimStep=m?2:1, rimX=rimStep*Math.round(20/rimStep*Math.tan(x*[0,32,28,8,42,22][v]*Math.PI/180))
if(card.rimX!==rimX){
 card.rimX=rimX
 card.rim.setAttribute('x',rimX)
}
const opacity=Math.min(1,Math.max(0,(z+.65)/.65))
if(card.alpha!==opacity){
 card.style.opacity=opacity
 if(!opacity||!card.alpha){
  card.style.pointerEvents=opacity?'auto':'none'
  card.tabIndex=opacity?0:-1
 }
 card.alpha=opacity
}
})
rays.style.transform='translateX('+((Math.max(0,Math.min(3,t))-1.5)*5)+'%)'
progressLine.style.transform='scaleX('+((Math.max(0,Math.min(3,t))+1)/4)+')'
if(active===current)return
active=current
if(homeY<=homeTravel&&$('#finish').options.length)suggestFinish()
if(v===4){let zoom=cards[active].firstChild.cloneNode(true);zoom.querySelectorAll("defs").forEach(d=>d.remove());$(".detail").replaceChildren(zoom)}
let [name,who,title,c,bg]=items[active]
$('#caption').textContent=name+'  ·  '+who
if(v!==2)$('h1').textContent=title
if(v===2)momentAt(active);else $(".kicker").textContent="Ръчно изработени портрети"
titleMotion?.cancel?.()
if(!reduced.matches)titleMotion=$('h1').animate([{opacity:0,translate:'0 9px'},{opacity:1,translate:'0 0'}],{duration:190})
$('#counter b').textContent='0'+(active+1);$('#tint').style.background=bg
$('#scroll').textContent= "Виж изработката　↓"
dots.forEach((d,i)=>d.setAttribute('aria-pressed',i===active))
}
let lastTick=0,velocity=0
function frame(now){
 id=0
 const dt=lastTick?Math.min(.05,(now-lastTick)/1000):1/60
 lastTick=now
 // Critically damped motion keeps velocity across direction changes.
 const gap=t-dest, rate=25, decay=Math.exp(-rate*dt)
 const slope=velocity+rate*gap
 t=dest+(gap+slope*dt)*decay
 velocity=(velocity-rate*slope*dt)*decay
 if(reduced.matches||Math.abs(t-dest)<.001&&Math.abs(velocity)<.025){
  t=reduced.matches?Math.round(dest):dest
  velocity=lastTick=0
 }else id=requestAnimationFrame(frame)
 render()
}
function portraitPosition(y,range){
 const position=Math.max(0,Math.min(3,3*y/range))
 const index=Math.floor(position)
 const phase=Math.min(1,Math.max(0,(position-index-.14)/.72))
 return index+phase*phase*(3-2*phase)
}
// Scroll moves the timeline but the timeline never scrolls the page.
function update(event){
 if(reduced.matches||!homeRange)return
 homeY=scrollY
 const next=portraitPosition(homeY,homeRange)
 if(dest===next&&event?.type!=='resize')return
 dest=next
 if(!id)id=requestAnimationFrame(frame)
}
function go(n){
 const target=(n+4)%4
 t+=4*Math.round((target-t)/4)
 dest=target
 if(!reduced.matches&&homeRange)scrollTo({top:target*homeRange/3,behavior:'instant'})
 if(!id)id=requestAnimationFrame(frame)
}
$('#prev').onclick=()=>go(Math.round(dest)-1)
$('#next').onclick=()=>go(Math.round(dest)+1)
function measureHome(){
 const oldWidth=heroWidth,oldHeight=heroHeight,oldTravel=homeTravel
 heroWidth=innerWidth
 heroHeight=hero.offsetHeight||innerHeight
 homeTravel=Math.max(0,home.offsetHeight-heroHeight)
 homeRange=homeTravel*5/6
 if(oldWidth===heroWidth&&oldHeight===heroHeight&&oldTravel===homeTravel){
  if(reduced.matches)render()
  else update()
  return
 }
 if(reduced.matches)render()
 else update({type:'resize'})
}
watchScene(home,update)
const homeSize=new ResizeObserver(measureHome)
homeSize.observe(home)
homeSize.observe(hero)
reduced.addEventListener('change',measureHome)
home.addEventListener('keydown',e=>{
 if(e.target.closest('select,input,textarea')||e.altKey||e.ctrlKey||e.metaKey)return
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
  e.preventDefault()
  go(Math.round(dest)+(e.key==='ArrowRight'?1:-1))
 }
})
let sx,sy
home.addEventListener('touchstart',e=>{
 if(e.touches.length!==1||e.target.closest('header,footer,#controls')){sx=null;return}
 sx=e.touches[0].clientX;sy=e.touches[0].clientY
},{passive:true})
home.addEventListener('touchcancel',()=>{sx=null},{passive:true})
home.addEventListener('touchend',e=>{
 if(sx==null)return
 const dx=sx-e.changedTouches[0].clientX,dy=sy-e.changedTouches[0].clientY
 sx=null
 if(scrollY<=homeTravel&&Math.abs(dx)>Math.max(48,1.65*Math.abs(dy)))go(Math.round(dest)+Math.sign(dx))
},{passive:true})
function info(i){let d=$('dialog');$('h2').textContent=[items[active][0],'Изработка','Стара снимка'][i];$('p').textContent=['Снимката остава на устройството ти и се вижда само в студиото и неговите интериорни примери. Можеш да я наместиш с плъзгачите или с пръсти.','Релефната рамка се отлива в калъп. Портретът се отпечатва с UV мастило върху вътрешния овал. Прозрачната смола покрива само снимката.','Снимай оригинала на дневна светлина без светкавица. Дръж телефона успоредно на снимката и остави краищата в кадъра. Тук можеш да прегледаш кадрирането преди ретуш.'][i];d.showModal()}
document.querySelectorAll('[data-info]').forEach(b=>b.onclick=()=>info(+b.dataset.info))
if(homeY)update()
picker.onchange=()=>design(picker.selectedIndex+1)
design([1,2,3,4,5].includes(+location.search.slice(3))?+location.search.slice(3):2)
function album(){
 memories=[]
 const page=$('.print')
 for(let i=0;i<4;i++){
 const saved=page.getElementsByClassName('memory')[i]
 if(saved){memories.push(saved);continue}
 const layer=document.createElement('div')
 layer.className='memory'
 layer.style.setProperty('--x',i%2?'-75%':'-25%')
 layer.style.setProperty('--y',i>1?'-75%':'-25%')
 layer.innerHTML='<img alt="" class="albumTile" fetchpriority="low" src="compact/album-'+i+'.avif" onerror="this.className=&quot;&quot;;this.onerror=null;this.src=&quot;archive-prints.webp&quot;">'
 memories.push(layer)
 page.append(layer)
 }
 if(!page.contains($('.intro')))page.append($('.intro'))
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
 el.firstChild.alt=i===j?desc:''
 })
 $('.kicker').textContent=label
 if($('h1').textContent!==line)$('h1').textContent=line
}
const lines=['За всички наши лета.','Бих избрал теб отново.','За най-верния ми приятел.','Помниш ли онзи дъжд?']
const finishes=$('#finish'),note=$('textarea')
function jump(q){
 const target=$(q)
 if(!target)return
 target.tabIndex=-1
 target.focus({preventScroll:true})
 if(location.hash!==q)history.replaceState(null,'',location.search+q)
 target.scrollIntoView({block:'start',behavior:reduced.matches?'instant':'smooth'})
}
items.forEach(([name,who],i)=>{
 finishes.add(new Option(name,i))
 const pos=(i%2*100)+'% '+(i>1?100:0)+'%'
 $('#products').insertAdjacentHTML('beforeend','<button><span style="background-position:'+pos+'"></span><strong>'+name+'</strong>'+who+'　↗</button>')

 $('#products').lastChild.onclick=()=>{portraitForms.select(0);choose(i)}
 $('#quotes').insertAdjacentHTML('beforeend','<button style="background-position:'+pos+'">'+lines[i]+'</button>')
 $('#quotes').lastChild.onclick=()=>{note.value=lines[i];choose(i)}
})
// The square placeholders already reserve the exact frame dimensions.
function buildProducts(){
 Array.from($('#products').children).forEach((product,i)=>{
  product.firstChild.innerHTML=portraitArt(i,false)
 })
}
if(location.hash==='#range'||!window.IntersectionObserver)buildProducts()
else{
 const prepare=new IntersectionObserver(entries=>{
  if(!entries.some(entry=>entry.isIntersecting))return
  prepare.disconnect()
  buildProducts()
 },{rootMargin:'1000px'})
 prepare.observe($('#products'))
}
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
   svg.querySelector(".rim").setAttribute("x","0")
   button.append(svg)
   button.onclick=()=>syncShop(index)
   fan.append(button)
  })
 }
 Array.from(fan.children).forEach((button,index)=>{
  button.setAttribute('aria-pressed',index===i)
 })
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
$('#caption').onclick=()=>{portraitForms.select(0);choose(active)}
// Browsing the sample carousel must not reset an uploaded portrait's finish.
function suggestFinish(){
 if(!$('#sample .hasUpload')&&!document.querySelector('.shapePicker [aria-pressed=true]'))syncShop(active)
}
$('header .cta').onclick=suggestFinish
finishes.onchange=()=>syncShop(+finishes.value)
note.oninput=()=>$('#sample em').textContent=note.value
$('#restore').onclick=()=>$('#prep').selectedIndex=1
$('form').onsubmit=e=>{
 e.preventDefault()
 let d=$('dialog'),msg=['MEMORIAL — Запитване',portraitForms.description(),$('#prep').value,note.value,'Моля за цена, точни размери и срок.'].filter(Boolean).join('\n')
 d.innerHTML='<h2>Твоето запитване</h2><p style="white-space:pre-line;overflow-wrap:anywhere"></p>Това е чернова. Нищо не е изпратено. Приложи снимката отделно при изпращане.<br><a class="cta" download="Memorial.txt">Запази текста ↓</a> <button>Назад</button>'
 d.querySelector('p').textContent=msg;d.querySelector('a').href='data:text/plain;charset=utf-8,'+encodeURIComponent(msg)
 d.querySelector('button').onclick=()=>d.close();d.showModal()
}

const archive=$('#past'),scene=$('.archiveScene')
const beats=[...scene.querySelectorAll('small,h2,p,a')]
const clampArchive=x=>Math.max(0,Math.min(1,x))
let placePrints,finishPrints,archiveDistance=0
function revealArchive(){
 const y=archive.getBoundingClientRect().top
 const still=reduced.matches||v!==2
 const distance=archiveDistance
 const travel=still||distance<=0?1:clampArchive((distance*.184-y)/(distance*.713))
 placePrints?.(travel)
 finishPrints?.(still||distance<=0?1:clampArchive((-y/distance-.53)/.435))
 beats.forEach((el,i)=>{
  const t=still?1:clampArchive((.84-i*.082-y/innerHeight)/.25)
  if(el.lastBeat===t)return
  el.lastBeat=t
  el.style.opacity=t
  el.style.transform='translateY('+32*(1-t)+'px)'
  if(el.id==='restore')el.style.pointerEvents=t<.1?'none':''
 })
}
let paintPending=false
function queueArchive(){
 if(paintPending)return
 paintPending=true
 requestAnimationFrame(()=>{paintPending=false;revealArchive()})
}
function prepareAlbum(){
 watchScene(archive,queueArchive)
function measureArchive(){
 archiveDistance=scene.parentElement.offsetHeight-scene.offsetHeight
 queueArchive()
}
const archiveSize=new ResizeObserver(measureArchive)
archiveSize.observe(scene.parentElement)
archiveSize.observe(scene)
picker.addEventListener('change',measureArchive)
reduced.addEventListener('change',measureArchive)
document.fonts.ready.then(measureArchive)
measureArchive()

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
 // Each slot points at one half of a matching pair of square portraits.
 const slots=[12,3,2,14,15,1,0,4,5,6,7,8,9,10,11,13]
 Array.from(group.children).forEach((photo,index)=>{
  const slot=slots[index],pair=Math.floor(slot/2)
  const source=prefix=>pair===7?'couples-hd.webp':previewDirectory+prefix+'-'+pair+'.webp'
  const side=slot%2?'right':'left'
  photo.dataset.memory=source('memory')
  photo.style.backgroundPosition=side+' center'
  photo.style.backgroundSize='200% 100%'
  const color=document.createElement('span')
  color.className='restoredPrint'
  const img=document.createElement('img')
  img.alt=''
  img.draggable=false
  img.dataset.restored=source('restored')
  img.decoding='async'
  if(slot%2)img.style.left='-100%'
  color.append(img)
  photo.append(color)
 })
 finishPrints=createPrintFinish(group)
 // Defer both layers and the three cloned final prints until the archive approaches.
 const loadAlbum=()=>{
  for(const node of archive.querySelectorAll('[data-memory]'))node.style.backgroundImage='url('+node.dataset.memory+')'
  for(const img of archive.querySelectorAll('img[data-restored]'))img.src=img.dataset.restored
 }
 if(location.hash==='#past'||!window.IntersectionObserver)loadAlbum()
 else{
  const preload=new IntersectionObserver(entries=>{
   if(entries.some(entry=>entry.isIntersecting)){
    preload.disconnect()
    loadAlbum()
   }
  },{rootMargin:'1800px 0px'})
  preload.observe(archive)
 }
 placePrints=progress=>{
  prints.forEach((photo,i)=>{
   const t=clampArchive((progress*4.62-Math.floor(i/4)-(i%4)*.15)/1.1)
   if(photo.lastProgress===t)return
   photo.lastProgress=t
   if(t<1&&current===photo)show(null)
   if(photo.inert!==(t<1))photo.inert=t<1
   photo.classList.toggle('landing',t>0&&t<1)
   const color=photo.lastElementChild
   const k=1-t*t*(3-2*t)
   color.style.opacity=Math.min(1,t*5)
   color.style.transform=t===1?'none':`translate3d(${(i%2?7:-7)*k}%,${-k*(135+Math.floor(i/4)*96)}%,0) rotate(${(i%2?9:-9)*k}deg)`

  })
 }
 revealArchive()
 document.addEventListener('pointerdown',e=>{if(current&&!group.contains(e.target))show(null)})
}
// The initial placeholder reserves the exact footprint of the finished album.
if(v!==2||reduced.matches||location.hash||!window.IntersectionObserver){
 prepareAlbum()
}else{
 const warmAlbum=new IntersectionObserver(entries=>{
  if(entries.some(entry=>entry.isIntersecting))mountAlbum()
 },{rootMargin:'1800px 0px'})
 function mountAlbum(){
  if(finishPrints)return
  warmAlbum.disconnect()
  picker.removeEventListener('change',mountAlbum)
  reduced.removeEventListener('change',mountAlbum)
  prepareAlbum()
 }
 warmAlbum.observe(archive)
 picker.addEventListener('change',mountAlbum)
 reduced.addEventListener('change',mountAlbum)
}
