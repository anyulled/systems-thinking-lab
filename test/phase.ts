import {test} from 'node:test'
import assert from 'node:assert/strict'
import {activities,lastKey,checkKey,reviewKey,readProgress,numbered} from '../src/learning.ts'
import {lessons,modules} from '../src/catalog.ts'
import {questions} from '../src/diagnostic.ts'
import {readFileSync,existsSync} from 'node:fs'
function progress(data:Record<string,unknown>,last=''){
 return readProgress({getItem:key=>key===lastKey?last:JSON.stringify(data[key])??null})
}
test('legacy progress uses the first unfinished activity',()=>{
 const p=progress({[lessons[0].key]:{done:true},[lessons[4].key]:{step:2}})
 assert.equal(p.count,1)
 assert.equal(p.next,4)
})
test('resume includes assessments and ignores a lesson opened without interaction',()=>{
 const data={[lessons[0].key]:{pick:-1,step:0},[checkKey]:{index:1},[reviewKey]:{index:2}}
 assert.equal(activities[progress(data,checkKey).next].key,checkKey)
 assert.equal(activities[progress(data,reviewKey).next].key,reviewKey)
 assert.equal(progress(data).count,0)
})
test('completed assessment contributes no lesson credit',()=>{
 const p=progress({[checkKey]:{index:modules.length}},checkKey)
 assert.equal(p.next,35)
 assert.equal(p.count,0)
})
test('all modules have a diagnostic with a valid answer',()=>{
 assert.equal(questions.length,modules.length)
 for(const [,choices,index,why] of questions)assert.ok(choices[index]&&why)
})
test('each lesson uses global numbering and shadcn cards', {skip:!existsSync('dist/index.html')},()=>{
 for(const l of lessons){
 const page=readFileSync('dist'+l.href+'index.html','utf8')
 assert.ok(page.includes(numbered(l.id)))
 assert.ok(page.includes('data-slot="card"'))
 }
})
