import AwardLink from './AwardLink'
import Illustration from "./Illustration"
import {Button} from './ui/button'
import {Card} from './ui/card'
import {Progress} from './ui/progress'
import {Multi,Pick} from './Choices'
import {Slider} from './ui/slider'
import {remember,numbered} from './learning'
import {useRef} from 'react'
import Theory,{Aim,Guide} from "./Theory"
import {useEffect,useState,type ReactNode} from 'react'
import {ArrowRight,Lightbulb,RotateCcw,Check} from 'lucide-react'
import Path,{debtKey} from './Path'
import {forecast} from './debt.ts'
const initial={step:0,budget:20,start:1,sprint:1,pick:-1,answers:[] as number[],graded:false,done:false}
const base=forecast(0)
const predictions=['The cleanup team leads throughout','It falls behind, then pulls ahead','It never catches up']
const choices=['Track rework hours over several sprints','Cancel cleanup after one slow sprint','Compare cumulative feature time with a baseline','Set a universal 20% quota']
const reasons=['Yes. Rework is the cost that cleanup aims to reduce.','No. The first sprint captures the cost before the benefit arrives.','Yes. The cumulative gap shows whether later gains repay early losses.','No. The result depends on how quickly debt builds up and how costly it is.']
const signed=(n:number)=>(n>=.05?'+':'')+(Math.abs(n)<.05?'0':n.toFixed(1))
export default function Debt({children}:{children:ReactNode}){
 const restored=useRef(false)
 const [p,set]=useState(initial),[ready,init]=useState(false),[error,warn]=useState(false)
 const update=(patch:Partial<typeof p>)=>set(old=>({...old,...patch}))
 useEffect(()=>{try{const data=JSON.parse(localStorage.getItem(debtKey)||'null')
 if(data&&Array.isArray(data.answers)&&data.sprint>=1&&data.sprint<=12)update(data)}catch{warn(true)}init(true)},[])
 useEffect(()=>{if(ready)try{localStorage.setItem(debtKey,JSON.stringify(p));if(restored.current)remember(debtKey);restored.current=true}catch{warn(true)}},[ready,p])
 const {step,budget,start,sprint,pick,answers,graded,done}=p
 const rows=forecast(budget,start),row=rows[sprint-1]
 const gap=rows.map((r,i)=>r.total-base[i].total)
 const first=gap.findIndex(n=>n>0)+1
 const correct=answers.length===2&&answers.includes(0)&&answers.includes(2)
 function advance(){
 if(step<3)update({step:step+1,sprint:12})
 else if(done)set(initial)
 else if(graded)update({graded:false,answers:[]})
 else update({graded:true,done:correct})
 if(step<3||done)window.scrollTo(0,0)
 }
 return <><Path lessonId={1}/><main>
 <div className="meta"><b>Module 4</b>System dynamics <span>/</span> {numbered(1)}</div>
 <h1>The technical debt trap</h1>
 <p className="intro">Two teams have 100 hours per sprint. Can spending less time on features help a team deliver more?</p>
 <Aim id={1}/><div className="layout" id="simulation">
 <Card className="lab">
 <div className="bar"><h2>{step?'Cumulative feature gap':'Sprint 1 allocation'}</h2><span>Sprint {sprint} / 12</span></div>
 <Illustration id={1} settings={[row.features*.2,sprint]} values={[row.debt,row.cleanup,row.rework]}/>
 {!step?<div className="allocation">{[base[0],row].map((r,i)=><div key={i}><strong>{i?'Protected cleanup':'No cleanup'}</strong>
 <div className="stack">{[r.features,r.rework,r.cleanup].map((v,j)=>v>0&&<div key={j} style={{width:v+'%'}}>{v}</div>)}</div></div>)}
 <div className="legend"><span>Features</span><span>Rework</span><span>Cleanup</span></div></div>:
 <div className="chart">
 <p>Feature hours gained or lost against no cleanup</p>
 <div className="columns">{gap.map((n,i)=><Button key={i} aria-label={'Sprint '+(i+1)+', '+signed(n)+' hours'} aria-pressed={i===sprint-1} onClick={()=>update({sprint:i+1})}>
 <i style={{height:Math.max(2,Math.abs(n)*.88),...(n>=0?{bottom:68,background:'#13836d'}:{top:142,background:'#e39736'})}}/><span>{i+1}</span></Button>)}</div>
 <p aria-live="polite">Sprint {sprint} · <strong>{signed(gap[sprint-1])} hours</strong> since kickoff{first?' · First ahead in sprint '+first:' · No lead within 12 sprints'}</p></div>}
 <div className="metrics">{['Feature hours','Rework hours','Cleanup hours'].map((name,i)=><div key={name}>{name}<strong>{+[row.features,row.rework,row.cleanup][i].toFixed(1)}</strong></div>)}</div>
 {step>0&&<div className="tune">
 <label>Cleanup budget <output>{budget} h</output><Slider aria-label="Cleanup budget" min={0} max={40} step={5} value={[budget]} onValueChange={([n])=>update({budget:n})}/></label>
 <label>First cleanup sprint <output>{start}</output><Slider aria-label="First cleanup sprint" min={1} max={12} value={[start]} onValueChange={([n])=>update({start:n})}/></label>
 <Button className="reset" aria-label="Reset experiment" onClick={()=>update({budget:20,start:1,sprint:12})}><RotateCcw size={18}/></Button></div>}
 </Card>
 <Card className="question">
 <Progress aria-label="Step progress" value={(step+1)*25}/>
 <div className="eyebrow">Step {step+1} of 4 · {['Predict','Experiment','Explain','Apply'][step]}</div>
 {step===0&&<><h2>Which team gets ahead?</h2><p>One team reserves up to 20 hours for cleanup each sprint. The other skips it. How will their total feature hours compare over 12 sprints?</p>
 <Pick options={predictions} pick={pick} choose={i=>update({pick:i})}/></>}
 {step===1&&<><h2>{pick===1?'You called it':'A delayed payoff'}</h2><p>With a 20-hour budget from sprint 1, the cleanup team starts 20 feature hours behind. It first pulls ahead in sprint 8 because less time goes into rework.</p>
 <p className="hint">Select a bar to inspect that sprint. Then delay cleanup until sprint 7. {gap[11]>0?"The team finishes ahead.":gap[11]===0?"Both teams finish level.":"The team finishes behind."}</p>
 <p>By sprint {sprint}, your team has spent <b>{row.total.toFixed(1)}</b> hours on features versus <b>{base[sprint-1].total.toFixed(1)}</b> without cleanup.</p></>}
 {step===2&&<><Guide id={1}/></>}
 {step===3&&<><h2>{done?'Lesson complete':'Defend the investment'}</h2><p>Your director questions the drop in feature work. Which actions would help evaluate the policy? Select all that apply.</p>
 {choices.map((v,i)=><div key={i}><Multi text={v} disabled={graded} checked={answers.includes(i)} toggle={()=>update({answers:answers.includes(i)?answers.filter(n=>n!==i):[...answers,i]})}/>{graded&&<small>{reasons[i]}</small>}</div>)}
 {graded&&<p role="status">{done?'Correct. In a real team, also check customer outcomes and defects.':'Review each option and try again.'}</p>}</>}
 <Button className="next" disabled={(!step&&pick<0)||(step===3&&!answers.length)} onClick={advance}>{['Test prediction','Explore the feedback loop','Apply what you learned',done?'Restart lesson':graded?'Try again':'Check answers'][step]}<ArrowRight size={18}/></Button>
 </Card></div>
 {error&&<p>Progress may be lost on refresh. Browser storage is unavailable.</p>}
 <details><summary><Lightbulb size={18}/> How the simulation works</summary>
 <p>Both teams start with 40 hours of debt. Each sprint, rework costs 25% of outstanding debt without reducing it. Cleanup retires one hour of existing debt per hour spent, up to the budget. The remaining hours go to features. Each feature hour adds 0.2 hours of debt for the next sprint.</p>
 <p>These are illustrative assumptions. The model uses feature time as a proxy for output and assumes constant value per hour. It does not establish a recommended cleanup ratio. Values are rounded for display.</p></details>
 <Theory id={1}>{children}</Theory>
 {done&&<AwardLink/>}{done&&<a className="lessonLink" href="/feedback/">Next · The autoscaler that overshoots <ArrowRight size={18}/></a>}
 </main></>
}
