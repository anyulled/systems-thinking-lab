import test from 'node:test'
import assert from 'node:assert/strict'
import {simulate} from '../src/model.ts'
test('baseline',()=>assert.equal(simulate(30,1).total,480))
test('double',()=>assert.equal(simulate(30,2).waiting,420))
test('conservation',()=>{for(const r of [12,18,24,32])for(let s=1;s<=3;s+=.25)for(let d=0;d<=30;d++){
 const m=simulate(d,s,r)
 assert.equal(m.total+m.waiting+m.testing,d*m.created)
 assert.ok(m.total<=20*d)
}})
