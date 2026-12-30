(()=>{
const craft=document.querySelector('#craft'),reel=craft.querySelector('.reel'),track=craft.querySelector('.track'),copy=craft.querySelector('.chapters')
const steps=[
 ['Леене','Отливаме рамката','Бялата смес за технически камък запълва целия силиконов калъп. Виждаш гърба на отливката. Отдолу се оформят релефът и гладкият овал за снимката.',0],
 ['Отливка','Освобождаваме релефа','Когато камъкът се втвърди, внимателно отлепваме силикона от орнаментите. Заглаждаме ръбовете и почистваме плоското поле за снимката.',0,true],
 ['UV печат','От снимка до портрет','Кадрираме снимката така, че и трите лица да се поберат в овала. Принтерът нанася мастилото направо върху камъка. UV светлината го втвърдява.',1],
 ['Смола','Само в овала','Наливаме прозрачна епоксидна смола върху портрета. Следим как се разстила до вътрешния кант, за да останат релефните перли открити.',2],
 ['Полиране','Блясък на ръка','Изчакваме смолата да се втвърди напълно. Полираме овала на ръка и оглеждаме отражението под различни ъгли за неравности.',1,true],
 ['Портрет','Подарък за поколения','За този портрет са нужни 3–5 дни ръчна изработка. И отливката, и прозрачният слой имат нужда от време, преди да ги обработим.',3]]
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let active=-1,pending=false
const scenes=steps.map(([name,title,body,id,pair],i)=>{
 const num='0'+(i+1),layer=document.createElement('div'),page=document.createElement('div'),btn=document.createElement('button')
 layer.className='shot'
 layer.style.transition='none';page.style.transition='none'
 const photo=document.createElement('div')
 photo.className='benchPhoto'
 photo.style.backgroundImage=pair?'url(hand-finish.png)':'url(casting.png)'
 photo.style.backgroundSize=pair?'200% 100%':'200% 200%'
 photo.style.backgroundPosition=(id%2*100)+'% '+(id>1?100:0)+'%'
 if(i===0)photo.style.background="url(stone-cast.png) center / cover no-repeat"
 if(i===5)photo.style.background="url(portrait-final.png) center / contain no-repeat"
 if(i===1)photo.style.background="url(white-mold.png) 100% 0 / 200% 100% no-repeat"
 layer.append(photo)
 reel.append(layer)
 page.innerHTML='<small>'+num+' / 06　 ·　'+name+'</small><h2>'+title+'</h2><p>'+body+'</p>'+(i===5?'<a href="#order">Избери своя снимка　↗</a>':'')
 copy.append(page)
 btn.innerHTML='<b>'+num+'</b><span>'+name+'</span>'
 btn.ariaLabel=name
 btn.onclick=()=>scrollTo({top:scrollY+craft.getBoundingClientRect().top+(i+.08)*distance()/6,behavior:reduced.matches?'instant':'smooth'})
 track.append(btn)
 return {layer,photo,page,btn}
})
function distance(){return craft.offsetHeight-reel.parentElement.offsetHeight}
function draw(){
 pending=false
 const box=craft.getBoundingClientRect()
 if(document.hidden||box.top>innerHeight||box.bottom<0)return
 const x=Math.min(6,Math.max(0,-box.top/Math.max(1,distance())*6)),i=Math.min(5,Math.floor(x)),t=x-i
 const fade=reduced.matches?1:Math.max(0,Math.min(1,i>0?t/.14:1,i<5?(1-t)/.14:1))
 if(i!==active){
 active=i
 scenes.forEach(({layer,page,btn},k)=>{
 layer.classList.toggle('lit',i===k);page.classList.toggle('lit',i===k);btn.setAttribute('aria-current',i===k)
 })
 }
 scenes.forEach(({layer,page,btn},k)=>{
  layer.style.opacity=page.style.opacity=k===i?fade:0
  btn.style.setProperty('--fill',(k<i?100:k>i?0:Math.min(100,8+t*105))+'%')
 })
 if(!reduced.matches){
  const progress=t*t*(3-2*t)
  const zoom=i===5?1.015-.015*progress:1.04+.12*progress
  scenes[i].photo.style.transform='scale('+zoom+') rotate('+((i%2?-1:1)*(progress-.5)*(i===5?0:3))+'deg)'
 }else scenes[i].photo.style.transform='none'
}
function update(){if(!document.hidden&&!pending){pending=true;requestAnimationFrame(draw)}}
addEventListener('scroll',update,{passive:true});addEventListener('resize',update);addEventListener('load',update);reduced.addEventListener('change',update);document.addEventListener('visibilitychange',update);draw()
})()
if(location.hash==='#craft')addEventListener('load',()=>{
 document.querySelector('#craft').scrollIntoView({behavior:'instant'})
},{once:true})