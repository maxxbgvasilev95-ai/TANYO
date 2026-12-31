// The same locally cropped artwork is composited over four empty interiors.
// Each anchor is the bottom centre of the product as a percentage of the scene.
function createRoomPreviews(stage,tr){
 const rooms=[
  ['desk',tr('На бюрото','On the desk'),50,83,62],
  ['wall',tr('На стената','On the wall'),51,70,53],
  ['shelf',tr('На рафта в хола','On the living room shelf'),50,84,60],
  ['bedside',tr('На нощното шкафче','On the bedside table'),50,81,59]
 ]
 const section=document.createElement('section')
 section.id='rooms'
 section.setAttribute('aria-labelledby','roomTitle')
 const shortcut=document.createElement('a')
 shortcut.className='roomsLink'
 shortcut.href='#rooms'
 shortcut.textContent=tr('Виж в интериор　↓','View in a room　↓')
 section.innerHTML=`
  <small>MEMORIAL　 /　 ${tr('Интериор','Interiors')}</small>
  <h2 id="roomTitle">${tr('Твоят портрет у дома','Your portrait at home')}</h2>
  <div class="roomStrip" id="roomStrip" tabindex="0" role="group" aria-labelledby="roomTitle"></div>
  <div class="roomNav">
   <button type="button" aria-controls="roomStrip" aria-label="${tr('Предишен интериор','Previous room')}">←</button>
   <span aria-live="polite"></span>
   <button type="button" aria-controls="roomStrip" aria-label="${tr('Следващ интериор','Next room')}">→</button>
  </div>
  <div class="roomFoot">
   <span>${tr('Визуализациите показват приблизителен мащаб.','The previews show an approximate scale.')}</span>
   <a class="roomsLink" href="#order">${tr('Към персонализацията　↑','Back to your design　↑')}</a>
  </div>`
 const strip=section.querySelector('.roomStrip')
 const [prev,next]=section.querySelectorAll('button')
 const count=section.querySelector('.roomNav span')
 const products=rooms.map(([key,label,x,y,height])=>{
  const figure=document.createElement('figure')
  figure.innerHTML=`<div class="roomScene ${key}" style="--x:${x}%;--y:${y}%;--h:${height}%">
   <img alt="" width="1448" height="1086" loading="lazy" decoding="async">
   <div class="roomProduct" aria-hidden="true"></div>
  </div><figcaption>${label}</figcaption>`
  strip.append(figure)
  return figure.querySelector('.roomProduct')
 })
 let current=0,step=0,nearby=true
 // A drag only needs to refresh room previews inside or near the viewport.
 const visibility=new IntersectionObserver(entries=>{
  nearby=entries[entries.length-1].isIntersecting
 },{rootMargin:'180px'})
 function indicate(n){
  current=n
  count.textContent='0'+(n+1)+'　/　0'+rooms.length
  prev.disabled=n===0
  next.disabled=n===rooms.length-1
 }
 function measure(){
  step=(strip.scrollWidth-strip.clientWidth)/(rooms.length-1)
  track()
 }
 function track(){
  if(!step)return
  const n=Math.max(0,Math.min(rooms.length-1,Math.round(strip.scrollLeft/step)))
  if(n!==current)indicate(n)
 }
 const resize=new ResizeObserver(measure)
 function move(delta){
  const n=Math.max(0,Math.min(current+delta,rooms.length-1))
  if(!step)measure()
  strip.scrollTo({left:step*n,behavior:reduced.matches?'instant':'smooth'})
 }
 prev.onclick=()=>move(-1)
 next.onclick=()=>move(1)
 strip.addEventListener('scroll',track,{passive:true})
 let lastArt,lastShape,lastRatio,lastMatrix,copies=[]
 function sync(art,adjusting=false){
  if(!art||(adjusting&&!nearby))return
  if(!section.isConnected){
   strip.querySelectorAll('.roomScene>img').forEach((img,i)=>img.src='room-'+rooms[i][0]+'.webp')
   $('#order').after(section)
   stage.parentElement.querySelector('.allShapes').after(shortcut)
   visibility.observe(section)
   resize.observe(strip)
   strip.scrollLeft=0
   indicate(0)
  }
  const shape=art.getAttribute('class'),ratio=art.style.aspectRatio||'4/5'
  const framed=art.localName==='svg'
  const selector=framed?'.personal':'img'
  const source=art.querySelector(selector)
  const matrix=framed?source.getAttribute('transform'):source.style.transform
  if(lastArt!==art||lastShape!==shape||lastRatio!==ratio){
   copies=products.map(product=>{
    const copy=art.cloneNode(true)
    copy.style.removeProperty('--dx')
    copy.style.removeProperty('--dy')
    product.style.aspectRatio=ratio
    product.replaceChildren(copy)
    return copy.querySelector(selector)
   })
   lastArt=art
   lastShape=shape
   lastRatio=ratio
  }else if(lastMatrix!==matrix){
   for(const image of copies){
    if(framed)image.setAttribute('transform',matrix)
    else image.style.transform=matrix
   }
  }
  lastMatrix=matrix
 }
 function clear(replacing=false){
  if(!replacing&&section.isConnected){
   visibility.unobserve?.(section)
   resize.unobserve?.(strip)
   section.remove()
   shortcut.remove()
   step=0
   nearby=true
  }
  for(const product of products)product.replaceChildren()
  copies=[]
  lastArt=null
 }
 return {sync,clear}
}
