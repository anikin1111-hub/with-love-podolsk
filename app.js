
import {studio as s} from './data.js?v=23'
const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)]
const tel='tel:+'+s.phone.replace(/\D/g,''), external=(url,title,c='line')=>url?`<a class="${c}" href="${url}" rel="noreferrer">${title}</a>`:''
const logo=`<a class="logo" href="#home">${s.name}<span>${s.tagline}</span></a>`
const nav=Object.entries(s.nav).map(([id,t])=>`<a href="#${id}">${t}</a>`).join('')
const channels=[['Telegram',s.telegram],['WhatsApp',s.whatsapp],['ВКонтакте',s.vkChat]].filter(a=>a[1])
const socials='<div class="socials">'+[external(s.channel,'Telegram-канал'),external(s.vk,'Сообщество ВК')].join('')+'</div>'
const icons={
 Telegram:'<path d="M2 11 22 3l-4 18-7-6 7-8-10 7z"/>',
 WhatsApp:'<path d="M4 17a9 9 0 1 1 3 3l-5 2z"/><path d="M8 7c-3 3 6 12 9 9l-3-3-2 1-3-3 1-2z"/>',
 ВКонтакте:'<path d="M2 6q.4 12 11 12v-5q4 .4 6 5h3q-1-4-5-7 3-2 4-5h-3q-2 4-5 5V6h-3v9Q6 13 5 6z"/>'}
const icon=t=>`<svg width="20" height="20" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round">${icons[t]}</svg>`
const links=(text='')=>'<div class="messengers">'+channels.map(([t,url])=>external(url+(text&&t!=='ВКонтакте'?'?text='+encodeURIComponent(text):''),icon(t)+(text?'Открыть ':'')+t,'btn')).join('')+'</div>'
const alternatives=[
 ['Telegram', s.telegram, '@'+s.telegram.split('/').pop()],
 ['WhatsApp',s.whatsapp,s.phone],
 ['Telegram-канал',s.channel,'@'+s.channel.split('/').pop()],
 ['ВКонтакте',s.vk,'vk.ru/studio_with_love']
]
const contactList=()=>`<details class="backup"><summary>Контакты для копирования</summary>${alternatives.map(([name,url,label])=>`<div><a href="${url}">${label}</a><button type="button" aria-label="Скопировать контакт ${name}" data-copy="${label}">Копировать</button></div>`).join('')}</details>`
const arrows=`<button aria-label="Предыдущий образ" class="prev"></button><button class="next" aria-label="Следующий образ"></button>`
const options=arr=>arr.map(x=>`<option>${x}</option>`).join('')
const photoLink=external(s.maps+'gallery/','Больше работ в Яндекс Картах')
const phone=`<a href="${tel}">${s.phone}</a>`
const heart='<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M12 21 3.5 12C-2 5 7-1 12 6c5-7 14-1 8.5 6Z"/></svg>'
const jewel='<svg aria-hidden="true" class="jewel" width="17" height="22" viewBox="0 0 18 24" fill="none"><path d="M9 1Q9 11 17 12Q9 13 9 23Q9 13 1 12Q9 11 9 1Z" stroke="currentColor"/><circle cx="9" cy="12" r="1.5" fill="currentColor"/></svg>'
const sprigArt=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 620" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75">
<path class="stem" pathLength="1" style="--speed:1.55" d="M-5 618C93 510 22 367 99 263S159 131 166 75"/><path class="stem" pathLength="1" style="--speed:2.16" d="M-2 619C105 494 21 370 114 247"/>
<g class="unfurl" style="transform-origin:65px 341px;--start:34;--rate:0.04167"><path d="M65 341C46 315 14 279 17 200C59 246 73 265 65 341ZM65 341Q60 287 17 200M48 282L44 251M42 273L27 258M59 308L59 285"/></g>
<g class="unfurl" style="transform-origin:60px 385px;--start:29;--rate:0.04167"><path d="M60 385C113 315 165 368 218 245C185 290 107 271 60 385ZM60 385C114 303 162 334 218 245M123 329L153 321M145 315L168 294M100 344L116 320"/></g>
<g class="unfurl" style="transform-origin:48px 501px;--start:15;--rate:0.04167"><path d="M48 501C90 424 141 457 190 380C155 401 83 378 48 501ZM48 501C86 420 150 428 190 380"/></g>
<g class="unfurl" style="transform-origin:88px 281px;--start:43;--rate:0.04167"><path d="M88 281Q142 218 201 189M134 217Q158 202 171 170M110 249Q131 240 152 240M66 421Q86 394 120 386"/></g>
<g class="unfurl" style="transform-origin:132px 223px;--start:49;--rate:0.04167"><path d="M132 223C178 210 166 149 217 118C221 163 186 195 132 223M217 118Q202 173 156 206"/></g>
<g class="unfurl" style="transform-origin:157px 162px;--start:55;--rate:0.04167"><path d="M157 162Q145 116 93 86M143 134Q125 103 129 65M114 234C111 189 48 163 64 101C90 147 130 145 114 234ZM64 101Q75 151 94 166T114 234"/></g>
<g class="unfurl" style="transform-origin:166px 77px;--start:66;--rate:0.04167"><path d="M166 77C149 53 160 31 182 11C193 36 189 59 166 77ZM166 77Q168 43 182 11M166 77Q176 54 189 47M166 77Q169 55 158 45"/></g>
<g class="unfurl" style="transform-origin:93px 86px;--start:77;--rate:0.04762"><g transform="translate(93 86) rotate(-63) scale(.63) translate(-166 -77)"><path d="M166 77C149 53 160 31 182 11C193 36 189 59 166 77ZM166 77Q168 43 182 11M166 77Q176 54 189 47M166 77Q169 55 158 45"/></g></g>
<g class="unfurl" style="transform-origin:129px 65px;--start:79;--rate:0.04762"><g transform="translate(129 65) rotate(-18) scale(.46) translate(-166 -77)"><path d="M166 77C149 53 160 31 182 11C193 36 189 59 166 77ZM166 77Q168 43 182 11M166 77Q176 54 189 47M166 77Q169 55 158 45"/></g></g>
<g class="unfurl" style="transform-origin:201px 189px;--start:65;--rate:0.04167"><g transform="translate(201 189) rotate(44) scale(.55) translate(-166 -77)"><path d="M166 77C149 53 160 31 182 11C193 36 189 59 166 77ZM166 77Q168 43 182 11M166 77Q176 54 189 47M166 77Q169 55 158 45"/></g></g>
<g class="unfurl" style="transform-origin:152px 240px;--start:64;--rate:0.04167"><g transform="translate(152 240) rotate(77) scale(.38) translate(-166 -77)"><path d="M166 77C149 53 160 31 182 11C193 36 189 59 166 77ZM166 77Q168 43 182 11M166 77Q176 54 189 47M166 77Q169 55 158 45"/></g></g>
<g class="unfurl" style="transform-origin:120px 386px;--start:64;--rate:0.04167"><g transform="translate(120 386) rotate(56) scale(.54) translate(-166 -77)"><path d="M166 77C149 53 160 31 182 11C193 36 189 59 166 77ZM166 77Q168 43 182 11M166 77Q176 54 189 47M166 77Q169 55 158 45"/></g></g>
<g class="unfurl" style="transform-origin:120px 300px;--start:85;--rate:0.06667"><g fill="currentColor" stroke="none"><circle cx="142" cy="24" r="2.6"/><circle cx="149" cy="12" r="1.5"/><circle cx="208" cy="211" r="2.5"/><circle cx="107" cy="378" r="2"/></g></g>
</svg>`
const bloomArt=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 840" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8">
<path class="stem" pathLength="1" style="--speed:1.57" d="M37 855C97 741 155 637 141 476C134 400 155 333 196 252"/><path class="stem" pathLength="1" style="--speed:1.57" d="M45 854C101 745 159 637 145 478C137 393 158 333 198 253"/>
<g class="unfurl" style="transform-origin:145px 547px;--start:34;--rate:0.04167"><path d="M145 547Q162 462 248 411C301 379 337 361 382 284C369 363 352 426 280 450S179 474 145 547ZM146 540C195 417 321 474 382 284M339 355q-9 24-36 49M333 391q-21 7-46 26M254 414l-11 25M229 446l52-1"/></g>
<g class="unfurl" style="transform-origin:134px 422px;--start:46;--rate:0.04167"><path d="M134 422C87 288 1 373 -54 182C-49 352 57 350 134 422M-45 227C-2 352 68 312 134 422M79 357l20 23m-52-38 32 19"/></g>
<g class="unfurl" style="transform-origin:111px 712px;--start:16;--rate:0.04167"><path d="M111 712C174 595 299 714 395 485C296 586 168 543 111 712ZM395 485C301 624 172 586 111 712M318 544l-22 26m-27 21 51-17m-73 1-28 33m-24 13 61-10"/></g>
<g class="unfurl" style="transform-origin:119px 664px;--start:23;--rate:0.04167"><path d="M119 664C120 518 20 473 -57 405M121 649C95 518 55 551 -55 469M116 633C107 584 39 532 5 520"/></g>
<g transform="translate(196 253) rotate(24)">
<g class="unfurl" style="transform-origin:0px 0px;--start:65;--rate:0.04762"><path d="M0 0C-86 10 -180 -38 -198 -113C-173 -96 -123 -119 -74 -85C-39 -60 -26 -24 0 0ZM-196 -111C-118 -81 -76 -62 0 0M-157 -88Q-134 -70 -117 -65M-130 -93Q-91 -75 -76 -59"/></g>
<g class="unfurl" style="transform-origin:0px 0px;--start:68;--rate:0.04762"><path d="M-111 -102Q-156 -145 -139 -209C-103 -199 -83 -203 -58 -179C-12 -136 -8 -55 0 0M-136 -201C-119 -148 -56 -119 -4 -5M-110 -185Q-60 -143 -45 -98M-92 -186Q-46 -148 -39 -107"/></g>
<g class="unfurl" style="transform-origin:0px 0px;--start:72;--rate:0.04762"><path d="M-61 -182C-46 -232 -5 -245 14 -269C33 -219 71 -193 52 -117C45 -82 16 -45 0 0M11 -258C-24 -184 -1 -131 0 0M-39 -182Q-38 -142 -26 -123M-28 -204Q-23 -168 -24 -146M24 -217Q34 -165 13 -81M32 -183Q34 -151 25 -124"/></g>
<g class="unfurl" style="transform-origin:0px 0px;--start:70;--rate:0.04762"><path d="M55 -128C85 -189 144 -172 177 -207C195 -99 124 -31 5 -1M175 -203C137 -123 73 -124 0 0M146 -164Q96 -128 71 -96M133 -137Q103 -109 76 -93M128 -112Q110 -91 89 -80"/></g>
<g class="unfurl" style="transform-origin:0px 0px;--start:66;--rate:0.04762"><path d="M130 -64C184 -75 203 -47 235 -56C174 11 63 20 0 0M225 -52C140 -49 106 5 0 0M152 -42Q129 -37 113 -26M174 -31Q143 -21 135 -21"/></g>
<g class="unfurl" style="transform-origin:0px 0px;--start:79;--rate:0.04762"><path d="M-14 -30Q-1 -47 27 -74M8 -41Q31 -75 40 -77M-24 -37Q-30 -57 -41 -66M12 -19Q40 -40 49 -52M-3 -17Q-5 -54 -14 -66"/></g>
<g class="unfurl" style="transform-origin:0px 0px;--start:79;--rate:0.04762"><g fill="currentColor"><ellipse cx="-41" cy="-66" rx="1.8" ry="3"/><ellipse cx="-14" cy="-66" rx="1.8" ry="3"/><ellipse cx="27" cy="-74" rx="1.8" ry="3"/><circle cx="40" cy="-77" r="2"/><circle cx="49" cy="-52" r="2"/></g></g>
</g>
</svg>`
function margins(reverse=false){
 return [sprigArt,bloomArt].map((_,i)=>{
  const flower=reverse?!i:!!i
  return '<div aria-hidden="true" class="botanical '+(i?'rightStem':'leftStem')+'"><div class="plantFrame">'+(flower?bloomArt:sprigArt)+'</div></div>'
 }).join('')
}
const markup=`<header>${logo}<nav id="menu">${nav}</nav><div class="headerActions"><button id="heartLink" aria-label="Открыть избранное">${heart}<span hidden></span></button><button type="button" class="btn quick" popovertarget="choose">Обсудить дату</button></div><button aria-controls="menu" aria-label="Меню" aria-expanded="false" id="burger"></button></header>
<main><svg width="0" height="0" aria-hidden="true" style="position:absolute"><defs>
<filter id="portrait-detail" color-interpolation-filters="sRGB" x="0%" y="0%" width="100%" height="100%">
<feGaussianBlur in="SourceGraphic" stdDeviation="0.85" edgeMode="duplicate" result="soft"/>
<feComposite in="SourceGraphic" in2="soft" operator="arithmetic" k2="1.32" k3="-0.32"/>
</filter></defs></svg><section id="home"><button class="cover" type="button" aria-label="Рассмотреть и выбрать образ"><img fetchpriority="high" srcset="small-silk.webp 660w, silk.webp 853w" sizes="(max-width:700px) min(100vw, 220px), 1000px" src="${s.covers[0]}" alt="${s.coverAlt[0]}"></button>
<div class="copy"><div class="eyebrow"><span>With Love</span>${jewel}<span>Podolsk</span></div>
<h1>${s.hero[0].replace(' ',' <br>')}<br><i>${s.hero[1]}<svg class="stroke" viewBox="0 0 380 28" aria-hidden="true" fill="none"><path pathLength="1" d="M3 22Q132 -1 320 12C342 14 352 21 361 24C350 12 350 3 356 3C360 3 362 7 362 12C368 0 378 1 376 8C375 14 367 18 361 24" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg></i></h1>
<p>${s.intro}</p><div class="row"><button type="button" class="btn quick" popovertarget="choose">Обсудить дату</button><a href="#portfolio" class="line">Смотреть работы</a></div></div>
<div class="lookTools"><div class="slider" role="group" aria-label="Образы на обложке"><button type="button" id="rotation" aria-label="Приостановить смену фотографий"><svg aria-hidden="true" viewBox="0 0 42 42" fill="none" stroke="currentColor"><circle opacity=".35" cx="21" cy="21" r="18"/><circle class="elapsed" cx="21" cy="21" r="18" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100" stroke-width="1.5"/></svg></button><span id="counter">01</span><span class="track" style="--slides:${s.covers.length}"></span><span>${String(s.covers.length).padStart(2,"0")}</span> ${arrows}</div></div><div class="photoNote" aria-live="polite">${s.captions[0]}</div></section>
<section id="services">${margins()}<div class="label">Услуги</div><h2>${s.servicesTitle.replace("создания образа","<i>создания образа</i>")}</h2>
<div class="cards">${s.services.map(([title,desc,id],i)=>`<article><div class="crop"><img loading="lazy" src="${id}.webp" srcset="small-${id}.webp 320w, ${id}.webp 800w" sizes="(max-width:700px) min(30vw,150px), (max-width:960px) 42vw, 23vw" alt="${title}"></div><div class="serviceNo" aria-hidden="true">${String(i+1).padStart(2,"0")}</div><h3>${title}</h3><p>${desc}</p><a class="line" data-id="${i}" href="#book">Записаться</a></article>`).join('')}</div>
<p>${s.extras} Стоимость обсудим индивидуально.</p><a class="line" href="#match">Помогите подобрать образ</a>${external(s.priceList,'Прайс-лист') }</section>
<section id="portfolio">${margins(true)}<div class="label">Портфолио</div><h2>${s.galleryTitle.replace("With Love","<i>With Love</i>")}</h2>
<div class="filters">${s.filters.map(t=>`<button>${t}</button>`).join('')}<button id="savedFilter">${heart} Избранное <span id="savedCount">0</span></button></div>
<div hidden id="collection"><p>Сохраняйте образы, нажимая на сердечко на фотографии.</p><button class="btn" id="attach">Обсудить подборку</button></div>
<div class="gallery" id="works"></div><button hidden id="more" aria-controls="works" aria-expanded="false"></button><div class="sources">${photoLink}${socials}</div></section>
<section id="match">${margins()}<div class="matchIntro"><div class="label">Подбор образа</div><h2>Что вам <i>к лицу?</i></h2><p>Расскажите о своих планах и предпочтениях. Мы соберём всё в одно сообщение для Любови.</p></div>
<div class="quiz">
<div class="quizTop"><span id="step"></span><progress max="4" value="1" aria-label="Прогресс подбора"></progress></div>
<h3 tabindex="-1" id="question"></h3><div id="options"></div>
<div class="quizFooter"><button id="back" class="line">Назад</button><button id="continue" class="btn">Далее</button></div>
</div></section>
<section id="about">${margins(true)}<div class="portrait"><img class="detail" loading="lazy" src="${s.bookingPhoto}" alt="Гримёрный стол With Love">${s.portrait?`<img loading="lazy" src="${s.portrait}" alt="Работа над укладкой в студии With Love">`:'<span>With<br>Love</span>'}</div><div><div class="label">О студии</div><h2>${s.aboutTitle.replace("к каждой детали","<i>к каждой детали</i>")}</h2>${s.about.map(x=>`<p>${x}</p>`).join('')}<div class="signature">С любовью, Любовь<svg viewBox="0 0 100 48" width="70" aria-hidden="true" fill="none"><path pathLength="1" d="M2 32 Q40 17 62 32 C51 22 48 9 54 8 Q62 6 63 22 C77 -6 92 8 62 32 Q73 38 98 29" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></div><a class="line" href="#book">Обсудить образ</a></div></section>
<section id="book">${margins()}<div class="label">Запись и контакты</div><h2>${s.bookingTitle.replace('ваш образ','<i>ваш образ</i>')}</h2>
<div class="booking"><div class="direct"><h3>Написать Любови</h3><p>${s.bookingText}</p>${links()}
<div class="call">${phone}<a class="line" href="${tel}">Позвонить</a></div>
${contactList()}</div>
<div class="planner"><h3>Подготовить сообщение</h3>
<form method="post"><div class="wide" hidden id="choices"><span></span><button type="button" class="line" id="editChoices">Изменить</button><button type="button" id="resetChoices" aria-label="Сбросить пожелания">×</button></div><div hidden class="wide" id="reference"><div id="selectedImages"></div><span></span> <button type="button" aria-label="Убрать выбранный образ">×</button></div><button type="button" class="line wide" id="includeFav" hidden>Добавить избранное</button><label>Ваше имя<input name="client" autocomplete="given-name" maxlength="70"></label><label>Желаемая дата<input name="date" type="date"></label>
<div class="choiceField"><label for="pick-event" id="pick-event-label">Тип события</label><select id="pick-event" name="event"><option value="">Выберите</option>${options(['Свадьба','Вечер','Выпускной','День рождения','Фотосессия','Другое'])}</select></div>
<div class="choiceField"><label for="pick-service" id="pick-service-label">Услуга</label><select id="pick-service" name="service">${options(['Комплексный образ','Макияж','Причёска'])}</select></div>
<label class="wide">Дополнительные пожелания<textarea name="notes" rows="2" maxlength="500"></textarea></label>
<button disabled type="submit" class="btn wide">Подготовить сообщение</button><small class="wide">Запись действует после подтверждения мастером.</small>
<div id="draft" hidden class="wide"><label>Сообщение для Любови<textarea aria-label="Текст сообщения" rows="7" maxlength="2500"></textarea></label><button type="button" class="line" id="copy">Скопировать текст</button><p>Для ВКонтакте скопируйте сообщение и вставьте его в чат. Если мессенджер не подставил текст, вставьте его вручную.</p><button id="saveSheet" type="button" class="line" hidden>Скачать подборку фотографий</button><small id="saveHelp" hidden>Прикрепите файл к сообщению, если у мастера нет доступа к сайту.</small><div id="send"></div></div></form></div></div>
<div class="location"><img loading="lazy" src="${s.room}" alt="Зона ожидания в студии With Love"><div><h3>Как нас найти</h3><p>${s.address}.<br>${s.office}.</p><div class="row">${external('https://yandex.ru/maps/?rtext=~'+encodeURIComponent(s.address),'Построить маршрут','btn')}${external(s.maps,'Яндекс Карты')}</div></div></div></section></main>
<footer>${logo}<nav>${nav}</nav><div>${phone}<br><div class="socials">${channels.map(([t,url])=>external(url,t)).join('')}</div>${socials}</div></footer>
<aside popover id="choose" aria-labelledby="quick-title">
<button type="button" class="dismiss" popovertarget="choose" popovertargetaction="hide" aria-label="Закрыть запись">×</button>
<div class="label">With Love</div><h2 id="quick-title">Запись к Любови</h2>
<p>Выберите, где вам удобно обсудить дату и образ.</p>
${links()}<a class="line prepare" href="#book">Подготовить сообщение</a>
<div class="socials">${phone}${external(s.channel,'Telegram-канал')}</div>${contactList()}</aside>
<dialog aria-label="Просмотр образов"><button class="close" aria-label="Закрыть">×</button><img alt=""><div class="lookCaption" aria-hidden="true"></div><div class="controls">${arrows}<span aria-live="polite"></span></div><button id="lightHeart" aria-label="Сохранить в избранное">${heart}</button><button id="pick" class="line">Хочу такой образ</button></dialog>`
if(!$('#app').firstElementChild)$('#app').innerHTML=markup
const chooser=$('#choose')
const jump=target=>{const el=$(target);if(el)el.scrollIntoView({block:'start',behavior:'auto'})}
function quickContact(title=''){
 const intro=chooser.querySelector('p');
 intro.textContent=title?title+' · Выберите мессенджер или укажите дату в форме.':'Выберите, где вам удобно обсудить дату и образ.';
 const greeting=title?'Любовь, здравствуйте! Интересует услуга «'+title+'». Подскажите, пожалуйста, стоимость и свободные даты.':'';
 chooser.querySelectorAll('.messengers a').forEach((a,i)=>{
  const [name,url]=channels[i];
  a.href=greeting&&name!=='ВКонтакте'?url+'?text='+encodeURIComponent(greeting):url
 });
 chooser.querySelector('.prepare').textContent=title?'Указать дату и пожелания':'Подготовить сообщение'
}
all('.quick').forEach(button=>button.onclick=e=>{
 quickContact()
 e.preventDefault()
 if(chooser.showPopover){if(!chooser.matches(':popover-open')){chooser.showPopover();chooser.scrollTop=0}}
 else jump('#book')
})
all('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{
 if(a.hasAttribute('data-id')||!a.hash||!$(a.hash))return
 e.preventDefault()
 if(chooser.hidePopover&&chooser.matches(':popover-open'))chooser.hidePopover()
 jump(a.matches('.prepare')?'.planner':a.hash)
}))
all('[data-copy]').forEach(button=>button.onclick=async()=>{
 try{await navigator.clipboard.writeText(button.dataset.copy);button.textContent='Скопировано'}
 catch{const input=document.createElement('input');input.value=button.dataset.copy;button.parentNode.replaceChildren(input);input.focus();input.select()}
})
const structured=document.createElement('script')
structured.type='application/ld+json'
structured.textContent=JSON.stringify({'@context':'https://schema.org','@type':'BeautySalon',name:s.name+'. '+s.tagline,telephone:tel.slice(4),hasMap:s.maps,sameAs:[s.channel,s.vk].filter(Boolean),address:{'@type':'PostalAddress',postalCode:s.address.split(',')[0],addressCountry:'RU',addressRegion:'Московская область',addressLocality:'Подольск',streetAddress:s.address.split(', ').slice(3).join(', ')+', '+s.office}})
document.head.append(structured)
const burger=$('#burger'),menu=$('#menu')
function toggle(open){burger.setAttribute('aria-expanded',open);menu.classList.toggle('open',open)}
burger.onclick=()=>toggle(!menu.classList.contains('open'))
document.addEventListener('click',e=>{if(!burger.contains(e.target))toggle(false)})
function animatePhoto(img){
 if(!img.animate||matchMedia('(prefers-reduced-motion: reduce)').matches)return
 img.animate([{opacity:.28,transform:'scale(1.02)'},{opacity:1,transform:'scale(1)'}],{duration:420,easing:'ease-out'})
}
const slide=(q,fn)=>{ $(q+' .prev').onclick=()=>fn(-1);$(q+' .next').onclick=()=>fn(1) }
const motion=matchMedia('(prefers-reduced-motion: reduce)')
const cover=$('.cover img'),stage=$('.cover'),play=$('#rotation'),note=$('.photoNote')
let index=0, timer, paused=motion.matches, inView=!('IntersectionObserver' in globalThis), previous
const miniature={"daisies.webp":"UklGRuICAABXRUJQVlA4WAoAAAAgAAAAGQAAJgAASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZWUDgg9AAAABAHAJ0BKhoAJwA+6WSqTqklo6IlbmEgHQllAMDebKVQPeHDR9XITNFO8WBp1fubn/vTDhrTqN/BztOb9knKhyIAAP7eUVQIQ488fmscQciB7aJ2gblBSLa3xmXKtATf3GBraL2pb/D9oZPJQxjLq6nr6gF00umF90ezQWHckAY4UTbN27NsLQC/HB4BeV+jrXbclgOxmmT4QHZV30bKizJFa0BqD/Fw9My5E9U1EwS4b5HS+yRMAdIfMW7MDJpKE1qxOgy+cE4qybdlWcKDjnI3rn2eqVEQzFdlYtYuuly+mKL/M62/X1vhytb7SWxMl3fSCAA=","hero.webp":"UklGRswCAABXRUJQVlA4WAoAAAAgAAAAGQAAJgAASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZWUDgg3gAAAHAHAJ0BKhoAJwA+5WapTSkmJCIwGqqpIByJYwDDcBYTRd/TmKjPcmwBTUX9koX9uI4gi0es8E9tXbMLRARVmDvWIDgAAP7VWVTCecJPz8qaXy6hNfbKAFUAshHz6vcuwmlG9XycV25enyMc953vRUVPDn8jECgBlkI+UbgLEAc5D57XpFYL/FZDvaLTdZTpGcbRkTgn292vxLZD6vBOK0Dj3GLFTSyj9FQ84nffPD64IEI6htYkaUa7MJL68nEVLPO6mMB3Tlo3jNnq0MW9NsNOj8jRBPgRuKBQt+UAAA==","6.webp":"UklGRsQCAABXRUJQVlA4WAoAAAAgAAAAGQAAIgAASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZWUDgg1gAAAFAGAJ0BKhoAIwA+6WisUCklpCKlbMkgHQljAMM0OeGMhHAfhwoXSfk9Uk5O3N7ZABVZ/3Q817ymtOrQAP5Z5mUMVuzmpxHwjd/q6gTYCZc20ubCG7TNDhzdqP5CwzCyaPwXuQ5zWiASOu4K7IXmEgtNXFG2y07ruPefzHNM+PGYKk254xZLVuH5UTj/LIwVeUGZc4VA1P1gOsNvAnTrBTm6c7RqmNXLot304z1zuuVKencxFq5XAVUPmSocOdUh3c+6Sl4tV0S8wdX4nh8jQ3hIWI7AAAA=","pony.webp":"UklGRuYCAABXRUJQVlA4WAoAAAAgAAAAGQAAIgAASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZWUDgg+AAAAPAGAJ0BKhoAIwA+6WqrUaklo6KlazEgHQljALsBjJUzRdBzra9f+u3aUD9UOwOZNSTJgwpjY1n0kcgtnUoYt5AA/u/KgoT1k6Zmj7uZM/NwStYwS/FMwJQ2BW7X4+ZS43gmQqf5OrbSVRmDsgRqhB0yGuSdnEF4eWG4tl9yB43HGIFirMt/l9aVufbwHPz4hmFWJWtbV4tlmvVSq8ibuWqBC7/NAAiO/lRudedOUDbd18BJw3pexQSDB5kTrZOXSgTbTJ//vC0Cvgp/yiDiWBibn3veja9FXZDtHCmx6KJIyq6vp+NjUZWZbLB3iz5lyfDMiQsQ0AAA","2.webp":"UklGRhYDAABXRUJQVlA4WAoAAAAgAAAAGQAAIgAASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZWUDggKAEAAFAHAJ0BKhoAIwA+6WiqUKklo6KquAoBIB0JZAC3647lsiizX9EcMxhWgGrGisYtmOmnwCXbOJkBs6gvwlWfil7g/0gA/nFotHAFZTp9UQv5yGTuHggA0feVuL6oyFidZUvathnlppCVnK6SvuYVvkZOqhlGevb8E4SkVMTVItfHCt1CMnSLTknUV5mOw3VTPBHLGYTYGJXgA6KCxuPLPzjS2Zn/NqhheGeg+jL4/k3uOzvKL9mAh70MNpoKHr1sKhYJ7Xc0ZTKYUySK9jm9yjdWSTvCb9oNKc4p1EjR11516MuvgWSlcjSmPkNiyLsLedzPGVP4jexQ589j3FjzUBl0tk8eIVIhhOrek0wOf363FYUpJp9t6n9cs7TAiOwUM4T+l2tgwAAA","pins.webp":"UklGRhoDAABXRUJQVlA4WAoAAAAgAAAAGQAAIgAASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZWUDggLAEAALAHAJ0BKhoAIwA+6WSqUKklI6KquAoBIB0JYgC+e6UEX+76zo/yqX+FusZ0rl3WanXS8SB6FWqo6BOAsor57c/ZtvKkZ0AA3Zu1HJhpK4C0f+7s2PW+W+yxuKrX7zDiCM0/PrTwZBOeI83bl+wK7tOjb+10U5W+jjeGmq+5c0bWTtyP0adSJ+kimOkwwQqC89IjUFpJPAZ4DZCwfH/N+JmGZa3p0M8epV6yHdy4Sb0/ZlCcQpGSNmbALyO1p0PWep8lKV0IjVI2sxQVud247P+4jKz8NWHWWnNuzbRypk6T+cgyzTz64aUxmxoyohqUxHwgpFKI6jvkFDo4gbzqnJZi8jai09yvQfTLBk89JwrlR0S4nu+VoIQn3HEcIZCK/elBKo1NcHuZfS4AAA==","veil.webp":"UklGRrICAABXRUJQVlA4WAoAAAAgAAAAGQAAJgAASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZWUDggxAAAAFAHAJ0BKhoAJwA+6WaqT6klI6IquAwBIB0JYwDBD2jBD28xPXm75XxJMAMB6hx7hknDG/X76If9Rk5QsIZ3lxagJAAA/FV59bmBuKdepFgNmkV/bUS0IiPIOKWTXh1EDLMTkK02e4PNFOJz/OJ8HESeMmnL4GIwQ7JE/13xcpkxAAHKD6iO2RFyuA80GVxW4Ez9elQIrV4+bkToBlj5+w7M664K0K6pBjoWpLtl9k0uuozWwQq4S/IcjFzlmx37rtQAAAA=","liner.webp":"UklGRj4DAABXRUJQVlA4WAoAAAAgAAAAGQAALQAASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZWUDggUAEAABAIAJ0BKhoALgA+6WapTaklpCIquA35IB0JZACkgmwJWF3DPbkJUxpuMVnh5orjn3JoKysNLiHw2Qc36vqfe/cjFhnyv6xYlkAA/tpfAh9nmqcOpYUDrRYQSdnlyMy0aojpjmubMYCXXCAgn4flv7l2FRS8QkihH3+plcSrvEL+Xbar3wsS4nXFZuRCdvYiU62JFuKrpoFibnnxmVm7Hh8qXvV8rnVLaRqlAMzdRRvuDw2tbU9AvijVVVOPyQlpa4558sfW7s7Gv/82IzeY4wi7zqYC+BaNd59bLs/m3UWfkEuWwHxB2OYQqy4oMwoa4Ip/ae9rsTlvXgzxhesX+yfA635vONfMQUZvS1G3wujCSvn6FHlcmzWqgUU9hMInNcjfOw6SFp8AaIdfRtM6f7iTBe1kVQAJtFYVTsGOKkdONVO4JzYYeF125LVTqSLAAA==","curls.webp":"UklGRk4DAABXRUJQVlA4WAoAAAAgAAAAGQAAIgAASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZWUDggYAEAAJAHAJ0BKhoAIwA+6WqrUKklo6KlbMkgHQlqAMKvVV2gtnutW4fJtroH25jmusV+4GvAjj8lAHCevY0igWFETr8Mdv2cAAD+7ZWuRkPgBFt5BeIsOZuUkrrOmYXRXxivofUGVgrgixA4QZp48Hla4sa9PNs3EcU9T8w51zJpuDrYS2RdIoDhRHdLoLgZPiBGZTLgoulxZR0XAQ3FRakakGdyuSRonUXYmWm8ytuUFIwuaT291RFZObJ5wuCn6wcuDE1+Ag4gkPmdtEmMOltCT1zFAeGN+4WHXMtIB3R61yg+VslbihjlI2akcjYSFUXJ6fnlwSLTI7FxZRi3FgjskrXjZYsWO4XA0SPWtrmuUB8m9e7OpMLI5b2+a6Mo/dvou5rYY7wjfWpkO6p/XrMwRKjwkP1vfjZFTKLVyHCczQh+ZNJTtHbLmF7UB3CLk8Tvm2MXVymCpgVPsx6mlkAAAAA=","lace.webp":"UklGRogDAABXRUJQVlA4WAoAAAAgAAAAGQAAJgAASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZWUDggmgEAAHAIAJ0BKhoAJwA+6WCpTaklpCIqrAEgHQlkAL57cuDbUqTrRxMrKbnCr2SEWtji8ZQGQ7dnnN/QIrA2UKksghBAuD8g+TPQSXcVVowA/uyK0W61JSpuDnH9/JzEZ50nwdg5/XZU/dqUlvWDQX95+Ikb9rvDQQuyWTfnpNQvSr7n4XzfnhN3C6648ehf1pT3ifQTT9y9iChvLJ8LPe5UHaQ4VDc+4XFl8foNmEuiAVtdCcRE9eqZzhiN4cYPDQ7riQy5y1+wPUMA5I/YqHMdcfSotqeS01XJLC1eQcZP5QpN9gmIslGLZJ/jgID21A+HEkcx6VyIyOhOc/gAUerFlsUutG8Vu8yOZVqxSGMmreyZIqD+gJoDwXZ8vbCQ+fEk4rqjbVLdv6xEqOelbP0+da5KLdoXSoogwBN7PAfF07G2xulZw5w+uaDMnjgwDaR3pG+yorgzpvIpDsKODKoQ36R8Nm9dDoKV66TbWvq0113C0CMqxgYiBPz5Hz7fO0x27dTsKGStgrcJdWq/jt/WKoTa2MEJKIIkAAAA","copper.webp":"UklGRiADAABXRUJQVlA4WAoAAAAgAAAAGQAAJgAASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZWUDggMgEAABAHAJ0BKhoAJwA+6W6uUykmJCKlaAEgHQliAL2HrxWQQTwpieTCReEEYdcy9s3edZZ+ExFgybJZN/rFXL/q7IOAAP737yVrPR+Ri0ngv0tXI25ocv1i59z2q9v3eTgx0FilcttCBJ/P+jzlQLBCYGuZg569vK5vvldNa2L2z/OBXFa2ohncSF32AmlamzGtIvA7E4aKJGIhcgdRo26mT1buaevXnknor3dTJ3Wfls6YBzGJ0JhYg8XTuEDlIPhliJZ5mwHay3wgO9aP3Av5cbrcYG0Gb/iBctyxHtNFxBArxkdp2rfib/gMa322qCr4RaGlq6wNe9rdh3FcVuE3Svgk3pkzuUjjjvye1YleyvjAb8WI5tbB/hTQThnLxSVFSzuE5e35uPW658r7OKclXyAAAA==","3.webp":"UklGRggDAABXRUJQVlA4WAoAAAAgAAAAGQAAIgAASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZWUDggGgEAAJAGAJ0BKhoAIwA+6WqsUaklpCKlazEgHQlAF2AxihZtp0rXV3UGmmaVtCjbDJP3gef0/ZH3YUSXdTi5t8AA/up1ibcsbJP9j73mn++MuCsrpSo5L12b6+nDuU30pXXLjMoT8j0tz4yG0smcx+cTGvWg7P44tSdITXPUdt5iSd/ySooDznCI17ZjyUvaV1PgI8/PfxOfzdAo8+j8+Ipxrmfm5gnfxgFWZHH75YmyZcRNIurmQ2x9qVWOzxtwUw3CWPjBQkpqnd6GJlZpcxbUYe53ddG/Vto1QdezS/P8fvx1V4x7Lv20VADpb4Q1G1O9PEyLnBX9YLd5B4QblRtkhep00AUYe2V8Ri2MJ/kCAGyDNBVVrdUVtJPAAA==","garden.webp":"UklGRtYCAABXRUJQVlA4WAoAAAAgAAAAGQAAIAAASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZWUDgg6AAAAHAGAJ0BKhoAIQA+6WisUCklpCKlbMkgHQljAMtoC8W51JVFwh7+FqvjzHwTnxHoCWQ7OojRl/9sC2S9AAD+fIXbCl4HyhmwytlgLvtVFRa/7P/C+iGPRScA/YkFQ0GwGcfLv8aYRlQfZEaKNvf7TiJja7rouq3OX7JpNcwDZQ59mri5xXb+Lxsvf7MDHvXl/BjqvRPaOwRbFLp1YodV0VgZ+GL0cxcG5qJpsA2bu6Nwr6jSfW1DxPKlfcSpF5fV7OesKZ/DgaykoZy4XUyapoEyvZ64ltp27y1PZf5e757JNO14PFpnAAA=","5.webp":"UklGRqACAABXRUJQVlA4WAoAAAAgAAAAGQAAIgAASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZWUDggsgAAANAFAJ0BKhoAIwA+6WquUSklpCKlazEgHQljALsAC4TDAlCmBnNBlIjBXWiVsrf9gNrUE/4wtkAA/hRsjnIabWX7kgKj1d6q1f9I/LOsc8Fh3E9QzPA3qc2CK0lNNvgiUfAmixBC+FPb8IgIy9MtwlZE/9ptFUu7K1yGa1NHdM9viOvcDDN8YyLH+nUSwHjC79Dv5fp+RZiXZUOcJF0e0SjV2Z5ca2Hav4PSbj9iPloAAAA=","makeup5.webp":"UklGRv4CAABXRUJQVlA4WAoAAAAgAAAAGQAAJAAASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZWUDggEAEAADAHAJ0BKhoAJQA+6WywUiklpKKlaZkgHQlmALbpTAEBDQLTsIgGF3Eczj9r6YIafEunlG+eWof10EetxqGP6pPGAAD+7cGBcModxAwk5ykII1CWQIIiykOg6hOn31Gc7LedsW8dqCjxWdZymfdSAHqMw00qIEyP6Sv2A7MyVJ2JXEyp0jAQwSvoSkg8tAZ/i6bX4EiKopSjheiOJytjROGGo4A60n3KOEx7FunvigFhpfmy0/6wxL242J6uGADtLWkiB2yl1GPcW65MXY/8vnH0swKBvZZinZtjFl8RuGlBC4cu4+RD0l5+wnzlylkhbhwTwzPsCVSJyf8ZK4kK5GZwW7PdbCQD2wzyLPCIvYAA","tulips.webp":"UklGRqYDAABXRUJQVlA4WAoAAAAgAAAAGQAALQAASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZWUDgguAEAABAJAJ0BKhoALgA+6WSpTyklI6IqqgEgHQlAFnZ9N6itJgYpvssDTHtCbsANbBMxzr8Ko1ys+WNMsd8oyFs1r0qt/vRvY+p+LCH1p/soxi1IAAD+pZnW4+Zzm5xa730/geKxPvLE4aiwgrR5qTgIem2n6FtGeGB7ueLaSEH+HLLHKq+qgzbM19Mgxg+McvFv47kb/7Oe2L9GOu1PSy9MPrtYRe9sSO/+UidHCrLfTnmQbgb9UCZcBIpRtieAOzxN/o31saxOYrkoERURtqI1zSawFRJT5ekoJhhmzUwtjKfpbrKDEWlR0/nvZnI9SZQi8WMDGI76xKcBjUP81AWUhhraH3fmO3PYoI7cY7a2V2bDz9x0h+mVJc3cFtrouyMP1r8ySWuRQOZNvrvaGxZGy4stTcpSX1tGIlrtJKsLETUto7y+V0uUlO1w23uJu/N0z1wCNqNY9dFdl2Gk1tgiEeUXPwXQtK7Xmdg+5g42TwvO9Exyp4lo4rLT+bnYGs8OchXKXgISkx2mflu0JKJXhc3rRnAQ3YaCvj6Tsy9TP736YWTkItAIc4E/73gvy/jbtYn9aVgW64AA","lilac.webp":"UklGRrQCAABXRUJQVlA4WAoAAAAgAAAAGQAAIgAASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZWUDggxgAAAPAFAJ0BKhoAIwA+6WytUCkmJCKquAoBIB0JZQC/OCNfHAsboIAB3cfRsmdjcdiJesjdlZRmEDhgAOJZOOdECHskZA+Txp5VvGdz84yTikuEmufUJW2QxbbQD+zKNNjFqkF21qDtO7Gv9lxDLp980dXTSdYxpuZOaZOzoUYHKTIy27SDzTbdsNmlSIhIuns+d7vIk8cODc8TgLGbmF0vb5DFrVepxAs3vvERFSP8SfEZEs+ZHu3DPUo+R4SqsQWjEDh5CUYAAA==","field.webp":"UklGRmoDAABXRUJQVlA4WAoAAAAgAAAAGQAAJgAASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZWUDggfAEAADAIAJ0BKhoAJwA+6WqtUaklpCKlazEgHQlAFOjwJSaaolNTpAhWtSVptwMD0nrWZamFfBMibkmZv7c/qJW5RXrDbvxqgDyVKw+AAP7rSOqfo2jILwSvxgXiVbd/7GxY5yUw7mhqsrVNSR1FKwLl6IgkPHIoOAAPLR6puieBK0ws8HrvOrBqgowTHP6PqHDLHQUjdo4WssBTBG7IMU3zUa6OPgVSlrGqytxWqqEugz7jI8fKi9IKFkNSusSKrYz1WUkSaeo97mgnX8aLMixIT9vLci+0nrYII7ZgFnlKM/diUaXVW8sY6a3z4OoXcPW1Mnz4wgW2ScUbKIGw/jUbIL7qSzKKtsUmHGKxhoSC3lWjXVFrRDqI5xxAG01mTGFdHIDvlIfaUdMrWTsF9+84JaE6vhJjuDTY+srDCYHmNLHoilpMu6GAiIcKS4xnviOjVNCoBMyHracOVEoOn0VQE4rjcWNpD4ZGk2y4bf7skWXssrAFBARuIDKuloAA","silk.webp":"UklGRg4DAABXRUJQVlA4WAoAAAAgAAAAGQAAJgAASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZWUDggIAEAADAHAJ0BKhoAJwA+6WywUiklpKKlaZkgHQliAJ0z7eXGGPJZyQvevNedgIx8c2qJRDDUkX67ofXFA3HFNKvOaVb0AAD+2RiaCOMXBnOOqyXFepM+xzr29uSYwI5ev1zG1e3Z1V21WqZ19+UFm2nsMhtbGlIDGZSEksA3Bc/kjVmYjfmIPmZ/f0hNQGSclhZVkDxr6ZSpKukXAq7dLwgDWPQomz1qd/9AF1vt1DRVH4LiDk9fuZHe5nSFrAsoQS9L6JUWZ7vyXhyhU2EHU81hYzyMcvSj4bN5WaL6dLuapjvHcWZM9QzD1e10xelrYZEyd1CRWvy3z2OUgXWHbH+c76g7wfgcD1CYyFr99BBLX0azvKc+68YV2jHvR3JmE/CAAA==","1.webp":"UklGRuoCAABXRUJQVlA4WAoAAAAgAAAAGQAAJgAASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZWUDgg/AAAANAFAJ0BKhoAJwA+6WivUKklpKKlazEgHQlAF2ABCPYVF00k8LdG1lThj9cjUPDbCSyBUdADKJAA/AW50v30bGAufXabXaMWdQ9DIhIbxT2RuTh3lwsnjdZ7FawkFu0jxcWrb4w0yTczx1jZFHBc5+oAjMJ9DOx0UqIdQak9JABV5bv621YaABwOh5undzF2+xsr2vvqVFzVQHOqwOycuKN9AFNfgOkg8n4K0LlxUefyw9MuyMUZMSYJIWWkYjZI1LlhhkyEUQRDbZdLeM+h0UbJ1uDcmH4m4QIjU1FOvzDhrbYcEcPyG2G+YbK4c0g8h12zYddkM3LyPcAAAA==","evening.webp":"UklGRuQCAABXRUJQVlA4WAoAAAAgAAAAGQAAIgAASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZWUDgg9gAAANAGAJ0BKhoAIwA+4WClTSimI6I1WAgBEBwJQBhQAn0QfKrOH3D7kGHQqw/1P/EH07LpM3wvuci/j1xra6+D+AD+zGhprLUkroUQhanWa7ZLq2t/J5CENIT/PDD/yV6J6pda3Tehxz5y++spzt4eMUFvqblLq2pcmWr75HD8eDqDsnyG+jj8u31TRW93V+9Qnu9EnMIRYsUmy8/lUuAajQc26iDKCsVOmJUH3i8a9e3VDULPpv9gCvP5XZg6Gkd4YCMBCPtB4jnUo9X8dNp5gHznC4HcKz0vAB7g+Mp8mPu4kw5t6OmklPkAxry3OuwxqsCpMAAAAA==","bridal.webp":"UklGRoYCAABXRUJQVlA4WAoAAAAgAAAAGQAAJgAASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZWUDggmAAAANAGAJ0BKhoAJwA+4VqlTSilI6I6szgBEBwJZwAAuyWhLgrgqEQ458QGFRDAHVVGUkULc+JQtKNz/qfGTZQaAAD9zjtMErc6XQ6bGrAib/qhBlIboXTcesGltFxcUFbP8XIKaFMydMM06JOG8L9ji4h1zyLZwF/sFMay/kp2xlheA9GDZUwQpSvGpzJiwZ6GGvHh7DLP+AAA","7.webp":"UklGRuwCAABXRUJQVlA4WAoAAAAgAAAAGQAAJgAASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZWUDgg/gAAANAGAJ0BKhoAJwA+5WaoTSkmJCIwGqqpIByJQBe//+AfaoppR2neGBmS8TNt3eH6bHpdSrAhRhkonm2AelCzAACtu9+n2l14gw/eyrVhB4ngfCc0QWMCBw5qNPSizgH/CyL3SmPHTOBMv2JkP6yTOyQ+dS2xOO2kO2/eFha7+KWdYELUREL3C0e/atD4XChmAVc2iVQnaZKtt8qUyr3Q1y3DfP9gDP1jKTTlmYXQpQw41pr6lb+m/k/n28ALeu3OiZsgkrbaZ72vojuuXhuQQs2ta12fELgPgksB4NVtlFF+oASQcdNC6pzCRMg2uYURAashkNLnbnQIvVV9AAAA","mirror.webp":"UklGRiIDAABXRUJQVlA4WAoAAAAgAAAAGQAAIgAASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZWUDggNAEAADAHAJ0BKhoAIwA+1VajTSgkoyI1SAEAGollAMc28nV9ZFRdlUeLLbcK9siFksW2FrtRapWOdqqIoVwCieMkiS7zYAD996X9J/VtlF5CeQHvr6vE0wqqg+LyYZX7HU5F3yJywle9MANTuhhYovNfMCHmabm9l8VCy7ivPcdjoNOdm+XhqqwF2jSabPFuS5vQDiI4DA1LVxKCwEPpiLQTlZm+tO4YPUIu8IXu1mx3KuiNnV0A8tPa5+98zGxufprTNx5TnUEWpKuD6GGLqKYFdj3OkYQ09jYLWbL892L0QwabD7uvqKgkpAtSzpghqPK7K/5t95xODN53R32tOlIpjnqsMcQ3HpNi9bvB706cNRDnNQ+cfnvj2aYvx6zpu+KwJmlswE6Krk5KDg3Omcb4Ij5qAAAA","waves.webp":"UklGRrQDAABXRUJQVlA4WAoAAAAgAAAAGQAALQAASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZWUDggxgEAANAIAJ0BKhoALgA+5V6jTSklIyIwGq1RIByJYgCxH7SMBteGlJu8srSZM4FJVxd4liM9RXI8G+gK4jFs2ObG6Tcn3X639eCocWvFYjlB1XgA/ryYWif5JDZlbxk8gDPqEXiJPP9caxnLw83Wydrlf47L4qrUucEfpas0cocbPnWUbclIhe8XpzgBifphGwV+vRVQySQ6LjCUpJyH2kZ3tpPi3+ANBtMOntwWphSSRSrdVrez1uPfr1PyB0SelVxHHFBDnXtElM/SnAzLC4LGr9k5xWaycUi5Ir7lBkl0Fd1omwSPOtM4fgSl9SJCwtcK8ExyYHZOAw6VaNRsfHITB+EozQrCOem2EjnKGpa12PBd6Erzib9N9ZHOniYD4g5ldzi2h4CglVxb40LCQe/mEHioOfHwpx5lBAdslGcra4xuzH7c2bcyfzXbOFlOQRkmK+rN82/cs/Loagiem2Dfe5hXIiLXxewf1UI5UvHr5v0KMJWCvVEKIJgZg7AQ47hbnaBWAVkOQ4R4rkN9h7PTvdKVO3sX2X4vXd0PcSTKDLgS52Be4rq1m1A7/aatXQdm4M0NxkGfytu49/se0D/NEumRZhXdAAA="}
const slideURL=file=>innerWidth<=700?'small-'+file:file
let progress, upcoming, pending=0, slideRequest=0
cover.addEventListener('load',schedule,{once:true})
cover.addEventListener('error',()=>{
 if(cover.hasAttribute('srcset'))cover.removeAttribute('srcset')
},{once:true})
function schedule(){
 progress?.cancel()
 clearTimeout(timer)
 play.dataset.paused=String(paused)
 play.setAttribute('aria-label',paused?'Включить смену фотографий':'Приостановить смену фотографий')
 note.setAttribute('aria-live',paused?'polite':'off')
 if(paused||!inView||document.hidden||chooser.dataset.open==='true')return
 if(!motion.matches)progress=$('.elapsed').animate?.([{strokeDashoffset:100},{strokeDashoffset:0}],{duration:6000,fill:'forwards'})
 if(cover.complete&&typeof Image!=='undefined'&&!navigator.connection?.saveData){
  upcoming=new Image()
  upcoming.fetchPriority='low'
  upcoming.src=slideURL(s.covers[(index+1)%s.covers.length])
 }
 timer=setTimeout(()=>changeCover(1),6000)
}
async function changeCover(step){
 clearTimeout(timer)
 pending=(pending+step+s.covers.length)%s.covers.length
 const id=++slideRequest, file=s.covers[pending]
 const ready=new Image()
 ready.fetchPriority='high'
 ready.src=slideURL(file)
 try{await ready.decode()}catch{
  ready.src=file+'?retry=1'
  try{await ready.decode()}catch{if(id===slideRequest){pending=index;schedule()}return}
 }
 if(id!==slideRequest)return
 if(index===pending){schedule();return}
 index=pending
 if(cover.naturalWidth&&cover.complete&&!motion.matches&&cover.animate){
  previous?.remove()
  previous=cover.cloneNode(false)
  previous.className='outgoing'
  previous.alt=''
  previous.setAttribute('aria-hidden','true')
  stage.append(previous)
 }
 const current=index
 cover.onload=()=>{
  if(current!==index)return
  const old=previous
  previous=null
  if(old){
   if(motion.matches)old.remove()
   else old.animate([{opacity:1},{opacity:0}],{duration:680,easing:'ease-in-out',fill:'forwards'}).onfinish=()=>old.remove()
  }
  if(!motion.matches)note.animate?.([{opacity:0},{opacity:1}],{duration:490})
 }
 cover.removeAttribute('srcset')
 cover.src=ready.src
 cover.alt=s.coverAlt[index]
 cover.dataset.slide=index
 $('#counter').textContent=String(index+1).padStart(2,'0')
 note.textContent=s.captions[index]
 $('.track').style.setProperty('--pos',index)
 schedule()
}
slide('.slider',d=>{paused=true;changeCover(d)})
play.onclick=()=>{paused=!paused;schedule()}
motion.addEventListener?.('change',()=>{if(motion.matches)paused=true;schedule()})
document.addEventListener('visibilitychange',schedule)
chooser.ontoggle=e=>{chooser.dataset.open=String(e.newState==='open');schedule()}
if('IntersectionObserver' in globalThis){
 new IntersectionObserver(([entry])=>{
  inView=entry.intersectionRatio>=.25
  schedule()
 },{threshold:[0,.25]}).observe(stage)
}
schedule()
const dialog=$('dialog'),grid=$('.gallery'),filters=all('.filters button')
const sizes={"2.webp": ["960", "1280"], "stairs.webp": ["853", "1280"], "veil.webp": ["853", "1280"], "makeup5.webp": ["668", "959"], "evening.webp": ["960", "1280"], "shimmer.webp": ["767", "960"], "blush.webp": ["853", "1280"], "1.webp": ["854", "1280"], "lace.webp": ["800", "1200"], "pins.webp": ["960", "1280"], "curls.webp": ["960", "1280"], "liner.webp": ["720", "1280"], "garden.webp": ["1024", "1280"], "twist.webp": ["591", "1280"], "field.webp": ["854", "1280"], "bun.webp": ["854", "1280"], "artist.webp": ["960", "1280"], "bridal.webp": ["853", "1280"], "4.webp": ["720", "1280"], "lilac.webp": ["960", "1280"], "pony.webp": ["960", "1280"], "waves.webp": ["720", "1280"], "silk.webp": ["853", "1280"], "room.webp": ["1025", "1280"], "copper.webp": ["853", "1280"], "5.webp": ["960", "1280"], "desk.webp": ["1025", "1280"], "6.webp": ["960", "1280"], "makeup9.webp": ["960", "1280"], "7.webp": ["853", "1280"], "daisies.webp": ["853", "1280"], "bouquet.webp": ["1000", "667"], "mirror.webp": ["960", "1280"], "3.webp": ["960", "1280"], "tulips.webp": ["720", "1280"], "hero.webp": ["853", "1280"], "window.webp": ["960", "1280"]}
let active=0,photos,filter=0
const covers=s.covers.map((src,i)=>[src,s.coverAlt[i],s.coverCategories[i]])
const looks=[...s.photos,...covers]
const favorites=new Set()
try{for(const key of JSON.parse(localStorage.getItem('wl-saved')||'[]'))if(looks.some(p=>p[0]===key))favorites.add(key)}catch{}
const savedPhotos=()=>looks.filter(p=>favorites.has(p[0]))
function syncHearts(){
 $('#savedCount').textContent=favorites.size
 $('#heartLink span').hidden=!favorites.size
 $('#heartLink span').textContent=favorites.size
 $('#heartLink').setAttribute('aria-label','Открыть избранное, '+favorites.size)
 $('#includeFav').hidden=!favorites.size
 $('#attach').hidden=!favorites.size
 $('#collection p').textContent=favorites.size?'Добавьте выбранные работы в сообщение для Любови.':'Нажмите на сердечко рядом с понравившимся образом, чтобы сохранить его здесь.'
 all('[data-heart]').forEach(el=>el.setAttribute('aria-pressed',favorites.has(el.dataset.heart)))
 $('#lightHeart').setAttribute('aria-pressed',favorites.has(photos[active]?.[0]))
}
function toggleHeart(key){
 if(favorites.has(key))favorites.delete(key);else favorites.add(key)
 try{localStorage.setItem('wl-saved',JSON.stringify([...favorites]))}catch{}
 if(filter===4&&!dialog.open)renderGrid()
 else syncHearts()
}
$('#lightHeart').onclick=()=>toggleHeart(photos[active][0])
let beforePreview
function preview(items,start){
 if(!dialog.open)beforePreview={photos,active}
 photos=items;active=start;show(0)
}
dialog.onclose=()=>{
 if(beforePreview){photos=beforePreview.photos;active=beforePreview.active;beforePreview=null}
 if(filter===4)renderGrid()
}
stage.onclick=()=>{
 paused=true;schedule()
 preview(covers,index)
}

let largeRequest=0
function show(d){
 active=(active+d+photos.length)%photos.length
 const [src,alt]=photos[active]
 $('.lookCaption').textContent=alt
 const photo=$('dialog img'),request=++largeRequest
 photo.alt=alt
 photo.style.objectFit='contain'
 photo.src='tile-'+src
 animatePhoto(photo)
 const full=new Image()
 full.fetchPriority='high'
 full.src=src
 full.decode().catch(()=>{full.src=src+'?retry=1';return full.decode()}).then(()=>{
  if(request===largeRequest&&dialog.open)photo.src=full.src
 }).catch(()=>{})
 const count=$('.controls span')
 count.textContent=String(active+1).padStart(2,'0')+'   /   '+String(photos.length).padStart(2,'0')
 count.setAttribute('aria-label','Фото '+(active+1)+' из '+photos.length)
 count.style.setProperty('--fraction',(active+1)/photos.length)
 syncHearts();if(!dialog.open)dialog.showModal()
}
const compact=typeof matchMedia==='function'?matchMedia('(max-width:700px)'):null
const more=$('#more')
function warmGallery(){
 for(const img of all('.gallery .tile:not([hidden]) .crop img'))img.loading='eager'
}
if('IntersectionObserver' in globalThis){
 const nearGallery=new IntersectionObserver(entries=>{
  if(!entries.some(entry=>entry.isIntersecting))return
  warmGallery()
  nearGallery.disconnect()
 },{rootMargin:'520px 0px'})
 nearGallery.observe(grid)
}

function limitGallery(expanded=false){
 const limit=compact?.matches?8:12
 const tiles=all('.gallery .tile')
 const needed=photos.length>limit&&filter!==4
 tiles.forEach((el,i)=>el.hidden=needed&&!expanded&&i>=limit)
 more.hidden=!needed
 more.setAttribute('aria-expanded',String(expanded))
 more.textContent=expanded?'Свернуть подборку':'Показать ещё · '+Math.max(0,photos.length-limit)
}
more.onclick=()=>{
 const expand=more.getAttribute('aria-expanded')!=='true'
 limitGallery(expand)
 if(expand)warmGallery()
 if(expand){
  const first=all('.gallery .tile')[compact?.matches?8:12]
  first.querySelector('.crop').focus({preventScroll:true})
  first.scrollIntoView({block:'center'})
 }else jump('#portfolio')
}
compact?.addEventListener?.('change',()=>limitGallery(more.getAttribute('aria-expanded')==='true'))
function renderGrid(){
 filters.forEach((x,i)=>x.setAttribute('aria-pressed',i===filter))
 photos=filter===4?savedPhotos():s.photos.filter(p=>!filter||p[2]===filter)
 active=0
 $('#collection').hidden=filter!==4
 grid.dataset.count=photos.length
 grid.innerHTML=photos.map(([src,alt,cat],i)=>`<div class="tile" style="--delay:${Math.min(i,5)*48}ms"><button class="crop" style="background-image:url(data:image/webp;base64,${miniature[src]})"><img data-file="${src}" loading="${filter?'eager':'lazy'}" decoding="async" width="${sizes[src]?.[0]||750}" height="${sizes[src]?.[1]||1000}" src="tile-${src}" alt="${alt}"><span>${s.filters[cat]}</span></button><button data-heart="${src}" aria-label="В избранное · ${alt}">${heart}</button></div>`).join('')
 for(const img of all('.gallery .crop img')){
  img.onerror=()=>{
   if(!img.dataset.retried){
    img.dataset.retried='1'
    img.src=img.dataset.file
   }else{
    img.onerror=null
    const key=img.dataset.file;import('./previews.js?v=23').then(({default:previews})=>{if(previews[key])img.src='data:image/webp;base64,'+previews[key]}).catch(()=>{})
   }
  }
 }
 limitGallery()
 all('.gallery .crop').forEach((el,j)=>el.onclick=()=>{active=j;show(0)})
 all('[data-heart]').forEach(el=>el.onclick=()=>toggleHeart(el.dataset.heart))
 syncHearts()
}
filters.forEach((b,i)=>b.onclick=()=>{filter=i;renderGrid()})
filters[0].click()
$('#heartLink').onclick=()=>{filters[4].click();jump('#portfolio')}
slide('dialog',show)
$('.close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
document.onkeydown=e=>{
 if(e.key==='Escape'&&menu.classList.contains('open')){toggle(false);burger.focus()}
 if(['ArrowLeft','ArrowRight'].includes(e.key)){
  const step=e.key==='ArrowLeft'?-1:1
  if(dialog.open){e.preventDefault();show(step)}
  else if(e.target===stage||e.target?.closest?.('.slider')){
   e.preventDefault();paused=true;changeCover(step)
  }
 }
}
function swipe(el,move){
 let start
 el.ontouchcancel=()=>{start=null}
 el.ontouchstart=e=>start=e.touches.length===1?e.touches[0]:null
 el.ontouchend=e=>{
 if(!start)return
 const dx=e.changedTouches[0].clientX-start.clientX, dy=e.changedTouches[0].clientY-start.clientY
 if(Math.abs(dx)>Math.max(45,Math.abs(dy)*1.5)){if(e.cancelable)e.preventDefault();move(dx<0?1:-1)}
 start=null
 }
}
swipe(dialog,show)
swipe($('.cover'),d=>$(d>0?'.slider .next':'.slider .prev').click())
const form=$('form'),fields=form.elements,draft=$('#draft'),msg=$('#draft textarea')
const pickers=all('.planner select').map(enhanceChoice)
function refreshChoices(){pickers.forEach(refresh=>refresh())}
addEventListener('pageshow',refreshChoices)
function enhanceChoice(field){
 const parent=field.parentElement, key='pick-'+field.name
 const trigger=document.createElement('button'), list=document.createElement('div')
 trigger.type='button'
 trigger.className='choiceButton'
 trigger.id=key
 trigger.setAttribute('role','combobox')
 trigger.setAttribute('aria-controls',key+'-items')
 trigger.setAttribute('aria-expanded','false')
 trigger.setAttribute('aria-labelledby',key+'-label '+key)
 list.id=key+'-items'
 list.className='choiceList'
 list.hidden=true
 list.setAttribute('role','listbox')
 list.setAttribute('aria-labelledby',key+'-label')
 const entries=Array.from(field.options,(option,i)=>{
  const row=document.createElement('div')
  row.id=key+'-'+i
  row.textContent=option.textContent
  row.setAttribute('role','option')
  row.onclick=()=>choose(i)
  list.append(row)
  return row
 })
 let current=0, prefix='', typedAt=0
 function sync(){
  trigger.textContent=field.options[field.selectedIndex]?.textContent||'Выберите'
  trigger.classList.toggle('empty',!field.value)
  entries.forEach((row,i)=>row.setAttribute('aria-selected',String(i===field.selectedIndex)))
 }
 function highlight(i){
  current=Math.max(0,Math.min(entries.length-1,i))
  entries.forEach((row,j)=>row.classList.toggle('active',j===current))
  const row=entries[current]
  trigger.setAttribute('aria-activedescendant',row.id)
  if(row.offsetTop<list.scrollTop)list.scrollTop=row.offsetTop
  else if(row.offsetTop+row.offsetHeight>list.scrollTop+list.clientHeight)list.scrollTop=row.offsetTop+row.offsetHeight-list.clientHeight
 }
 function close(){
  list.hidden=true
  trigger.setAttribute('aria-expanded','false')
  trigger.removeAttribute('aria-activedescendant')
  prefix=''
 }
 function place(){
  const rect=trigger.getBoundingClientRect()
  const above=rect.top-Math.max(0,$('header').getBoundingClientRect().bottom)-14, below=innerHeight-rect.bottom-14
  const up=below<entries.length*48+16&&above>below
  list.classList.toggle('above',up)
  list.style.maxHeight=Math.max(92,Math.min(360,up?above:below))+'px'
 }
 function open(){
  sync()
  place()
  list.hidden=false
  trigger.setAttribute('aria-expanded','true')
  highlight(field.selectedIndex)
 }
 function choose(i){
  const changed=field.selectedIndex!==i
  field.selectedIndex=i
  sync()
  close()
  trigger.focus({preventScroll:true})
  if(changed){
   field.dispatchEvent(new Event('input',{bubbles:true}))
   field.dispatchEvent(new Event('change',{bubbles:true}))
  }
 }
 trigger.onclick=()=>list.hidden?open():close()
 trigger.onkeydown=e=>{
  if(e.key==='Tab'){close();return}
  if(e.key==='Escape'){if(!list.hidden){e.preventDefault();e.stopPropagation();close()}return}
  if(e.altKey||e.ctrlKey||e.metaKey)return
  if(e.key==='Enter'||e.key===' '){
   e.preventDefault()
   if(list.hidden)open();else choose(current)
   return
  }
  if(['ArrowDown','ArrowUp','Home','End'].includes(e.key)){
   e.preventDefault()
   if(list.hidden)open()
   highlight(e.key==='Home'?0:e.key==='End'?entries.length-1:current+(e.key==='ArrowDown'?1:-1))
  }else if(e.key.length===1){
   e.preventDefault()
   if(list.hidden)open()
   prefix=(Date.now()-typedAt<650?prefix:'')+e.key.toLowerCase()
   typedAt=Date.now()
   const found=entries.findIndex(row=>row.textContent.toLowerCase().startsWith(prefix))
   if(found>=0)highlight(found)
  }
 }
 document.addEventListener('pointerdown',e=>{if(!parent.contains(e.target))close()})
 document.addEventListener('focusin',e=>{if(!parent.contains(e.target))close()})
 addEventListener('resize',()=>{if(!list.hidden)place()})
 field.addEventListener('change',sync)
 field.hidden=true
 field.removeAttribute('id')
 parent.append(trigger,list)
 sync()
 return sync
}
let selection='',references=[],preference=''
function attach(list){
 references=list
 selection=list.map(p=>p[1]).join(' · ')
 $('#reference').hidden=!selection
 $('#selectedImages').innerHTML=list.map(([src,alt])=>`<img src="${src}" alt="" title="${alt}">`).join('')
 $('#reference span').textContent=list.length>1?'Выбрано фото · '+list.length:selection
 draft.hidden=true
}
function includeSaved(){attach(savedPhotos());jump('.planner')}
$('#attach').onclick=includeSaved
$('#includeFav').onclick=includeSaved
$('#pick').onclick=()=>{
 const [src,title,cat]=photos[active]
 resetQuiz();attach([photos[active]])
 fields.service.value=['','Макияж','Причёска','Комплексный образ'][cat]
 fields.event.value=(cat===3||s.bridalCovers.includes(src))?'Свадьба':''
 refreshChoices()
 $('#reference').hidden=false
 $('#reference span').textContent=title
 draft.hidden=true
 dialog.close()
 jump('.planner')
}
function clearSelection(){attach([])}
$('#reference button').onclick=clearSelection
fields.date.min=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Moscow'}).format(new Date())
function updateMessage(){
 const text=msg.value.trim()
 const send=$('#send');
 send.replaceChildren();
 if(text){
  const area=document.createElement('div');area.className='messengers';
  for(const [name,url] of channels){
   const a=document.createElement('a'),target=new URL(url);
   if(name!=='ВКонтакте')target.searchParams.set('text',text);
   a.href=target.href;a.className='btn';a.rel='noreferrer';a.innerHTML=icon(name);
   a.append('Открыть '+name);area.append(a)
  }
  send.append(area)
 }
 $('#copy').disabled=!text
 $('#copy').textContent='Скопировать текст'
}
form.oninput=e=>{
 if(e.target===msg)updateMessage()
 else draft.hidden=true
}
all('[data-id]').forEach(a=>a.onclick=e=>{
 e.preventDefault()
 const [,,,event,service]=s.services[a.dataset.id]
 clearSelection();resetQuiz();fields.event.value=event;fields.service.value=service;refreshChoices();draft.hidden=true
 quickContact(s.services[a.dataset.id][0]);if(chooser.showPopover){chooser.showPopover();chooser.scrollTop=0}else jump('.planner')
})
form.onsubmit=e=>{
 e.preventDefault()
 const {client,date,event,service,notes}=Object.fromEntries(new FormData(form))
 const today=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Moscow'}).format(new Date())
 if(date&&date<today){fields.date.min=today;fields.date.value='';fields.date.dispatchEvent(new Event('input',{bubbles:true}));($('#formDay')||fields.date).click();return}
 msg.value=['Любовь, здравствуйте!',client.trim()&&'Меня зовут '+client.trim()+'.','Хочу обсудить запись.',event&&'Событие — '+event,date&&'Дата — '+date.split('-').reverse().join('.'),'Услуга — '+service,preference,selection&&'Мой выбор — '+selection,selection&&(location.origin+location.pathname+'#looks='+references.map(p=>p[0].split('.')[0]).join(',')),notes.trim(),'Подскажите, пожалуйста, свободное время и стоимость.'].filter(Boolean).join('\n')
 updateMessage()
 $('#saveSheet').hidden=$('#saveHelp').hidden=!references.length
 draft.hidden=false;$('#copy').textContent='Скопировать текст';msg.focus({preventScroll:true});draft.scrollIntoView({block:'center'})
}
form.querySelector('button[type=submit]').disabled=false
$('#copy').onclick=async e=>{
 try{await navigator.clipboard.writeText(msg.value);$('#copy').textContent='Текст скопирован'}catch{msg.select();$('#copy').textContent='Выделено для копирования'}
}
if('IntersectionObserver' in globalThis){
const watch=new IntersectionObserver(items=>items.forEach(({target,isIntersecting})=>{
 if(isIntersecting){target.classList.add('visible');watch.unobserve(target)}
}))
all('section:not(#home) h2, article, .portrait, .booking, .location').forEach(el=>watch.observe(el))
}
function highlight(){
 $('header').classList.toggle('scrolled',globalThis.scrollY>12)
 const id=all('section').filter(el=>el.getBoundingClientRect().top<=innerHeight*.4).at(-1)?.id
 all('#menu a').forEach(a=>{
  const selected=a.hash==='#'+id
  if(a.classList.contains('current')===selected)return
  a.classList.toggle('current',selected)
  if(selected)a.setAttribute('aria-current','location')
  else a.removeAttribute('aria-current')
 })
}
addEventListener('scroll',highlight,{passive:true});highlight()

let step=0
const answers=['','','','']
const next=$('#continue'),back=$('#back'),opts=$('#options')
function quiz(){
 const [question,items]=s.quiz[step]
 $('#step').textContent='Шаг '+(step+1)+' из 4'
 $('.quizTop progress').value=step+1
 $('#question').textContent=question
 back.hidden=step===0
 next.textContent=step===3?'Перейти к сообщению':'Далее'
 next.disabled=step!==3&&!answers[step]
 if(step===3){
  opts.innerHTML='<label>Дата мероприятия<input type="date" id="quizDate" min="'+fields.date.min+'" value="'+answers[3]+'"></label><small>Если дата ещё не определена, оставьте поле пустым.</small>'
  $('#quizDate').oninput=e=>answers[3]=e.target.value
 }else{
  opts.innerHTML=items.map(t=>`<button aria-pressed="${t===answers[step]}" ${step===2&&answers[1]==='Без макияжа'&&t==='Без укладки'?'disabled':''}>${t}</button>`).join('')
  all('#options button').forEach((el,i)=>el.onclick=()=>{
   answers[step]=items[i]
   if(answers[1]==='Без макияжа'&&answers[2]==='Без укладки')answers[2]=''
   all('#options button').forEach(x=>x.setAttribute('aria-pressed',el===x))
   next.disabled=false
  })
 }
}
function goStep(n){step=n;quiz();$('#question').focus({preventScroll:true})}
back.onclick=()=>goStep(Math.max(0,step-1))
next.onclick=()=>{
 if(step<3){if(answers[step])goStep(step+1);return}
 if(!$('#quizDate').reportValidity())return
 const [event,makeup,hair,date]=answers
 fields.event.value=event
 fields.date.value=date
 fields.date.dispatchEvent?.(new Event("input",{bubbles:true}))
 fields.service.value=makeup==='Без макияжа'?'Причёска':hair==='Без укладки'?'Макияж':'Комплексный образ'
 refreshChoices()
 preference='Макияж — '+makeup.toLowerCase()+'. Волосы — '+hair.toLowerCase()+'.'
 $('#choices span').textContent=preference
 $('#choices').hidden=false
 if(favorites.size&&!references.length)attach(savedPhotos())
 draft.hidden=true
 jump('.planner')
}
$('#editChoices').onclick=()=>{goStep(0);jump('#match')}
function resetQuiz(){
 preference=''
 $('#choices').hidden=true
 draft.hidden=true
 answers.fill('')
 step=0;quiz()
}
$('#resetChoices').onclick=resetQuiz
fields.service.onchange=()=>{if(preference)resetQuiz()}
quiz()
function readLooks(){
 if(!location.hash.startsWith('#looks='))return
 const ids=location.hash.slice(7).split(',').map(key=>key==='stairs'?'veil':key)
 const found=looks.filter(p=>ids.includes(p[0].split('.')[0]))
 if(!found.length)return
 preview(found,0)
}
addEventListener('hashchange',readLooks)
readLooks()

$('#saveSheet').onclick=async e=>{
 const button=e.currentTarget, list=[...references]
 if(!list.length)return
 button.disabled=true;button.textContent='Готовим подборку…'
 try{
  const columns=Math.min(3,list.length),canvas=document.createElement('canvas')
  const w0=columns*600+32,h0=120+Math.ceil(list.length/columns)*820,scale=Math.min(1,4000/h0);canvas.width=Math.ceil(w0*scale);canvas.height=Math.ceil(h0*scale)
  const ctx=canvas.getContext('2d');ctx.scale(scale,scale)
  ctx.fillStyle='#faf8f5';ctx.fillRect(0,0,w0,h0)
  ctx.fillStyle='#242222';ctx.font='42px Georgia';ctx.fillText('WITH LOVE',32,72)
  for(const [i,[src,alt]] of list.entries()){
   const img=new Image()
   img.src=src;await img.decode()
   const ratio=Math.min(572/img.width,744/img.height),w=img.width*ratio,h=img.height*ratio
   const x=32+i%columns*600,y=112+Math.floor(i/columns)*820
   ctx.drawImage(img,x+(572-w)/2,y+(744-h)/2,w,h)
   ctx.font='21px sans-serif';ctx.fillText(alt,x,y+780,568)
  }
  const link=document.createElement('a')
  link.download='With-Love.jpg';link.href=canvas.toDataURL('image/jpeg',.94);link.click()
  button.textContent='Скачать подборку ещё раз'
 }catch{button.textContent='Повторить загрузку подборки'}
 finally{button.disabled=false}
}

const plants=all('.botanical')
let queued=false
function growMargins(){
 queued=false
 if(!plants.length)return
 const full=motion.matches||innerWidth<=960
 const values=plants.map((plant,i)=>{
  if(full)return 100
  const {top,height}=plant.getBoundingClientRect()
  const distance=innerHeight-top
  const begin=Math.min(height,innerHeight)*(i%2 ? .49 : .33)
  const span=Math.max(1,Math.min(height,innerHeight*1.6)*.71+innerHeight*.45-begin)
  const t=Math.min(1,Math.max(0,(distance-begin)/span))
  return (100*t*t*(3-2*t)).toFixed(2)
 })
 plants.forEach((el,i)=>{
  if(el.dataset.phase===String(values[i]))return
  el.dataset.phase=values[i]
  el.style.setProperty('--growth',values[i])
 })
}
function queueGrowth(){
 if(!queued){queued=true;requestAnimationFrame(growMargins)}
}
if(plants.length){
 growMargins()
 addEventListener('scroll',()=>{if(innerWidth>960&&!motion.matches)queueGrowth()},{passive:true})
 addEventListener('resize',queueGrowth)
 motion.addEventListener?.('change',queueGrowth)
 if('ResizeObserver' in globalThis)new ResizeObserver(queueGrowth).observe($('main'))
}
