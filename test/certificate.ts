import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readProgress,reviewKey,issueDate,awardKey} from '../src/learning.ts'
import {lessons,modules} from '../src/catalog.ts'
import {kataKey} from '../src/kata.ts'
test('Award requires lessons, review and kata in any order, with 80% and no diagnostic',()=>{
 const map=new Map<string,string>()
 const store={getItem:(k:string)=>map.get(k)??null,setItem:(k:string,v:string)=>map.set(k,v)}
 const issue=()=>issueDate(store,readProgress(store),new Date(2026,0,9))
 assert.equal(issue(),null)
 for(const lesson of lessons)map.set(lesson.key,'{"done":true}')
 map.set(kataKey,'{"done":true}')
 assert.equal(issue(),null)
 map.delete(kataKey)
 map.set(reviewKey,JSON.stringify({index:modules.length,results:modules.map(()=>false)}))
 assert.equal(issue(),null)
 map.delete(lessons[0].key)
 map.set(kataKey,'{"done":true}')
 assert.equal(issue(),null)
 assert.equal(map.has(awardKey),false)
 map.set(lessons[0].key,'{"done":true}')
 for(const score of [0,7,8]){
  map.set(reviewKey,JSON.stringify({index:modules.length,results:modules.map((_,i)=>i<score)}))
  assert.equal(issue(),score===8?'2026-01-09':null)
 }
 map.delete(kataKey)
 assert.equal(issueDate(store,readProgress(store),new Date(2027,1,1)),'2026-01-09')
})
