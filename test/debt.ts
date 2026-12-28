import {forecast} from '../src/debt.ts'
import test from 'node:test'
import assert from 'node:assert/strict'
test('20 hours overtakes baseline in sprint 8',()=>{
 const base=forecast(0)
 assert.equal(forecast(20).findIndex((r,i)=>r.total>base[i].total),7)
 assert.ok(forecast(20,7)[11].total<base[11].total)
})
test('all supported policies conserve hours and debt',()=>{
 for(let b=0;b<=40;b+=5)for(let s=1;s<=12;s++){
 let debt=40
 forecast(b,s).forEach(({features,rework,cleanup,debt:next},i)=>{
 assert.ok(Math.abs(features+rework+cleanup-100)<1e-8)
 assert.ok(next>=0&&cleanup<=debt&&cleanup<=(i+1<s?0:b))
 assert.ok(Math.abs(debt+features*.2-cleanup-next)<1e-8)
 debt=next
 })
 }
})
