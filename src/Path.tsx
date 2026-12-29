import AwardLink from './AwardLink'
import {Layers,Menu,Moon,Sun,BookOpen,ChevronRight} from 'lucide-react'
import {useState,useEffect} from 'react'
import {lessons,modules,resources,tracks,coreTracks,extensionTracks,coreLessonCount} from './catalog'
import {mediaForModule} from './media'
import VideoLink from './VideoLink'
import {moduleHref,moduleOutcomes} from './module-info'
export const debtKey=lessons[1].key
export function Reading({index}:{index:number}){
 const r=resources[index]
 return <div className="reading">
 {r.quote&&<blockquote>“{r.quote}”<cite>{r.by}</cite></blockquote>}
 <h3>{index?'Further reading':'Selective review'}</h3>
 <ul>{r.books.map(b=><li key={b}>{b}</li>)}</ul>
 <a href={r.link} target="_blank" rel="noreferrer">{r.label} ↗</a>
 {index===0&&<a href="https://ncase.me/loopy/" target="_blank" rel="noopener noreferrer">Nicky Case · LOOPY, an interactive systems modeler ↗</a>}
 {index===4&&<a href="https://cabreralab.science/blog/the-purpose-of-a-system-is-what-it-does" target="_blank" rel="noreferrer">Cabrera Research Lab · POSIWID ↗</a>}
 {index===5&&<a href="https://cynefin.io/index.php/Cynefin_Dynamics" target="_blank" rel="noreferrer">Cynefin · Probes and transitions ↗</a>}
 <a href={lessons[tracks[[0,1,2,3,4,5,6,2,3,6][index]][0]].href+"#practice"}>Try a decision with feedback →</a></div>
}
import {activities,coreWorkload,numbered,readProgress} from './learning'
import {Button} from './ui/button'
import {Progress} from './ui/progress'
import {Card} from './ui/card'
import {Dialog,DialogContent,DialogTrigger,DialogTitle,DialogDescription} from './ui/dialog'
function useCourseProgress(){
 const [p,set]=useState(()=>readProgress({getItem:()=>null}))
 useEffect(()=>{const refresh=()=>{
  try{set(readProgress(localStorage))}
  catch{set(previous=>({...previous,storageUnavailable:true}))}
 }
 refresh();window.addEventListener('pageshow',refresh);window.addEventListener('storage',refresh);window.addEventListener('progress-saved',refresh)
 return()=>{window.removeEventListener('pageshow',refresh);window.removeEventListener('storage',refresh);window.removeEventListener('progress-saved',refresh)}},[])
 return p
}
function StorageWarning(){
 return <p className="storage-warning" role="alert">Browser storage is unavailable. Allow site data in your browser settings and reload to see saved progress.</p>
}
function ModuleIndex({p,compact=false,lessonId}:{p:ReturnType<typeof readProgress>;compact?:boolean;lessonId?:number}){
 const currentModule=tracks.findIndex(ids=>ids.includes(lessonId??p.next))
 function moduleCard(i:number){
 const name=modules[i]
 const ids=coreTracks[i],count=ids.filter(id=>p.done[id]).length
 const active=tracks[i].includes(p.next)&&p.active[p.next]?p.next:tracks[i].find(id=>p.active[id])
 const current=i===currentModule
 return <a className="module-index-card" href={moduleHref(i)} key={name} id={compact?undefined:'module-'+(i+1)} aria-current={current?'true':undefined}>
 <div className="module-index-copy"><small>Module {i+1}{current?(lessonId!==undefined?' · Current module':' · Up next'):''}</small><h3>{name}</h3>
 {!compact&&<p>{moduleOutcomes[i]}</p>}
 {active!==undefined&&<p className="module-active">In progress · {lessons[active].title} · Step {p.states[active].step+1} of 4</p>}
 {!p.storageUnavailable&&(count>0||active!==undefined)&&<><div className="module-index-status"><span>{count}/{ids.length} core lessons complete</span></div>
 <Progress aria-label={name+' progress'} value={count/ids.length*100}/></>}</div>
 <ChevronRight className="module-chevron" size={20} aria-hidden="true"/>
 </a>
 }
 if(compact)return <div className="module-index compact-index">{tracks.map((_,i)=>moduleCard(i))}</div>
 const groups=[
  {title:'Understand systems and their boundaries',indices:[0,1]},
  {title:'Diagnose problems and model feedback',indices:[2,3]},
  {title:'Design and test changes',indices:[4,5,6]}
 ]
 return <div className="module-index">
 {currentModule>=0&&moduleCard(currentModule)}
 {groups.map(({title,indices})=>{
  const remaining=indices.filter(i=>i!==currentModule)
  return <details key={title} className="module-group" open={remaining.some(i=>tracks[i].some(id=>p.active[id]))}>
   <summary>{title} · {remaining.length} {remaining.length===1?'module':'modules'}</summary>
   <div className="module-group-list">{remaining.map(moduleCard)}</div>
  </details>
 })}
 </div>
}
export function Course({compact=false,lessonId}:{compact?:boolean;lessonId?:number}){
 const p=useCourseProgress(),target=activities[p.next]
 const hasProgress=p.active.some(Boolean)||p.done.some(Boolean)
 const action=p.active[p.next]?'Resume':p.done[p.next]?'View results':p.count?'Continue':'Start'
 const firstExperiment=coreWorkload[0]
 const currentModule=tracks.findIndex(ids=>ids.includes(lessonId??p.next))
 return <>
 {p.storageUnavailable&&<StorageWarning/>}
 {compact&&currentModule>=0&&<a className="lessonLink" href={moduleHref(currentModule)}>{modules[currentModule]} · View lessons <ChevronRight size={18}/></a>}
 {!compact&&<div className="course-hero">
  <h1><span className="hero-script">Systems thinking</span><span className="hero-subtitle">for software teams</span></h1>
  <div className="course-opening">
   <h2>{target.title}</h2>
 {!hasProgress&&<p>Predict how many changes will ship when builds outpace approvals. Then test your prediction.</p>}
   <a className="course-action" href={target.href} aria-label={(hasProgress?action:'Start experiment')+' · '+target.title}>
    {hasProgress?action:'Start experiment'} <ChevronRight size={18} aria-hidden="true"/>
   </a>
   {!hasProgress&&<span className="course-duration">{firstExperiment.min}–{firstExperiment.max} min</span>}
  </div>
 </div>}
 {!p.storageUnavailable&&(compact||hasProgress)&&<Card className="dashboard course-dashboard">
 <div className="between"><b>{p.count} of {coreLessonCount} core lessons complete</b><strong>{Math.round(p.count*100/coreLessonCount)}%</strong></div>
 <Progress aria-label="Course progress" value={p.count*100/coreLessonCount}/>
 <small>{p.active.slice(0,lessons.length).filter(Boolean).length} in progress · {coreTracks.filter(ids=>ids.every(id=>p.done[id])).length} of {tracks.length} core modules complete · {p.extensionCount} of {lessons.length-coreLessonCount} extensions complete</small>
 {compact&&<Button asChild className="next"><a href={target.href}>{action} · {target.title}</a></Button>}
 </Card>}
 {!compact&&<h2 className="module-index-heading" id="learning-modules">Learning modules</h2>}
 <ModuleIndex p={p} compact={compact} lessonId={lessonId}/>
 {!compact&&<div className="course-tools">
 <h2>Practice and assessment</h2>
 <h3>Required for the certificate</h3>
 <div className="course-tools-grid">
 <AssessmentLink p={p} index={lessons.length+1}/>
 <a className="lessonLink" href="/kata/">Final architecture kata <small>{p.done.at(-1)?"View record":p.active.at(-1)?"Resume":"6 decisions"}</small></a>
 </div>
 <h3>Optional practice</h3>
 <h4>Assess your starting point</h4>
 <div className="course-tools-grid">
 <AssessmentLink p={p} index={lessons.length}/>
 </div>
 <h4>Explore simulations</h4>
 <div className="course-tools-grid">
 <a className="lessonLink" href="/studio/">Simulation studio <small>Explore models</small></a>
 <a className="lessonLink" href="/dynamics/">Dynamics lab <small>Predict and validate</small></a>
 </div>
 <h4>Practice team decisions</h4>
 <div className="course-tools-grid">
 <a className="lessonLink" href="/transformation/">Transformation kata <small>Eight decisions</small></a>
 <a className="lessonLink" href="/cross-module/">Cross-module exercises <small>7 optional scenarios</small></a>
 </div>
 <h3>Certificate resources</h3>
 <div className="course-tools-grid">
 <a className="lessonLink" href="/course/#roadmap">Learning roadmap <small>Core requirements</small></a>
 <AwardLink showLocked/>
 </div></div>}
 </> 
}
function AssessmentLink({p,index}:{p:ReturnType<typeof readProgress>,index:number}){
 const {href,title}=activities[index],s=p.states[index]
 const status=p.done[index]?s.results.filter(Boolean).length+' / 10 correct':p.active[index]?'Resume question '+(s.index+1):'10 questions'
 return <a className="lessonLink" href={href}>{title}<small>{status}</small></a>
}
export function ModuleContent({index}:{index:number}){
 const p=useCourseProgress(),ids=coreTracks[index],count=ids.filter(id=>p.done[id]).length
 const renderLesson=(id:number)=>{
 const {href,title,concept}=lessons[id]
 return <a className="lessonLink" href={href} key={href}><span><small>{numbered(id)}</small>{title}<small>{concept}</small></span><small>{p.done[id]?'✓ Complete':p.active[id]?'Step '+(p.states[id].step+1):'Start'}</small></a>
 }
 return <>{p.storageUnavailable?<StorageWarning/>:<Card className="module-progress"><div className="between"><b>{count} of {ids.length} core lessons complete</b><strong>{Math.round(count/ids.length*100)}%</strong></div><Progress aria-label="Module progress" value={count/ids.length*100}/></Card>}
 <div className="module-detail-grid"><div>
 <Card className="module-detail-panel"><h2>Core lessons</h2>{ids.map(renderLesson)}</Card>
 <Card className="module-detail-panel"><h2>Optional extensions</h2><p>Further practice, not required for the certificate.</p>{extensionTracks[index].map(renderLesson)}</Card>
 </div><aside>
 <Card className="module-detail-panel"><h2>Optional video</h2>{mediaForModule(index).map(asset=><VideoLink key={asset.href} asset={asset}/>)}</Card>
 <Card className="module-detail-panel"><h2>Reading and theory</h2><Reading index={index}/>{index===2&&<Reading index={7}/>} {index===3&&<Reading index={8}/>} {index===6&&<Reading index={9}/>}</Card>
 </aside></div>
 </>
}
export default function Path({lessonId}:{lessonId?:number}){
 const [dark,setDark]=useState(false)
 useEffect(()=>{const sync=()=>setDark(document.documentElement.classList.contains('dark'));sync();window.addEventListener('pageshow',sync);return()=>window.removeEventListener('pageshow',sync)},[])
 const mode=dark?'Use light mode':'Use dark mode'
 return <header><nav><a href="/course/" className="brand"><strong><Layers size={30}/>Systems Thinking Lab</strong></a>
 <a className="glink" href="/glossary/">Glossary</a>
 <Button variant="outline" aria-label={mode} title={mode} className="mode" onClick={()=>{document.documentElement.classList.toggle('dark',!dark);setDark(!dark);try{localStorage.setItem('systems-lab:theme',dark?'light':'dark')}catch{}}}>{dark?<Sun/>:<Moon/>}</Button>
 <Dialog><DialogTrigger asChild><Button variant="outline" className="menu" aria-label="Learning path"><Menu size={18}/><span>Learning path</span></Button></DialogTrigger>
 <DialogContent><DialogTitle>Learning path</DialogTitle><DialogDescription>Progress is stored in this browser.</DialogDescription>
 <a className="library" href="/course/"><BookOpen size={16}/> Course dashboard & modules</a>
 <a className="library" href="/studio/">Simulation studio →</a>
 <a className="library" href="/glossary/">Search the glossary</a><Course compact lessonId={lessonId}/></DialogContent></Dialog>
 </nav></header>
}
