import {test} from 'node:test'
import assert from 'node:assert/strict'
import {advanced,bridges} from '../src/advanced.ts'
import {lessons,modules} from '../src/catalog.ts'
import {questions} from '../src/diagnostic.ts'
import {review} from '../src/review.ts'
import {stress,kataKey} from '../src/kata.ts'
import {activities,checkKey,reviewKey,readProgress,lastKey} from '../src/learning.ts'
test('question inventory and answer choices',()=>{
 assert.equal(lessons.length,87)
 assert.equal(lessons.length*2+advanced.flatMap(x=>x.practice).length+questions.length+review.length,413)
 assert.equal(new Set(lessons.map(l=>l.key)).size,87)
 const prompts=advanced.flatMap(({activity,practice})=>[activity,...practice])
 assert.equal(new Set(prompts.map(q=>q.ask)).size,prompts.length)
 for(const q of prompts){
 assert.ok(q.picks[q.right]&&q.why)
 assert.equal(new Set(q.picks).size,q.picks.length)
 }
 for(const [i,l] of advanced.entries()){
 const [a,b]=l.model.controls
 const prediction=l.model.run(a[4],b[4])[0]
 assert.equal(+l.activity.picks[l.activity.right],Number(prediction.toFixed(2)))
 if(i>=14&&i<21)assert.equal(new Set(bridges[i-14].map(j=>lessons[j].module)).size,2)
 }
})
test('completed seven-question attempts resume at the first new question',()=>{
 for(const key of [reviewKey,checkKey]){
 const progress=readProgress({getItem:k=>k===key?JSON.stringify({results:Array(7).fill(true),index:7}):null})
 assert.equal(activities[progress.next].key,key)
 assert.ok(!progress.done[progress.next])
 }
})
test('kata draft resumes and does not add lesson credit',()=>{
 const progress=readProgress({getItem:k=>k===lastKey?kataKey:k===kataKey?JSON.stringify({step:0,picks:[[1]]}):null})
 assert.equal(activities[progress.next].key,kataKey)
 assert.equal(progress.count,0)
})
test('kata recovery handles overload, saturation and spare capacity',()=>{
 assert.deepEqual(stress(120,6,25),{incoming:150,capacity:120,backlog:300,drain:5})
 assert.equal(stress(120,2,0).drain,null)
 assert.equal(stress(120,8,25).drain,0)
})
