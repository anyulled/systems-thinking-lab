import {test} from 'node:test'
import assert from 'node:assert/strict'
import {order,lessons,tracks,nextLesson,previousLesson} from '../src/catalog.ts'
import {models} from '../src/models.ts'
import {decisions,minimum,grade,stress} from '../src/kata.ts'
import {decks} from '../src/classify.ts'
import {readFileSync} from 'node:fs'
test('the seven paths traverse every lesson once',()=>{
 assert.equal(tracks.length,7)
 assert.deepEqual([...order].sort((a,b)=>a-b),lessons.map(l=>l.id))
 order.forEach((id,i)=>{assert.equal(nextLesson(id)?.id,order[i+1]);assert.equal(previousLesson(id)?.id,order[i-1])})
})
test('every slider challenge has a reachable distinct target',()=>{
 for(const [name,m] of Object.entries(models)){
 const [a,b]=m.controls,base=m.run(a[4],b[4])
 assert.ok([[a[2],b[4]],[a[1],b[4]],[a[4],b[2]],[a[4],b[1]],[a[2],b[2]],[a[1],b[1]]].some(([x,y])=>m.run(x,y).slice(0,3).some((n,i)=>Math.abs(n-base[i])>.01)),name)
 }
})
test('every classification tests every category and supplies feedback',()=>{
 for(const [,categories,items] of Object.values(decks)){
 assert.deepEqual(items.map(i=>i[1]),categories.map((_,i)=>i))
 assert.ok(items.every(i=>i[2].length>5))
 }
})
test('kata has exactly one accepted set per decision and no free response',()=>{
 for(const [i,[,options]] of decisions.entries()){
 let count=0
 for(let mask=0;mask<2**options.length;mask++)if(grade(i,options.flatMap((_,j)=>mask&(1<<j)?[j]:[])))count++
 assert.equal(count,1)
 assert.ok(options.every(o=>o[2].length>10))
 }
 assert.doesNotMatch(readFileSync('src/Kata.tsx','utf8'),/textarea|self-assessed/i)
})
test('every stress case admits a smallest worker count',()=>{
 for(let a=60;a<=240;a+=20)for(let b=0;b<=50;b+=5){
 const w=minimum(a,b)
 assert.ok((stress(a,w,b).drain??Infinity)<=3)
 assert.ok(w===2||(stress(a,w-1,b).drain??Infinity)>3)
 }
})
