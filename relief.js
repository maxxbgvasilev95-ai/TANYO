(()=>{
 const motion=matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)')
 const surfaces='.cta,.arrow,#stage .item,#preview button,#products span,#quotes button,.album div,#order label,.switchCast'
 let last
 function clear(){
  cancelAnimationFrame(pending);pending=0
  last?.style.removeProperty('--light-x')
  last?.style.removeProperty('--light-y')
  last=null
 }
 let pending=0,latest
 document.addEventListener('pointermove',e=>{latest=e;if(!pending)pending=requestAnimationFrame(applyLight)},{passive:true})
 function applyLight(){
  pending=0
  const e=latest
  if(!motion.matches||!e.target.closest)return
  const el=e.target.closest(surfaces)
  if(el!==last)clear()
  if(!el)return
  last=el
  const r=el.getBoundingClientRect()
  el.style.setProperty('--light-x',100*(e.clientX-r.left)/r.width+'%')
  el.style.setProperty('--light-y',55*(e.clientY-r.top)/r.height+'%')
 }
 document.addEventListener('pointerleave',clear)
 motion.addEventListener('change',clear)
})()
