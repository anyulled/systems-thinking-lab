import {mechanisms} from './mechanisms'
import {useEffect,useState} from 'react'
import {ReactFlow,Background,Controls,Position,MarkerType,applyNodeChanges,type Node,type Edge} from '@xyflow/react'
import '@xyflow/react/dist/style.css'
import './studio.css'
import {Button} from './ui/button'
import {Card} from './ui/card'
import {Slider} from './ui/slider'
import {Input} from './ui/input'
import {Select,SelectContent,SelectItem,SelectTrigger,SelectValue} from './ui/select'
import {scenarios,defaults,analyze,cycles,type Link} from './scenarios'
import {lessons} from './catalog'
const fmt=(n:number)=>n.toLocaleString('en-US',{maximumFractionDigits:2})
const tools=['Compare scenarios','Causal loops','Stocks & flows','Team topology']
function Choose({label,value,options,set}:{label:string,value:string,options:string[],set:(s:string)=>void}){
 return <label className="choice">{label}<Select value={value} onValueChange={set}><SelectTrigger aria-label={label}><SelectValue/></SelectTrigger><SelectContent>{options.map(o=><SelectItem value={o} key={o}>{o}</SelectItem>)}</SelectContent></Select></label>
}
function Dial({name,min,max,step,value,set}:{name:string,min:number,max:number,step:number,value:number,set:(n:number)=>void}){
 return <div className="dial">{name}<output>{value}</output><Slider aria-label={name} value={[value]} min={min} max={max} step={step} onValueChange={([n])=>set(n)}/></div>
}
function Results({labels,a,b}:{labels:string[],a:number[],b:number[]}){
 return <div aria-live="polite" className="numbers"><div><b>Outcome</b><b>A</b><b>B</b><b>Change</b></div>
 {labels.map((label,i)=>{const d=+(b[i]-a[i]).toFixed(2);return <div key={label}><span>{label}</span><span>{fmt(a[i])}</span><strong>{fmt(b[i])}</strong><b>{d>0?'+':''}{fmt(d)}</b></div>})}</div>
}
function Trend({a,b,unit}:{a:number[],b:number[],unit:string}){
 const max=Math.max(1,...a,...b),last=Math.max(a.length,b.length)-1
 const points=(arr:number[])=>arr.map((n,i)=>(62+500*i/last)+','+(180-150*n/max)).join(' ')
 return <div className="trend"><small>A · dashed &nbsp; / &nbsp; B · solid</small>
 <svg viewBox="0 0 595 222" role="img" aria-label={'Trend by '+unit}>
 {[0,.5,1].map(n=><g key={n}><text x="54" textAnchor="end" y={185-150*n}>{fmt(max*n)}</text><path d={'M62 '+(180-150*n)+'h500'} stroke="var(--line)"/></g>)}
 <polyline points={points(b)} stroke="var(--blue)" strokeWidth="5" fill="none"/>
 <polyline points={points(a)} stroke="var(--muted)" strokeWidth="3" strokeDasharray="8 6" fill="none"/>
 <text x="62" y="211">{unit} 0</text><text x="562" y="211" textAnchor="end">{unit} {last}</text></svg>
 <details><summary>Inspect values</summary><p>A · {a.map(fmt).join(' → ')}</p><p>B · {b.map(fmt).join(' → ')}</p></details></div>
}
function Compare({slug}:{slug:string}){
 const s=scenarios[slug]
 const [a,A]=useState(defaults(s)),[b,B]=useState(defaults(s))
 const av=s.run(a),bv=s.run(b),count=s.labels.length
 return <div className="workbench"><Card><h2>Compare outcomes</h2>
 <p role="status">{s.labels.map((name,i)=>name+' '+(bv[i]===av[i]?'unchanged':(bv[i]>av[i]?'increased by ':'decreased by ')+fmt(Math.abs(bv[i]-av[i])))).join(' · ')}</p>
 <Results a={av} b={bv} labels={s.labels}/>
 {s.series&&<Trend a={av.slice(count)} b={bv.slice(count)} unit={s.series}/>}
 <div className="actions"><Button onClick={()=>A([...b])}>Pin B as A</Button><Button onClick={()=>{A(b);B(a)}}>Swap</Button><Button onClick={()=>{A(defaults(s));B(defaults(s))}}>Reset both</Button></div>
 <h3>Model assumptions</h3><p>{s.formula}</p></Card>
 <Card><h2>Scenario B</h2><p>Change an input. Scenario A stays fixed until you pin a new baseline.</p>
 {s.controls.map(([name,min,max,step],i)=><div key={name}><Dial name={name} min={min} max={max} step={step} value={b[i]} set={n=>B(b.map((v,j)=>i===j?n:v))}/><small>A · {a[i]}</small></div>)}
 </Card></div>
}
const link=(source:number,target:number,sign=1,delay=false):Link=>({source:String(source),target:String(target),sign,delay})
const palette=['#d9e7ff','#bdeedc','#ffe2ad','#e8d9ff']
const teams=['Blue','Green','Amber','Violet']
function node(label:string,i:number,x:number,y:number,color=0):Node{
 return {id:String(i),position:{x,y},data:{label},sourcePosition:Position.Right,targetPosition:Position.Left,style:{background:palette[color],color:'#19283f',border:'1.5px solid #667da2',fontSize:14,fontWeight:700,width:145,minHeight:52,borderRadius:12,padding:12}}
}
function edgesOf(links:Link[],owners?:string[]):Edge[]{
 return links.map(({source,target,sign,delay},i)=>{
 const handoff=owners&&owners[+source]!==owners[+target]
 const color=owners?(handoff?'#cc7614':'#4886c5'):(sign===1?'#168773':'#d56341')
 return {id:'e'+i,source,target,animated:!!handoff||delay,label:owners?(handoff?'handoff':'local'):(sign===1?'+':'−')+(delay?'  ‖':''),style:{stroke:color,strokeWidth:2.4},labelStyle:{fontSize:owners?12:18,fontWeight:750,fill:'#142641'},markerEnd:{type:MarkerType.ArrowClosed,color}}
 })
}
function Canvas({nodes,edges,add,move}:{nodes:Node[],edges:Edge[],add?:(s:string,t:string)=>void,move?:(nodes:Node[])=>void}){
 return <div className="canvas"><ReactFlow nodes={nodes} edges={edges} fitView fitViewOptions={{padding:.17}} minZoom={.18} maxZoom={2} nodesDraggable={!!move} nodesConnectable={!!add} deleteKeyCode={null}
 onNodesChange={changes=>{const positions=changes.filter(c=>c.type==='position');if(positions.length)move?.(applyNodeChanges(positions,nodes))}}
 onConnect={e=>add?.(e.source,e.target)} zoomOnScroll={false} preventScrolling={false}>
 <Background gap={18} color="#b4c3d6"/><Controls showInteractive={false}/></ReactFlow></div>
}
function Stocks(){
 const [inputs,set]=useState([32,18,20,20,10])
 const [arrivals,review,test,start,day]=inputs
 let q=start,t=0,out=0,r=0,d=0
 const series=[q],testing=[0]
 for(let i=0;i<day;i++){q+=arrivals;r=Math.min(q,review);q-=r;t+=r;d=Math.min(t,test);t-=d;out+=d;series.push(q);testing.push(t)}
 const nodes=[node('New PRs',0,0,0),node('Awaiting review · '+q,1,285,0,2),node('Awaiting tests · '+t,2,570,0,2),node('Shipped · '+out,3,855,0,1)]
 const edges=[arrivals,r,d].map((n,i)=>({id:String(i),source:String(i),target:String(i+1),label:n+' / day',animated:n>0,style:{stroke:'#2458df',strokeWidth:3},markerEnd:{type:MarkerType.ArrowClosed,color:'#2458df'}}))
 return <div className="workbench"><Card><h2>Where does the work accumulate?</h2><p>Boxes show counts at the end of day {day}. Arrows show that day’s actual transfers. Zoom or drag to inspect them.</p>
 <Canvas nodes={nodes} edges={edges}/>
 <div className="hint" role="status">{start} initial + {day*arrivals} arrivals = {q} in review + {t} in testing + {out} shipped.</div>
 <h3>{q+t>start?'The backlog grew':q+t===start?'Total backlog is unchanged':'The backlog shrank'}</h3>
 <p>{q>start?'Review is accumulating work. ':''}{t>0?'Testing has unfinished work. ':''}{q+t===0?'Both queues cleared.':'Adjust the rates until both queues are empty.'}</p>
 <b>A · Review queue &nbsp; B · Testing queue</b><Trend a={series} b={testing} unit="day"/></Card>
 <Card><h2>Recalculate from day one</h2><p>Each day arrivals enter review, reviewed PRs enter testing and passed PRs ship. Work can cross both stages in one day.</p>
 {['Arrivals / day','Review capacity / day','Test capacity / day','Initial review queue','Day'].map((name,i)=><Dial key={name} name={name} value={inputs[i]} min={i===4?1:0} max={[50,50,50,100,30][i]} step={1} set={n=>set(inputs.map((v,j)=>i===j?n:v))}/>)}
 <Button onClick={()=>set([32,18,20,20,10])}>Reset</Button></Card></div>
}
const services=['Checkout','Payments','Inventory','Shipping','Tax','Receipts','Fraud','Ledger']
function Graph({org,id}:{org:boolean,id:number}){
 const row=mechanisms[id]
 const initial:string[]=org?services.slice(0,6):[row[0],row[1],row[2]]
 const seed=org?[link(0,1),link(0,2),link(1,4),link(2,3),link(3,5)]:Array.from(row[3],(sign,i)=>link(i,(i+1)%3,sign==='+'?1:-1,row[5]===i))
 const groups=['Blue','Green','Amber','Blue','Amber','Green','Violet','Blue']
 const [names,setNames]=useState(initial),[owners,assign]=useState(groups),[links,setLinks]=useState(seed)
 const [from,F]=useState(0),[to,T]=useState(1),[name,N]=useState(''),[rate,R]=useState(99.5)
 const [positions,P]=useState<Record<string,{x:number,y:number}>>({})
 const [note,say]=useState(''),[base,pin]=useState(analyze(groups.slice(0,6),seed,99.5))
 const ids=names.map((_,i)=>String(i)),loops=cycles(ids,links)
 const nodes=names.map((label,i)=>{
 const n=node(org?label+' · '+owners[i]:label,i,org?[0,250,250,500,500,750,750,0][i]:[0,255,255,0,510,510][i],org?[100,0,200,200,0,200,0,290][i]:[90,0,200,290,0,200][i],org?teams.indexOf(owners[i]):i%4)
 n.position=positions[n.id]||n.position
 if(!org&&i===1)n.sourcePosition=Position.Bottom
 if(!org&&i===2){n.targetPosition=Position.Top;n.sourcePosition=Position.Left}
 if(!org&&i===0)n.targetPosition=Position.Bottom
 return n})
 function add(source:string,target:string){
 if(source===target||links.some(e=>e.source===source&&e.target===target)){say('Choose two different nodes without an existing arrow in that direction.');return}
 if(links.length>=12){say('Remove a link before adding another.');return}
 setLinks([...links,link(+source,+target)]);say('')
 }
 function reset(){setNames(initial);assign(groups);setLinks(seed);F(0);T(1);N('');R(99.5);P({});say('');pin(analyze(groups.slice(0,6),seed,99.5))}
 function append(){
 const v=org?services[names.length]:name.trim()
 if(!v||names.some(n=>n.toLowerCase()===v.toLowerCase())){say('Choose a unique variable name.');return}
 setNames([...names,v]);T(names.length);N('');say('')
 }
 const outcome=analyze(owners.slice(0,names.length),links,rate)
 const match=seed.every(e=>links.some(l=>l.source===e.source&&l.target===e.target&&l.sign===e.sign&&l.delay===e.delay))
 return <div className="workbench"><Card><h2>{org?'Map the checkout architecture':lessons[id].concept}</h2>
 <p>{org?'An arrow means the caller requires the target. Orange links cross team boundaries. Change ownership or add dependencies and compare with the baseline.':'A + link moves the effect in the same direction. A − link reverses it. Two strokes (‖) flag a delayed response.'}</p>
 <p>Drag nodes to rearrange them. Connect handles or use the controls. Moving a node changes only its position.</p>
 <Canvas key={names.length} nodes={nodes} edges={edgesOf(links,org?owners:undefined)} add={add} move={ns=>P(Object.fromEntries(ns.map(n=>[n.id,n.position])))}/>
 {org?<><Results labels={['Required services','Cross-team links','Team pairs','Success (%)']} a={base} b={outcome}/>
 <Button onClick={()=>pin(outcome)}>Pin B as A</Button>
 <p>{names.length-outcome[0]} services outside the checkout path. Each reachable service succeeds independently once per request. A shared dependency counts once. Team pairs count distinct direct coordination paths.</p>
 <div className="hint">{loops.length?'Dependency cycle detected. The estimate assumes duplicate calls are suppressed. Check for recursion before trusting it.':outcome[1]?'Try reducing handoffs without removing a required service. The cross-team count updates with each assignment.':'All required links are local. Consider the cognitive load on the owning team.'}</div></>:
 <div aria-live="polite">
 <h3>{loops.length} closed {loops.length===1?'loop':'loops'}</h3>
 {!loops.length&&<p>No path currently returns to its starting variable.</p>}
 {loops.slice(0,6).map(({path,sign,delay})=><div className="hint" key={path.join('-')}><b>{sign===1?'R · Reinforcing':'B · Balancing'}{delay?' · delayed':''}</b><br/>{[...path,path[0]].map(i=>names[+i]).join(' → ')}<br/>An increase returns as pressure to {sign===1?'increase':'decrease'} {names[+path[0]].toLowerCase()}.</div>)}
 {loops.length>6&&<small>Showing the first six loops.</small>}
 <p>Even numbers of negative links reinforce a change. Odd numbers oppose it. A delay affects timing. Signs alone cannot predict the magnitude or the dominant loop.</p>
 <h3>Rebuild the lesson diagram</h3><p>{row[4]} Clear the links and reconstruct the relationships, including any delays.</p>
 <div className="hint">{match?'The lesson relationships match. Changing a sign updates the classification above.':seed.map(e=>{const found=links.find(l=>l.source===e.source&&l.target===e.target);return <div key={e.source}>{names[+e.source]} → {names[+e.target]} · {!found?'Missing':found.sign!==e.sign?'Check polarity':found.delay!==e.delay?'Check delay':'Correct'}</div>})}</div>
 </div>}
 </Card>
 <Card><h2>{org?'Services and owners':'Variables and influences'}</h2>
 {org&&<><Dial name="Success per service (%)" min={95} max={100} step={.1} value={rate} set={R}/>
 <div className="owners">{names.map((v,i)=><Choose key={i} label={v} options={teams} value={owners[i]} set={team=>assign(owners.map((o,j)=>i===j?team:o))}/>)}</div></>}
 {!org&&<Input placeholder="New variable" aria-label="New variable" maxLength={22} value={name} onChange={e=>N(e.target.value)}/>}
 <div className="actions"><Button disabled={names.length>=(org?8:6)} onClick={append}>{org?'Add service':'Add variable'}</Button>
 <Button disabled={names.length<=(org?2:3)} onClick={()=>{setNames(names.slice(0,-1));setLinks(links.filter(e=>+e.source<names.length-1&&+e.target<names.length-1));F(0);T(1)}}>Remove last</Button></div>
 <div className="owners"><Choose label="From" value={names[from]} options={names} set={s=>F(names.indexOf(s))}/><Choose label="To" value={names[to]} options={names} set={s=>T(names.indexOf(s))}/></div>
 <Button className="next" onClick={()=>add(String(from),String(to))}>Add link</Button>
 <small role="status">{note}</small>
 {links.map((e,i)=><div className="relation" key={e.source+'-'+e.target}><b>{names[+e.source]} → {names[+e.target]}</b>
 <div className="actions">{!org&&<><Button onClick={()=>setLinks(links.map((l,j)=>j===i?{...l,sign:-l.sign}:l))}>{e.sign>0?'+ Same':'− Opposite'}</Button>
 <Button aria-pressed={e.delay} onClick={()=>setLinks(links.map((l,j)=>j===i?{...l,delay:!l.delay}:l))}>{e.delay?'‖ Delayed':'No delay'}</Button></>}
 <Button aria-label={'Remove '+names[+e.source]+' to '+names[+e.target]} onClick={()=>{setLinks(links.filter((_,j)=>i!==j));say('')}}>Remove</Button></div></div>)}
 <div className="actions"><Button onClick={()=>setLinks([])}>Clear links</Button><Button onClick={reset}>Reset diagram</Button></div>
 </Card></div>
}
export default function Studio(){
 const [id,set]=useState(0),[mode,change]=useState(0)
 useEffect(()=>{const q=new URLSearchParams(location.search);const i=lessons.findIndex(l=>(l.slug||'pipeline')===q.get('lesson'));if(i>=0)set(i);const m=Number(q.get('tool'));if(tools[m])change(m)},[])
 function open(i:number,m:number){set(i);change(m);history.replaceState(null,'','?lesson='+(lessons[i].slug||'pipeline')+'&tool='+m)}
 const l=lessons[id]
 return <main className="studio"><div className="eyebrow">Systems Thinking Lab</div><h1>Simulation studio</h1>
 <p>Try a policy before adopting it. Studio experiments reset on reload and leave course progress unchanged.</p>
 <div className="actions tabs">{tools.map((label,i)=><Button key={i} aria-pressed={mode===i} onClick={()=>open(id,i)}>{label}</Button>)}</div>
 {mode===0&&<Choose label="Model" options={lessons.map(l=>l.title)} value={l.title} set={s=>open(lessons.findIndex(l=>l.title===s),0)}/>}
 {mode===0?<Compare key={id} slug={l.slug||'pipeline'}/>:mode===2?<Stocks/>:<Graph key={mode+"-"+id} org={mode===3} id={id}/>}
 <div className="pager"><a href={l.href}>← {l.title}</a><a href="/course/">Dashboard</a></div></main>
}
