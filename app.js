const main=document.querySelector('main')
const drafts=new Map()
const date=s=>new Date(s.date+'T00:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'short',weekday:'short',timeZone:'UTC'})
const week=i=>Math.floor(i/6)
const link=s=>`<a class="slot" href="#${s.id}"><small>${s.id}</small><span>${date(s)}</span><b>${s.title}${s.id==='S30'?' · Reschedule':''}</b>→</a>`
const phrase=k=>primer[k][0]
const say=(...keys)=>'<p>'+keys.map(phrase).join(' ')+'</p>'
const sample='DEMO-OTA-202604-01'
const examples={
 replay:['command/case/'+sample+'/0','Booking replay'],
 pnr:['command/pnr/'+sample,phrase('trip')],
 audit:['command/audit',phrase('logs')],
 calendar:['travel/calendar/'+sample,'Travel calendar'],
 money:['travel/accounting/'+sample,phrase('ledger')],
 guide:['command/guide',phrase('reference')]
}
const chapterExamples=['replay','guide','money','audit','audit','audit','pnr','guide','money','calendar','replay','calendar','audit','guide']
const sessionExamples='guide audit pnr audit audit money replay replay guide replay calendar calendar pnr replay pnr replay audit calendar money money money money money money replay calendar money replay audit calendar guide audit replay money audit guide'.split(' ')
function example(key){
 const [path,label]=examples[key]
 return `<div class="example"><small>${phrase('example')}</small>${say(key)}<a href="https://maaishaerp.habitatmalaysia.org/#/${path}" target="_blank" rel="noopener noreferrer"><b>${label}</b> ↗</a><span>${phrase('demo')}</span></div>`
}
function proposal(){
 return `<small>Management proposal / Draft</small>
 <h1>${phrase('title')}</h1>
 ${say('lead','goal','scope')}
 <h2>${phrase('start')}</h2>${say('view','together')}
 <div class="row"><a class="go" href="#pair/proposal/S20">Combined</a><a href="#timeline">Explore the six weeks →</a></div>
 <h2>${phrase('process')}</h2>
 <small>Provisional / 4 Jan – 13 Feb 2027</small><p>Monday–Saturday · 10–11 am Malaysia time.</p>
 ${say('before','during','safe')}${paras(15)}${say('record','gap')}${say('final')}
 <div class="gold">${phrase('warning')}</div>
 <h2>Can another agent trace a paid booking?</h2>
 <p class="lead">A family buys a holiday through a partner. A relative pays by QR. Three tickets arrive for four travellers. Can a colleague identify the missing ticket, confirm the payment and tell the family what happens next?</p>
 <div class="row"><a class="go" href="#S20">Try a payment case</a></div>
 <section><h2>Decision requested</h2>Approve 36 one-hour demonstrations. Assign an operations lead, a Finance reviewer and a custodian for any approved recordings. Agree on retention and who can review the evidence. No purchase or system change is requested.</section>
 <h2>Follow the booking</h2><div class="grid">${[
 ['01 · Offer','An employee builds a Langkawi package. Follow its costs, approval and the terms a partner can sell.','S07'],
 ['02 · Fulfilment','Trace the accepted offer to a PNR and check each passenger’s ticket and delivery separately.','S15'],
 ['03 · Settlement','Match the bank credit to the order. Check supplier payment independently and investigate any balance.','S23']
 ].map(([title,text,id])=>`<section><b>${title}</b><p>${text}</p><a href="#${id}">Open ${id} →</a></section>`).join('')}</div>
 `
}
const observation=`<p>Send one written task before each call. An authorised operator controls the screen. The observer joins remotely without credentials, system access or remote control. Use fictional examples or blank screens. Never make live changes for a demonstration.</p>Confirm agreement before recording. Pause for private information or defer the task. Keep approved recordings in restricted company storage. An unavailable demonstration is an open question.`
const reporting=`<p>Report observed steps, manual work, evidence gaps and follow-up roles each week. At close, present the system owners, permissions, reconciliation differences and recovery options. Decide which steps to retain, improve or prototype.</p>Compare a simulated booking replay only after documenting the current process. A simulation cannot verify a live transaction.`
function timeline(){
 return `<small>Provisional / 4 Jan – 13 Feb 2027</small><h1>Session timeline</h1><p>Monday–Saturday · 10–11 am Malaysia time. Open a session for its scenario, expected outcome and questions. Move 6 February and confirm other dates before booking.</p>`+
 weeks.map((w,i)=>`<section><small>Week 0${i+1}</small><h2>${w}</h2>${sessions.slice(i*6,i*6+6).map(link).join('')}</section>`).join('')
}
function field(key,label,type='text',hint=''){
 const control=Array.isArray(type)?`<select id="${key}">${type.map(v=>'<option value="'+v+'">'+v+'</option>').join('')}</select>`:type==='notes'?`<textarea id="${key}" rows="2" placeholder="${hint}"></textarea>`:`<input id="${key}" type="${type}" placeholder="${hint}">`
 return '<label>'+label+control+'</label>'
}
function workbook(s,i,solo){
 return `<small>Workbook / Week ${week(i)+1}　 /　 ${s.id}</small>
 <h1>${s.title}</h1><div class="gold">Practice only · Use fictional details. Entries stay in this page until reload or close. No recording, submission or upload.</div>
 ${solo?story(s):''}
 <section><div class="row"><strong>Planned · ${date(s)} 2027 · 10–11 am MYT</strong><a href="#timeline">All sessions</a></div>
 <details ${i===29?'open':''}><summary>Change of schedule${i===29?' required':''}</summary><div class="row">${field('revised','Revised date','date')}${field('newTime','New start','time')}${field('reason','Reason')}${field('agreed','Agreed by role')}</div></details>
 <div class="row">${field('actual','Actual date','date')}${field('start','Start','time')}${field('end','End','time')}${field('role','Operator role')}${field('clip','Demo video ID','text','V01')}</div></section>
 <h2>Observations · ${s.questions.length} questions</h2>
 ${s.questions.map((q,n)=>`<section><small>${s.id} / Q0${n+1}</small><h2>${q}</h2>
 <div class="row">${field('route'+n,'Where',['Unknown','Website','Outside website','Both','Unavailable','Not applicable'])}${field('basis'+n,'Evidence',['Pending','Seen','Explained only','Document checked','Deferred'])}${field('from'+n,'Video from','text','00:00:00')}${field('to'+n,'Video to','text','00:00:00')}</div>
 ${field('note'+n,'Steps and result','notes','Menu → button → example input → result. Include any manual step.')}</section>`).join('')}
 <section><h2>Session review</h2><div class="row">${field('rating','Outcome',['Insufficient evidence','Met','Partly met','Unmet','Not applicable'])}${field('owner','Follow-up role')}${field('due','Due','date')}</div>${field('next','Outstanding evidence or correction','notes')}</section>
 <div class="row"><strong><a href="#timeline">Back to timeline</a></strong>${i<35?`<a class="go" href="#${solo?'focus/':''}${sessions[i+1].id}">Next session →</a>`:''}</div>`
}
const pad=n=>String(n).padStart(2,'0')
const story=s=>`<p>${s.story}</p><p><b>Success</b> · ${s.goal}</p>`
const paras=(...ids)=>ids.map(id=>'<p>'+copy[id][0]+'</p>').join('')
const related=ids=>ids.length?`<h2>Related sessions</h2><section>${ids.map(n=>link(sessions[n-1])).join('')}</section>`:''
const mapped=[15,2,2,3,3,13,1,1,4,4,9,3,1,5,5,7,9,7,6,6,7,6,8,12,10,9,11,11,3,14,15,13,13,11,13,15]
function contents(current,active){
 const entries=chapters.map(([slug,label],i)=>`<a href="#${slug}" ${slug===current?'aria-current="page"':''}><em>${pad(i+1)}</em><b>${label}</b></a>`).join('')
 return `<details class="toc"><summary>Contents</summary><div class="links">${entries}<hr><a href="#${active||'S01'}"><em>↗</em><b>Open workbook</b></a></div></details>`
}
let lastWeek=0
function cases(){
 return paras(21)+weeks.map((w,j)=>`<details class="cases" ${j===lastWeek?'open':''}><summary><small>Week 0${j+1}</small>　<b>${w}</b></summary>
 ${sessions.slice(6*j,6*j+6).map(s=>`<section><small>${s.id}</small><h2>${s.title}</h2>${story(s)}${example(sessionExamples[sessions.indexOf(s)])}<a class="go" href="#${s.id}">Open ${s.id} →</a></section>`).join('')}</details>`).join('')
}
function chapter(j){
 const [slug,title,ids]=chapters[j]
 const body={
  proposal:proposal,background:()=>say("goal","bench")+say("decide","scope")+paras(6),purpose:()=>paras(8,9,10),systems:()=>paras(12,13,14),
  method:()=>say("before","during")+observation+paras(15),roles:()=>paras(17,18,19),scenarios:cases,
  criteria:()=>paras(22,23)+'<ol>'+criteria.map((c,k)=>`<li><p>${c}</p>${mapped.map((x,i)=>x===k+1?`<a class="ref" href="#${sessions[i].id}">${sessions[i].id}</a>`:'').join('')}</li>`).join('')+'</ol>',
  finance:()=>paras(25,26,27,28,29),continuity:()=>paras(31,32,33),
  prototype:()=>paras(35,36,37)+example('pnr')+example('calendar'),
  timeline,deliverables:()=>reporting+paras(41),approval:()=>paras(43,44,45)
 }[slug]()
 const pager=`<div class="pager">${[j-1,j+1].map(k=>chapters[k]?`<a href="#${chapters[k][0]}"><small>${k<j?'Previous':'Next'}</small><b>${chapters[k][1]}</b></a>`:'<div></div>').join('')}</div>`
 return `<div class="reading">${contents(slug)}<article><div class="folio"><small>Proposal</small><em>${pad(j+1)} / 14</em></div>${j===0||slug==='timeline'?'':'<h1>'+title+'</h1>'}${body}${example(chapterExamples[j])}${slug==='proposal'?'':related(ids)}${pager}</article></div>`
}
function workspace(s,i){
 return `<div class="tools"><a href="#proposal">Proposal</a><a href="#scenarios">All scenarios</a><a href="#timeline">Timeline</a><a href="#${s.id}">Combined</a></div><div class="solo"><div class="sheet">${workbook(s,i,true)}</div></div>`
}
const homeChapter=[3,5,5,5,5,3,6,6,5,6,6,6,6,6,6,6,6,6,8,8,8,8,8,8,8,9,9,9,5,9,9,3,10,8,4,13]
const matches=(j,i)=>!chapters[j][2].length||chapters[j][2].includes(i+1)
const pairLink=(j,i)=>'#pair/'+chapters[j][0]+'/'+sessions[i].id
const defaultSession=j=>j===0?19:(chapters[j][2][0]||1)-1
const remembered=new Map()
function routeFor(route,desktop){
 const [first,second,third]=route.split('/')
 const paired=first==='pair',solo=first==='focus',read=first==='read'
 const slug=solo?third:paired||read?second:first
 let i=sessions.findIndex(s=>s.id===(paired||read?third:solo?second:first))
 let j=chapters.findIndex(c=>c[0]===slug)
 if(j<0)j=i<0?0:homeChapter[i]
 if(i<0||!matches(j,i))i=remembered.get(j)??defaultSession(j)
 return {j,i,mode:solo?'solo':paired||first===sessions[i].id?'pair':'read'}
}
function sessionTarget(j,i){return pairLink(matches(j,i)?j:homeChapter[i],i)}
function picker(key,label,rows,selected){
 return `<label class="chooser"><small>${label}</small><select id="${key}">${rows.map(([value,text],k)=>`<option value="${value}" ${k===selected?'selected':''}>${text}</option>`).join('')}</select></label>`
}
function pairedView(j,i){
 const s=sessions[i],slug=chapters[j][0]
 const chapterMenu=picker('chapterMenu','Proposal',chapters.map(([key,label],k)=>[pairLink(k,remembered.get(k)??defaultSession(k)),pad(k+1)+' · '+label]),j)
 const sessionMenu=picker('sessionMenu','Workbook',sessions.map((x,k)=>[sessionTarget(j,k),x.id+' · '+x.title]),i)
 const article=chapter(j).split('<article>')[1].split('</article>')[0]
  .replace(/href="#([a-z]+)"/g,(_,key)=>{
    const k=chapters.findIndex(c=>c[0]===key)
    return 'href="'+pairLink(k,remembered.get(k)??defaultSession(k))+'"'
  })
  .replace(/href="#(S\d\d)"/g,(_,id)=>`href="${sessionTarget(j,Number(id.slice(1))-1)}" ${id===s.id?'aria-current="true"':''}`)
 const selected=`<details class="matched"><summary><span>${s.title}</span></summary><small>Matched session</small><b>${s.id}</b>${story(s)}<small>Why this matters</small><p>${criteria[mapped[i]-1]}</p></details>`
 const sheet=workbook(s,i,false).replace(/href="#S(\d\d)"/g,(_,num)=>`href="${sessionTarget(j,Number(num)-1)}"`)
 return `<div class="desk"><div class="bar">${chapterMenu}<a href="#read/${slug}/${s.id}">Proposal only</a></div>
 <div class="bar">${sessionMenu}<a href="#focus/${s.id}/${slug}">Workbook only</a></div>
 <div class="paper"><article>${article}</article></div>
 <div class="sheet">${sheet.replace('<section>',selected+example(sessionExamples[i])+'<section>')}</div></div>`
}
let previous
function render(){
 const {j,i,mode}=routeFor(location.hash.slice(1),typeof wide!=='undefined'&&wide.matches)
 const s=sessions[i],id=s.id,slug=chapters[j][0],paired=mode==='pair'
 const oldPaper=main.querySelector?.('.paper')
 const keep=paired&&previous?.mode==='pair'&&previous.j===j&&oldPaper
 const wasExpanded=main.querySelector?.('.matched')?.open
 const offset=keep?oldPaper.scrollTop:0
 const opened=keep?[...oldPaper.querySelectorAll('.cases')].map(d=>d.open):[]
 const sheetOffset=paired&&previous?.mode==='pair'&&previous.i===i?main.querySelector('.sheet').scrollTop:0
 lastWeek=week(i)
 remembered.set(j,i)
 main.innerHTML=paired?pairedView(j,i):mode==='read'?chapter(j):workspace(s,i)
 if(mode!=='read'){
  const draft=drafts.get(id)||new Map()
  drafts.set(id,draft)

  for(const el of main.querySelectorAll('.sheet input,.sheet select,.sheet textarea')){
   if(draft.has(el.id))el.value=draft.get(el.id)
   el.oninput=()=>draft.set(el.id,el.value)
  }
  if(['revised','newTime','agreed','reason'].some(k=>draft.has(k)))main.querySelector('.sheet section details').open=true
 }
 if(typeof localize==='function'){
  const toc=main.querySelector('.toc')
  if(toc){
   toc.open=wide.matches
   toc.querySelector('a:last-child').href=pairLink(j,i)
   {
    main.querySelector('.folio').insertAdjacentHTML('beforeend',`<a href="${pairLink(j,i)}">Combined</a>`)
    for(const a of main.querySelectorAll('a[href^="#S"]'))a.href=sessionTarget(j,Number(a.hash.slice(2))-1)
    for(const a of main.querySelectorAll('.links a:not(:last-child),.pager a'))a.href='#read/'+a.hash.slice(1)
   }
  }
  if(mode==='solo'){
   const back=main.querySelector('.tools a')
   back.href='#read/'+slug+'/'+id
   back.textContent='Proposal'
   const restore=main.querySelector('.tools a:last-child')
   restore.href=pairLink(j,i)
   restore.textContent='Combined'
   main.querySelector('.tools').insertAdjacentHTML('afterend',picker('sessionMenu','Workbook',sessions.map((x,k)=>['#focus/'+x.id+'/'+chapters[homeChapter[k]][0],x.id+' · '+x.title]),i))
   main.querySelector('#sessionMenu').onchange=e=>location.hash=e.target.value
  }
  const active=paired?3:mode==='solo'?2:slug==='timeline'?1:0
  const targets=['#proposal','#timeline','#focus/'+id+'/'+slug,pairLink(j,i)]
  document.querySelectorAll('nav a').forEach((a,k)=>{
   a.href=targets[k]
   a.classList.toggle('active',k===active)
   if(k===active)a.setAttribute('aria-current','page')
   else a.removeAttribute('aria-current')
  })
  localize(main)
  if(paired){
   const paper=main.querySelector('.paper')
   const sheet=main.querySelector('.sheet')
   for(const menu of main.querySelectorAll('.chooser select'))menu.onchange=()=>{location.hash=menu.value}
   if(previous?.i===i&&previous.mode==='pair')sheet.querySelector('.matched').open=wasExpanded
   if(keep)paper.querySelectorAll('.cases').forEach((d,k)=>d.open=opened[k])
   paper.scrollTop=offset
   sheet.scrollTop=sheetOffset
   const target=paper.querySelector('[aria-current=true]')
   if(target)target.closest('.cases section,li,.grid section')?.classList.add('chosen')
   if(target&&['scenarios','timeline','criteria'].includes(slug)){
    const group=target.closest('details')
    if(group)group.open=true
    const item=target.closest('.cases section,li')||target
    const box=item.getBoundingClientRect(),frame=paper.getBoundingClientRect()
    if(box.top<frame.top||box.bottom>frame.bottom)paper.scrollTop+=box.top-frame.top-24
   }
  }
 }
 previous={mode,j,i}
 window.scrollTo(0,0)
}
if(typeof matchMedia==='function'){
 var wide=matchMedia('(min-width: 720px)')
 wide.addEventListener('change',render)
}
window.addEventListener('hashchange',render)
render()
