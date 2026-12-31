;(()=>{
const bg=document.documentElement.lang==='bg'
const slogans=bg?[
 'Морето ще ви чака и догодина. Поръчай семеен портрет от лятото, когато още го носеше на ръце.',
 'Стиска ли ти пак да кажеш „Да“? Подари за годишнината ви портрет от деня, в който го каза за първи път.',
 'Чуваш ли още лапите му по стълбите? Поръчай портрет за мястото до вратата, където те посрещаше.',
 'Един чадър ви стигаше за двама. Подари на своя човек портрет от онзи дъжд.',
 'А той знае ли, че ще става татко? Поръчай портрет с първото послание от бебето — „Здравей, татко!“',
 'Някога цялото ти щастие се побираше в две шепи. Запази първата ви прегръдка в ръчно изработен портрет.',
 'За него беше игра. За теб — първият полет. Подари на татко портрет от деня, в който докосна небето.',
 'Какво си пожела на пет? Подари ѝ за осемнайсетия рожден ден портрет с онези пет свещички.',
 'Помниш ли ръката, която пусна пред училището? Подари на мама портрет от първия звънец.',
 'На дипломата пише само твоето име. Поръчай портрет за мама с думите „Успяхме, мамо!“',
 'Татко пусна седалката и ти полетя. Подари му портрет от първата ти победа на две колела.',
 'Баба все казва, че си има всичко. Подари ѝ точно това — всички вас в един портрет.',
 'Нека и правнуците видят колко се обичаха. Поръчай за семейството си портрет на баба и дядо.',
 'От едно кафе до обща фамилия. Изненадай любовта си с портрет от първата ви среща.',
 'Тук двама души станаха семейство. Превърни сватбената снимка на родителите си в подарък за юбилея им.',
 'Чия усмивка е наследило детето ти? Подари му отговора в портрет на три поколения.'
]:[
 'The sea will be there next summer. Order a family portrait of the summer you still carried him in your arms.',
 'Dare to say “I do” again? Give your love an anniversary portrait of the day you first said it.',
 'Still hear those paws on the stairs? Order a portrait for the spot by the door where your best friend waited.',
 'One umbrella was enough for two. Give your love a portrait of that rainy day.',
 'Does he know he’s going to be a dad? Order a portrait with a first note from the baby — “Hello, Daddy!”',
 'Once, your whole world fit in your hands. Keep that first embrace in a handcrafted portrait.',
 'To him it was a game. To you it was flying. Give Dad a portrait of the day you touched the sky.',
 'What did she wish for at five? For her eighteenth, give her a portrait with those five little candles.',
 'Remember the hand you let go of at the school gates? Give Mum a portrait of your first day.',
 'Only your name is on the degree. Order a portrait for Mum that says “We did it, Mum!”',
 'Dad let go of the saddle and you took off. Give him a portrait of your first victory on two wheels.',
 'Grandma says she has everything. Give her exactly that — all of you in one portrait.',
 'Show their great-grandchildren how much they loved each other. Order a portrait of Grandma and Grandpa.',
 'From sharing a coffee to sharing a name. Surprise your love with a portrait of your first date.',
 'Two people became a family here. Turn your parents’ wedding photo into an anniversary portrait.',
 'Whose smile did your child inherit? Give them the answer in a portrait of three generations.'
]
const gallery=document.querySelector('#quotes')
const extra=bg?['Още сме си ние.','Оттук започнахме.','Преди да кажем „Да“.','Всички у дома.']:['Still us.','Where we began.','Before we said “I do”.','All of us, together.']
extra.forEach(text=>{
 const b=document.createElement('button')
 b.textContent=text

 gallery.append(b)
})
const pairs=["memory-0","memory-1","memory-2","memory-3","memory-4","memory-5","couples-hd","memory-6"]
const cards=[...gallery.children]
let open=null
function flip(card){
 if(open){open.classList.remove('turned');open.setAttribute('aria-expanded','false')}
 open=card
 if(card){card.classList.add('turned');card.setAttribute('aria-expanded','true')}
 schedule()
}
function buildCard(button,i){
 if(button.classList.contains('keepsake'))return
 const use=()=>{note.value=i===4?(bg?'Здравей, татко!':'Hello, Daddy!'):caption;choose(+finishes.value)}
 const caption=button.textContent
 const front=document.createElement('span'),back=document.createElement('span')
 front.className='photoSide'
 back.className='noteSide'
 front.textContent=caption
 const photo=new Image()
 photo.alt=""
 photo.loading="lazy"
 photo.decoding="async"
 const pair=pairs[Math.floor(i/2)]
 photo.src=(pair==='couples-hd'?'':previewDirectory)+pair+'.webp'
 photo.style.objectPosition=i%2?"right":"left"
 front.prepend(photo)
 back.innerHTML='<span>'+slogans[i]+'</span><u>'+(bg?'Поръчай портрет':'Order a portrait')+' ↗</u>'
 button.replaceChildren(front,back)
 button.className='keepsake'
 button.setAttribute('aria-expanded','false')
 button.type='button'
 button.onpointermove=e=>{if(!busy&&e.pointerType==='mouse'&&open!==button)flip(button)}
 button.onpointerleave=e=>{if(e.pointerType==='mouse'&&open===button)flip(null)}
 button.onclick=()=>{if(busy)return;if(open!==button)return flip(button);flip(null);use()}
 button.onkeydown=e=>{if(e.key==='Escape')flip(null)}
 button.onblur=()=>{if(open===button)flip(null)}
}
document.addEventListener('click',e=>{if(open&&!open.contains(e.target))flip(null)})
const controls=document.createElement('div')
controls.className='giftControls'
controls.innerHTML='<button type="button" aria-label="'+(bg?'Предишен ред':'Previous row')+'">←</button><button type="button"></button><button type="button" aria-label="'+(bg?'Следващ ред':'Next row')+'">→</button>'
gallery.after(controls)
const [prev,pause,next]=controls.children
let visible=false,paused=reduced.matches,timer,start=0,busy=false
let expanded=false
const more=document.createElement('button')
more.type='button'
more.className='allGifts'
more.setAttribute('aria-controls','quotes')
controls.append(more)
function labelMore(){
 more.setAttribute('aria-expanded',String(expanded))
 more.textContent=expanded?(bg?'Покажи по-малко ↑':'Show less ↑'):(bg?'Виж всички ':'View all ')+cards.length+' ↗'
}
labelMore()
more.onclick=()=>{
 expanded=!expanded
 flip(null)
 labelMore()
 gallery.classList.toggle('allCards',expanded)
 for(const b of [prev,pause,next])b.hidden=expanded
 cards.forEach((card,i)=>{
  if(expanded)buildCard(card,i)
  card.hidden=!expanded
  card.style.removeProperty('grid-area')
  card.style.setProperty('--delay',i*40+'ms')
 })
 if(!expanded)position(row(start))
 document.getElementById('gift').scrollIntoView({block:'start',behavior:reduced.matches?'instant':'smooth'})
}
function schedule(){
 clearTimeout(timer)
 pause.textContent=paused?(bg?'Пусни':'Play'):(bg?'Пауза':'Pause')
 if(!expanded&&visible&&!paused&&!open&&!document.hidden&&!gallery.matches(':focus-visible')&&!gallery.querySelector(':focus-visible')){
  timer=setTimeout(()=>move(3),2500)
 }
}
function row(n){return [0,1,2].map(j=>cards[(n+j)%cards.length])}
function position(list){
 list.forEach((card,j)=>{
  buildCard(card,cards.indexOf(card))
  card.hidden=false
  card.style.gridArea='1 / '+(j+1)
  card.style.transformOrigin=['left','center','right'][j]+' center'
  card.style.setProperty('--anchor',['left','center','right'][j])
 })
}
function move(step){
 if(busy||expanded)return
 flip(null)
 const old=row(start)
 start=(start+step+cards.length)%cards.length
 const incoming=row(start)
 position(incoming)
 const finish=()=>{
  old.forEach(card=>card.hidden=true)
  gallery.classList.remove('dropping')
  busy=false;more.disabled=false
 }
 if(reduced.matches||!gallery.animate){finish();return}
 busy=true;more.disabled=true
 gallery.classList.add('dropping')
 const duration=420
 const effects=[...old,...incoming].map((card,i)=>{
  const y=i<3?[0,117]:[-117,0]
  return card.animate(y.map(v=>({transform:'translate3d(0,'+v+'%,0)',opacity:v?0:1})),{duration,easing:'cubic-bezier(.44,.02,.22,1)',fill:'both'})
 })
 Promise.allSettled(effects.map(a=>a.finished)).then(()=>{
  finish()
  effects.forEach(a=>a.cancel())
 })
}
cards.forEach(card=>card.hidden=true)
position(row(0))
// Prepare the other rows close to the gallery, keeping autoplay and touch instant.
if(window.IntersectionObserver){
 const prepare=new IntersectionObserver(entries=>{
  if(!entries.some(entry=>entry.isIntersecting))return
  prepare.disconnect()
  cards.forEach(buildCard)
 },{rootMargin:'800px'})
 prepare.observe(gallery)
}else cards.forEach(buildCard)
prev.onclick=()=>move(-3)
next.onclick=()=>move(3)
pause.onclick=()=>{paused=!paused;schedule()}
gallery.addEventListener('focusin',schedule)
gallery.addEventListener('focusout',()=>queueMicrotask(schedule))
document.addEventListener('visibilitychange',schedule)
reduced.addEventListener('change',()=>{paused=reduced.matches;schedule()})
new IntersectionObserver(([entry])=>{
 visible=entry.isIntersecting
 if(!visible&&open)flip(null)
 else schedule()
}).observe(gallery)
schedule()
})()
