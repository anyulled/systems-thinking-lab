import {useState} from 'react'
import {Button} from './ui/button'
import {ArrowRight,ArrowDown,RotateCcw} from 'lucide-react'
import './illustrations.css'
import {mechanisms} from './mechanisms'
import {lessons} from './catalog'
export default function Mechanism({id}:{id:number}){
 const row=mechanisms[id],signs=row[3],loop=signs.length===3
 const [step,set]=useState(0)
 const target=(step+1)%3
 const delay=row[5]===step
 return <div className="mechanism">
 <div className="eyebrow">{loop?(signs.split('−').length%2?'Reinforcing loop':'Balancing loop'):'Cause and effect'} · Link {step+1} of {signs.length}</div>
 <div className="nodes">{[0,1,2].map(i=><div key={i}>
 <Button variant="outline" aria-pressed={i===step} className={target===i?'destination':''} onClick={()=>set(i===2&&!loop?1:i)}>{row[i]}</Button>
 {i<2&&<span className={i===step?'tracing':''}>{signs[i]}{row[5]===i?' ‖':''}<ArrowRight/><ArrowDown/></span>}</div>)}</div>
 {loop&&<div className={'returnLink '+(step===2?'tracing':'')}>↶ {signs[2]} {row[5]===2?'‖':''} Back to {row[0].toLowerCase()}</div>}
 <div className="traceFooter"><span aria-live="polite">An increase in <b>{row[step].toLowerCase()}</b> tends to {signs[step]==='+'?'increase':'decrease'} <b>{row[target].toLowerCase()}</b>{delay?' after a delay (‖)':''}, all else equal.</span>
 <Button variant="outline" onClick={()=>set((step+1)%signs.length)}>{step===signs.length-1?<><RotateCcw size={16}/> Replay</>:<>Next link <ArrowRight size={16}/></>}</Button></div>
 <p>{row[4]}</p><a className="library" href={'/studio/?lesson='+(lessons[id].slug||'pipeline')+'&tool=1'}>Edit this diagram in the studio →</a>
 </div>
}
