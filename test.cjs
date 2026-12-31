const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict')
const main={},nav={},fields=[{id:'note0'}]
main.querySelectorAll=()=>fields
const ctx=vm.createContext({location:{hash:''},document:{querySelector:k=>k==='main'?main:nav},window:{scrollTo(){},addEventListener(){}}})
for(const f of ['plan.js','app.js'])vm.runInContext(fs.readFileSync(f,'utf8'),ctx)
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
