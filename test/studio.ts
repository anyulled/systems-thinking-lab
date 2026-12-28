import {test} from 'node:test'
import assert from 'node:assert/strict'
import {scenarios,defaults,cycles,analyze} from '../src/scenarios.ts'
import {lessons} from '../src/catalog.ts'
for(const l of lessons)test('studio · '+l.title,()=>{
 const s=scenarios[l.slug||'pipeline']
 const values=[defaults(s),s.controls.map(d=>d[1]),s.controls.map(d=>d[2])]
 for(const v of values){
 const out=s.run(v)
 assert.ok(out.length>=s.labels.length&&out.every(n=>n>=0&&Number.isFinite(n)))
 }
})
test('outside + WIP + shipped equals demand',()=>{
 for(const cap of [6,24,120])for(const days of [1,10,30])for(const people of [1,8]){
 const out=scenarios.pipeline.run([2,people,cap,10,days])
 assert.equal(out.slice(0,4).reduce((a,b)=>a+b),32*days)
 assert.ok(out.slice(4).every(n=>n<=cap))
 }
})
const links=[{source:'0',target:'1',sign:1,delay:true},{source:'1',target:'2',sign:-1,delay:false},{source:'2',target:'0',sign:-1,delay:false}]
test('loop classification and removal',()=>{
 const ids=['0','1','2']
 assert.deepEqual(cycles(ids,links),[{path:ids,sign:1,delay:true}])
 assert.equal(cycles(ids,links.slice(1)).length,0)
 assert.equal(cycles(ids,links.map((e,i)=>i?e:{...e,sign:-1}))[0].sign,-1)
})
test('reachability, team pairs and unique calls',()=>{
 assert.deepEqual(analyze(['A','B','B','C'],links,100),[3,2,1,100])
 assert.deepEqual(analyze(['A','B','B'],links.slice(1),99),[1,0,0,99])
})
