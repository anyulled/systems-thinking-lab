import AwardLink from './AwardLink'
import {Challenge,sliderChallenge} from './Checks'
import Illustration from "./Illustration"
import {advanced} from './advanced'
import {Button} from './ui/button'
import {Card} from './ui/card'
import {Progress} from './ui/progress'
import {Multi,Pick} from './Choices'
import {Slider} from './ui/slider'
import {remember,numbered} from './learning'
import {useRef} from 'react'
import Theory,{Aim,Guide} from "./Theory"
import {useEffect,useState} from 'react'
import {ArrowRight,RotateCcw,Check,Lightbulb} from 'lucide-react'
import Path from './Path'
import {models} from './models'
import {cases} from './cases'
import {lessons,modules,nextLesson,previousLesson,topic,coreLessonCount,order} from './catalog'
const fmt=(n:number)=>n.toLocaleString('en-US',{maximumFractionDigits:2})
const stages=['Predict','Experiment','Explain','Apply']
function Plot({values,unit,target}:{values:number[],unit:string,target:number}){
 const top=Math.max(...values,target,1)
 const x=(i:number)=>30+i*540/(values.length-1)
 const y=(n:number)=>160-135*n/top
 return <><svg className="plot" viewBox="0 0 600 200" role="img" aria-label={unit+' series '+values.join(', ')}>
 {[0,.5,1].map(f=><path key={f} d={'M30 '+y(top*f)+'h540'} stroke="#d6dfef"/>)}
 {target>0&&<path d={'M30 '+y(target)+'h540'} stroke="#b25600" strokeDasharray="5 4" strokeWidth="2"/>}
 <polyline stroke="#2458df" strokeWidth="3" fill="none" points={values.map((n,i)=>x(i)+','+y(n)).join(' ')}/>
 {values.map((n,i)=><g key={i}><circle cx={x(i)} cy={y(n)} r="4" fill="white" stroke="#2458df" strokeWidth="2"><title>{unit} {i} · {fmt(n)}</title></circle>
 {(i===0||i===values.length-1||n===top&&values.indexOf(top)===i)&&<text x={x(i)} y={y(n)-9} textAnchor="middle">{fmt(n)}</text>}</g>)}
 <text x="30" y="188">{unit} 0</text><text x="570" y="188" textAnchor="end">{unit} {values.length-1}</text></svg>
 <details><summary>View data by {unit}</summary><p>{values.map((v,i)=>i+' → '+fmt(v)).join('  ·  ')}</p></details></>
}
export default function Experiment({id}:{id:number}){
 const l=lessons[id],m=models[l.slug],c=cases[l.slug],next=nextLesson(id),prev=previousLesson(id)
 const nextCore=order.slice(order.indexOf(id)+1).find(i=>i<coreLessonCount)
 const defaults=m.controls.map(t=>t[4]),baseline=m.run(defaults[0],defaults[1])
 const practice=advanced[id-14]?.practice||[]
 const initial={round:0,choice:-1,checked:false,step:0,pick:-1,settings:defaults,answers:[] as number[],graded:false,done:false,trials:[] as number[]}
 const restored=useRef(false)
 const stepHeading=useRef<HTMLHeadingElement>(null)
 const focusStep=useRef(false)
 const [p,set]=useState(initial),[ready,init]=useState(false),[error,warn]=useState(false)
 const update=(patch:Partial<typeof p>)=>set(old=>({...old,...patch}))
 useEffect(()=>{try{const data=JSON.parse(localStorage.getItem(l.key)||'null')
 if(data&&Array.isArray(data.answers)&&data.settings?.length===2&&stages[data.step])update(data)}catch{warn(true)}init(true)},[])
 useEffect(()=>{if(ready)try{localStorage.setItem(l.key,JSON.stringify(p));if(restored.current)remember(l.key);restored.current=true}catch{warn(true)}},[ready,p])
 const {step,pick,settings,answers,graded,done}=p
 useEffect(()=>{
  if(!focusStep.current)return
  focusStep.current=false
  stepHeading.current?.focus({preventScroll:true})
  stepHeading.current?.scrollIntoView({block:'start'})
 },[step,p.round,done])
 const q=practice[p.round]
 const values=step===0?baseline:m.run(settings[0],settings[1])
 const compareDelivery=l.slug==='sociotechnical'&&step===1
 const challenge=step===1&&!compareDelivery?sliderChallenge(id,values):null
 const trials=compareDelivery?m.controls.map(([name,,max],i)=>{
  const inputs=defaults.map((value,j)=>i===j?max:value)
  return {name,max,inputs,shipped:m.run(inputs[0],inputs[1])[0]}
 }):[]
 const compared=trials.every((_,i)=>p.trials.includes(i))
 function changeSettings(inputs:number[]){
  const trial=trials.findIndex(t=>t.inputs.every((value,i)=>value===inputs[i]))
  const record=compareDelivery&&trial>=0&&!p.trials.includes(trial)
  update({settings:inputs,trials:record?[...p.trials,trial]:p.trials})
 }
 const correct=c.options.every(([,yes],i)=>yes===answers.includes(i))
 const move=(n:number)=>{
  focusStep.current=true
  update({step:n})
 }
 function advance(){
 if(step<3)move(step+1)
 else if(q){
 if(!p.checked)update({checked:true})
 else{
  focusStep.current=p.choice===q.right
  update({round:p.round+Number(p.choice===q.right),checked:false,choice:-1})
 }
 }else if(graded)update({answers:[],graded:false})
 else{
  focusStep.current=correct
  update({graded:true,done:correct})
 }
 }
 const firstPrediction=l.slug==='sociotechnical'&&step===0
 return <><Path lessonId={id}/><main className={firstPrediction?'first-prediction':undefined}>
 <div className="meta"><b>Module {topic(id)+1}</b>{modules[topic(id)]} <span>/</span> {numbered(id)}</div>
 <h1>{l.title}</h1><p className="intro">{firstPrediction?'Each build needs one approval.':c.intro}</p>
 {!firstPrediction&&<Aim id={id} showTheory={step!==2}/>}<div className="layout" id="simulation">
 <Card className="lab">
 <div className="bar"><h2>{l.slug==='sociotechnical'?<a href="/glossary/#sociotechnical">{l.concept}</a>:l.concept}</h2></div>
 <Illustration id={id} settings={step===0?defaults:settings} values={values} predict={!step}/>
 {step>0&&<div className="knobs" id="experiment-controls" tabIndex={-1}>
 {settings.some((value,i)=>value!==defaults[i])&&<Button className="reset-sliders" variant="outline" onClick={event=>{
  event.currentTarget.parentElement?.querySelector<HTMLElement>('[role="slider"]')?.focus()
  update({settings:defaults})
 }}><RotateCcw size={18}/>Reset parameters</Button>}
 {challenge&&<p className="slider-target" role="status">{challenge.label} · Target {challenge.goal} · Now {challenge.now}</p>}
 {compareDelivery&&<p className="slider-target" role="status">Now · {values[0]} shipped · {values[1]} waiting</p>}
 {m.controls.map(([name,min,max,inc],i)=><label key={name} className={l.slug==='sociotechnical'&&i===1?'approval-slots':undefined}>{name}<output>{settings[i]}</output>
 <Slider aria-label={name} min={min} max={max} step={inc} value={[settings[i]]} onValueChange={([n])=>changeSettings(settings.map((v,j)=>i===j?n:v))}/>
 <span>{min} <span>{max}</span></span></label>)}
 {step===1&&<a className="experiment-jump" href="#prediction-result">{compareDelivery?'Compare trials':'Check the result'} ↓</a>}
 </div>}
 {!firstPrediction&&<div className="visual">
 {step===0?<><div className="eyebrow">Starting conditions</div>
 <div className="starting">{m.controls.map(([name,,,,v])=><div key={name}><strong>{v}</strong>{name}</div>)}</div>
 <p>{m.formula}</p></>:<>
 {m.unit&&<><b>{l.slug==='feedback'?'Replicas · Target 12':l.slug==='staffing'?'Cumulative project hours':'Active tickets'}</b><Plot values={values.slice(3)} unit={m.unit} target={l.slug==='feedback'?12:0}/></>}
 <div className="compare"><span>Measure</span><span>Initial</span><span>Now</span></div>
 {m.labels.map((label,i)=><div key={label} className="measure">
 <div className="compare"><span>{label}</span><span>{fmt(baseline[i])}</span><b>{fmt(values[i])}</b></div>
 </div>)}</>}
 </div>}
 </Card>
 <Card className="question">
 <Progress aria-label="Step progress" value={(step+1)*25}/>
 <div className="eyebrow">Step {step+1} of 4 · {stages[step]}</div>
 {step===0&&<><h2 ref={stepHeading} tabIndex={-1} className="step-heading">Make a prediction</h2><p>{c.ask}</p>
 <Pick options={c.picks} pick={pick} choose={i=>update({pick:i})}/></>}
 {step===1&&<><h2 ref={stepHeading} id="prediction-result" tabIndex={-1} className="step-heading">{pick===c.right?'You called it':'Check the result'}</h2>
 <p role="status">{c.picks[pick]&&<>You predicted <b>{c.picks[pick]}</b>. </>}
 {compareDelivery?'At the start, the team shipped ':'At the initial settings, the answer is '}<b>{c.picks[c.right]}</b>. {c.why}</p>
 {challenge&&<Challenge challenge={challenge} settings={settings}/>}
 {compareDelivery&&<div className="delivery-trials">
  <h3>Which change ships more?</h3>
  <p>Change one input at a time. Each trial starts from 16 builds and 10 approval slots.</p>
  {trials.map(({name,max,inputs,shipped},i)=><Button key={name} variant="outline" aria-pressed={inputs.every((v,j)=>settings[j]===v)} onClick={()=>changeSettings(inputs)}>
   {name} to {max} <span>{p.trials.includes(i)?shipped+' shipped':'Run trial'}</span>
  </Button>)}
  <p role="status">Now · {values[0]} shipped · {values[1]} waiting</p>
  {compared&&<p>More approval slots let all 16 builds ship. More builds alone leave the team waiting for approvals.</p>}
  <a className="experiment-jump" href="#experiment-controls">Adjust the sliders ↑</a>
 </div>}</>}
 {step===2&&<Guide id={id} headingRef={stepHeading}/>}
 {step===3&&q&&<><h2 ref={stepHeading} tabIndex={-1} className="step-heading">Practice · {p.round+1} of {practice.length}</h2><p>{q.ask}</p>
 <Pick options={q.picks} pick={p.choice} choose={choice=>update({choice})} disabled={p.checked}/>
 {p.checked&&<p role="status"><b>{p.choice===q.right?'Correct. ':'Review your answer. '}{q.picks[q.right]}.</b> {q.why}</p>}</>}
 {step===3&&!q&&<><h2 ref={stepHeading} tabIndex={-1} className="step-heading">{done?'Lesson complete':'Apply the concept'}</h2><p>{c.quiz} <b>Select all that apply.</b></p>
 {c.options.map(([v,yes,why],i)=><div key={v}><Multi text={v} disabled={graded} checked={answers.includes(i)} toggle={()=>update({answers:answers.includes(i)?answers.filter(j=>i!==j):[...answers,i]})}/>
 {graded&&<small><b>{yes?'Correct option':'Incorrect option'} · </b>{why}</small>}</div>)}
 {graded&&<p role="status">{done?'You identified every correct option.':'Review the explanations and try again.'}</p>}</>}
 {step===3&&done&&<AwardLink/>}{step===3&&done?<a className="lessonLink" href={next?.href||'/review/'}>{next?'Next · '+next.title:'Take the field review'}<ArrowRight size={18}/></a>:
 <Button className="next" disabled={step===0&&pick<0||step===3&&(q?p.choice<0:!answers.length)} onClick={advance}>{['Test prediction',compareDelivery&&!compared?'Skip comparison':'Explore the concept','Apply what you learned',q?!p.checked?'Check answer':p.choice!==q.right?'Try again':p.round===2?'Apply to your team':'Next question':graded?'Try again':'Check answers'][step]}<ArrowRight size={18}/></Button>}
 {step===3&&done&&next&&next.id>=coreLessonCount&&<a className="lessonLink" href={nextCore===undefined?'/review/':lessons[nextCore].href}>Skip optional extensions · {nextCore===undefined?'Field review':lessons[nextCore].title}</a>}
 {step>0&&<Button className="back" onClick={()=>move(step-1)}>Back to {stages[step-1].toLowerCase()}</Button>}
 {step===3&&done&&<Button className="back" onClick={()=>{
  if(!window.confirm('Restart this lesson? This will clear your answers, slider settings and completion for this lesson.'))return
  focusStep.current=true
  set(initial)
 }}>Restart lesson</Button>}
 </Card></div>
 {error&&<p>Local storage unavailable. Progress may be lost on refresh.</p>}
 {!firstPrediction&&<details><summary><Lightbulb size={18}/>Model assumptions</summary><p>{m.formula} These values are illustrative.</p></details>}
 {firstPrediction&&<Aim id={id} showTheory={false}/>}
 {firstPrediction?<details className="prediction-theory"><summary>Read the theory and solution</summary><Theory id={id}/></details>:<Theory id={id}/>}
 <div className="pager">{prev&&<a href={prev.href}>← {prev.title}</a>}<a href="/course/">All lessons</a></div>
 </main></>
}
