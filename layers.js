(()=>{
 function prepareLayers(){
const root=document.querySelector('#layers'),scene=root.firstElementChild
const stage=root.querySelector('.assembly'),stone=stage.querySelector('.stone'),ink=stage.querySelector('.ink'),resin=stage.querySelector('.resin')
stone.innerHTML='<svg viewBox="0 0 400 500">'+castingFace(0)+'</svg>'
const sides=Array.from({length:matchMedia("(max-width:760px)").matches?12:20},(_,i)=>{
 const edge=document.createElement('div')
 edge.className='edge'
 edge.innerHTML='<svg viewBox="0 0 400 500"><use href="#casting" fill="url(#stoneSide)"/></svg>'
 stage.prepend(edge)
 return edge
})
// Workshop sequence
const dedication='Това е хендмейд продукт, изработен специално за вас и за вашите спомени, които ще останат завинаги.'
const back=document.createElement('div')
back.style.transform='translateZ(-13px) rotateY(180deg)'
back.style.backfaceVisibility='hidden'
back.innerHTML=`<svg viewBox="0 0 400 500">
<defs><linearGradient id="ivoryBack" x2="1" y2="1"><stop stop-color="#c5a17a"/><stop offset=".35" stop-color="#fff8e9"/><stop offset=".78" stop-color="#ebd5b6"/><stop offset="1" stop-color="#ac825b"/></linearGradient></defs>
<rect width="400" height="500" clip-path="url(#castingMask)" fill="url(#ivoryBack)"/>
<g fill="none" stroke="#a57a48"><ellipse cx="200" cy="250" rx="145" ry="187"/><ellipse cx="200" cy="250" rx="140" ry="182" stroke-width=".6"/><path d="M142 157h49l9-5 9 5h49M142 375h49l9 5 9-5h49"/></g>
<g text-anchor="middle" fill="#432b1a" font-family="Book,serif" font-size="24">
<text x="200" y="133" font-size="17" letter-spacing="3">MEMORIAL</text>
<text x="200" y="195">Това е хендмейд</text>
<text x="200" y="223">продукт, изработен</text>
<text x="200" y="251">специално за вас</text>
<text x="200" y="279">и за вашите спомени,</text>
<text x="200" y="307">които ще останат</text>
<text x="200" y="345" font-size="32" fill="#86501f">завинаги.</text></g></svg>`
stage.append(back)
const seal=document.createElement("img")
seal.src="wax.svg?infinity"
seal.alt="Handmade for you"
seal.style.cssText="position:absolute;width:37%;right:1%;bottom:1%;transform:rotate(9deg);filter:drop-shadow(1px 2px 1px #33000088) drop-shadow(3px 6px 5px #21060077)"
back.append(seal)
const processSteps=[
 ['Леене','Отливаме рамката','Запълваме целия калъп с бяла смес за технически камък. Виждаш гърба на отливката. След втвърдяване обръщаме рамката и подготвяме гладкия овал за печат.'],
 ['UV печат','Печатаме портрета','Подбираме изрязването според лицата на снимката. При стар портрет обсъждаме с теб кои следи от времето да запазим. Печатаме директно в овала и втвърдяваме мастилото с UV светлина.'],
 ['Заливане','Заливаме само овала','Върху отпечатания портрет наливаме прозрачна епоксидна смола. Следим как стига до вътрешния кант, за да останат перлите открити. Оставяме слоя да се втвърди напълно преди полиране.'],
 ['Завършек','Последният блясък','Полираме на ръка и оглеждаме портрета под различни ъгли за неравности. Така един миг от семейния албум се превръща в подарък, който можеш да предадеш на следващото поколение.']
]
const info=document.querySelector('#handwork')
processSteps.forEach(([label,title,body],i)=>{
 const heading=document.createElement('h3'),paragraph=document.createElement('p')
 heading.textContent='0'+(i+1)+'　'+title
 paragraph.textContent=body
 info.querySelector('div').append(heading,paragraph)
})
root.querySelector('.timeNote').onclick=()=>{info.showModal();info.scrollTop=0}
const lightPortrait=portraitLighting(scene,back)
let exploded=true
const film=document.createElement('div')
film.className='castFilm'
film.setAttribute('aria-hidden','true')
scene.prepend(film)
const shots=processSteps.map((_,i)=>{
 const frame=document.createElement('div')
 if(i)frame.style.backgroundPosition=(i%2*100)+'% '+(i>1?100:0)+'%'
 film.append(frame)
 return frame
})
const toggle=document.createElement('button')
const text=root.querySelector('.layerText'),heading=text.querySelector('h2'),description=text.querySelector('p'),label=text.querySelector('small')
text.append(toggle)
toggle.className='switchCast'
toggle.onclick=()=>{
 // Keep both views at the same chapter without a forced scroll.
 exploded=!exploded
 scene.classList.toggle('making',!exploded)
 last=-1
 invalidate()
}
const pages=[
 ['Основата','Технически камък','Цветята, перлите и овалът излизат от един калъп. Изчакваме камъкът да се втвърди, после проверяваме всеки орнамент и подготвяме гладката повърхност за печат.'],
 ['Изображението','Директен UV печат','Тук отделяме образа, за да видиш точното му място. В готовия портрет мастилото ляга направо върху камъка. UV светлината го втвърдява, без да е нужна хартиена снимка под смолата.'],
 ['Покритието','Епоксидна смола','Прозрачният овал показва къде наливаме смолата. Тя следва контура на отпечатаната снимка и се втвърдява на място. Ръчно полираме този слой, за да получим равномерен гланц.'],
 ['Резултатът','Готовият портрет','Накланяме рамката към светлината. По овала търсим плавен отблясък, а по перлите — отделни светли точки. Така завършваме твоя подарък за поколенията.']
]
const cuts=[0,.24,.48,.77,1],stops=[0,.36,.71,1],buttons=pages.map(([label],i)=>{
 const b=document.createElement('button')
 b.textContent='0'+(i+1)+'　'+label
 b.onclick=()=>{
  const box=root.getBoundingClientRect()
  scrollTo({top:box.top+scrollY+stops[i]*layerTravel(box.height,scene.offsetHeight),behavior:reduced.matches?'instant':'smooth'})
 }
 root.querySelector('.layerSteps').append(b)
 return b
})
// Leave 14% of the pinned distance for the completed reverse, including
// the last frames of easing and the extra space when mobile chrome hides.
function layerTravel(height,pinned){return Math.max(1,(height-pinned)*.86)}
const ease=x=>{x=Math.max(0,Math.min(x,1));return x*x*(3-2*x)}
let last=-1,queued=false,showingBack=false
let metrics,previous=-1,tick=0
function invalidate(){metrics=null;previous=-1;queue()}
const resize=new ResizeObserver(invalidate)
for(const node of [scene,stage,stage.parentElement])resize.observe(node)
addEventListener('resize',queue)
reduced.addEventListener('change',invalidate)
function renderLayers(now=performance.now()){
 queued=false
 const box=root.getBoundingClientRect()
 if(box.bottom<0||box.top>innerHeight+180){previous=-1;return}
 // Measure only on entry or a layout change. Keep 100svh stable when mobile
 // browser bars animate and trigger a series of window resize events.
 if(!metrics)metrics={pinned:scene.offsetHeight,w:stage.offsetWidth,height:stage.parentElement.clientHeight}
 if(exploded&&!metrics.w){metrics=null;return}
 const travel=layerTravel(box.height,metrics.pinned)
 const target=Math.max(0,Math.min(1,-box.top/travel))
 let p=target
 if(!reduced.matches&&previous>=0&&box.top<=0&&box.bottom>innerHeight){
  const dt=Math.max(1,Math.min(40,now-tick))
  const catchUp=ease((-box.top-travel)/(travel*.065))
  const lag=(previous-target)*Math.exp(-dt/48)*(1-catchUp)
  if(Math.abs(lag)>.00025){p+=lag;queue()}
 }
 tick=now
 const index=p<cuts[1]?0:p<cuts[2]?1:p<cuts[3]?2:3
 if(reduced.matches)p=stops[index]
 if(previous===p&&last===index)return
 previous=p
 const ramp=(a,b)=>ease((p-a)/(b-a)),turn=ramp(.79,.97)
 const reverse=exploded&&turn>=.5
 if(last!==index||reverse!==showingBack){
  const list=exploded?pages:processSteps
  if(last===-1){
   toggle.textContent=exploded?"Виж изработката　↗":"Виж слоевете　↗"
   buttons.forEach((b,j)=>b.textContent='0'+(j+1)+'　'+list[j][0])
  }
  label.textContent=exploded?"Анатомия на портрета":"Изработка　 /　 0"+(index+1)+" от 04"
  heading.textContent=reverse?"Специално за вас":list[index][1]
  description.textContent=reverse?dedication:list[index][2]
  if(index!==last)buttons.forEach((b,j)=>b.setAttribute('aria-current',j===index))
  showingBack=reverse
  last=index
 }
 scene.style.setProperty('--progress',p)
 if(!exploded){
  // Only the two shots meeting at the current cut can be visible.
  shots.forEach((shot,i)=>{
   const start=cuts[i],end=cuts[i+1]
   const visible=reduced.matches?index===i:p>=start-.045&&p<=end+.045
   if(shot.hidden===visible)shot.hidden=!visible
   if(!visible)return
   const f=ease((p-start+.04)/(end-start+.08))
   shot.style.opacity=reduced.matches||i===0?1:ramp(start-.045,start+.045)
   shot.style.transform=reduced.matches?'none':i===3?'scale('+(1.14-.14*f)+')':'scale('+(1.07+.15*f)+') rotate('+((f-.5)*(i===1?-4:5))+'deg)'
  })
  return
 }
 const w=metrics.w
 if(stage.dataset.width!=w){
  stage.dataset.width=w
  sides.forEach((e,i)=>e.style.transform='translateZ('+(-w*.05*(i+1)/sides.length)+'px)')
  back.style.transform='translateZ('+(-w*.05-.4)+'px) rotateY(180deg)'
 }
 const open=1-ramp(cuts[2],.66),spread=(.98+.02*ramp(0,.27))*open
 const finalScale=Math.min(1.48,metrics.height*.89/(1.25*w))
 const reveal=ramp(.865,.975)
 const yaw=48+4*ramp(0,.36)-52*(1-open)-180*turn
 lightPortrait(yaw,0,p,reduced.matches)
 stage.style.transform='translate(-50%,-50%) translateX('+(-.49*spread*w)+'px) rotateX('+(-7+13*ramp(0,.45)-6*(1-open))+'deg) rotateY('+yaw+'deg) scale('+((1+.13*ramp(.1,.33)-.13*ramp(.33,.51)+.17*ramp(.55,.73)-.17*ramp(.81,1))*(1-reveal)+finalScale*reveal)+')'
 ink.style.transform='translateZ('+(1+w*.75*spread)+'px)'
 resin.style.transform='translateZ('+(2+w*1.41*spread)+'px)'
 const fill=ramp(.66,.77)
 resin.style.opacity=1-ramp(.60,.66)+fill
 resin.style.clipPath='circle('+(p<.66?85:fill*80)+'% at 50% 49%)'
 resin.style.setProperty('--beam',(55+125*p-85*ramp(.68,1))+'%')
}
function queue(){if(!queued){queued=true;requestAnimationFrame(renderLayers)}}
watchScene(root,queue);addEventListener('load',queue);queue()

 }
 if(location.hash==='#layers'||!window.IntersectionObserver||reduced.matches){
  prepareLayers()
 }else{
  const nearLayers=new IntersectionObserver(entries=>{
   if(!entries.some(entry=>entry.isIntersecting))return
   nearLayers.disconnect()
   prepareLayers()
  },{rootMargin:'90% 0px'})
  nearLayers.observe(document.getElementById('layers'))
 }
})()
