import {models} from '../src/models.ts'
import {cases} from '../src/cases.ts'
import {lessons,resources} from '../src/catalog.ts'
import test from 'node:test'
import assert from 'node:assert/strict'
for(const lesson of lessons.slice(2))test(lesson.slug,()=>{
 const {controls:[x,y],run}=models[lesson.slug],c=cases[lesson.slug]
 assert.ok(resources[lesson.module]&&c.picks[c.right])
 assert.ok(c.options.filter(o=>o[1]).length>=2&&c.options.some(o=>!o[1]))
 for(let i=0;i<=Math.round((x[2]-x[1])/x[3]);i++)for(let j=y[1];j<=y[2];j+=y[3]){
 const a=x[1]+i*x[3],v=run(a,j)
 assert.ok(v.every(n=>Number.isFinite(n)&&n>=0))
 if(lesson.slug==='work-in-progress')assert.equal(v[0]+v[1]+v[2],180)
 if(lesson.slug==='purpose')assert.equal(v[1]+v[2],10)
 if(lesson.slug==='perspectives')assert.equal(v[0],v[1]+v[2])
 }
})
test('baseline predictions',()=>{
 const values=lessons.slice(2,14).map(({slug})=>{const m=models[slug];return m.run(m.controls[0][4],m.controls[1][4]).slice(0,3)})
 assert.deepEqual(values.map((v,i)=>v[[1,1,0,2,0,0,1,0,2,1,2,1][i]]),[296,3,16,64,29,40,2,5,1000,60,230,2])
})
test('stale measurements produce overshoot and fresh measurements settle',()=>{
 assert.deepEqual(models.feedback.run(2,80).slice(3,10),[4,10,16,22,24,21,13])
 assert.equal(models.feedback.run(0,80)[0],12)
})
import {review} from '../src/review.ts'
test('one multi-select review per module with complete feedback',()=>{
 assert.equal(review.length,resources.length)
 for(const q of review){
 assert.ok(q[5].length>=2&&q[5].length<4)
 assert.ok(q[5].every(n=>n>=0&&n<4))
 assert.equal(new Set(q[5]).size,q[5].length)
 for(const pair of [q[1],q[2],q[3],q[4]])assert.ok(pair[0]&&pair[1])
 }
})
