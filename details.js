const one=(q,root=document)=>root.querySelector(q)
const pageTop=one('#home')
const up=document.createElement('button')
up.type='button'
up.id='returnTop'
up.setAttribute('aria-label','Вернуться к началу страницы')
up.innerHTML='<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" aria-hidden="true"><circle cx="24" cy="24" r="22" pathLength="100"/><path stroke-width="1.5" d="M24 33V15m-7 7 7-7 7 7"/></svg>'
up.hidden=true
document.body.append(up)
up.onclick=()=>{
 pageTop.tabIndex=-1
 pageTop.focus({preventScroll:true})
 window.scrollTo({top:0})
}
function scrollMeter(){
 const end=document.documentElement.scrollHeight-innerHeight
 const narrow=innerWidth<960
 const inForm=narrow&&one("#book").getBoundingClientRect().top<innerHeight&&one("#book").getBoundingClientRect().bottom>innerHeight-60
 up.hidden=scrollY<innerHeight*.9||inForm||!!one('#menu.open')
 if(!up.hidden)up.style.setProperty('--reading',String(Math.min(100,100*scrollY/Math.max(1,end))))
}
addEventListener('scroll',scrollMeter,{passive:true})
addEventListener('resize',scrollMeter)
scrollMeter()

const signature=one('.signature')
if('IntersectionObserver' in window&&signature){
 const pen=new IntersectionObserver(entries=>{
  if(entries.some(entry=>entry.isIntersecting)){
   signature.classList.add('writing')
   pen.disconnect()
  }
 },{threshold:.55})
 pen.observe(signature)
}

export function iso(d){
 return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')
}
export function daysFor(year,month){
 const first=new Date(year,month,1)
 return {gap:(first.getDay()+6)%7,total:new Date(year,month+1,0).getDate()}
}
export function shift(d,n){
 const start=new Date(d.getFullYear(),d.getMonth()+n,1)
 start.setDate(Math.min(d.getDate(),daysFor(start.getFullYear(),start.getMonth()).total))
 return start
}
const today=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Moscow'}).format(new Date())
const asDate=value=>new Date(value+'T12:00:00')
const fmt=(d,options)=>d.toLocaleDateString('ru-RU',options)
function installCalendar(){
 if(typeof HTMLDialogElement==='undefined'||!HTMLDialogElement.prototype.showModal)return
 const panel=document.createElement('dialog')
 panel.id='datePanel'
 panel.setAttribute('aria-labelledby','dateHeading')
 panel.innerHTML=`<div class="dateBody">
 <div class="dateIntro"><span id="dateHeading">Дата мероприятия</span><button aria-label="Закрыть календарь" data-act="exit">×</button></div>
 <small id="dateHint" hidden>Выберите удобную дату. Мастер подтвердит запись в переписке</small>
 <div class="monthNav"><button data-act="back" aria-label="Предыдущий месяц">‹</button><strong aria-live="polite"></strong><button data-act="ahead" aria-label="Следующий месяц">›</button></div>
 <div class="week" aria-hidden="true">${'Пн Вт Ср Чт Пт Сб Вс'.split(' ').map(day=>'<span>'+day+'</span>').join('')}</div>
 <div class="days"></div>
 <div class="dateActions"><button data-act="clear">Без даты</button><button data-act="today">Сегодня</button></div>
 <small>Свободное время уточните у Любови.</small></div>`
 document.body.append(panel)
 const days=one('.days',panel)
 let field,active
 const clamp=d=>iso(d)<field.min?asDate(field.min):d
 function paint(focusDay){
  const y=active.getFullYear(),m=active.getMonth()
  const {gap,total}=daysFor(y,m)
  one('strong',panel).textContent=fmt(active,{month:'long'})+' '+y
  one('[data-act=back]',panel).disabled=iso(active).slice(0,7)===field.min.slice(0,7)
  const fragment=document.createDocumentFragment()
  for(let n=1;n<=total;n++){
   const d=new Date(y,m,n),key=iso(d),btn=document.createElement('button')
   btn.dataset.day=key
   btn.textContent=n
   if(n===1)btn.style.gridColumnStart=gap+1
   btn.disabled=key<field.min
   btn.tabIndex=active.getDate()===n?0:-1
   btn.setAttribute('aria-label',fmt(d,{dateStyle:'full'}))
   btn.setAttribute('aria-pressed',String(key===field.value))
   if(key===field.min)btn.setAttribute('aria-current','date')
   fragment.append(btn)
  }
  days.replaceChildren(fragment)
  if(focusDay)one('[tabindex="0"]',days).focus()
 }
 function commit(value){
  field.value=value
  field.dispatchEvent(new Event('input',{bubbles:true}))
  field.dispatchEvent(new Event('change',{bubbles:true}))
  panel.close()
 }
 panel.onclick=e=>{
  if(e.target===panel){panel.close();return}
  const {act,day}=e.target.dataset
  if(day)return commit(day)
  if(act==='exit')return panel.close()
  if(act==='clear')return commit('')
  if(act==='today')return commit(field.min)
  if(act==='back'||act==='ahead'){
   active=clamp(shift(active,act==='ahead'?1:-1))
   paint(false)
   if(e.target.disabled)one('[tabindex="0"]',days).focus()
  }
 }
 panel.onkeydown=e=>{
  e.stopPropagation()
  if(!e.target.dataset.day)return
  const offsets={ArrowDown:7,ArrowUp:-7,ArrowLeft:-1,ArrowRight:1}
  if(Object.hasOwn(offsets,e.key))active.setDate(active.getDate()+offsets[e.key])
  else if(e.key==='PageUp'||e.key==='PageDown')active=shift(active,e.key==='PageUp'?-1:1)
  else if(e.key==='Home')active.setDate(1)
  else if(e.key==='End')active.setDate(daysFor(active.getFullYear(),active.getMonth()).total)
  else return
  e.preventDefault()
  active=clamp(active)
  paint(true)
 }
 function enhance(input){
  if(!input||input.dataset.enhanced)return
  const btn=document.createElement('button')
  btn.type='button'
  btn.className='openDate'
  btn.setAttribute('aria-haspopup','dialog')
  btn.setAttribute('aria-controls',panel.id)
  const label=input.parentElement
  function sync(){
   btn.textContent=input.value?fmt(asDate(input.value),{day:'numeric',month:'long',year:'numeric'}):'Выберите дату'
   btn.setAttribute('aria-label',label.textContent.trim()+', '+btn.textContent)
   btn.classList.toggle('empty',!input.value)
  }
  input.addEventListener('input',sync)
  addEventListener('pageshow',sync,{once:true})
  btn.onclick=()=>{
   field=input
   one("#dateHeading",panel).textContent=label.textContent.trim()
   one("#dateHint",panel).hidden=input.name!=="date"
   if(input.name==="date")panel.setAttribute("aria-describedby","dateHint")
   else panel.removeAttribute("aria-describedby")
   field.setAttribute('min',today())
   active=clamp(asDate(field.value||field.min))
   paint(false)
   panel.showModal()
   one('[tabindex="0"]',days).focus()
  }
  sync()
  input.hidden=true
  input.dataset.enhanced='yes'
  const holder=document.createElement('div')
  holder.className='dateField'
  label.before(holder)
  input.type="hidden"
  holder.append(label,btn,input)
  btn.id=input.name==='date'?'formDay':'quizDay'
  label.htmlFor=btn.id
 }
 enhance(one('form input[name=date]'))
 const options=one('#options')
 const quizDay=()=>enhance(one('#quizDate',options))
 new MutationObserver(quizDay).observe(options,{childList:true})
 quizDay()
}
installCalendar()
