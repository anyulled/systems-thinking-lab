import AwardLink from './AwardLink'
import {useEffect,useState} from 'react'
import {ShoppingCart,Network,Gauge,Siren,Rocket,ClipboardCheck,BookOpen,ArrowRight,Check} from 'lucide-react'
import {Card} from './ui/card'
import {Button} from './ui/button'
import {Slider} from './ui/slider'
import {Progress} from './ui/progress'
import {Multi} from './Choices'
import {kataKey,stages,stress,decisions,grade,minimum} from './kata.ts'
import {remember} from './learning'
import {kataMedia} from './media'
import VideoLink from './VideoLink'
const initial={step:0,picks:stages.map(()=>[] as number[]),checked:false,inputs:[120,6,25],done:false}
const controls:[string,number,number,number][]=[['Peak orders / min',60,240,20],['Workers',2,20,1],['Extra attempts (%)',0,50,5]]
export default function Kata(){
 const [p,set]=useState(initial),[error,warn]=useState(false),[ready,start]=useState(false),[legacy,old]=useState<string[]>([])
 useEffect(()=>{try{const data=JSON.parse(localStorage.getItem(kataKey)||'null')
 if(data?.picks?.length===6&&data?.inputs?.length===3&&stages[data.step])set(data)
 const draft=JSON.parse(localStorage.getItem('systems-lab:kata:v1')||'null')
 if(Array.isArray(draft?.answers))old(draft.answers.filter((x:unknown)=>typeof x==='string'))
 }catch{warn(true)}start(true)},[])
 function save(patch:Partial<typeof p>){
 const next={...p,...patch};set(next)
 try{localStorage.setItem(kataKey,JSON.stringify(next));remember(kataKey)}catch{warn(true)}
 }
 function go(step:number){save({step,checked:false});window.scrollTo(0,0)}
 const {step,picks,checked,inputs,done}=p
 const SymbolIcon=[ShoppingCart,Network,Gauge,Siren,Rocket,ClipboardCheck][step]
 const model=stress(inputs[0],inputs[1],inputs[2])
 const [title,brief,prompt,rubric,href]=stages[step]
 const [goal,options]=decisions[step],picked=picks[step],target=minimum(inputs[0],inputs[2])
 const capacity=step!==2||inputs[1]===target,ok=capacity&&grade(step,picked)
 return <main className="kata"><div className="eyebrow">Final architecture kata · Checkout migration</div>
 <h1>{done?'Checkout decision record':'Can checkout survive peak season?'}</h1>
 <p className="intro">Check each decision against the scenario and revise it using the feedback.</p>
 <div className="kata-preparation"><VideoLink asset={kataMedia}/></div>
 {legacy.some(Boolean)&&<details><summary>Earlier draft · preserved for reference</summary>{legacy.map((a,i)=><p key={i}>{stages[i]?.[0]} · {a}</p>)}</details>}
 {error&&<p role="alert">Storage unavailable. Keep this tab open and print the finished record.</p>}
 <Progress aria-label="Kata progress" value={done?100:(step+Number(checked&&ok))*100/6}/>
 {!done?<><div className="layout"><Card className="question scenario">
 <div className="eyebrow"><SymbolIcon aria-hidden="true" size={20}/>Decision {step+1} of 6</div><h2>{title}</h2><p>{brief}</p>
 {step===2&&<><div className="knobs">{controls.map(([name,min,max,inc],i)=><label key={name}>{name}<output>{inputs[i]}</output>
 <Slider disabled={checked} aria-label={name} min={min} max={max} step={inc} value={[inputs[i]]} onValueChange={([v])=>save({inputs:inputs.map((n,j)=>i===j?v:n)})}/></label>)}</div>
 <p className="hint" aria-live="polite">{model.incoming} attempts/min against {model.capacity} slots/min. After ten minutes, <b>{model.backlog} attempts waiting</b>. {model.drain===null?'The queue cannot drain.':'Drain time rounded up to '+model.drain+' min.'} {capacity?'Minimum pool meets the deadline.':inputs[1]<target?'Increase capacity to meet the deadline.':'Try fewer workers to avoid overprovisioning.'}</p>
 <small>Demand falls to 40 orders/min after peak. The retry fraction stays constant. Rates are uniform and workers share one queue.</small></>}
 <a className="lessonLink" href={href}><BookOpen size={18}/>Revisit the relevant lesson<ArrowRight size={17}/></a>
 <small className="saved">{!error&&<Check size={15}/>}{error?'Unsaved':'Progress saved in this browser'}</small></Card>
 <Card className="question decision"><div className="decision-head"><h2>Make the decision</h2><span aria-live="polite">{picked.length} selected</span></div><p>{goal}</p>
 {options.map(([text,yes,why],i)=><div key={text} className="answer" data-result={checked?(yes===picked.includes(i)?yes?"correct":"excluded":yes?"missed":"remove"):undefined}><Multi text={text} checked={picked.includes(i)} disabled={!ready||checked} toggle={()=>save({picks:picks.map((v,j)=>j!==step?v:v.includes(i)?v.filter(x=>x!==i):[...v,i])})}/>
 {checked&&<small><b>{yes?picked.includes(i)?'Correct':'Missed':picked.includes(i)?'Remove':'Correctly excluded'} · </b>{why}</small>}</div>)}
 {checked&&<p role="status" data-ok={ok}>{ok?'All constraints met.':!capacity?'Adjust the worker count and review the assumptions.':'Review the choices and retry.'}</p>}
 <Button className="next" disabled={!ready||!picked.length} onClick={()=>{if(!checked)save({checked:true});else if(!ok)save({checked:false});else if(step<5)go(step+1);else{save({done:true});window.scrollTo(0,0)}}}>{!checked?'Check decision':!ok?'Revise choices':step===5?'View decision record':'Next decision →'}</Button>
 {step>0&&<Button className="back" onClick={()=>go(step-1)}>← Previous decision</Button>}
 </Card></div></>:
 <><AwardLink showLocked/><p>Peak scenario · {inputs[0]} orders/min · {inputs[1]} workers · {inputs[2]}% retries · {model.backlog} waiting · {model.drain} min to drain</p>
 {stages.map(([heading],i)=><section key={heading}><h2>{i+1}. {heading}</h2>{decisions[i][1].map(([name,,why],j)=>picks[i].includes(j)&&<p key={j}><b>{name}</b> · {why}</p>)}</section>)}
 <div className="pager"><Button onClick={()=>save(initial)}>Practise again</Button><Button onClick={()=>window.print()}>Print record</Button></div></>}
 <a className="lessonLink" href="/course/">← Course dashboard</a></main>
}
