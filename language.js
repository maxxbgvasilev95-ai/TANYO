(()=>{
 const en=document.documentElement.lang==='en'
 const link=document.createElement('a')
 link.className='language'
 link.href=en?'store-bg.html':'store.html'
 link.hreflang=en?'bg':'en'
 link.setAttribute('aria-label',en?'Български':'English')
 link.innerHTML=en?'<b>EN</b> / БГ':'EN / <b>БГ</b>'
 function target(){
  const hash=location.hash==='#rooms'?'#order':location.hash
  link.href=(en?'store-bg.html':'store.html')+location.search+hash
 }
 target()
 link.addEventListener('click',target)
 document.querySelector('header .cta').before(link)
 // Each language is a separate document. Protect unsaved local edits.
 document.addEventListener('click',e=>{
  if(e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||!e.target.closest('a[hreflang]'))return
  if(!document.querySelector('#sample .hasUpload')&&!document.querySelector('#order textarea').value.trim())return
  const prompt=en?'Switch to Bulgarian? Your photo and dedication will be cleared from the studio.':'Да преминем ли на английски? Снимката и посвещението ще се изчистят от студиото.'
  if(!window.confirm(prompt))e.preventDefault()
 })
})()
