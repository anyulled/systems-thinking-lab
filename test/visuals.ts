import {test} from 'node:test'
import assert from 'node:assert/strict'
import {existsSync,readFileSync} from 'node:fs'
import {lessons} from '../src/catalog.ts'
import {mechanisms} from '../src/mechanisms.ts'
import {cycles} from '../src/scenarios.ts'
test('a causal explanation for each lesson, with valid signs and delay placement',()=>{
 assert.equal(mechanisms.length,lessons.length)
 for(const row of mechanisms){
 assert.match(row[3],/^[+−]{2,3}$/)
 assert.ok(row[5]===undefined||row[5]<row[3].length)
 const links=Array.from(row[3],(s,i)=>({source:String(i),target:String((i+1)%3),sign:s==='+'?1:-1,delay:i===row[5]}))
 const loops=cycles(['0','1','2'],links)
 assert.equal(loops.length,row[3].length-2)
 if(loops.length)assert.equal(loops[0].delay,row[5]!==undefined)
 }
})
test('all lessons render a named simulation graphic before the guided theory diagram',{skip:!existsSync('dist/index.html')},()=>{
 const graphics=new Set()
 for(const l of lessons){
 const html=readFileSync('dist'+l.href+'index.html','utf8')
 const sim=html.slice(html.indexOf('id="simulation"'),html.indexOf('id="theory"'))
 const image=sim.match(/<svg [^>]*role="img"[^>]*aria-label="[^"]+"[\s\S]*?<\/svg>/)
 assert.ok(image,l.title)
 graphics.add(image[0])
 assert.ok(html.includes('class="mechanism"')&&html.includes('Edit this diagram in the studio'),l.title)
 }
 assert.equal(graphics.size,lessons.length)
})
