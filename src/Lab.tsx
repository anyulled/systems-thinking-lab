import AwardLink from './AwardLink'
import {Select,SelectTrigger,SelectValue,SelectItem,SelectContent} from './ui/select'
import {Button} from './ui/button'
import {Card} from './ui/card'
import {Progress} from './ui/progress'
import {Multi,Pick} from './Choices'
import {Slider} from './ui/slider'
import {remember,numbered} from './learning'
import {useRef} from 'react'
import Theory,{Aim,Guide} from "./Theory"
import Path from "./Path"
import {useEffect,useState,type ReactNode} from 'react'
import {Play,Pause,RotateCcw,ArrowRight,Check,SlidersHorizontal,Lightbulb} from 'lucide-react'
import Factory from './Factory'
import {simulate} from './model'
const steps=['Predict','Experiment','Explain','Apply']
const options=['Twice as many PRs ship','Slightly more PRs ship','Exactly as many PRs ship','Fewer PRs ship']
const alternatives=['Limit new coding to 18 PRs per day','Raise review capacity to 32 alone','Raise both review and testing capacity to 32','Double testing capacity alone']
const reasons=['The team can match review capacity and ship 18 daily.','Testing would accumulate 12 each day.','All three stages could handle the full 32 daily.','Review would still accumulate 14 each day.']
const key='systems-lab:ai:v1'
const initial={step:0,pick:-1,day:0,speed:2,review:18,answers:[] as number[],graded:false,done:false}
export default function Lab({children}:{children:ReactNode}){
 const restored=useRef(false)
 const [p,set]=useState(initial),[ready,init]=useState(false),[running,run]=useState(false),[error,warn]=useState(false)
 const {step,pick,day,speed,review,answers,graded,done}=p
 const update=(v:Partial<typeof p>)=>set(prev=>({...prev,...v}))
 useEffect(()=>{try{const data=JSON.parse(localStorage.getItem(key)||'null');if(data&&steps[data.step]&&Array.isArray(data.answers))update(data)}catch{warn(true)}init(true)},[])
 useEffect(()=>{if(ready)try{localStorage.setItem(key,JSON.stringify(p));if(restored.current)remember(key);restored.current=true}catch{warn(true)}},[ready,p])
 useEffect(()=>{if(!running)return
 if(day>=30){run(false);return}
 const id=setTimeout(()=>update({day:day+1}),180)
 return ()=>clearTimeout(id)},[day,running])
 const m=simulate(day,speed,review)
 const correct=answers.length===2&&answers.includes(0)&&answers.includes(2)
 function start(){if(step===0){update({step:1,speed:2,review:18,day:0})}else if(day===30)update({day:0});run(!running)}
 function go(n:number){run(false);update({step:n});window.scrollTo({top:0})}
 const next=(label:string,action:()=>void,disabled=false)=><Button className="next" disabled={disabled} onClick={action}>{label}<ArrowRight size={18}/></Button>
 return <>
 <Path lessonId={0}/>
 <main>
 <div className="meta"><b>Module 1</b>Foundations <span>/</span> {numbered(0)}</div>
 <h1>The AI productivity paradox</h1>
 <p className="intro">Your team doubles its coding speed with AI. How much more software ships?</p>
 <Aim id={0}/><div className="layout" id="simulation">
 <Card className="lab">
 <div className="bar"><h2>Delivery pipeline</h2><span>Day <b>{day}</b> / 30</span></div>
 <div className="scene"><Factory rates={[m.created,review,20]} queues={[m.waiting,m.testing]} running={running}/></div>
 <div className="metrics">{['Awaiting review','Awaiting testing','PRs shipped'].map((name,i)=><div key={name}>{name}<strong>{[m.waiting,m.testing,m.total][i]}</strong></div>)}</div>
 <div className="controls">
 <label>Coding speed <output>{speed}×</output><Slider aria-label="Coding speed" min={1} max={3} step={.25} disabled={!step||running} value={[speed]} onValueChange={([n])=>update({speed:n,day:0})}/></label>
 <Button className="play" disabled={step===0&&pick<0} onClick={start}>{running?<Pause size={17}/>:<Play size={16} fill="currentColor"/>}{running?'Pause':day===30?'Replay':day?'Resume':'Run simulation'}</Button>
 <Button aria-label="Reset simulation" title="Reset simulation" className="reset" onClick={()=>{run(false);update({speed:2,review:18,day:0})}}><RotateCcw size={19}/></Button>
 </div>
 {step>0&&<label className="capacity"><SlidersHorizontal size={16}/> Review capacity<Select disabled={running} value={String(review)} onValueChange={v=>update({review:Number(v),day:0})}><SelectTrigger aria-label="Review capacity"><SelectValue/></SelectTrigger><SelectContent>{[12,18,24,32].map(n=><SelectItem key={n} value={String(n)}>{n} PRs/day</SelectItem>)}</SelectContent></Select></label>}
 </Card>
 <Card className="question">
 <Progress aria-label="Step progress" value={(step+1)*25}/>
 <div className="eyebrow">Step {step+1} of 4 &nbsp; / &nbsp; {steps[step]}</div>
 {step===0&&<><h2>Make a prediction</h2><p>At 1× speed, the team ships 16 pull requests (PRs) a day. What happens at 2×?</p>
 <Pick options={options} pick={pick} choose={i=>update({pick:i})}/>
 {next('Test prediction',start,pick<0)}</>}
 {step===1&&<><h2>{day===30?'Compare the results':'Watch the queues'}</h2>
 <p>You predicted “{options[pick]}”. The baseline is 480 shipped in 30 days.</p>
 <p aria-live="polite">{day===30?'This run shipped '+m.total+' PRs, with '+(m.waiting+m.testing)+' still waiting.':'Run the model to day 30. Watch where boxes start piling up.'}</p>
 {day===30&&<p className="hint">{pick===1?'Your original prediction is correct. ':'Revisit your prediction. '}At 2× with 18 reviews a day, shipments rise just 12.5%. Review limits delivery to 18 per day.</p>}
 {next('Explore the explanation',()=>go(2),day!==30)}</>}
 {step===2&&<><Guide id={0}/>{next('Apply what you learned',()=>go(3))}</>}
 {step===3&&<><h2>{done?'Lesson complete':'Which changes work?'}</h2><p>Starting at 2× with 18 reviews and 20 tests per day, which changes independently prevent both queues from growing? Select all that apply.</p>
 {alternatives.map((o,i)=><div key={i}><Multi text={o} disabled={graded} checked={answers.includes(i)} toggle={()=>update({answers:answers.includes(i)?answers.filter(n=>n!==i):[...answers,i]})}/>{graded&&<small>{[0,2].includes(i)?'Correct. ':'Incorrect. '}{reasons[i]}</small>}</div>)}
 {graded&&<p role="status">{correct?'Both solutions balance flow. Lesson complete.':'Look for a queue that keeps growing.'}</p>}
 {done&&<AwardLink/>}{done&&<a className="lessonLink" href="/open-systems/">Next · The queue outside the boundary <ArrowRight size={18}/></a>}{graded?next(done?'Restart lesson':'Try again',()=>{if(done){run(false);set(initial);window.scrollTo(0,0)}else update({graded:false,answers:[]})}):next('Check answers',()=>update({graded:true,done:correct}),!answers.length)}</>}
 </Card></div>
 {error&&<p>Browser storage unavailable. Progress may be lost on refresh.</p>}
 <details><summary><Lightbulb size={18}/> How the simulation works</summary><p>Each day starts with enough work for everyone. Development creates 16 × coding speed PRs. Review and testing take as many as their limits allow, including same-day arrivals. Each PR is the same size and passes every check. Boxes illustrate the flow. Counters show exact quantities. Changing a setting starts a fresh run.</p></details>
 <p className="media-lesson-link"><a href="/media/foundations/">Optional video overview · AI Productivity Paradox (8 min 15 sec)</a></p>
 <Theory id={0}>{children}</Theory>
 </main>
 </>
}
