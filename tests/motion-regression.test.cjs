const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const between=(s,a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)));
const node=()=>({style:{setProperty(k,v){this[k]=v}},classList:{toggle(){}},setAttribute(k,v){this[k]=v},textContent:'',tabIndex:0});
function hero(file){
 const src=read(file);
 return new Function(`
 let cards=Array.from({length:4},()=>node()),dots=Array.from({length:4},()=>node()),memories=Array.from({length:4},()=>node()),
 items=Array.from({length:4},(_,i)=>['Frame '+(i+1),'Who '+i,'Title '+i,'#aaa','#bbb']),
 active=-1,t=0,dest=0,id=0,local=false,v=2,scrollY=0,innerHeight=760,innerWidth=390,
 rafs=new Map(),timers=new Map(),seq=0,now=0,offscreen=false,paused=false;
 const reduced={matches:false},mobile={matches:true},document={hidden:false,querySelectorAll:q=>q==='.memory'?memories:[]};
 const article={offsetHeight:760},house={offsetHeight:1760,querySelector:()=>article,getBoundingClientRect:()=>offscreen?{top:-4000,bottom:-200}:{top:-scrollY,bottom:1760-scrollY},classList:{toggle(k,v){paused=v}}};
 const elements=new Map();
 function $(q){if(q==='#home')return house;if(q==='.detail svg')return null;if(!elements.has(q))elements.set(q,q==='#finish'?{options:[]}:node());return elements.get(q)}
 function requestAnimationFrame(fn){const key=++seq;rafs.set(key,fn);return key}
 function cancelAnimationFrame(key){rafs.delete(key)}
 function setTimeout(fn){const key=++seq;timers.set(key,fn);return key}
 function clearTimeout(key){timers.delete(key)}
 function scrollTo(opts){scrollY=opts.top}
 function syncShop(){}
 function momentAt(i){$('h1').textContent='Moment '+i}
 ${between(src,'const mod4=','items.forEach')}
 ${between(src,'function render(){',"$('#prev').onclick")}
 function state(){return {active,t,dest,scrollY,paused,frames:rafs.size,timers:timers.size,progress:$('#line div').style.transform,title:$('h1').textContent,caption:$('#caption').textContent,intro:$('.intro').style.opacity,image:memories.map(m=>m.style.opacity),pressed:dots.map(d=>d['aria-pressed'])}}
 function step(){now+=1000/60;const batch=[...rafs];rafs.clear();for(const [,f]of batch)f(now);return state()}
 function tickTimers(){const batch=[...timers];timers.clear();for(const [,f]of batch)f()}
 return {state,step,tickTimers,go,init(n){active=-1;t=dest=n;scrollY=n*rangeOfHero()/3;lastScroll=scrollY;render()},scroll(y){scrollY=y;update({type:'scroll'})},resize(h,articleH,homeH){innerHeight=h;article.offsetHeight=articleH;house.offsetHeight=homeH;update({type:'resize'})},hidden(){offscreen=true;update({type:'scroll'})},reduce(){reduced.matches=true;schedule()}};
 `)( );
}
for(const file of ['store.js','en-store.js']){
 // node factory is intentionally lexical, injected via global minimal stub.
 test(file+' wrap, displayed scene, shared fade',()=>{
  global.node=node;const h=hero(file);h.init(3);h.go(4);
  for(let j=0;j<90;j++){
   const s=h.step();assert.equal(s.progress,'scaleX('+((s.active+1)/4)+')');
   assert.equal(s.title,'Moment '+s.active);assert.ok(s.caption.startsWith('Frame '+(s.active+1)));
   assert.equal(s.pressed.filter(Boolean).length,1);assert.equal(s.pressed[s.active],true);
   assert.equal(s.image[s.active],s.intro);assert.ok(s.image.every((x,i)=>i===s.active||x===0));
  }
  assert.equal(h.state().active,0);assert.equal(h.state().frames,0);
  h.go(-1);for(let j=0;j<90;j++){const s=h.step();assert.equal(s.progress,'scaleX('+((s.active+1)/4)+')')}
  assert.equal(h.state().active,3);assert.equal(h.state().frames,0);
 });
 test(file+' micro-scroll keeps settle and scroll aligns',()=>{
  global.node=node;const h=hero(file);h.init(0);h.scroll(130);
  assert.equal(h.state().timers,1);h.scroll(130.5);assert.equal(h.state().timers,1);
  h.tickTimers();for(let i=0;i<80;i++)h.step();assert.equal(h.state().dest,0);assert.equal(h.state().scrollY,0);assert.equal(h.state().t,0);
 });
 test(file+' resize does not replace selected scene, offscreen pause, reduced motion',()=>{
  global.node=node;const h=hero(file);h.init(1);h.resize(844,760,1760);assert.equal(h.state().dest,1);
  h.resize(844,844,2200);assert.equal(h.state().dest,1);
  assert.ok(Math.abs(h.state().scrollY-1356/3)<0.0001);
  h.go(2);h.reduce();assert.equal(h.state().active,2);assert.equal(h.state().intro,1);assert.equal(h.state().frames,0);
  h.hidden();assert.equal(h.state().paused,true);assert.equal(h.state().frames,0);
 });
}
for(const file of ['atelier.js','en-atelier.js']){
 test(file+' photo and text share opacity around scene boundary and end',()=>{
  global.node=node;const src=read(file);
  const run=new Function(`
   let active=-1,pending=false,progress=0;
   const craft={offsetHeight:1100,getBoundingClientRect(){return {top:-progress*1000,bottom:1100-progress*1000}}},reel={parentElement:{offsetHeight:100}},innerHeight=1000,document={hidden:false},reduced={matches:false};
   const scenes=Array.from({length:6},()=>({layer:node(),page:node(),btn:node(),photo:node()}));
   ${between(src,'function distance()','function update()')}
   return (p,reducedMotion=false)=>{progress=p;reduced.matches=reducedMotion;draw();return {active,scenes}};
  `)();
  for(const p of [0,.16,.17,.34,.5,.84,1]){const {active,scenes}=run(p);assert.ok(scenes.every(({layer,page},i)=>layer.style.opacity===page.style.opacity&&(i===active||layer.style.opacity===0)))}
  let x=run(1);assert.equal(x.active,5);assert.equal(x.scenes[5].layer.style.opacity,1);
  assert.equal(run(.17,true).scenes[1].layer.style.opacity,1);
 });
}
for(const file of ['layers.js','en-layers.js']){
 test(file+' making photo and text share opacity, no older scene ghost',()=>{
  global.node=node;const src=read(file);
  const run=new Function(`
  let last=-1,queued=false,exploded=false,progress=0;
  const shotNodes=Array.from({length:4},()=>node()),txt=[node(),node(),node()],map=new Map(),scene=node();
  scene.offsetHeight=100;
  const root={style:node().style,getBoundingClientRect(){return {top:-progress*430,bottom:530-progress*430,height:530}},querySelector(q){if(!map.has(q))map.set(q,node());return map.get(q)},querySelectorAll(){return txt}};
  const pages=Array.from({length:4},(_,i)=>['Label'+i,'Title'+i,'Body'+i]),processSteps=pages,buttons=Array.from({length:4},()=>node()),toggle=node(),stage={offsetWidth:400},reduced={matches:false},document={hidden:false},innerHeight=600,stops=[0,.37,.69,.97],ease=x=>{x=Math.max(0,Math.min(x,1));return x*x*(3-2*x)},shots=shotNodes;
  ${between(src,'function renderLayers(){','function queue()')}
  return (p,rm=false)=>{progress=p;reduced.matches=rm;renderLayers();return {last,txt,shots}};
  `)();
  for(const p of [.24,.2601,.28,.56,.839,.841,1]){const {last,txt,shots}=run(p);assert.ok(txt.every(e=>e.style.opacity===shots[last].style.opacity));assert.ok(shots.every((s,i)=>i===last?s.style.visibility==='visible':s.style.visibility==='hidden'&&s.style.opacity===0))}
  const rm=run(.2601,true);assert.equal(rm.shots[1].style.opacity,1);assert.equal(rm.shots[1].style.transform,'none');
 });
}
