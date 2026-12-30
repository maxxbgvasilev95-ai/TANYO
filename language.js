(()=>{
 const en=document.documentElement.lang==='en'
 const link=document.createElement('a')
 link.className='language'
 link.href=en?'store-bg.html':'store.html'
 link.hreflang=en?'bg':'en'
 link.setAttribute('aria-label',en?'Български':'English')
 link.innerHTML=en?'<b>EN</b> / БГ':'EN / <b>БГ</b>'
 function target(){link.href=(en?'store-bg.html':'store.html')+location.search+location.hash}
 target()
 link.addEventListener('click',target)
 document.querySelector('header .cta').before(link)
})()
