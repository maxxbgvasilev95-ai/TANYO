const portraitForms=(()=>{
 const bg=document.documentElement.lang==='bg',tr=(a,b)=>bg?a:b
 const names=bg?['С рамка','Овал','Правоъгълник']:['Framed','Oval','Rectangle']
 const sizes=[[],[[9,12],[11,15],[12,14],[13,18],[15,20]],[[9,12],[11,15],[13,18],[15,20],[18,24],[21,26],[25,30],[30,40],[40,60]]]
 const unit=tr('см','cm'),single=tr('Един размер','One size')
 const captions=[single+tr(' · 4 цвята',' · 4 finishes'),tr('5 размера','5 sizes')+tr(' · ≈ 6 мм дебелина',' · ≈ 6 mm thick'),tr('9 размера · ≈ 6 мм дебелина','9 sizes · ≈ 6 mm thick')]
 const fan=$('#preview'),pair=$('#order .pair'),size=$('#size')
 const plate=(i)=>'<span class="slab '+(i===1?'oval':'rect')+'"><img loading="lazy" decoding="async" alt="" src="'+previewDirectory+'layer-family.avif" onerror="this.onerror=null;this.src=&quot;layer-family.webp&quot;"></span>'
 const section=document.createElement('section')
 section.id='forms'
 section.innerHTML='<small>MEMORIAL　 /　 '+tr('Колекция','Collection')+'</small><h2>'+tr('Един спомен. Три форми.','One memory. Three shapes.')+'</h2><div class="trio"></div><p>'+tr('Печатаме снимката директно върху технически камък с UV принтер. Прозрачната епоксидна смола придава дълбочина и блясък.','We print your photo directly onto engineered stone using UV printing. A clear epoxy coating adds depth and shine.')+'</p>'
 $('#layers').after(section)
 pair.insertAdjacentHTML('beforebegin','<div class="shapePicker" role="group" aria-label="'+tr('Форма','Shape')+'"></div><div class="formatInfo"></div>')
 fan.insertAdjacentHTML('afterend','<div id="slabView" hidden>'+plate(1)+'<span aria-live="polite"></span></div>')
 const view=$('#slabView'),controls=$('.shapePicker'),info=$('.formatInfo')
 const choices=sizes.map((list,i)=>i?list.map(d=>d.join(' × ')+' '+unit):[single])
 const selected=[0,3,2]
 let shape=0
 const stage=document.createElement('div')
 stage.className='choiceStage'
 fan.before(stage)
 stage.append(fan,view)
 for(const button of fan.children)button.tabIndex=-1
 const gallery=document.createElement('div')
 gallery.className='choiceGallery'
 stage.append(gallery)
 const back=document.createElement('button')
 back.type='button'
 back.className='allShapes'
 back.textContent=tr('↶　Всички форми','↶　All shapes')
 stage.after(back)
 const picks=Array.from({length:6},(_,i)=>{
  const b=document.createElement('button')
  b.type='button'
  b.setAttribute('aria-label',i<4?names[0]+' · '+items[i][0]:names[i-3])
  if(i<4)b.append(fan.children[i].firstChild.cloneNode(true))
  else b.innerHTML=plate(i-3)
  b.onclick=()=>{
   if(i<4)syncShop(i)
   select(i<4?0:i-3)
   back.focus({preventScroll:true})
  }
  gallery.append(b)
  return b
 })
 function overview(){
  gallery.classList.remove('scattered')
  gallery.inert=false
  picks.forEach(b=>b.classList.remove('chosen'))
  fan.hidden=view.hidden=back.hidden=true
  Array.from(controls.children).forEach(b=>b.setAttribute('aria-pressed','false'))
 }
 back.onclick=()=>{
  overview()
  picks[shape?shape+3:+finishes.value].focus({preventScroll:true})
 }
 function spotlight(){
  const winner=picks[shape?shape+3:+finishes.value]
  picks.forEach(b=>b.classList.toggle('chosen',b===winner))
  gallery.classList.add('scattered')
  gallery.inert=true
  back.hidden=false
 }
 finishes.addEventListener('change',()=>select(0))

 const studio=setupPhotoStudio(stage,view,tr,()=>select(shape))
 function paint(){
  const [w,h]=sizes[shape][selected[shape]] || [13,18]
  view.firstChild.style.aspectRatio=shape?w+'/'+h:'3/4'
  studio.fit(shape?w/h:3/4,shape===1)
  view.lastChild.textContent=names[shape]+'　·　'+size.value
 }
 function select(i){
  shape=i
  spotlight()
  Array.from(controls.children).forEach((b,k)=>b.setAttribute('aria-pressed',i===k))
  fan.hidden=i!==0
  view.hidden=i===0
  finishes.parentElement.hidden=i!==0
  size.parentElement.hidden=i===0
  info.textContent=captions[i]
  size.replaceChildren()
  choices[i].forEach(label=>size.add(new Option(label)))
  size.selectedIndex=selected[i]
  view.firstChild.className='slab '+(i===1?'oval':'rect')
  paint()
 }
 names.forEach((name,i)=>{
  const tile=document.createElement('button')
  tile.type='button'
  tile.innerHTML='<span class="displayArt">'+(i?plate(i):portraitArt(0,false))+'</span><strong>'+name+'　↗</strong><span>'+captions[i]+'</span>'
  tile.onclick=()=>{select(i);jump('#order')}
  section.querySelector('.trio').append(tile)
  const b=document.createElement('button')
  b.type='button';b.textContent=name;b.onclick=()=>select(i);controls.append(b)
 })
 size.onchange=()=>{selected[shape]=size.selectedIndex;paint()}
 const stories=document.createElement('div')
 stories.id='portraits'
 const scenes=[
  [tr('Овален портрет','Oval portrait'),tr('Меката линия на овала събира погледите ви в центъра. Печатаме снимката до самия ръб на техническия камък. Прозрачната епоксидна смола придава дълбочина на цветовете и мек блясък.','The gentle curve of the oval draws the eye to your faces. We print your photo right to the edge of the engineered stone. Clear epoxy resin gives the colours depth and a soft gloss.')],
  [tr('Правоъгълен портрет','Rectangular portrait'),tr('Повече място за цялото семейство и за пейзажа зад вас. Изберете от девет размера от 9 × 12 до 40 × 60 см. Нанасяме UV печата до ръба на камъка и го покриваме с прозрачна епоксидна смола.','Leave room for the whole family and the scenery behind you. Choose from nine sizes from 9 × 12 to 40 × 60 cm. We UV print to the edge of the stone and finish it with clear epoxy resin.')]
 ]
 scenes.forEach(([title,body],k)=>{
  const panel=document.createElement('section')
  panel.id=k?'rectangle':'oval'
  panel.innerHTML='<div class="stonePhoto">'+plate(k+1)+'</div><div><small>MEMORIAL　·　0'+(k+1)+' / 02</small><h2>'+title+'</h2><p>'+body+'</p><button type="button">'+tr('Персонализирай вашата снимка','Personalize your photo')+'　↗</button></div>'
  panel.querySelector('button').onclick=()=>{select(k+1);jump('#order')}
  stories.append(panel)
 })
 function placeStories(){($('#rooms')||$('#order')).after(stories)}
 placeStories()
 picker.addEventListener('change',placeStories)
 $('#craft .chapters a')?.addEventListener('click',()=>select(0))
 for(const surface of document.querySelectorAll("#forms .slab,#portraits .slab,#slabView .slab")){
  let frameId=0,latest
  const move=e=>{
   if(e.pointerType==='touch'||reduced.matches)return
   latest=e
   if(!frameId)frameId=requestAnimationFrame(drawReflection)
  }
  function drawReflection(){
   frameId=0
   const e=latest
   if(reduced.matches)return
   const r=surface.getBoundingClientRect()
   surface.style.setProperty("--dx",(0.5-(e.clientX-r.left)/r.width)*54+"%")
   surface.style.setProperty("--dy",(0.5-(e.clientY-r.top)/r.height)*28+"%")
  }
  surface.onpointermove=surface.onpointerdown=move
  surface.onpointercancel=surface.onpointerleave=()=>{cancelAnimationFrame(frameId);frameId=0;surface.style.removeProperty("--dx");surface.style.removeProperty("--dy")}
 }
 select(0)
 overview()
 return {select, sizeOptions: i=>choices[i].slice(), description:()=>[names[shape],shape===0?items[+finishes.value][0]:'',size.value,studio.description()].filter(Boolean).join(' · ')}
})()
