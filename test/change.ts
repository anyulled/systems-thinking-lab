import {test} from 'node:test'
import assert from 'node:assert/strict'
import {week,outcome} from '../src/experiments.ts'
test('Stock is conserved and capacity is bounded by available work',()=>{
 assert.deepEqual(week(20,0,0).map(x=>x.queue),[110,115,115,110,100])
 assert.deepEqual(week(20,10,5).map(x=>x.queue),[110,125,120,110,95])
 for(let capacity=10;capacity<=35;capacity++){
 let q=100
 for(const x of week(capacity,15,15)){q+=x.incoming-x.reviewed;assert.equal(q,x.queue);assert.ok(q>=0&&x.reviewed>=0)}
 }
})
test('Enumerate eight rounds and check delayed effects and multiple viable paths',()=>{
 let wins=0
 for(let i=0;i<3**8;i++){
 const path=i.toString(3).padStart(8,'0').split('').map(Number)
 const [days,trust,risk,load]=outcome(path).metrics
 assert.ok([days,trust,risk,load].every(v=>v>=0&&v<=100))
 if(days<=12&&trust>=50&&risk<=15&&load<=60)wins++
 }
 assert.ok(wins>1&&wins<6561)
 assert.equal(outcome([0,0,0]).events.length,0)
 assert.equal(outcome([0,0,0,0]).events.length,1)
})
