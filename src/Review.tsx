import AwardLink from './AwardLink'
import {Button} from './ui/button'
import {Card} from './ui/card'
import {Progress} from './ui/progress'
import {Multi,Pick} from './Choices'
import {Slider} from './ui/slider'
import {remember,numbered} from './learning'
import {useRef} from 'react'
import {useEffect,useState} from 'react'
import {review} from './review.ts'
import {firstLesson,modules} from './catalog'
import {Check} from 'lucide-react'
const key='systems-lab:review:v1'
const initial={index:0,picked:[] as number[],results:[] as boolean[]}
export default function Review(){
 const restored=useRef(false)
 const [p,set]=useState(initial),[ready,init]=useState(false),[error,warn]=useState(false)
 useEffect(()=>{try{const data=JSON.parse(localStorage.getItem(key)||'null')
 if(data&&Array.isArray(data.results)&&Array.isArray(data.picked)&&data.index>=0&&data.index<=modules.length)set(data)}catch{warn(true)}init(true)},[])
 useEffect(()=>{if(ready)try{localStorage.setItem(key,JSON.stringify(p));if(restored.current)remember(key);restored.current=true}catch{warn(true)}},[ready,p])
 const {index,picked,results}=p
 const q=review[index],graded=index<results.length
 const yes=(n:number)=>(q[5] as readonly number[]).includes(n)
 return <main className="review"><a href="/course/">← Course & reading list</a>
 <h1>Field review</h1>
 <p className="intro">Score 8 out of 10 for the certificate. Retakes are unlimited. Ten decisions for a software organization. Select every answer that fits. Each question earns one point for the complete set.</p>
 {error&&<p>Progress may be lost on refresh.</p>}
 <Card className="question">
 <Progress aria-label="Step progress" value={results.length*100/modules.length}/>
 {q?<><div className="eyebrow">{index+1} of {modules.length} · {modules[index]}</div>
 <h2>{q[0]}</h2>
 {([q[1],q[2],q[3],q[4]]).map(([v,reason],i)=><div key={v}>
 <Multi text={v} disabled={graded} checked={picked.includes(i)} toggle={()=>set({...p,picked:picked.includes(i)?picked.filter(n=>i!==n):[...picked,i]})}/>
 {graded&&<small><b>{yes(i)?'Correct option':'Incorrect option'} · </b>{reason}</small>}</div>)}
 {graded&&<p role="status">{results[index]?'Correct.':'Review the explanations above.'} Score so far · {results.filter(Boolean).length} / {results.length}</p>}
 <Button className="next" disabled={!picked.length} onClick={()=>{
 if(graded){set({...p,index:index+1,picked:[]});window.scrollTo(0,0)}
 else set({...p,results:[...results,[0,1,2,3].every(i=>yes(i)===picked.includes(i))]})
 }}>{graded?index===modules.length-1?'See results':'Next question':'Check answers'}</Button></>:
 <><AwardLink showLocked/><h2>Score · {results.filter(Boolean).length} / {modules.length}</h2><p role="status">{results.filter(Boolean).length>=8?"Field review passed.":"Below 80%. Revisit missed topics and retake the review."}</p><p>Choose a module to revisit its experiments.</p>
 {results.map((ok,i)=><a key={i} href={firstLesson(i).href} className="lessonLink">{modules[i]}<small>{ok?'Correct':'Review'}</small></a>)}
 <a className="lessonLink" href="/kata/">Final architecture kata →</a>
 <Button className="next" onClick={()=>{set(initial);window.scrollTo(0,0)}}>Retake review</Button></>}
 </Card></main>
}
