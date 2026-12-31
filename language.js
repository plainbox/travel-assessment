// Keep controls and user data in place. Only display text is translated.
const langs=['en','bn','ms'],names=['English','বাংলা','Bahasa Melayu']
let language=0
const dict=new Map(phrases.map(r=>[r[0],r]))
function add(...r){dict.set(r[0],r)}
for(const s of sessions){
 const [e,b,m]=['en-GB','bn-BD','ms-MY'].map(locale=>new Date(s.date+'T00:00:00Z').toLocaleDateString(locale,{day:'numeric',month:'short',weekday:'short',timeZone:'UTC'}))
 add(e,b,m)
 add('Planned · '+e+' 2027 · 10–11 am MYT','পরিকল্পিত · '+b+' ২০২৭ · সকাল ১০–১১টা (মালয়েশিয়া)','Dirancang · '+m+' 2027 · 10–11 pagi MYT')
 add('Open '+s.id+' →',s.id+' খুলুন →','Buka '+s.id+' →')
 if(s.id==='S30')add(s.title+' · Reschedule',dict.get(s.title)[1]+' · তারিখ বদলান',dict.get(s.title)[2]+' · Jadualkan semula')
 const n=s.questions.length,w=Math.floor(sessions.indexOf(s)/6)+1
 add('Observations · '+n+' questions','পর্যবেক্ষণ · '+n+'টি প্রশ্ন','Pemerhatian · '+n+' soalan')
 add('Week 0'+w,'সপ্তাহ 0'+w,'Minggu 0'+w)
 add('Workbook / Week '+w+'　 /　 '+s.id,'কার্যপুস্তিকা / সপ্তাহ '+w+' / '+s.id,'Buku kerja / Minggu '+w+' / '+s.id)
}
const tip=document.getElementById('tip')
function hideTip(){tip.hidden=true}
function showTip(el,y){
 const row=dict.get(el.dataset.source)
 if(!row)return
 tip.replaceChildren()
 for(const i of language?[0]:[1,2]){
  const box=document.createElement('div'),label=document.createElement('b')
  box.lang=langs[i]
  label.textContent=names[i]
  box.append(label,row[i])
  tip.append(box)
 }
 tip.hidden=false
 const rect=el.getBoundingClientRect()
 const top=(y||rect.top)+18
 tip.style.top=Math.max(8,top+tip.offsetHeight<innerHeight-8?top:(y||rect.top)-tip.offsetHeight-15)+'px'
 tip.style.left=Math.max(8,Math.min(rect.left,innerWidth-tip.offsetWidth-10))+'px'
}
function localize(root){
 hideTip()
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT)
 const nodes=[]
 while(walker.nextNode())nodes.push(walker.currentNode)
 for(const node of nodes){
  const parent=node.parentElement,value=node.data.trim()
  if(parent.closest('[data-source],#languages,textarea,script,#tip')||!/[A-Za-z]/.test(value)||/^S\d+( \/ Q\d+)?$/.test(value))continue
  if(parent.matches('option')){parent.dataset.source=value;continue}
  const fragment=document.createDocumentFragment()
  const prefix=node.data.match(/^\s*(?:· )?/)[0]
  fragment.append(prefix)
  const parts=node.data.slice(prefix.length).trimEnd().split(/(?<=[.?]) +/)
  parts.forEach((part,k)=>{
   if(k)fragment.append(' ')
   const el=document.createElement('span')
   el.dataset.source=part
   if(!parent.closest('a,summary,label'))el.tabIndex=0
   fragment.append(el)
  })
  fragment.append(node.data.match(/\s*$/)[0])
  node.replaceWith(fragment)
 }
 for(const el of root.querySelectorAll('textarea[placeholder]'))el.dataset.hint??=el.placeholder
 translate(root)
}
function translate(root){
 for(const el of root.querySelectorAll('[data-source]')){
  const key=el.dataset.source
  if(!dict.has(key))console.warn('Missing phrase',key)
  el.textContent=dict.get(key)?.[language]||key
 }
 for(const el of root.querySelectorAll('[data-hint]'))el.placeholder=dict.get(el.dataset.hint)?.[language]??el.dataset.hint
}
for(const selector of ['nav','aside','footer'])localize(document.querySelector(selector))
const buttons=document.querySelectorAll('#languages button')
buttons.forEach((button,index)=>button.onclick=()=>{
 hideTip()
 language=index
 document.documentElement.lang=langs[index]
 document.title=dict.get('Travel operations')[index]+' | '+dict.get('Assessment')[index]
 buttons.forEach((b,i)=>b.setAttribute('aria-pressed',i===index))
 translate(document)
})
document.addEventListener('pointerover',e=>{
 if(e.pointerType!=='mouse')return
 const el=e.target.closest('span[data-source]')
 if(el)showTip(el,e.clientY)
 else hideTip()
})
document.addEventListener('pointerout',e=>{if(e.pointerType==='mouse')hideTip()})
document.addEventListener('focusin',e=>{
 hideTip()
 const el=e.target.closest('[data-source]')||e.target.querySelector('span[data-source]')
 if(el&&e.target.matches(':focus-visible'))showTip(el)
})
document.addEventListener('pointerup',e=>{
 if(e.pointerType==='mouse')return
 hideTip()
 const el=e.target.closest('span[data-source]')
 if(el)showTip(el,e.clientY)
})
document.addEventListener('keydown',e=>{if(e.key==='Escape')hideTip()})
window.addEventListener('scroll',hideTip,{passive:true})
window.addEventListener('resize',hideTip)

// Numbered menu captions keep the same IDs in every language.
for(const [id,title] of [...chapters.map((c,k)=>[String(k+1).padStart(2,'0'),c[1]]),...sessions.map(s=>[s.id,s.title])]){
 add(...dict.get(title).map(t=>id+' · '+t))
}
document.addEventListener('scroll',hideTip,true)
