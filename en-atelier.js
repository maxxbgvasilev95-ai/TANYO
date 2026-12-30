(()=>{
const craft=document.querySelector('#craft'),reel=craft.querySelector('.reel'),track=craft.querySelector('.track'),copy=craft.querySelector('.chapters')
const steps=[
 ['Casting','Casting the frame','A white engineered stone mixture fills the entire silicone mould. You see the back of the casting. The ornaments and smooth oval take shape underneath.',0],
 ['Cast','Revealing the details','Once the stone sets, we gently peel the silicone away from the ornaments. We smooth the edges and clean the flat surface for your photo.',0,true],
 ['UV printing','From photo to portrait','We crop the photo to fit all three faces inside the oval. The printer applies ink directly to the stone. UV light cures the ink.',1],
 ['Resin','Only in the oval','We pour clear epoxy resin over the portrait. We watch it spread to the inner rim so the raised beads stay uncovered.',2],
 ['Polishing','Polished by hand','We let the resin cure completely. Then we polish the oval by hand and check the reflection from different angles for uneven spots.',1,true],
 ['Portrait','A gift for generations','Each portrait takes 3–5 days to make by hand. Both the casting and the clear coating need time to set before we can finish them.',3]]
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
 page.innerHTML='<small>'+num+' / 06　 ·　'+name+'</small><h2>'+title+'</h2><p>'+body+'</p>'+(i===5?'<a href="#order">Choose your photo　↗</a>':'')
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