(()=>{
const craft=document.querySelector('#craft'),reel=craft.querySelector('.reel'),track=craft.querySelector('.track'),copy=craft.querySelector('.chapters')
const steps=[
 ['Леене','Отливаме рамката','Отливаме всяка рамка в професионална силиконова форма, изработена по най-нова технология. Бялата смес за технически камък запълва и най-фините вдлъбнатини. Така получаваме изключително детайлен отпечатък на всяко листенце и всяка извивка около гладкия овал за снимката.'],
 ['Отливка','Освобождаваме релефа','Когато камъкът се втвърди, внимателно отлепваме силикона от орнаментите. Заглаждаме ръбовете и почистваме плоското поле за снимката.'],
 ['UV печат','От снимка до портрет','Кадрираме снимката така, че и трите лица да се поберат в овала. Принтерът нанася мастилото направо върху камъка. UV светлината го втвърдява.'],
 ['Смола','Само в овала','Наливаме прозрачна епоксидна смола върху портрета. Следим как се разстила до вътрешния кант, за да останат релефните перли открити.'],
 ['Полиране','Блясък на ръка','Изчакваме смолата да се втвърди напълно. Полираме овала на ръка и оглеждаме отражението под различни ъгли за неравности.'],
 ['Портрет','Подарък за поколения','За този портрет са нужни 3–5 дни ръчна изработка. И отливката, и прозрачният слой имат нужда от време, преди да ги обработим.']]
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let active=-1,pending=false,previous=-1
const scenes=steps.map(([name,title,body],i)=>{
 const num='0'+(i+1),layer=document.createElement('div'),page=document.createElement('div'),btn=document.createElement('button')
 layer.className='shot'
 const photo=document.createElement('div')
 photo.className='benchPhoto'
 if(i>0&&i<5)photo.style.backgroundPosition=((i-1)%2*100)+'% '+(i>2?100:0)+'%'
 if(i===5)photo.innerHTML=portraitArt(0,false)
 layer.append(photo)
 reel.append(layer)
 page.innerHTML='<small>'+num+' / 06　 ·　'+name+'</small><h2>'+title+'</h2><p>'+body+'</p>'+(i===5?'<a href="#order">Избери своя снимка　↗</a>':'')
 copy.append(page)
 btn.innerHTML='<b>'+num+'</b><span>'+name+'</span>'
 btn.setAttribute('aria-label',name)
 btn.onclick=()=>{
  const box=craft.getBoundingClientRect()
  scrollTo({top:scrollY+box.top+(i+.15)*distance(box)/steps.length,behavior:reduced.matches?'instant':'smooth'})
 }
 track.append(btn)
 return {layer,photo,page,btn}
})
// Start fetching the workshop photos well before the first scroll frame.
// draw() also enables them immediately for a deep link or keyboard jump.
const preload=new IntersectionObserver(([entry])=>{
 if(!entry.isIntersecting)return
 reel.classList.add('ready')
 preload.unobserve(craft)
},{rootMargin:'1500px 0px'})
preload.observe(craft)
const bench=reel.parentElement
function distance(box){return Math.max(1,box.height-bench.offsetHeight)}
function draw(){
 pending=false
 const box=craft.getBoundingClientRect()
 if(box.top>innerHeight+180||box.bottom<0)return
 const x=Math.min(scenes.length,Math.max(0,-box.top/distance(box)*scenes.length))
 const i=Math.min(scenes.length-1,Math.floor(x))
 const t=reduced.matches?1:x-i
 const changed=i!==active
 if(!changed&&t===previous)return
 previous=t
 if(changed){
  if(active===-1)reel.classList.add('ready')
  scenes.forEach(({layer,page,btn},k)=>{
   if(active===-1||k===active||k===i){
    layer.classList.toggle('lit',i===k)
    page.classList.toggle('lit',i===k)
    btn.setAttribute('aria-current',i===k)
   }
   if(k!==i)btn.style.setProperty('--fill',k<i?1:0)
  })
  active=i
 }
 const {btn,photo}=scenes[i]
 btn.style.setProperty('--fill',Math.min(1,.08+t*1.05))
 if(reduced.matches){photo.style.removeProperty('transform');return}
 const progress=t*t*(3-2*t)
 const zoom=i===5?1.015-.015*progress:1.04+.12*progress
 photo.style.transform='scale('+zoom+') rotate('+((i%2?-1:1)*(progress-.5)*(i===5?0:3))+'deg)'
}
function update(){if(nearby&&!pending){pending=true;requestAnimationFrame(draw)}}
let nearby=false
const visibility=new IntersectionObserver(([entry])=>{
 nearby=entry.isIntersecting
 if(nearby){
  addEventListener('scroll',update,{passive:true})
  update()
 }else removeEventListener('scroll',update)
},{rootMargin:'180px 0px'})
visibility.observe(craft)
new ResizeObserver(update).observe(bench)
reduced.addEventListener('change',()=>{previous=-1;update()})
addEventListener('resize',update)

})()
