function createPrintFinish(album){
 const english=document.documentElement.lang==='en'
 const windowBox=document.createElement('div')
 windowBox.className='finishWindow'
 album.before(windowBox)
 const track=document.createElement('div')
 track.className='finishTrack'
 windowBox.append(track)
 track.append(album)
 const row=document.createElement('div')
 row.className='finishRow'
 track.append(row)
 const names=english?['Oval','Rectangle','White frame']:['Овал','Правоъгълник','Бяла рамка']
 // Use the beach, couple and family reunion from the final row.
 const tiles=[6,3,15].map((index,i)=>{
  const source=album.children[index]
  const tile=document.createElement('button')
  tile.type='button'
  tile.className='finishTile'
  tile.setAttribute('aria-label',names[i])
  tile.innerHTML=(i===2?'<svg viewBox="0 0 400 500" aria-hidden="true">'+castingFace(0)+'</svg>':'')+
    '<span class="finishBase"><span class="finishPhoto"></span><span class="finishGloss"><span></span></span></span>'
  const photo=tile.querySelector('.finishPhoto')
  const image=source.querySelector('.restoredPrint img').cloneNode()
  image.style.objectPosition=image.style.left?'75% center':'25% center'
  photo.append(image)
  tile.onclick=()=>{
   document.querySelector('.shapePicker').children[[1,2,0][i]].click()
   if(i===2)syncShop(0)
   jump('#order')
  }
  row.append(tile)
  return {source,photo,base:photo.parentNode,gloss:photo.nextElementSibling}
 })
 const call=document.createElement('a')
 call.className='cta finishCall'
 call.href='#order'
 call.textContent=english?'Personalize your photo　↗':'Персонализирай снимката си　↗'
 track.append(call)
 const smooth=x=>{x=Math.max(0,Math.min(x,1));return x*x*(3-2*x)}
 let previous=-1,metrics,lastLift
 const reset=()=>{metrics=null;previous=-1;queueArchive()}
 if(window.ResizeObserver){
  const observer=new ResizeObserver(reset)
  observer.observe(track)
  observer.observe(windowBox)
 }else addEventListener('resize',reset)
 return p=>{
  if(previous===p)return
  previous=p
  if(!metrics){
   const lift=Math.max(0,track.offsetHeight-windowBox.clientHeight)
   metrics={lift,paths:tiles.map(({source,base})=>{
    const a=source.getBoundingClientRect(),b=base.getBoundingClientRect()
    return [a.left+a.width/2-b.left-b.width/2,a.top+a.height/2-b.top-b.height/2]
   })}
  }
  if(call.inert!==(p<.59))call.inert=p<.59
  const lift=-metrics.lift*smooth(p/.35)
  if(lift!==lastLift){
   lastLift=lift
   track.style.transform='translateY('+lift+'px)'
  }
  tiles.forEach((tile,i)=>{
   const {photo,gloss,base}=tile
   if(base.parentElement.inert!==(p<.58))base.parentElement.inert=p<.58
   const t=smooth((p-.18-i*.055)/.29),k=1-t
   if(tile.lastT!==t||t!==1&&tile.path!==metrics.paths[i]){
    tile.lastT=t;tile.path=metrics.paths[i]
    const [x,y]=tile.path
    photo.style.transform='translate3d('+x*k+'px,'+y*k+'px,0) rotate('+[5,6,-5][i]*k+'deg) scaleY('+(1-.24*k)+')'
    photo.style.opacity=Math.min(1,t*6)
    photo.style.borderRadius=i===1?'4%':50*t+'%'
   }
   const opacity=smooth((p-.58-i*.025)/.1)
   if(tile.opacity!==opacity){tile.opacity=opacity;gloss.style.opacity=opacity}
   const light=smooth((p-.72-i*.05)/.16)
   if(tile.light===light)return
   tile.light=light
   gloss.firstChild.style.transform='translateX('+(light*320-160)+'%) skewX(-24deg)'
  })
 }
}
