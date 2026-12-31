// The site footer is separate from the controls at the foot of the hero.
;function initMemorialFooter() {
  const footer = document.getElementById('siteFooter')
  const en = document.documentElement.lang === 'en'
  const tr = (bg, english) => en ? english : bg
  const studio = tr('Създай портрет', 'Create a portrait')
  const archive = tr('Семеен архив', 'Family archive')
  const workshop = tr('Как го изработваме', 'How we make it')
  const faq = tr('Чести въпроси', 'FAQ')
  const goStudio = ['order', tr('Към студиото', 'Open the studio')]
  const goCollection = ['forms', tr('Разгледай трите форми', 'Explore the three shapes')]
  const goFAQ = ['faq', faq]

  const guides = {
    photo: {
      label: tr('Избор на снимка', 'Choosing a photo'),
      title: tr('Коя снимка да избера?', 'Which photo should I use?'),
      copy: tr([
        'Избери оригиналния файл с най-добра резолюция. Потърси кадър, в който лицата са на фокус и около тях има малко свободно място. Така ще можеш да ги наместиш и в овал.',
        'Ако снимката е на хартия, постави я на равна повърхност до прозорец. Снимай право отгоре без светкавица, така че да се виждат и четирите ъгъла.',
        'В студиото можеш да пробваш снимка във формат JPG, PNG или WebP.'
      ], [
        'Choose the highest resolution original you have. Look for sharp faces with a little space around them so you can also fit them into an oval.',
        'For a paper print, lay it flat near a window. Photograph it from directly above with the flash off and all four corners in view.',
        'You can try a JPG, PNG or WebP file in the studio.'
      ]),
      link: goStudio
    },
    sizes: {
      label: tr('Форми и размери', 'Shapes and sizes'),
      title: tr('Коя форма подхожда на моята снимка?', 'Which shape suits my photo?'),
      copy: tr([
        'Релефната рамка е в един размер. За нея можеш да избереш перлено бяло, сатенено злато, черен гланц или сребристо.',
        'Овалът насочва погледа към лицето. Правоъгълникът оставя повече място за хората в края на кадъра. И двете плочи са с дебелина около 6 мм.'
      ], [
        'The decorative frame comes in one size with a choice of pearl white, satin gold, gloss black or silver.',
        'The oval draws the eye to a face. The rectangle keeps more of the people near the edges in the picture. Both plaques are about 6 mm thick.'
      ]),
      link: goCollection
    },
    restore: {
      label: tr('Ретуш и цвят', 'Retouching and colour'),
      title: tr('Може ли да запазим оригиналните тонове?', 'Can I keep the original tones?'),
      copy: tr([
        'Да. При ретуша можем да запазим черно-белите тонове или топлия оттенък на старата снимка. Ако искаш цветна версия, посочи кои цветове помниш.',
        'Избери „Оценка за възстановяване“ в студиото. При прегледа на оригинала преценяваме кои драскотини и следи от времето могат да се отстранят.'
      ], [
        'Yes. We can keep the warm sepia or black and white tones when retouching your portrait. If you prefer a colour version, tell us which colours you remember.',
        'Choose “Restoration assessment” in the studio. We review the original to see which scratches and other marks we can remove.'
      ]),
      link: ['past', tr('Виж примери за реставрация', 'See restoration examples')]
    },
    materials: {
      label: tr('Камък и смола', 'Stone and resin'),
      title: tr('От какво е направен портретът?', 'What is the portrait made of?'),
      copy: tr([
        'Отливаме рамката от технически камък в професионална силиконова форма. Тя улавя и най-фините линии на цветята и перлите около портрета.',
        'Печатаме снимката директно върху камъка с UV мастила. При рамката печатът е във вътрешния овал, а при плочите стига до самия ръб. Покриваме изображението с прозрачна епоксидна смола и го полираме на ръка.'
      ], [
        'We cast the frame in engineered stone using a professional silicone mould. It captures the fine lines of the flowers and pearls surrounding the portrait.',
        'We print directly onto the stone with UV inks, inside the oval on a frame and right to the edge on a plaque. Then we cover the print with clear epoxy resin and polish it by hand.'
      ]),
      link: ['craft', workshop]
    },
    delivery: {
      label: tr('Срок и доставка', 'Timing and delivery'),
      title: tr('Кога ще е готов портретът?', 'When will my portrait be ready?'),
      copy: tr([
        'Изработката обикновено отнема 3–5 дни. Изчакваме камъкът и смолата да се втвърдят, преди да завършим портрета на ръка.',
        'В този срок не влиза доставката. Ако подготвяш подарък за определена дата, посочи датата и населеното място в запитването. Срокът за ретуш, начинът и цената на доставката се уточняват отделно.'
      ], [
        'Making a portrait usually takes 3–5 days. We allow time for the stone and resin to set before finishing the portrait by hand.',
        'Allow extra time for delivery. If your gift is for a particular date, include the date and destination in your enquiry. Retouching time, delivery options and shipping costs are confirmed separately.'
      ]),
      link: goStudio
    },
    care: {
      label: tr('Грижа за портрета', 'Portrait care'),
      title: tr('Как да запазя блясъка?', 'How do I keep the shine?'),
      copy: tr([
        'Почиствай гладката повърхност с мека, чиста микрофибърна кърпа. Забърсвай леко, без да натискаш. За фините орнаменти използвай мека суха четка.',
        'Избягвай груби гъби, абразивни препарати и разтворители. Избери място, където портретът няма да стои дълго на пряко слънце.'
      ], [
        'Gently wipe the glossy surface with a clean microfibre cloth. Use a soft, dry brush to lift dust from the fine details of the frame.',
        'Avoid rough sponges, abrasives and solvents. Pick a spot out of prolonged direct sunlight.'
      ]),
      link: goFAQ
    },
    enquiry: {
      label: tr('Как да направя запитване', 'How to make an enquiry'),
      title: tr('Подготви запитване в студиото', 'Prepare an enquiry in the studio'),
      copy: tr([
        'Избери форма и размер или цвят на рамката. Добави снимката, намести я и по желание напиши посвещение. За стара снимка избери „Оценка за възстановяване“.',
        'Натисни „Преглед на запитването“, после „Запази текста“. Ще получиш файл Memorial.txt с избраните настройки. Приложи оригиналната снимка отделно, когато изпращаш запитването.',
        'Запазването на файла не изпраща запитване и не създава поръчка.'
      ], [
        'Pick a shape and size or a frame finish. Add and position your photo, then write a dedication if you wish. For an old photo, select “Restoration assessment”.',
        'Select “Review enquiry”, then “Save text”. You will get a file called Memorial.txt with your choices. Attach your original photo separately when you send the enquiry.',
        'Saving the file does not send an enquiry or place an order.'
      ]),
      link: goStudio
    },
    price: {
      label: tr('Цена и плащане', 'Pricing and payment'),
      title: tr('Как се определя цената?', 'How is the price worked out?'),
      copy: tr([
        'За да уточним цената, преглеждаме снимката и избраните форма, размер и покритие. Ако е нужен ретуш, обсъждаме какво може да се възстанови.',
        'Уточняваме крайната цена, разходите за доставка и начина на плащане, преди да потвърдиш поръчката. В студиото няма онлайн плащане.'
      ], [
        'We review the photo and your choice of shape, size and finish before quoting a price. If retouching is needed, we discuss what can be restored.',
        'The total price, delivery costs and payment method are agreed before you confirm the order. The studio does not take payments.'
      ]),
      link: goStudio
    },
    changes: {
      label: tr('Промени и рекламации', 'Changes and claims'),
      title: tr('Промяна или проблем с портрета', 'Making a change or reporting a problem'),
      copy: tr([
        'Провери кадрирането и правописа на посвещението преди потвърждение. Ако забележиш грешка по-късно, съобщи за нея възможно най-скоро. Възможността за промяна зависи от етапа на изработка.',
        'Ако портретът пристигне повреден или се различава от уговореното, опиши проблема. Снимки на целия портрет, засегнатото място и опаковката ще помогнат при прегледа на рекламацията.'
      ], [
        'Check the crop and spelling of your dedication before confirming. If you notice a mistake later, let us know as soon as possible. Changes depend on the stage of production.',
        'If your portrait arrives damaged or differs from what was agreed, describe the issue. Photos of the whole portrait, the affected area and the packaging will help us review your claim.'
      ]),
      link: goFAQ
    },
    privacy: {
      label: tr('Поверителност и бисквитки', 'Privacy and cookies'),
      title: tr('Твоята снимка и личните ти данни', 'Your photo and personal data'),
      copy: tr([
        'Когато избереш снимка, студиото я показва локално на устройството ти. Можеш да я видиш в избраната форма и в примерните интериори. Сайтът не я изпраща автоматично и не я публикува в галерията.',
        'Избери „Премахни снимката“, за да я махнеш от прегледа. Запазеният файл Memorial.txt съдържа настройките и посвещението, без самата снимка. Той остава на устройството ти, докато го изтриеш.',
        'Студиото не използва бисквитки за съхранение на снимката или за рекламно проследяване. Доставчикът на хостинг може да обработва технически данни за работата и сигурността на сайта.'
      ], [
        'The studio previews your photo on your device, including in the sample interiors. The site does not send it automatically or publish it in the gallery.',
        'Choose “Remove photo” to clear the preview. The Memorial.txt file contains your settings and dedication, without the photo. The file stays on your device until you delete it.',
        'The studio does not use cookies to store your photo or track you for advertising. The hosting provider may process technical data to operate and secure the site.'
      ]),
      link: goStudio
    },
    terms: {
      label: tr('Условия за ползване', 'Terms of use'),
      title: tr('Условия за ползване на студиото', 'Studio terms of use'),
      copy: tr([
        'Използвай снимки, за които имаш право на възпроизвеждане и необходимото съгласие на хората в кадъра.',
        'Прегледът помага да избереш форма, цвят и кадриране. Размерът в примерните интериори е ориентировъчен. Цветовете на екрана и отраженията върху смолата може да се различават от тези на готовия портрет.',
        'В студиото подготвяш чернова. Цената, точните размери и срокът се уточняват след преглед на оригиналната снимка.'
      ], [
        'Use photos you have the right to reproduce and the necessary permission from the people pictured.',
        'The preview helps you choose a shape, finish and crop. The scale in the sample rooms is approximate. Screen colours and reflections in resin may differ from the finished portrait.',
        'The studio prepares a draft. The price, exact dimensions and timing are confirmed after review of the original photo.'
      ]),
      link: goCollection
    }
  }

  const symbols = {
    photo: '<rect x="3" y="5" width="26" height="22" rx="3"/><circle cx="11" cy="12" r="2.7"/><path d="m3 23 7-5.8 4 3.2 7.5-8L29 20M14 20.4l-3.5 3.7"/>',
    sizes: '<ellipse cx="11" cy="16" rx="8.5" ry="12"/><path d="M19 5h10v22H19M24 10h5m-3 6h3m-5 6h5"/>',
    restore: '<path d="m3 25 16-16 4 4L7 29ZM15 13l4 4M9 3v8M5 7h8m12 13v8m-4-4h8M26 2v5m-2.5-2.5h5"/>',
    materials: '<path d="M17 3Q7 15 7 20a10 10 0 0 0 20 0q0-5-10-17ZM11 20a6 6 0 0 0 5 6M5 3q0 5 4 5-4 0-4 5 0-5-4-5 4 0 4-5Z"/>',
    delivery: '<path d="M3 23V7h16v16H10m-7 0h1m15-11h6l4 6v5h-2m-8 0h2m2-11v6h6M3 12h8m-8 4h5"/><circle cx="7" cy="24" r="3"/><circle cx="24" cy="24" r="3"/>',
    care: '<path d="M16 2.5C13 5 8 6.5 4.5 7v7C4.5 22 11 27.5 16 30c5-2.5 11.5-8 11.5-16V7C24 6.5 19 5 16 2.5Z"/><path d="M16 22c-2-2-7-5-7-8a3.7 3.7 0 0 1 7-1.6 3.7 3.7 0 0 1 7 1.6c0 3-5 6-7 8Z"/>'
  }
  const svg = (paths, view = '0 0 32 32') =>
    `<svg aria-hidden="true" viewBox="${view}" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`
  const infinity = svg('<path d="M15 19C12 15.8 11 15 9.3 15a4 4 0 0 0 0 8C13 23 17 15 20.7 15a4 4 0 0 1 0 8C19 23 18 22.2 15 19Z"/>', '3 13 24 12')
  const arrow = svg('<path d="M5 19 19 5M6 5h13v13"/>','0 0 24 24')
  const link = (id, name) => `<a href="#${id}">${name}</a>`
  const topic = key => `<button type="button" data-topic="${key}" aria-haspopup="dialog" aria-controls="footerGuide">
      ${symbols[key] ? `<span class="footIcon">${svg(symbols[key])}</span>` : ''}
      <span>${guides[key].label}</span></button>`
  const group = (title, items) => `<details><summary>${title}</summary>
      <nav aria-label="${title}">${items.join('')}</nav></details>`
  const groups = [
    group(tr('Портрети', 'Portraits'), [
      link('forms', tr('Трите форми', 'All three shapes')),
      link('range', tr('Цветове на рамката', 'Frame finishes')),
      link('oval', tr('Овален портрет', 'Oval portrait')),
      link('rectangle', tr('Правоъгълен портрет', 'Rectangular portrait'))
    ]),
    group(tr('Ателие', 'Workshop'), [
      link('past', archive),
      link('gift', tr('Идеи за посвещение', 'Dedication ideas')),
      link('layers', tr('Анатомия на портрета', 'Anatomy of a portrait')),
      link('craft', workshop)
    ]),
    group(tr('Помощ', 'Help'), [
      topic('enquiry'), topic('price'), topic('changes'), link('faq', faq)
    ])
  ]
  const lang = en ? 'bg' : 'en'
  footer.innerHTML = `
    <div class="footStrip">
      <div class="footWrap footTopics" role="group" aria-label="${tr('Полезно за портрета', 'Portrait guides')}">
        ${Object.keys(symbols).map(topic).join('')}
      </div>
    </div>
    <div class="footWrap">
      <div class="footColumns">
        <div class="footIntro">
          <a class="footLogo" href="#home">${infinity}MEMORIAL</a>
          <p>${tr('Превръщаме твоята снимка в ръчно изработен портрет върху технически камък.', 'We turn your photo into a portrait handcrafted on engineered stone.')}</p>
          <a class="footAction" href="#order">${studio} ${arrow}</a>
        </div>
        ${groups.join('')}
      </div>
      <div class="footMeta">
        <span class="footCopyright">© ${new Date().getFullYear()} MEMORIAL</span>
        <div class="footPolicies">${topic('terms')}${topic('privacy')}</div>
        <a class="footLanguage" hreflang="${lang}" lang="${lang}">${en ? 'Български' : 'English'}</a>
        <a class="footTop" href="#home">${tr('Нагоре', 'Back to top')} ${svg('<path d="M12 21V3m-7 7 7-7 7 7"/>','0 0 24 24')}</a>
      </div>
    </div>`

  const language = footer.querySelector('.footLanguage')
  const syncLanguage = () => {
    language.href = (en ? 'store-bg.html' : 'store.html') + location.search + '#siteFooter'
  }
  syncLanguage()
  document.querySelector('header select').addEventListener('change', syncLanguage)

  const compact = matchMedia('(max-width: 700px)')
  const setColumns = () => {
    for (const column of footer.querySelectorAll('details')) {
      column.open = !compact.matches || column.contains(document.activeElement)
    }
  }
  setColumns()
  compact.addEventListener('change', setColumns)

  const dialog = document.createElement('dialog')
  dialog.id = 'footerGuide'
  dialog.setAttribute('aria-labelledby', 'footerTitle')
  dialog.innerHTML = `<div class="guidePanel">
    <button class="guideClose" type="button" aria-label="${tr('Затвори', 'Close')}" autofocus>${svg('<path d="m5 5 14 14m0-14L5 19"/>','0 0 24 24')}</button>
    <div class="guideMark">${infinity} MEMORIAL</div>
    <h2 id="footerTitle"></h2>
    <div class="guideBody"></div>
    <a class="guideLink" href="#order">${studio} ${arrow}</a></div>`
  document.body.append(dialog)
  const body = dialog.querySelector('.guideBody')
  const next = dialog.querySelector('.guideLink')
  dialog.querySelector('.guideClose').onclick = () => dialog.close()
  dialog.onclick = event => {
    if (event.target === dialog) dialog.close()
  }
  next.onclick = () => dialog.close()

  footer.addEventListener('click', event => {
    const trigger = event.target.closest('button[data-topic]')
    if (!trigger) return
    const key = trigger.dataset.topic
    const {title, copy, link: [target, label]} = guides[key]
    dialog.querySelector('h2').textContent = title
    body.innerHTML = copy.map(text => `<p>${text}</p>`).join('')
    if (key === 'sizes') {
      // Use the studio catalogue so the two lists stay in sync.
      for (const [id, name] of [[1, tr('Овал', 'Oval')], [2, tr('Правоъгълник', 'Rectangle')]]) {
        const sizes = portraitForms.sizeOptions(id)
        body.insertAdjacentHTML('beforeend', `<h3>${name}</h3><ul>${sizes.map(size => `<li>${size}</li>`).join('')}</ul>`)
      }
    }
    next.href = '#' + target
    next.innerHTML = label + arrow
    dialog.showModal()
    dialog.scrollTop = 0
  })
}
// Yield to the visible studio and header before constructing footer guides.
if(location.hash) initMemorialFooter()
else if(window.scheduler?.postTask) scheduler.postTask(initMemorialFooter,{priority:'background'})
else setTimeout(initMemorialFooter,0)
