import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
// Isolate the controller functions from Mongoose for offline checks.
const rows=[]
globalThis.testModel={
 create: async body=>{rows.push(body);return body},
 findById:async id=>rows[id],
 findByIdAndUpdate:async(id,q)=>Object.assign(rows[id],q.$set),
 findByIdAndDelete:async id=>rows.splice(id,1)[0],
 countDocuments:async q=>rows.filter(r=>Object.keys(q).every(k=>r[k]===q[k])).length
}
async function controller(name){
 const code=(await readFile(new URL('./backend/controllers/'+name+'.controller.js',import.meta.url),'utf8'))
 .replace("import Item from '../models/Item.js'","const Item=globalThis.testModel")
 return import('data:text/javascript,'+encodeURIComponent(code))
}
const items=await controller('item'), dashboard=await controller('dashboard')
const call=async(fn,body,id=0)=>{
 const res={code:200,status(n){this.code=n;return this},json(v){this.result=v}}
 await fn({body,params:{id}},res)
 return res
}
test('reject invalid calendar dates and update operators',async()=>{
 assert.equal((await call(items.create,{reportDate:'2026-02-30'})).code,400)
 assert.equal((await call(items.update,{$set:{}})).code,400)
})
test('new reports, status changes, counts and deletion',async()=>{
 const first=await call(items.create,{reportType:'Lost',status:'Returned'})
 assert.equal(first.code,201)
 assert.equal(first.result.status,'Open')
 await call(items.create,{reportType:'Found'})
 await call(items.update,{status:'Claimed'})
 assert.equal((await call(items.show)).result.status,'Claimed')
 await call(items.update,{status:'Returned'})
 assert.deepEqual((await call(dashboard.stats)).result,{total:2,lost:1,found:1,open:1,returned:1})
 await call(items.remove,{},1)
 assert.equal((await call(items.show,{},1)).code,404)
})
