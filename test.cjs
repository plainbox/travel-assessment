const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict')
const main={},nav={},fields=[{id:'note0'}]
main.querySelectorAll=()=>fields
const ctx=vm.createContext({location:{hash:''},document:{querySelector:k=>k==='main'?main:k==='nav a:last-of-type'?nav:null},window:{scrollTo(){},addEventListener(){}}})
for(const f of ['plan.js','phrases.js','manual.js','app.js'])vm.runInContext(fs.readFileSync(f,'utf8'),ctx)
function go(hash){ctx.location.hash='#'+hash;fields[0]={id:'note0',value:''};vm.runInContext('render()',ctx);return main.innerHTML}
assert.match(main.innerHTML,/15 success criteria/)
assert.equal(go('timeline').match(/class="slot"/g).length,36)
let total=0
for(let i=1;i<=36;i++){
 const id='S'+String(i).padStart(2,'0')
 const markup=go(id)
 assert.ok(markup.includes(id+' / Q01'))
 total+=markup.match(/Steps and result/g).length
}
assert.equal(total,219)
go('S20');fields[0].value='demo';fields[0].oninput()
go('S21');assert.equal(fields[0].value,'')
go('S20');assert.equal(fields[0].value,'demo')
console.log('Template and draft checks passed')
vm.runInContext(fs.readFileSync('language.js','utf8').split('const tip=')[0],ctx)
const words=vm.runInContext('dict',ctx)
const missing=new Set()
for(const id of [...vm.runInContext('chapters.map(c=>c[0])',ctx),...vm.runInContext('sessions.map(s=>s.id)',ctx)]){
 for(const part of go(id).replace(/<[^>]*>/g,'\n').split('\n')){
  for(const phrase of part.trim().replace(/^· /,'').split(/(?<=[.?]) +/)){
   if(!/[A-Za-z]/.test(phrase)||/^S\d+( \/ Q\d+)?$/.test(phrase))continue
   if(!words.get(phrase)?.[1]||!words.get(phrase)?.[2])missing.add(phrase)
  }
 }
}
assert.deepEqual([...missing],[])
console.log('All session and proposal text covered')
const cases=go('scenarios')
for(let i=1;i<=36;i++){
 const id='S'+String(i).padStart(2,'0')
 assert.ok(cases.includes('href="#'+id+'"'))
 assert.match(go(id),/class="desk"/)
 assert.match(go('focus/'+id),/class="solo"/)
 assert.doesNotMatch(main.innerHTML,/undefined/)
}
go('focus/S20');assert.equal(fields[0].value,'demo')
const routes=vm.runInContext('chapters.map(c=>c[0])',ctx)
for(const slug of routes)assert.match(go(slug),/aria-current="page"/)
console.log('All chapters, session links, split and workbook-only routes passed')
const sampleHints=[...go('S20').matchAll(/<textarea[^>]+placeholder="([^"]*)"/g)].map(m=>({dataset:{hint:m[1]}}))
ctx.holder={querySelectorAll:s=>s==='[data-hint]'?sampleHints:[]}
const translateFn=fs.readFileSync('language.js','utf8').split('function translate(root)')[1].split('for(const selector')[0]
vm.runInContext('function translate(root)'+translateFn+';language=2;translate(holder)',ctx)
assert.equal(sampleHints.at(-1).placeholder,'')
assert.match(sampleHints[0].placeholder,/butang/)
ctx.wide={matches:true}
main.querySelector=k=>k===".sheet"?{scrollTop:0}:null
for(const slug of routes){
 const html=go('pair/'+slug)
 assert.match(html,/class="desk"/)
 assert.match(html,/class="paper"/)
 assert.match(html,/class="sheet"/)
 const links=[...html.split('class="sheet"')[0].matchAll(/href="#pair\/([a-z]+)\/(S\d+)"/g)]
 for(const [,chapter,id] of links)assert.ok(go('pair/'+chapter+'/'+id).includes(id+' / Q01'))
}
for(let k=1;k<=36;k++){
 const id='S'+String(k).padStart(2,'0')
 assert.ok(go(id).includes(id+' / Q01'))
}
go('pair/finance/S20');assert.equal(fields[0].value,'demo')
assert.ok(!go('read/finance/S20').includes('class="desk"'))
assert.ok(go('focus/S20/finance').includes('class="solo"'))
console.log('Widescreen navigation, linked worksheets and single-pane modes passed')
assert.match(go('proposal'),/Proposed Zoom audit/)
assert.doesNotMatch(go('proposal'),/class="desk"/)
assert.doesNotMatch(go('timeline'),/class="sheet"/)
for(const slug of routes){
 const combined=go('pair/'+slug)
 assert.match(combined,/class="example"/)
 for(const a of combined.match(/<a href="https:[^>]+>/g))assert.match(a,/target="_blank" rel="noopener noreferrer"/)
}
assert.equal(vm.runInContext('sessionExamples.length',ctx),36)
console.log('Four views and external demonstration links passed')
