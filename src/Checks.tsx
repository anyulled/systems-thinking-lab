import {useState} from 'react'
import {Pick} from './Choices'
import {Button} from './ui/button'
import {mechanisms} from './mechanisms'
import {models} from './models'
import {lessons} from './catalog'
import {advanced} from './advanced'
import {decks} from './classify'
const checks=[
 ['At 32 arrivals, 32 reviews and 20 tests daily, which stock grows?','Testing queue','Review queue','All 32 clear review. Twelve per day remain at testing.'],
 ['What happens if cleanup stays protected when rework rises?','The rework-to-cleanup link breaks','All existing debt disappears','Protection removes one link. New debt can still accumulate.'],
 ['A single outage breaks every call. Which assumption fails?','Independent failures','All six calls are required','A common cause correlates failures even when every call is still required.'],
 ['Tax and pricing repeatedly change together. Which measure tests regrouping?','Cross-team handoffs for the same change','Total repositories','Handoffs measure the coordination cost of this specific change.'],
 ['Which result shows prevention rather than faster response?','Fewer repeat incidents per week at similar load','Shorter restart time alone','Restart speed can improve while the original cause remains.'],
 ['Which runner policy allows borrowing while protecting emergency fixes?','Lend spare slots with preemption for urgent work','Assign all spare slots permanently','Preemption returns borrowed capacity when priority demand appears.'],
 ['A controller acts on a stale shortage. Which response reduces overcorrection?','Reduce correction per tick','Double the correction per tick','A smaller adjustment reduces the effect of repeatedly acting on old information.'],
 ['The board loses 12 tickets and intake gains 12. What changed?','The location of waiting work','Total unfinished demand fell by 12','Both queues belong inside the customer boundary.'],
 ['Which evidence weakens the claim that approval exists only to preserve control?','Reviews consistently prevent expensive errors','Every request has another signature','Avoided incidents demonstrate an additional operational purpose.'],
 ['Which capability adds a genuinely different recovery action?','Resume a migration from a checkpoint','Rename the restart button','A checkpoint handles a state a restart may destroy.'],
 ['A pilot excludes a rare identity configuration. Which action improves coverage?','Recruit that configuration explicitly','Double users with the same configuration','Representation matters when failure depends on configuration.'],
 ['Which event validates restored payroll access?','The user downloads the report','The reset email is sent','Delivery of a link does not establish access to the report.'],
 ['One specialist must mentor every newcomer. Which work reduces pressure?','Assign independent fixture preparation','Add more dependent trainees','Independent tasks reduce competing demands on the specialist.'],
 ['Which pair estimates disruption per month?','Incident frequency and impact per incident','Release count and team size','Multiply incident count by mean impact over the same period.']
]
function Quick({item,id}:{item:readonly string[],id:number}){
 const [pick,set]=useState(-1)
 const [ask,yes,no,why]=item,answer=id%2
 return <div className="quick"><b>{ask}</b><Pick options={answer?[no,yes]:[yes,no]} pick={pick} choose={set}/>
 {pick>=0&&<div className="hint" role="status"><b>{pick===answer?'Correct. ':'Reconsider. '}</b>{why} {pick!==answer&&<Button variant="outline" onClick={()=>set(-1)}>Retry</Button>}</div>}</div>
}
export function SignCheck({id}:{id:number}){
 const m=mechanisms[id],i=id%m[3].length,positive=m[3][i]==='+'
 const source=m[i],target=m[(i+1)%3]
 const ask='How does an increase in '+source.toLowerCase()+' affect '+target.toLowerCase()+'?'
 return <><div className="causal-link"><b>{source}</b><span aria-hidden="true">→</span><b>{target}</b></div>
 <Quick id={Math.floor(id/2)} item={[ask,positive?'Up':'Down',positive?'Down':'Up',(positive?'The two move in the same direction. ':'The two move in opposite directions. ')+m[4]]}/></>
}
export function Decision({id}:{id:number}){
 const t=advanced[id-14]?.practice[2]
 const item=t?[t.ask,t.picks[t.right],t.picks[1-t.right],t.why]:checks[id]
 return <div id="practice"><h3>Team decision</h3><Quick item={item} id={id+1}/></div>
}
export function sliderChallenge(id:number,values:number[]){
 const m=models[lessons[id].slug], [a,b]=m.controls
 const sample=m.run(a[4],b[4])
 const inputs=[[a[2],b[4]],[a[1],b[4]],[a[4],b[2]],[a[4],b[1]],[a[2],b[2]],[a[1],b[1]]]
 const example=inputs.find(([x,y])=>m.run(x,y).some((n,i)=>i<3&&Math.abs(n-sample[i])>.01))!
 const test=m.run(example[0],example[1])
 const i=m.labels.findIndex((_,i)=>Math.abs(test[i]-sample[i])>.01)
 const goal=+test[i].toFixed(2),now=+values[i].toFixed(2)
 return {m,label:m.labels[i],goal,now,example}
}
export function Challenge({challenge,settings}:{challenge:ReturnType<typeof sliderChallenge>,settings:number[]}){
 const {m,label,goal,now,example}=challenge
 const [a,b]=m.controls
 return <div className="hint"><b>Slider challenge</b><p>Set {label.toLowerCase()} to {goal}. Try {a[0].toLowerCase()} at {example[0]} and {b[0].toLowerCase()} at {example[1]}.</p>
 <a className="experiment-jump" href="#experiment-controls">Adjust the sliders ↑</a>
 <div role="status">{now===goal?'Target reached. ':now<goal?'Below target. ':'Above target. '}{label} = {now} at {a[0].toLowerCase()} {settings[0]} and {b[0].toLowerCase()} {settings[1]}.</div>
 <details><summary>Model hint</summary>{m.formula}</details></div>
}
export function Classify({slug}:{slug:string}){
 const [round,go]=useState(0),[choice,set]=useState(-1)
 const deck=decks[slug]
 if(!deck)return null
 const [title,options,items]=deck
 const [prompt,correct,why]=items[(items.length+1-round)%items.length]
 const done=round===items.length
 return <div className="classify"><div className="eyebrow">Classification · {done?'Complete':(round+1)+' of '+items.length}</div>
 {done?<><p>All {items.length} cases classified correctly.</p><Button variant="outline" onClick={()=>{go(0);set(-1)}}>Practise again</Button></>:<>
 <h3>{title}</h3><p>{prompt}</p>
 <div className="classGrid">{options.map((name,i)=><Button key={i} variant="outline" aria-pressed={choice===i} disabled={choice===correct&&i!==correct} onClick={()=>set(i)}>{name}</Button>)}</div>
 {choice>=0&&<p role="status"><b>{choice===correct?'Correct. ':'Try another category. '}</b>{why}</p>}
 {choice===correct&&<Button className="next" onClick={()=>{go(round+1);set(-1)}}>{round===items.length-1?'Finish':'Next case'}</Button>}</>}
 </div>
}
