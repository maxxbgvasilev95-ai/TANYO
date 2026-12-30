(()=>{
const root=document.querySelector('#layers'),scene=root.firstElementChild
const stage=root.querySelector('.assembly'),stone=stage.querySelector('.stone'),ink=stage.querySelector('.ink'),resin=stage.querySelector('.resin')
const svg=cards[0].querySelector('svg').outerHTML.replaceAll('c0','stoneEdge').replaceAll('o0','stoneOval').replace('class="personal"','class="unused"')
stone.innerHTML=svg+'<div class="blank"></div>'
for(let i=1;i<=12;i++){
 const edge=document.createElement('div')
 edge.className='edge'
 edge.style.transform='translateZ(-'+i+'px)'
 edge.style.filter='brightness('+(1-i*.035)+')'
 edge.innerHTML='<svg viewBox="0 0 400 500"><g fill="#ccac86"><path d="'+side+'Z"/><path d="'+side+'Z" transform="translate(400 0) scale(-1 1)"/></g></svg>'
 stage.prepend(edge)
}
// Workshop sequence
const dedication='Това е хендмейд продукт, изработен специално за вас и за вашите спомени, които ще останат завинаги.'
const back=document.createElement('div')
back.style.transform='translateZ(-13px) rotateY(180deg)'
back.style.backfaceVisibility='hidden'
back.innerHTML=`<svg viewBox="0 0 400 500">
<defs><linearGradient id="ivoryBack" x2="1" y2="1"><stop stop-color="#c5a17a"/><stop offset=".35" stop-color="#fff8e9"/><stop offset=".78" stop-color="#ebd5b6"/><stop offset="1" stop-color="#ac825b"/></linearGradient></defs>
<clipPath id="backShape"><path d="${side}Z"/><path d="${side}Z" transform="translate(400 0) scale(-1 1)"/></clipPath><rect width="400" height="500" clip-path="url(#backShape)" fill="url(#ivoryBack)"/>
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
seal.src="wax.svg"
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
let exploded=true
const film=document.createElement('div')
film.className='castFilm'
film.setAttribute('aria-hidden','true')
scene.prepend(film)
const shots=processSteps.map((_,i)=>{
 const frame=document.createElement('div')
 frame.style.backgroundPosition=(i%2*100)+'% '+(i>1?100:0)+'%'
 if(i===0)frame.style.background="url(stone-cast.png) center / cover no-repeat"
 film.append(frame)
 return frame
})
const toggle=document.createElement('button')
root.querySelector('.layerText').append(toggle)
toggle.className='switchCast'
toggle.onclick=()=>{
 exploded=!exploded
 if(exploded) root.scrollIntoView({block:"start",behavior:"instant"})
 last=-1
 queue()
}
const pages=[
 ['Основата','Технически камък','Цветята, перлите и овалът излизат от един калъп. Изчакваме камъкът да се втвърди, после проверяваме всеки орнамент и подготвяме гладката повърхност за печат.'],
 ['Изображението','Директен UV печат','Тук отделяме образа, за да видиш точното му място. В готовия портрет мастилото ляга направо върху камъка. UV светлината го втвърдява, без да е нужна хартиена снимка под смолата.'],
 ['Покритието','Епоксидна смола','Прозрачният овал показва къде наливаме смолата. Тя следва контура на отпечатаната снимка и се втвърдява на място. Ръчно полираме този слой, за да получим равномерен гланц.'],
 ['Резултатът','Готовият портрет','Накланяме рамката към светлината. По овала търсим плавен отблясък, а по перлите — отделни светли точки. Така завършваме твоя подарък за поколенията.']
]
const stops=[0,.37,.69,.97],buttons=pages.map(([label],i)=>{
 const b=document.createElement('button')
 b.textContent='0'+(i+1)+'　'+label
 b.onclick=()=>scrollTo({top:root.getBoundingClientRect().top+scrollY+stops[i]*(root.offsetHeight-scene.offsetHeight),behavior:reduced.matches?'instant':'smooth'})
 root.querySelector('.layerSteps').append(b)
 return b
})
const ease=x=>{x=Math.max(0,Math.min(x,1));return x*x*(3-2*x)}
let last=-1,queued=false
function renderLayers(){
 queued=false
 const box=root.getBoundingClientRect()
 if(document.hidden||box.bottom<0||box.top>innerHeight)return
 let p=Math.max(0,Math.min(1,-box.top/Math.max(1,box.height-scene.offsetHeight)))
 const index=p<.26?0:p<.56?1:p<.84?2:3
 if(last!==index){
 last=index
 const list=exploded?pages:processSteps
 const [label,title,body]=list[index]
 scene.classList.toggle("making",!exploded)
 toggle.textContent=exploded?"Виж изработката　↗":"Виж слоевете　↗"
 root.querySelector("small").textContent=exploded?"Анатомия на портрета":"Изработка　 /　 0"+(index+1)+" от 04"
 buttons.forEach((b,j)=>b.textContent="0"+(j+1)+"　"+list[j][0])
 root.querySelector('h2').textContent=title
 root.querySelector('p').textContent=body
 buttons.forEach((b,j)=>b.setAttribute('aria-current',j===index))
 }
 const cuts=[0,.26,.56,.84,1]
 const fade=reduced.matches?1:Math.max(0,Math.min(1,index>0?(p-cuts[index])/.045:1,index<3?(cuts[index+1]-p)/.045:1))
 root.querySelectorAll('.layerText small,.layerText h2,.layerText p').forEach(el=>{el.style.transition='none';el.style.opacity=fade})
 if(reduced.matches)p=stops[index]
 const ramp=(a,b)=>ease((p-a)/(b-a)),open=1-ramp(.39,.64),spread=(.98+.02*ramp(0,.27))*open
 const w=stage.offsetWidth
 if(!exploded){
 shots.forEach((shot,i)=>{
 const start=cuts[i],end=cuts[i+1],f=ease((p-start+.04)/(end-start+.08))
 shot.style.transition='none'
 shot.style.opacity=index===i?fade:0
 shot.style.visibility=index===i?'visible':'hidden'
 shot.style.transform=reduced.matches?'none':i===3?"scale("+(1.14-.14*f)+")":"scale("+(1.07+.15*f)+") rotate("+((f-.5)*(i===1?-4:5))+"deg)"
 })
 root.style.setProperty("--progress",p*100+"%")
 return
 }
 const turn=ramp(.865,.955)
 const yaw=48+4*ramp(0,.36)-52*ramp(.4,.68)-180*turn
 const message=turn>=.5?dedication:pages[index][2]
 if(root.querySelector("p").textContent!==message)root.querySelector("p").textContent=message
 root.querySelector("h2").textContent=turn>=.5?"Специално за вас":pages[index][1]
 stage.style.transform='translate(-50%,-50%) translateX('+(-.49*spread*w)+'px) rotateX('+(-7+13*ramp(0,.45)-6*ramp(.45,.7))+'deg) rotateY('+yaw+'deg) scale('+(1+.13*ramp(.1,.33)-.13*ramp(.33,.51)+.17*ramp(.55,.73)-.17*ramp(.81,1))+')'
 ink.style.transform='translateZ('+(1+w*.75*spread)+'px)'
 resin.style.transform='translateZ('+(2+w*1.41*(.98+.02*ramp(0,.27))*(1-ramp(.46,.67)))+'px)'
 const fill=ramp(.655,.82)
 resin.style.opacity=1-ramp(.59,.655)+fill
 resin.style.clipPath='circle('+(p<.65?85:fill*80)+'% at 50% 49%)'
 resin.style.setProperty('--beam',(55+125*p-85*ramp(.68,1))+'%')
 root.style.setProperty('--progress',p*100+'%')
}
function queue(){if(!document.hidden&&!queued){queued=true;requestAnimationFrame(renderLayers)}}
addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue);addEventListener('load',queue);reduced.addEventListener('change',queue);document.addEventListener('visibilitychange',queue);queue()
})()
