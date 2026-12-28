import {useState} from 'react'
import {week} from './experiments'
import {Button} from './ui/button'
import {Card} from './ui/card'
import {Pick} from './Choices'
import {Slider} from './ui/slider'
export default function Dynamics(){
 const [p,pick]=useState(-1),[show,reveal]=useState(false),[values,set]=useState([20,0,0])
 const [cap,lost,extra]=values
 const rows=week(cap,lost,extra),line=[100,...rows.map(r=>r.queue)],actual=[100,110,125,120,110,95]
 const error=(a:number[])=>a.slice(3).reduce((s,v,i)=>s+Math.abs(v-actual[i+3]),0)/3
 const path=(a:number[])=>a.map((v,i)=>(40+i*94)+','+(230-v)).join(' ')
 return <main className="kata"><a href="/course/">← Course dashboard</a><div className="eyebrow">System dynamics · Five days in review</div>
 <h1>When does the backlog turn?</h1>
 <div className="layout"><Card className="question scenario"><h2>One queue, five days</h2>
 <p>Start with 100 pull requests. Arrivals fall from 30 to 10 in steps of five. Each day reviewers finish up to 20, including new arrivals.</p>
 {!show?<><p>Which day ends with fewer requests than the day before?</p><Pick options={['Tuesday','Wednesday','Thursday']} pick={p} choose={pick}/><Button className="next" disabled={p<0} onClick={()=>reveal(true)}>Run the week</Button></>:<>
 <p role="status">{p===2?'Correct.':'The first decline is Thursday.'} Tuesday still adds five. Wednesday breaks even. Thursday removes five more than arrive.</p>
 <div className="knobs">{['Daily capacity','Tuesday capacity lost','Extra per day from Wednesday'].map((l,i)=><label key={l}>{l}<output>{values[i]}</output><Slider aria-label={l} min={i?0:10} max={i?15:35} step={1} value={[values[i]]} onValueChange={([v])=>set(values.map((x,j)=>i===j?v:x))}/></label>)}</div>
 <Button variant="outline" onClick={()=>set([20,0,0])}>Reset capacity</Button></>}</Card>
 <Card className="question"><h2>{show?'Replay the incident':'Incoming pull requests'}</h2>
 {show&&<p>Blue shows your model. The dashed line shows a recorded scenario with a Tuesday outage. Keep capacity at 20, match Tuesday, then estimate the recovery effort using Wednesday to Friday.</p>}
 <svg viewBox="0 0 550 270" style={{width:'100%'}} role="img" aria-label={show?'Queue from start through Friday '+line.join(', ')+'. Scenario '+actual.join(', '):'Arrivals from Monday to Friday 30, 25, 20, 15, 10'}>
 {show&&[0,50,100,150,200].map(n=><g key={n}><text x="0" y={235-n} fill="currentColor">{n}</text><path d={'M40 '+(230-n)+'h475'} stroke="var(--line)"/></g>)}
 {['Start','Mon','Tue','Wed','Thu','Fri'].map((d,i)=><g key={d} fill="currentColor" textAnchor="middle"><text x={40+i*94} y="256">{d}</text>{!show&&i>0&&<><rect x={12+i*94} y={230-rows[i-1].incoming*6} width="56" height={rows[i-1].incoming*6} fill="var(--blue)" rx="5"/><text x={40+i*94} y={222-rows[i-1].incoming*6}>{rows[i-1].incoming}</text></>}</g>)}
 {show&&<g fill="none"><polyline points={path(line)} stroke="var(--blue)" strokeWidth="6"/><polyline points={path(actual)} stroke="currentColor" strokeDasharray="7 6" strokeWidth="2"/></g>}</svg>
 {show&&<><table style={{width:'100%',textAlign:'center'}}><thead><tr>{['Day','In','Out','Queue','Target'].map(k=><th key={k}>{k}</th>)}</tr></thead><tbody>{rows.map((r,i)=><tr key={i}><td>{['Mon','Tue','Wed','Thu','Fri'][i]}</td><td>{r.incoming}</td><td>{r.reviewed}</td><td>{r.queue}</td><td>{actual[i+1]}</td></tr>)}</tbody></table>
 <p role="status"><b>{line.every((v,i)=>v===actual[i])?'Exact match. Try removing one daily slot.':'Mean absolute error, Wed–Fri · '+error(line).toFixed(1)+' PRs.'}</b> {line[1]!==110?'Restore Monday’s baseline.':line[2]!==125?'Adjust the outage until Tuesday ends at 125.':line[3]!==120?'Wednesday needs 25 departures.':'Compare Friday with the starting stock.'}</p>
 <p>One more daily slot changes Friday’s backlog by {line[5]-week(cap+1,lost,extra)[4].queue} PRs. A day without enough work limits that benefit.</p></>}
 </Card></div>
 <h2>Reproducing a curve and testing a model</h2>
 <blockquote>“A stock, then, is the present memory of the history of changing flows within the system.”<cite>Donella Meadows · Thinking in Systems, chapter 1</cite></blockquote>
 <p>The queue carries yesterday’s imbalance forward. A smaller inflow slows accumulation while it still exceeds departures. A resilient review process can absorb a disruption and restore service before waiting becomes unacceptable.</p>
 <p>These observations are synthetic. Fitting every point is calibration. For validation, freeze the rules and predict an unseen week. If errors cluster on release days, investigate changes in review effort before adding people. Vary one assumption at a time to see how sensitive the forecast is.</p>
 <a className="lessonLink" href="/construction/">Explore model construction →</a></main>
}
