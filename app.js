const main=document.querySelector('main')
const drafts=new Map()
const date=s=>new Date(s.date+'T00:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'short',weekday:'short',timeZone:'UTC'})
const week=i=>Math.floor(i/6)
const link=s=>`<a class="slot" href="#${s.id}"><small>${s.id}</small><span>${date(s)}</span><b>${s.title}${s.id==='S30'?' · Reschedule':''}</b>→</a>`
function proposal(){
 return `<small>Management proposal / Draft</small>
 <h1>Can another agent trace a paid booking?</h1>
 <p>A family buys a holiday through a partner. A relative pays by QR. Three tickets arrive for four travellers. Can a colleague identify the missing ticket, confirm the payment and tell the family what happens next?</p>
 <a class="go" href="#timeline">Explore the six weeks →</a>　<a href="#S20">Try a payment case</a>
 <section><h2>Decision requested</h2>Approve 36 one-hour demonstrations. Assign an operations lead, a Finance reviewer and a custodian for any approved recordings. Agree on retention and who can review the evidence. No purchase or system change is requested.</section>
 <h2>Follow the booking</h2><div class="grid">${[
 ['01 · Offer','An employee builds a Langkawi package. Follow its costs, approval and the terms a partner can sell.','S07'],
 ['02 · Fulfilment','Trace the accepted offer to a PNR and check each passenger’s ticket and delivery separately.','S15'],
 ['03 · Settlement','Match the bank credit to the order. Check supplier payment independently and investigate any balance.','S23']
 ].map(([title,text,id])=>`<section><b>${title}</b><p>${text}</p><a href="#${id}">Open ${id} →</a></section>`).join('')}</div>
 <details open><summary>Observation only</summary><p>Send one written task before each call. An authorised operator controls the screen. The observer joins remotely without credentials, system access or remote control. Use fictional examples or blank screens. Never make live changes for a demonstration.</p>Confirm agreement before recording. Pause for private information or defer the task. Keep approved recordings in restricted company storage. An unavailable demonstration is an open question.</details>
 <details><summary>15 success criteria</summary><ol>${criteria.map(c=>'<li>'+c+'</li>').join('')}</ol></details>
 <details><summary>Weekly reports and final decision</summary><p>Report observed steps, manual work, evidence gaps and follow-up roles each week. At close, present the system owners, permissions, reconciliation differences and recovery options. Decide which steps to retain, improve or prototype.</p>Compare a simulated booking replay only after documenting the current process. A simulation cannot verify a live transaction.</details>`
}
function timeline(){
 return `<small>Provisional / 4 Jan – 13 Feb 2027</small><h1>Session timeline</h1><p>Monday–Saturday · 10–11 am Malaysia time. Open a session for its scenario, expected outcome and questions. Move 6 February and confirm other dates before booking.</p>`+
 weeks.map((w,i)=>`<section><small>Week 0${i+1}</small><h2>${w}</h2>${sessions.slice(i*6,i*6+6).map(link).join('')}</section>`).join('')
}
function field(key,label,type='text',hint=''){
 const control=Array.isArray(type)?`<select id="${key}">${type.map(v=>'<option value="'+v+'">'+v+'</option>').join('')}</select>`:type==='notes'?`<textarea id="${key}" rows="2" placeholder="${hint}"></textarea>`:`<input id="${key}" type="${type}" placeholder="${hint}">`
 return '<label>'+label+control+'</label>'
}
function workbook(s,i){
 return `<small>Workbook / Week ${week(i)+1}　 /　 ${s.id}</small>
 <h1>${s.title}</h1><div class="gold">Practice only · Use fictional details. Entries stay in this page until reload or close. No recording, submission or upload.</div>
 <p>${s.story}</p><p><b>Success</b> · ${s.goal}</p>
 <section><div class="row"><strong>Planned · ${date(s)} 2027 · 10–11 am MYT</strong><a href="#timeline">All sessions</a></div>
 <details ${i===29?'open':''}><summary>Change of schedule${i===29?' required':''}</summary><div class="row">${field('revised','Revised date','date')}${field('newTime','New start','time')}${field('reason','Reason')}${field('agreed','Agreed by role')}</div></details>
 <div class="row">${field('actual','Actual date','date')}${field('start','Start','time')}${field('end','End','time')}${field('role','Operator role')}${field('clip','Demo video ID','text','V01')}</div></section>
 <h2>Observations · ${s.questions.length} questions</h2>
 ${s.questions.map((q,n)=>`<section><small>${s.id} / Q0${n+1}</small><h2>${q}</h2>
 <div class="row">${field('route'+n,'Where',['Unknown','Website','Outside website','Both','Unavailable','Not applicable'])}${field('basis'+n,'Evidence',['Pending','Seen','Explained only','Document checked','Deferred'])}${field('from'+n,'Video from','text','00:00:00')}${field('to'+n,'Video to','text','00:00:00')}</div>
 ${field('note'+n,'Steps and result','notes','Menu → button → example input → result. Include any manual step.')}</section>`).join('')}
 <section><h2>Session review</h2><div class="row">${field('rating','Outcome',['Insufficient evidence','Met','Partly met','Unmet','Not applicable'])}${field('owner','Follow-up role')}${field('due','Due','date')}</div>${field('next','Outstanding evidence or correction','notes')}</section>
 <div class="row"><strong><a href="#timeline">Back to timeline</a></strong>${i<35?`<a class="go" href="#${sessions[i+1].id}">Next session →</a>`:''}</div>`
}
function render(){
 const id=location.hash.slice(1)
 const i=sessions.findIndex(s=>s.id===id)
 main.innerHTML=i>=0?workbook(sessions[i],i):id==='timeline'?timeline():proposal()
 const draft=drafts.get(id)||new Map()
 if(i>=0){
  drafts.set(id,draft)
  document.querySelector('nav a:last-of-type').href='#'+id
  for(const el of main.querySelectorAll('input,select,textarea')){
   if(draft.has(el.id))el.value=draft.get(el.id)
   el.oninput=()=>draft.set(el.id,el.value)
  }
  if(draft.has('revised')||draft.has('reason'))main.querySelector('details').open=true
 }
 if(typeof localize==="function")localize(main)
 window.scrollTo(0,0)
}
window.addEventListener('hashchange',render)
render()
