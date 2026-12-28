import {test} from 'node:test'
import assert from 'node:assert/strict'
import {lessons,coreLessonCount,extensionTracks,coreTracks,modules,resources,tracks} from '../src/catalog.ts'
import {coreHours,coreWorkload,readProgress,eligible,reviewKey} from '../src/learning.ts'
import {kataKey} from '../src/kata.ts'
import {investigations} from '../src/deep-dives.ts'
test('new activities are optional and existing completion is preserved',()=>{
 const records=new Map(lessons.slice(0,coreLessonCount).map(l=>[l.key,'{"done":true}']))
 records.set(kataKey,'{"done":true}')
 records.set(reviewKey,JSON.stringify({index:10,results:Array(10).fill(true)}))
 const before=readProgress({getItem:key=>records.get(key)??null})
 assert.equal(before.count,65);assert.equal(before.extensionCount,0);assert.ok(eligible(before))
 records.set(lessons[65].key,'{"done":true}')
 const after=readProgress({getItem:key=>records.get(key)??null})
 assert.equal(after.extensionCount,1);assert.equal(after.count,before.count);assert.ok(eligible(after))
 assert.equal(extensionTracks.flat().length,22);assert.equal(coreTracks.flat().length,65)
})
test('individual reading coverage and workload arithmetic',()=>{
 assert.equal(investigations.length,65)
 assert.equal(new Set(investigations.map(x=>x[0])).size,65)
 assert.deepEqual(['min','max'].map(k=>coreWorkload.reduce((n,x)=>n+x.count*x[k],0)),[1198,1553])
 assert.equal(coreHours,'20–26 hours')
})
import {existsSync,readFileSync,readdirSync} from 'node:fs'
test('built pages expose an optional lesson deep dive and local certificate font',{skip:!existsSync('dist/index.html')},()=>{
 for(const lesson of lessons){
 const html=readFileSync('dist'+lesson.href+'index.html','utf8')
 assert.ok(html.includes('Optional deep dive'),lesson.title)
 assert.ok(html.includes('no effect on completion or assessment'),lesson.title)
 }
 const course=readFileSync('dist/course/index.html','utf8')
 assert.ok(course.includes('Multimedia and theory'))
 assert.ok(course.includes('Cross-module exercises'))
 assert.ok(readdirSync('dist/_astro').some(f=>f.startsWith('great-vibes-latin-400')&&f.endsWith('.woff2')))
})

import {moduleMedia,mediaForModule} from '../src/media.ts'
test('Module multimedia is separate from required activities and coverage is accurate',()=>{
 assert.equal(moduleMedia.length,7)
 assert.deepEqual(Array.from({length:7},(_,i)=>mediaForModule(i).length),[1,1,1,1,1,1,1])
 assert.equal(new Set(moduleMedia.map(a=>a.href)).size,7)
 assert.ok(moduleMedia.every(a=>!lessons.some(l=>l.href===a.href)))
 assert.equal(coreLessonCount,65)
 assert.ok(!lessons.some(l=>l.href===moduleMedia[0].href))
})
test('optional video is published with player, clarification, and lesson link',{skip:!existsSync('dist/index.html')},()=>{
 const a=moduleMedia[0]
 const html=readFileSync('dist'+a.href+'index.html','utf8')
 const course=readFileSync('dist/course/index.html','utf8')
 const lesson=readFileSync('dist/index.html','utf8')
 assert.ok(html.includes('<iframe'))
 assert.ok(html.includes('https://www.youtube-nocookie.com/embed/X8m54kbqW68'))
 assert.ok(html.includes('https://youtu.be/X8m54kbqW68'))
 assert.ok(html.includes('allowfullscreen'))
 assert.ok(!html.includes('.mp4'))
 assert.ok(html.includes('ten weeks'))
 assert.ok(html.includes('does not affect course progress, assessment or certificate eligibility'))
 assert.ok(readFileSync('dist/course/module-1/index.html','utf8').includes(a.href))
 assert.ok(course.includes('available in all seven modules'))
 assert.ok(lesson.includes(a.href))
 assert.ok(!existsSync('dist/media/foundations/ai-productivity-paradox.mp4'))
 assert.ok(a.poster && existsSync('dist'+a.poster))
})

import {kataMedia} from '../src/media.ts'
test('capstone preparation video is optional and is not an eighth module',{skip:!existsSync('dist/index.html')},()=>{
 const html=readFileSync('dist'+kataMedia.href+'index.html','utf8')
 const kata=readFileSync('dist/kata/index.html','utf8')
 const course=readFileSync('dist/course/index.html','utf8')
 assert.ok(html.includes('https://www.youtube-nocookie.com/embed/05-pMVFfdTA'))
 assert.ok(html.includes('https://youtu.be/05-pMVFfdTA'))
 assert.ok(html.includes('does not affect course progress, assessment or certificate eligibility'))
 assert.ok(html.includes('Reflect before starting the checkout migration'))
 assert.ok(html.includes('rather than walking through the six graded kata decisions'))
 assert.ok(kata.includes(kataMedia.href))
 assert.ok(kata.includes(kataMedia.poster))
 assert.ok(!course.includes(kataMedia.href))
 assert.ok(!course.includes(kataMedia.poster))
 assert.ok(course.includes('href="/kata/"'))
 assert.ok(course.includes('href="/certificate/"'))
 assert.ok(!lessons.some(l=>l.href===kataMedia.href))
 assert.equal(moduleMedia.length,7)
 assert.equal(coreTracks.length,7)
 assert.ok(!html.includes('.mp4'))
})

test('dashboard roadmap remains compact and cross-module exercises have a standalone route',{skip:!existsSync('dist/index.html')},()=>{
 const course=readFileSync('dist/course/index.html','utf8')
 const practice=readFileSync('dist/cross-module/index.html','utf8')
 assert.ok(course.includes('id="roadmap"'))
 assert.ok(course.includes('Modules with video'))
 assert.ok(course.includes('Certificate requirements'))
 assert.ok(course.includes('/cross-module/'))
 assert.ok(!course.includes('The queue outside the dashboard'))
 assert.ok(practice.includes('The queue outside the dashboard'))
 assert.ok(practice.includes('A redesign that moves the cost'))
 assert.ok(practice.includes('do not count toward the certificate'))
 assert.ok(practice.includes('/course/'))
})

test('all module videos have privacy-enhanced playback, fallback links and optional status',{skip:!existsSync('dist/index.html')},()=>{
 const course=readFileSync('dist/course/index.html','utf8')
 for(const a of moduleMedia){
  const html=readFileSync('dist'+a.href+'index.html','utf8')
  assert.ok(a.embed.startsWith('https://www.youtube-nocookie.com/embed/'))
  assert.ok(html.includes(a.embed),a.title)
  assert.ok(html.includes(a.watch),a.title)
  assert.ok(html.includes('allowfullscreen'),a.title)
  assert.ok(html.includes('does not affect course progress, assessment or certificate eligibility'),a.title)
  assert.ok(readFileSync('dist/course/module-'+(a.module+1)+'/index.html','utf8').includes(a.href),a.title)
  assert.ok(existsSync('dist'+a.poster),a.title)
  assert.ok(!html.includes('NotebookLM'),a.title)
  assert.ok(html.includes('/course/module-'+(a.module+1)+'/'),a.title)
 }
 assert.ok(course.includes('value="7" max="7"'))
 assert.ok(course.includes('7/7'))
 assert.ok(moduleMedia.some(a=>a.watch.endsWith('757UNYYXBwU')))
})

test('seven dedicated module introductions preserve the lesson index, readings and media',{skip:!existsSync('dist/index.html')},()=>{
 const course=readFileSync('dist/course/index.html','utf8')
 for(let i=0;i<7;i++){
  const route='/course/module-'+(i+1)+'/'
  const html=readFileSync('dist'+route+'index.html','utf8')
  assert.ok(course.includes(route),modules[i])
  assert.ok(course.includes('id="module-'+(i+1)+'"'),modules[i])
  assert.ok(html.includes('Core lessons')&&html.includes('Optional extensions'))
  assert.ok(html.includes('Reading and theory'))
  assert.ok(html.includes('Optional video'))
  for(const id of tracks[i]){
   assert.ok(html.includes('href="'+lessons[id].href+'"'),lessons[id].title)
  }
  for(const book of resources[i].books)assert.ok(html.includes(book),book)
  for(const asset of mediaForModule(i)){
   assert.ok(html.includes(asset.poster),asset.title)
   assert.ok(html.includes(asset.href),asset.title)
  }
 }
 assert.ok(!course.includes('The technical debt trap'))
 assert.ok(!course.includes('Selective review'))
 assert.ok(!course.includes('NotebookLM'))
 assert.ok(course.includes('hero-script'))
 assert.ok(readdirSync('dist/_astro').some(f=>f.startsWith('dancing-script-latin-')&&f.endsWith('.woff2')))
 assert.equal(mediaForModule(3)[0].title,'Systems Thinking for Teams')
 assert.equal(mediaForModule(4)[0].title,'Sociotechnical Systems')
 assert.ok(existsSync('dist'+kataMedia.poster))
})
