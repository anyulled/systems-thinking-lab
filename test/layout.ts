import {test} from 'node:test'
import assert from 'node:assert/strict'
import {lessons} from '../src/catalog.ts'
import {notes} from '../src/notes.ts'
import {terms} from '../src/terms.ts'
import {readFileSync,existsSync} from 'node:fs'
test('all lessons define terms and all glossary entries link back',()=>{
 assert.equal(notes.length, lessons.length)
 assert.deepEqual(new Set(notes.flatMap(n=>n.terms)),new Set(Object.keys(terms)))
})
test('built pages expose theory independently of the interaction', {skip:!existsSync('dist/index.html')},()=>{
 const glossary=readFileSync('dist/glossary/index.html','utf8')
 for(const l of lessons){
 const html=readFileSync('dist'+l.href+'index.html','utf8')
 const sim=html.indexOf('id="simulation"'), theory=html.indexOf('id="theory"')
 assert.ok(sim>0&&theory>sim,l.title)
 assert.ok(html.slice(sim,theory).includes(' question"'))
 assert.ok(!html.includes('6 min')&&!html.includes('Systems Lab'))
 assert.ok(html.includes('Systems Thinking Lab'))
 for(const key of notes[l.id].terms){
 assert.ok(html.slice(theory).includes('/glossary/#'+key))
 assert.ok(glossary.includes('id="'+key+'"'))
 }
 assert.ok(html.slice(theory).includes('Making the decision'))
 }
})
