import {kataKey} from "./kata.ts"
import {lessons,modules,extensionTracks,coreOrder,coreLessonCount} from './catalog.ts'
export const checkKey='systems-lab:diagnostic:v1'
export const reviewKey='systems-lab:review:v1'
export const lastKey='systems-lab:last'
export const activities=[...lessons,{key:checkKey,href:'/diagnostic/',title:'Starting assessment'},{key:reviewKey,href:'/review/',title:'Field review'},{key:kataKey,href:'/kata/',title:'Architecture kata'}]
export function readProgress(storage:Pick<Storage,'getItem'>){
 let storageUnavailable=false
 function read(key:string){
  try{return storage.getItem(key)}
  catch{storageUnavailable=true;return null}
 }
 const states=activities.map(({key})=>{
 try{return JSON.parse(read(key)||'null')}catch{return null}
 })
 const done=states.map((s,i)=>i<lessons.length||i===lessons.length+2?Boolean(s?.done):s?.index===modules.length)
 const active=states.map((s,i)=>!done[i]&&(i<lessons.length||i===lessons.length+2?s&&(s.step>0||s.pick>=0||s.picks?.some?.((a:number[])=>a.length)||(s.inputs&&s.inputs.join()!=="120,6,25")||s.answers?.some?.((a:unknown)=>typeof a==='string'&&a.trim())):s&&(s.index>0||s.pick>=0||s.picked?.length)))
 const lastActivity=read(lastKey)
 const last=activities.findIndex(a=>a.key===lastActivity)
 const current=active[last]?last:active.findIndex(Boolean)
 const incomplete=coreOrder.find(id=>!done[id])??-1
 const passed=done[lessons.length+1] && states[lessons.length+1]?.results?.filter?.((v:unknown)=>v===true).length>=Math.ceil(modules.length*.8)
 const next=current>=0?current:incomplete>=0?incomplete:passed?lessons.length+2:lessons.length+1
 return {storageUnavailable,passed,done,active,next,states,count:done.slice(0,coreLessonCount).filter(Boolean).length,extensionCount:done.slice(coreLessonCount,lessons.length).filter(Boolean).length}
}
export function remember(key:string){localStorage.setItem(lastKey,key);window.dispatchEvent(new Event('progress-saved'))}
const extensionOrder=extensionTracks.flat()
export const numbered=(id:number)=>id<coreLessonCount
 ?'Core lesson '+(coreOrder.indexOf(id)+1)+' of '+coreOrder.length
 :'Optional extension '+(extensionOrder.indexOf(id)+1)+' of '+extensionOrder.length

export const awardKey='systems-lab:certificate:v1'
export function eligible(p:ReturnType<typeof readProgress>){
 return p.count===coreLessonCount && p.passed && p.done[lessons.length+2]
}
// Preserve the first issue date even if the learner later restarts a lesson.
export function issueDate(store:Pick<Storage,'getItem'|'setItem'>,p:ReturnType<typeof readProgress>,now=new Date()){
 const saved=store.getItem(awardKey)
 if(saved && /^\d{4}-\d{2}-\d{2}$/.test(saved) && Number.isFinite(Date.parse(saved)))return saved
 if(!eligible(p))return null
 const date=[now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-')
 store.setItem(awardKey,date)
 return date
}

// Design estimate, not measured seat time. Excludes diagnostics and optional activity.
export const coreWorkload=[{count:14,min:15,max:20},{count:51,min:18,max:23},{count:1,min:25,max:40},{count:1,min:45,max:60}]
export const coreHours='20–26 hours'
