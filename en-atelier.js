(()=>{
const craft=document.querySelector('#craft'),reel=craft.querySelector('.reel'),track=craft.querySelector('.track'),copy=craft.querySelector('.chapters')
const steps=[
 ['Casting','Casting the frame','We cast each frame in a professional silicone mould made with the latest technology. The white engineered stone mixture fills even the finest recesses, capturing every petal and curve around the smooth oval for your photo in exquisite detail.'],
 ['Cast','Revealing the details','Once the stone sets, we gently peel the silicone away from the ornaments. We smooth the edges and clean the flat surface for your photo.'],
 ['UV printing','From photo to portrait','We crop the photo to fit all three faces inside the oval. The printer applies ink directly to the stone. UV light cures the ink.'],
 ['Resin','Only in the oval','We pour clear epoxy resin over the portrait. We watch it spread to the inner rim so the raised beads stay uncovered.'],
 ['Polishing','Polished by hand','We let the resin cure completely. Then we polish the oval by hand and check the reflection from different angles for uneven spots.'],
 ['Portrait','A gift for generations','Each portrait takes 3–5 days to make by hand. Both the casting and the clear coating need time to set before we can finish them.']]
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
 page.innerHTML='<small>'+num+' / 06　 ·　'+name+'</small><h2>'+title+'</h2><p>'+body+'</p>'+(i===5?'<a href="#order">Choose your photo　↗</a>':'')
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
