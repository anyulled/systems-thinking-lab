import {useEffect,useState} from 'react'
import {questions} from './diagnostic.ts'
import {checkKey,remember} from './learning'
import {modules,firstLesson} from './catalog'
import {Pick} from './Choices'
import {Button} from './ui/button'
import {Progress} from './ui/progress'
import {Card} from './ui/card'
const initial={index:0,pick:-1,results:[] as boolean[]}
export default function Diagnostic(){
 const [p,set]=useState(initial),[error,warn]=useState(false)
 useEffect(()=>{try{const data=JSON.parse(localStorage.getItem(checkKey)||'null')
 if(Array.isArray(data?.results)&&data.index>=0&&data.index<=modules.length)set(data)}catch{warn(true)}},[])
 function save(next:typeof initial){set(next);try{localStorage.setItem(checkKey,JSON.stringify(next));remember(checkKey)}catch{warn(true)}}
 const {pick,index,results}=p,q=questions[index],graded=index<results.length
 const first=results.indexOf(false)
 return <main className="review"><a href="/course/">← Dashboard</a><h1>Find your starting point</h1><p>Seven modules and three applied checks. Your answers guide your reading and leave lesson completion unchanged.</p>
 {error&&<p role="alert">This browser cannot save your results.</p>}
 <Card className="question">
 <Progress aria-label="Diagnostic progress" value={results.length*100/modules.length}/>
 {q?<><div className="eyebrow">{index+1} of {modules.length} · {modules[index]}</div><h2>{q[0]}</h2>
 <Pick pick={pick} options={[...q[1]]} choose={n=>save({...p,pick:n})} disabled={graded}/>
 {graded&&<p role="status"><b>{results[index]?'Correct. ':'Review this concept. '}</b>{q[3]}</p>}
 <Button className="next" disabled={pick<0} onClick={()=>graded?save({...p,index:index+1,pick:-1}):save({...p,results:[...results,pick===q[2]]})}>{graded?index===modules.length-1?'See recommendations':'Next question':'Check answer'}</Button></>:
 <><h2>{results.filter(Boolean).length} of {modules.length} correct</h2><p>{first<0?'Try the field review to apply these ideas.':'Start with '+modules[first]+', then revisit the other topics marked for review.'}</p>
 <a className="lessonLink exam" href={first<0?'/review/':firstLesson(first).href}>{first<0?'Field review':firstLesson(first).title} →</a>
 {modules.map((m,i)=><a key={m} className="lessonLink" href={firstLesson(i).href}>{m}<small>{results[i]?'Correct':'Review'}</small></a>)}
 <Button className="back" onClick={()=>save(initial)}>Retake diagnostic</Button></>}
 </Card></main>
}
