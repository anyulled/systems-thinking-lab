import {useEffect,useState} from 'react'
import {outcome} from './experiments'
import {Card} from './ui/card'
import {Button} from './ui/button'
import {Pick} from './Choices'
const rounds=[
 ['Define success','The CTO wants more output. Operations fears the next release.','Agree on customer lead time and incident impact|Reward deployments per team|Start with an incident reconstruction','A shared outcome makes local trade-offs visible.','Teams can split changes to win the metric.','The reconstruction exposes recovery problems but leaves the objective open.'],
 ['Locate the constraint','Reviews wait four days. Implementation takes two.','Give every team AI coding tools|Limit concurrent changes and pair reviewers|Reserve time for failure analysis','Generation accelerates. Watch where unfinished work goes.','Less parallel work frees attention for reviews.','Reliability improves while the review queue persists.'],
 ['Find the hidden benefit','Release managers oppose self-service. They currently carry audit responsibility.','Remove the approval board immediately|Co-design automated evidence with auditors|Keep sign-off only for high-risk changes','Unilateral removal leaves accountability unclear.','Joint design takes time and makes evidence acceptable.','Risk tiers preserve oversight but require consistent classification.'],
 ['Choose a boundary','Pricing changes require six services to deploy together.','Pilot one independently releasable pricing module|Split each pricing function into a service|Freeze boundaries and add recovery drills','Co-locating frequent changes removes coordination work.','Parallel development creates more runtime contracts.','Recovery improves while release coupling persists.'],
 ['Assign ownership','Teams spend a third of their time maintaining pipelines.','Move every pipeline to a central queue|Fund a self-service platform with team support|Let teams fork the fastest pipeline','Centralization saves setup time but adds a dependency.','Shared defaults reduce toil while teams retain release authority.','Forks spread quickly and drift over time.'],
 ['Invest the remaining budget','You can fund one initiative before peak season.','Increase feature capacity|Protect recovery practice and documentation|Add contract tests at release boundaries','More features compete for review capacity.','Rehearsal distributes recovery knowledge.','Contract tests reduce uncertainty about independent changes.'],
 ['Respond to failure','A canary fails on mobile after passing desktop tests.','Halt and rehearse rollback|Continue while the global error rate is low|Isolate mobile and reconcile affected orders','A pause buys safety at a cost in lead time.','The aggregate hides harm in a smaller segment.','Containment protects the affected cohort while preserving evidence.'],
 ['Set next year’s policy','The board wants a repeatable strategy.','Mandate the fastest pilot everywhere|Keep a quarterly learning review and local exceptions|Expand in cohorts with explicit stop rules','Copying a local optimum can export its failure modes.','Regular review keeps assumptions open to challenge.','Staged adoption limits exposure and needs clear decision rights.']
]
const key='systems-lab:change:v1'
export default function Transformation(){
 const [p,set]=useState<number[]>([]),[v,pick]=useState(-1),[ready,start]=useState(false),[error,warn]=useState(false)
 useEffect(()=>{try{const a=JSON.parse(localStorage.getItem(key)||'[]');if(Array.isArray(a)&&a.length<=8&&a.every(i=>[0,1,2].includes(i)))set(a)}catch{warn(true)}start(true)},[])
 function save(a:number[]){set(a);pick(-1);try{localStorage.setItem(key,JSON.stringify(a))}catch{warn(true)}}
 const i=p.length,r=rounds[i],{metrics,events}=outcome(p),before=outcome(p.slice(0,-1))
 const goals=[metrics[0]<=12,metrics[1]>=50,metrics[2]<=15,metrics[3]<=60]
 return <main className="kata"><a href="/course/">← Course dashboard</a><div className="eyebrow">Optional kata · Organizational transformation</div>
 <h1>Escaping accidental complexity</h1><p className="intro">You lead 80 services tied to one release train. In a year, shorten delivery without exhausting teams or trading away reliability.</p>
 <div className="layout"><Card className="question scenario"><h2>Year in progress</h2>
 {['Lead time · days ≤12','Trust · points ≥50','Change failures · % ≤15','Cognitive load · points ≤60'].map((l,j)=><div key={j} style={{padding:'13px 0',borderBottom:'1px solid var(--line)'}}>{l}<b style={{float:'right'}}>{metrics[j]} {goals[j]?'✓':''}</b><progress aria-label={l} style={{width:'100%',accentColor:goals[j]?'#138563':'#bf792d'}} max={j===0?40:100} value={metrics[j]}/></div>)}
 <small>{error?'Storage unavailable':i+' of 8 decisions · Saved in this browser'}</small>
 <details><summary>Model assumptions</summary><p>Each choice adds fixed illustrative changes. Trust and load use a 100-point scale. At investment time, trust below 50 adds three days of parallel work. During the incident, load above 72 adds eight failure points. Early automation and contract testing can also have delayed effects. These are teaching assumptions, not forecasts.</p></details></Card>
 <Card className="question decision">
 {i>0&&<div role="status" className="hint"><b>{rounds[i-1][0]}</b><p>{rounds[i-1][3+p[i-1]]}</p>{events.slice(before.events.length).map(e=><p key={e}>{e}</p>)}</div>}
 {r?<><div className="eyebrow">Decision {i+1} · {['Build readiness','Face reality','Choose a direction','Bridge the gap'][Math.floor(i/2)]}</div>
 <h2>{r[0]}</h2><p>{r[1]}</p><Pick key={i} options={r[2].split('|')} pick={v} choose={pick}/><Button className="next" disabled={!ready||v<0} onClick={()=>{save([...p,v]);window.scrollTo(0,0)}}>Apply decision →</Button></>:<>
 <h2>{goals.filter(Boolean).length} of 4 targets reached</h2><p>{goals.every(Boolean)?'All guardrails held. Replay with a different intervention to test whether it was essential.':'Retry the earliest choice that contributed to a missed target. Watch for delayed costs.'}</p>
 <Button className="next" onClick={()=>save([])}>Run another year</Button></>}
 {i>0&&<><Button className="back" onClick={()=>save(p.slice(0,-1))}>Undo last decision</Button><h3>Decision record</h3>{p.map((x,j)=><details key={j}><summary>{j+1}. {rounds[j][2].split('|')[x]}</summary><p>{rounds[j][3+x]}</p></details>)}{events.map(e=><p key={e}>{e}</p>)}</>}
 </Card></div><a className="lessonLink" href="/systemic-change/">Explore Stroh’s four stages →</a></main>
}
