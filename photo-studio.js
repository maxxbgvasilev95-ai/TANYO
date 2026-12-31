// Project the aperture onto the rotated photo axes. The spare width and
// height bound the pan so that every corner stays covered.
function clampShift(value,limit){return Math.max(-limit,Math.min(value,limit))}
function photoLayout(aspect,sourceAspect,oval,degrees,zoom,shift){
 const radians=degrees*Math.PI/180
 const c=Math.abs(Math.cos(radians)),s=Math.abs(Math.sin(radians))
 const extent=oval?Math.hypot:(x,y)=>x+y
 const spanX=extent(c,s/aspect),spanY=sourceAspect*extent(s,c/aspect)
 const scale=zoom*Math.max(spanX,spanY)
 const maxX=(1-spanX/scale)/2,maxY=(1-spanY/scale)/2
 return {scale,maxX,maxY,x:clampShift(shift.x,maxX),y:clampShift(shift.y,maxY)}
}

// Map a horizontal screen movement onto the two axes of the rotated photo.
// Intersect their travel limits at the current vertical position.
function horizontalTravel(pose,sourceAspect,degrees){
 const rad=degrees*Math.PI/180
 const dx=Math.cos(rad),dy=-Math.sin(rad)*sourceAspect
 let left=-Infinity,right=Infinity
 function constrain(position,limit,direction){
  if(Math.abs(direction)<1e-10)return
  const a=(-limit-position)/direction,b=(limit-position)/direction
  left=Math.max(left,Math.min(a,b))
  right=Math.min(right,Math.max(a,b))
 }
 constrain(pose.x,pose.maxX,dx)
 constrain(pose.y,pose.maxY,dy)
 return {dx,dy,left,right,span:right-left}
}

function setupPhotoStudio(stage,view,tr,onUpload){
 const file=$('#order input[type=file]')
 const primary=view.querySelector('img')
 const samples=[...stage.querySelectorAll('.choiceGallery .slab img')]
 const tools=document.createElement('div')
 tools.id='photoTools'
 tools.hidden=true
 tools.setAttribute('role','group')
 tools.setAttribute('aria-label',tr('Кадриране на снимката','Photo adjustments'))
 tools.innerHTML=`
  <div class="photoDial">
   <span id="zoomTitle">${tr('Мащаб','Zoom')}</span><output for="photoZoom">100%</output>
   <input id="photoZoom" aria-labelledby="zoomTitle" type="range" min="100" max="300" step="1" value="100">
  </div>
  <div class="photoDial">
   <span id="angleTitle">${tr('Завъртане','Rotation')}</span><output for="photoRotation">0°</output>
   <input id="photoRotation" aria-labelledby="angleTitle" type="range" min="-180" max="180" step="1" value="0">
  </div>
  <div class="photoDial">
   <span id="panTitle">${tr('Ляво / дясно','Left / right')}</span><output for="photoPan">0%</output>
   <input id="photoPan" aria-labelledby="panTitle" type="range" min="-100" max="100" step="1" value="0">
  </div>
  <button type="button" class="resetCrop">
   <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4v6h6M3.3 10a9 9 0 1 1 1.4 7"/></svg>
   ${tr('Нулирай','Reset')}
  </button>
  <span id="panHint" hidden></span>`
 stage.after(tools)
 const zoom=$('#photoZoom'),angle=$('#photoRotation'),pan=$('#photoPan'),panHint=$('#panHint')
 let photoUrl=null,sourceAspect=0,previewAspect=1,ellipse=false,frame=0
 const mask=$('#printOval ellipse')
 const cx=+mask.getAttribute('cx'),cy=+mask.getAttribute('cy')
 const width=+mask.getAttribute('rx')*2,height=+mask.getAttribute('ry')*2
 const framed=stage.querySelectorAll('image.personal')

 // Keep the live crop in photo coordinates. Enlarging the editor changes
 // the size of the product on screen, never the magnification for print.
 let shift={x:0,y:0}
 const rooms=createRoomPreviews(stage,tr)
 const fan=stage.querySelector('#preview')
 // The header, gallery and order form can all set the active finish.
 const finishChanges=new MutationObserver(()=>{
  if(sourceAspect&&!fan.hidden&&!editor.open)rooms.sync(selectedArt())
 })
 const expand=document.createElement('button')
 expand.type='button'
 expand.className='openCrop'
 expand.setAttribute('aria-haspopup','dialog')
 expand.innerHTML='<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/></svg>'+tr('Увеличи и намести','Enlarge and position')
 tools.before(expand)
 const editor=document.createElement('dialog')
 editor.id='photoEditor'
 editor.setAttribute('aria-labelledby','cropTitle')
 editor.innerHTML=`
  <div class="cropBar">
   <button id="cropCancel" type="button">${tr('Отказ','Cancel')}</button>
   <strong id="cropTitle">${tr('Кадриране','Crop photo')}</strong>
   <button id="cropDone" type="button">${tr('Готово','Done')}</button>
  </div>
  <div id="cropSurface" tabindex="0" aria-describedby="cropHint" autofocus></div>
  <div id="cropHint">${tr('Плъзни снимката, за да я наместиш. За повече свобода увеличи мащаба.','Drag to position your photo. Zoom in for more room to move.')}</div>`
 document.body.append(editor)
 const surface=$('#cropSurface')
 const touch=matchMedia('(any-pointer: coarse)').matches
 const cropHint=$('#cropHint')
 const touchHint=tr('Мести с един пръст. С два пръста увеличавай, намалявай и завъртай.','Drag with one finger. Pinch or rotate with two fingers.')
 const dragHint=touch?touchHint:cropHint.textContent
 cropHint.textContent=dragHint
 const spacer=document.createElement('div')
 let initial,gesture,sliderPointer,skipClick=false
 const previewSelector='#preview button[aria-pressed=true],#slabView .slab'
 function selectedArt(){
  return view.hidden?stage.querySelector('#preview button[aria-pressed=true] svg'):view.firstChild
 }
 function openEditor(){
  if(!sourceAspect||editor.open||!stage.querySelector('.scattered'))return
  const product=selectedArt()
  const from=product.getBoundingClientRect()
  initial={zoom:zoom.value,angle:angle.value,shift:{...shift}}
  const enlarged=product.cloneNode(true)
  // Show the cached preview instantly, swap only its frame once full detail is ready.
  const frame=enlarged.querySelector('image[href^="compact/"]')
  if(frame){
   const full=new Image()
   full.decoding='async'
   full.onload=()=>{if(surface.contains(frame))frame.setAttribute('href',full.getAttribute('src'))}
   full.src=frame.getAttribute('href').slice('compact/'.length)
  }
  enlarged.style.removeProperty('--dx')
  enlarged.style.removeProperty('--dy')
  surface.style.setProperty('--ratio',view.hidden?400/500:previewAspect)
  surface.replaceChildren(enlarged)
  spacer.style.height=tools.offsetHeight+'px'
  spacer.style.marginTop=getComputedStyle(tools).marginTop
  tools.replaceWith(spacer)
  editor.append(tools)
  document.documentElement.classList.add('cropping')
  editor.showModal()
  if(!reduced.matches&&from.width){
   const to=enlarged.getBoundingClientRect()
   const x=from.left+from.width/2-to.left-to.width/2
   const y=from.top+from.height/2-to.top-to.height/2
   if(to.width)enlarged.animate([
    {transform:'translate('+x+'px,'+y+'px) scale('+Math.min(1,from.width/to.width)+')'},
    {transform:'none'}
   ],{duration:380,easing:'cubic-bezier(.2,.72,.24,1)'})
  }
 }
 function closeEditor(save){
  if(!editor.open)return
  gesture=null
  if(!save){
   zoom.value=initial.zoom
   angle.value=initial.angle
   shift=initial.shift
  }
  editor.close()
  document.documentElement.classList.remove('cropping')
  spacer.replaceWith(tools)
  surface.replaceChildren()
  draw()
 }
 expand.onclick=openEditor
 stage.addEventListener('click',event=>{
  if(!event.target.closest(previewSelector))return
  if(skipClick&&(event.detail||event.pointerType)){
   event.preventDefault()
   event.stopPropagation()
   return
  }
  openEditor()
 },true)
 $('#cropDone').onclick=()=>closeEditor(true)
 $('#cropCancel').onclick=()=>closeEditor(false)
 editor.oncancel=event=>{event.preventDefault();closeEditor(false)}

 function photoOffset(dx,dy,pixels){
  const rad=angle.valueAsNumber*Math.PI/180
  const c=Math.cos(rad),s=Math.sin(rad)
  return {x:(c*dx+s*dy)/pixels,y:(c*dy-s*dx)*sourceAspect/pixels}
 }
 function movePhoto(dx,dy,aperture){
  if(!aperture)return
  const pose=layoutForSelection()
  const delta=photoOffset(dx,dy,pose.scale*aperture)
  shift.x=clampShift(pose.x+delta.x,pose.maxX)
  shift.y=clampShift(pose.y+delta.y,pose.maxY)
  scheduleDraw()
 }
 // Pin the source pixel between the fingers, including when a rotation
 // changes the minimum scale needed to cover the aperture.
 function pinchMetrics(g){
  const [a,b]=g.points.values()
  return {x:(a.x+b.x)/2-g.cx,y:(a.y+b.y)/2-g.cy,
   distance:Math.max(1,Math.hypot(b.x-a.x,b.y-a.y)),
   angle:Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI}
 }
 function startGesture(e){
  const inline=e.currentTarget===stage
  const target=inline?e.target.closest(previewSelector):surface
  if(!target||!sourceAspect||e.button!==0)return
  if(!gesture){
   if(inline)skipClick=false
   if(inline&&e.pointerType==='mouse')return
   const product=inline?selectedArt():surface.firstElementChild
   if(!inline)for(const a of product.getAnimations())a.finish()
   const r=product.getBoundingClientRect()
   if(!r.width)return
   gesture={target,inline,points:new Map(),moved:false,
    aperture:r.width*(view.hidden?width/400:1),
    cx:r.left+r.width*(view.hidden?cx/400:.5),
    cy:r.top+r.height*(view.hidden?cy/500:.5)}
  }
  const g=gesture
  if(g.target!==target||g.points.size>=2)return
  target.setPointerCapture(e.pointerId)
  g.points.set(e.pointerId,{x:e.clientX,y:e.clientY})
  if(g.points.size===2){
   g.moved=true
   if(inline)skipClick=true
   const m=pinchMetrics(g),pose=layoutForSelection()
   const offset=photoOffset(m.x,m.y,pose.scale*g.aperture)
   g.start={...m,zoom:zoom.valueAsNumber,rotation:angle.valueAsNumber,
    anchorX:offset.x-pose.x,anchorY:offset.y-pose.y}
  }
 }
 function updateGesture(e){
  const g=gesture,point=g?.points.get(e.pointerId)
  if(!point)return
  const dx=e.clientX-point.x,dy=e.clientY-point.y
  if(g.inline&&!g.moved&&Math.hypot(dx,dy)<5)return
  g.moved=true
  if(g.inline)skipClick=true
  point.x=e.clientX
  point.y=e.clientY
  if(g.points.size===1){
   movePhoto(dx,dy,g.aperture)
   return
  }
  const m=pinchMetrics(g),start=g.start
  zoom.value=Math.round(start.zoom*m.distance/start.distance)
  const degrees=Math.round(start.rotation+m.angle-start.angle)
  angle.value=degrees>180?degrees-360:degrees< -180?degrees+360:degrees
  const pose=layoutForSelection()
  const offset=photoOffset(m.x,m.y,pose.scale*g.aperture)
  shift.x=clampShift(offset.x-start.anchorX,pose.maxX)
  shift.y=clampShift(offset.y-start.anchorY,pose.maxY)
  scheduleDraw()
 }
 function endGesture(e){
  if(!gesture?.points.delete(e.pointerId))return
  if(!gesture.points.size){
   if(gesture.moved)scheduleDraw()
   gesture=null
  }
 }
 for(const host of [stage,surface]){
  host.addEventListener('pointerdown',startGesture)
  host.addEventListener('pointermove',updateGesture)
  for(const type of ['lostpointercapture','pointerup','pointercancel']){
   host.addEventListener(type,endGesture)
  }
 }
 surface.onkeydown=e=>{
  const direction={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key]
  if(!direction)return
  e.preventDefault()
  e.stopPropagation()
  movePhoto(...direction,e.shiftKey?20:100)
 }

 function read(dial,unit,description){
  const value=dial.valueAsNumber
  const label=value+unit
  if(dial.previousElementSibling.value!==label)dial.previousElementSibling.value=label
  if(dial.getAttribute('aria-valuetext')!==(description||label)){
   dial.setAttribute('aria-valuetext',description||label)
   dial.style.setProperty('--fill',100*(value-dial.min)/(dial.max-dial.min)+'%')
  }
  return value
 }
 function layout(aspect,oval){
  return photoLayout(aspect,sourceAspect,oval,angle.valueAsNumber,zoom.valueAsNumber/100,shift)
 }
 function layoutForSelection(){
  return view.hidden?layout(width/height,true):layout(previewAspect,ellipse)
 }
 pan.addEventListener('input',()=>{
  if(!sourceAspect||pan.disabled)return
  const pose=layoutForSelection()
  const travel=horizontalTravel(pose,sourceAspect,angle.valueAsNumber)
  const delta=travel.left+travel.span*(pan.valueAsNumber+100)/200
  shift={x:pose.x+delta*travel.dx,y:pose.y+delta*travel.dy}
 })
 function panMessage(message=''){
  const hint=message||(touch?touchHint:'')
  if(panHint.textContent===hint)return
  pan.disabled=Boolean(message)
  panHint.hidden=!hint
  panHint.textContent=hint
  cropHint.textContent=message||dragHint
 }
 function syncPan(pose){
  const travel=horizontalTravel(pose,sourceAspect,angle.valueAsNumber)
  const blocked=travel.span<1e-8
  const value=blocked?0:Math.round(-100*(travel.right+travel.left)/travel.span)
  if(pan.valueAsNumber!==value)pan.value=value
  if(!blocked)panMessage()
  else if(zoom.value===zoom.max)panMessage(tr('Плъзни снимката към центъра в уголемения изглед.','Drag the photo towards the centre in the enlarged view.'))
  else if(touch)panMessage(tr('Раздалечи два пръста, за да увеличиш снимката. След това я премести с един.','Spread two fingers to zoom in, then drag with one finger.'))
  else panMessage(tr('Увеличи мащаба, за да местиш снимката наляво и надясно.','Zoom in to move the photo left or right.'))
  read(pan,'%',value===0?tr('Център','Centre'):
   Math.abs(value)+'% '+(value<0?tr('наляво','left'):tr('надясно','right')))
 }
 function scheduleDraw(){
  if(!frame)frame=requestAnimationFrame(draw)
 }
 function draw(){
  if(frame)cancelAnimationFrame(frame)
  frame=0
  read(zoom,'%')
  const rotation=read(angle,'°')
  if(!sourceAspect)return
  const current=layoutForSelection()
  shift={x:current.x,y:current.y}
  syncPan(current)
  // Paint the chosen design during contact. Catch up hidden thumbnails once
  // on release instead of redrawing the entire gallery on every finger move.
  const adjusting=Boolean(gesture||editor.open||sliderPointer!=null)
  const art=selectedArt()
  if(!adjusting||view.hidden){
   const pose=view.hidden?current:layout(width/height,true)
   const transform='translate('+cx+' '+cy+') rotate('+rotation+') scale('+pose.scale+') translate('+pose.x*width+' '+pose.y*width/sourceAspect+')'
   if(adjusting)art.querySelector('.personal').setAttribute('transform',transform)
   else for(const image of framed)image.setAttribute('transform',transform)
   if(editor.open)surface.querySelector('.personal').setAttribute('transform',transform)
  }
  function adjust(image,crop){
   image.style.transform='translate(-50%,-50%) rotate('+rotation+'deg) scale('+crop.scale+') translate('+crop.x*100+'%,'+crop.y*100+'%)'
  }
  if(!adjusting||!view.hidden){
   adjust(primary,view.hidden?layout(previewAspect,ellipse):current)
   if(editor.open)surface.querySelector('img').style.transform=primary.style.transform
  }
  if(!adjusting)for(const sample of samples)adjust(sample,layout(3/4,sample.parentElement.classList.contains('oval')))
  if(!editor.open&&(!fan.hidden||!view.hidden))rooms.sync(art,adjusting)
 }
 function reset(){
  gesture=null
  sliderPointer=null
  zoom.value=100
  angle.value=0
  pan.value=0
  panMessage()
  shift={x:0,y:0}
  draw()
 }
 tools.addEventListener('pointerdown',e=>{
  if(e.target.type==='range')sliderPointer=e.pointerId
 })
 function endSlider(e){
  if(sliderPointer==null||e.pointerId!==sliderPointer)return
  sliderPointer=null
  scheduleDraw()
 }
 for(const type of ['pointerup','pointercancel'])window.addEventListener(type,endSlider,{capture:true,passive:true})
 tools.addEventListener('input',scheduleDraw)
 tools.querySelector('button').onclick=reset

 function restoreExamples(){
  sourceAspect=0
  stage.classList.remove('hasUpload')
  for(const image of framed){
   for(const attr of ['x','y','width','height','transform'])image.removeAttribute(attr)
  }
  for(const image of [primary,...samples]){
   image.style.removeProperty('transform')
   image.src='layer-family.webp'
  }
 }
 primary.addEventListener('load',()=>{
  if(!photoUrl||primary.src!==photoUrl||!primary.naturalHeight)return
  sourceAspect=primary.naturalWidth/primary.naturalHeight
  // The frame mask stays fixed. Only the image inside it is transformed.
  for(const image of framed){
   image.setAttribute('x',-width/2)
   image.setAttribute('y',-width/(2*sourceAspect))
   image.setAttribute('width',width)
   image.setAttribute('height',width/sourceAspect)
  }
  stage.classList.add('hasUpload')
  finishChanges.observe(fan,{subtree:true,attributes:true,attributeFilter:['aria-pressed']})
  draw()
 })
 function setPhoto(next){
  if(editor.open)closeEditor(false)
  finishChanges.disconnect()
  const old=photoUrl
  rooms.clear(Boolean(old&&next))
  photoUrl=next
  tools.hidden=$('#reset').hidden=!next
  sourceAspect=0
  reset()
  if(next){
   for(const image of [primary,...samples])image.src=next
   for(const image of framed)image.setAttribute('href',next)
   onUpload()
   // Return to a completely off-screen photo only on initial upload.
   // A clipped caption, a replacement or a user scroll must not recenter the page.
   if(!old){
    const y=scrollY
    requestAnimationFrame(()=>{
     if(photoUrl!==next||editor.open||gesture||scrollY!==y)return
     const rect=stage.getBoundingClientRect()
     if(rect.height&&(rect.bottom<=0||rect.top>=innerHeight)){
      (getComputedStyle($('#sample')).display==='contents'?$('#order'):$('#sample')).scrollIntoView({block:'nearest',behavior:reduced.matches?'instant':'smooth'})
     }
    })
   }
  }else{
   file.value=''
   for(const image of framed)image.removeAttribute('href')
   restoreExamples()
  }
  if(old)URL.revokeObjectURL(old)
 }
 file.onchange=()=>{
  const selectedFile=file.files[0]
  if(selectedFile)setPhoto(URL.createObjectURL(selectedFile))
 }
 $('#reset').onclick=()=>setPhoto(null)
 primary.addEventListener('error',()=>{
  if(!photoUrl||primary.src!==photoUrl)return
  setPhoto(null)
  alert(tr('Снимката не се отваря. Избери друг файл във формат JPG, PNG или WebP.','Cannot open this photo. Choose another JPG, PNG or WebP file.'))
 })
 return {
  fit(aspect,oval){previewAspect=aspect;ellipse=oval;if(photoUrl)draw()},
  description(){
   if(!photoUrl)return ''
   const x=(50-shift.x*100).toFixed(1),y=(50-shift.y*100).toFixed(1)
   return tr('Мащаб ','Zoom ')+zoom.value+'% · '+tr('Завъртане ','Rotation ')+angle.value+'° · '+
    tr('Център от левия и горния ръб на оригинала ','Centre from left and top of original ')+x+'%, '+y+'%'
  }
 }
}
