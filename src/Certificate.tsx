import {useEffect,useState} from 'react'
import {Layers,Printer,CheckCircle2,Circle} from 'lucide-react'
import {lessons,tracks,coreOrder,coreLessonCount} from './catalog'
import {coreHours,issueDate,readProgress} from './learning'
import {Button} from './ui/button'
import {Card} from './ui/card'

export default function Certificate(){
 const [state,set]=useState<{progress:ReturnType<typeof readProgress>,date:string|null}|null>(null)
 const [error,warn]=useState(false)
 useEffect(()=>{
  function refresh(){
   try{const progress=readProgress(localStorage);set({progress,date:issueDate(localStorage,progress)});warn(false)}
   catch{warn(true)}
  }
  refresh()
  window.addEventListener("hashchange",refresh);window.addEventListener('storage',refresh)
  window.addEventListener('pageshow',refresh)
  return ()=>{window.removeEventListener("hashchange",refresh);window.removeEventListener('storage',refresh);window.removeEventListener('pageshow',refresh)}
 },[])
 if(error||!state)return <main><p role="status">{error?'Allow browser storage to access your completion record.':'Checking progress…'}</p><a href="/course/">Course dashboard</a></main>
 if(typeof location!=="undefined"&&location.hash.startsWith("#preview"))return <Personalise date="" preview/>
 if(state.date)return <Personalise key="earned" date={state.date}/>
 const {done,count}=state.progress
 const items=[
  {label:count+' of '+coreLessonCount+' lessons',href:lessons[coreOrder.find(i=>!done[i])??0].href,ok:count===coreLessonCount},
  {label:'Field review · 8/10 required',href:'/review/',ok:state.progress.passed},
  {label:'Final architecture kata',href:'/kata/',ok:done.at(-1)}
 ]
 return <main className="cert-page"><a href="/course/">← Course dashboard</a>
 <h1>Certificate of completion</h1>
 <Card className="question"><h2>Finish these three steps</h2>
 <p>Complete the course in this browser to unlock your printable certificate. The starting diagnostic, extension labs, theoretical deep dives and multimedia are optional.</p>
 {items.map(({label,href,ok})=><a key={label} className="lessonLink" href={href}>{ok?<CheckCircle2/>:<Circle/>}<span style={{flex:1}}>{label}</span>{ok?'Complete':'Continue →'}</a>)}</Card><a className="lessonLink" href="/certificate/#preview">Preview your certificate →</a></main>
}

export function Personalise({date,preview=false}:{date:string,preview?:boolean}){
 const [input,change]=useState(()=>preview?new URLSearchParams(location.hash.slice(1)).get('preview')?.slice(0,80)||'':'')
 const name=input.trim().replace(/\s+/g,' ')
 const issued=new Date(date+'T12:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'})
 return <main className="cert-page">
 <div className="cert-controls"><a href="/course/">← Course dashboard</a>
 <h1>{preview?'Certificate preview':'Your certificate'}</h1>
 <p>Enter your name as it should appear in print. Your name stays on this page. {preview?'This example does not award course credit.':'Choose landscape and turn off browser headers and footers when printing.'}</p>
 <label>Full name<input autoComplete="name" value={input} maxLength={80} placeholder="Name on certificate" onChange={e=>change(e.target.value)}/></label>
 {!preview&&<Button disabled={!name} onClick={async()=>{await document.fonts.ready;window.print()}}><Printer size={18}/>Print or save as PDF</Button>}</div>
 <div className="cert-paper" data-ready={Boolean(name)&&!preview}>
 <article className="diploma">
 {preview&&<div style={{position:"absolute",right:"3cqw",top:"3cqw",color:"#915617",fontWeight:800}}>SAMPLE</div>}<div className="issuer"><Layers/> Systems Thinking Lab</div>
 <div className="cert-title" role="heading" aria-level={2}>Certificate of completion</div>
 <div className="ornament"><i/><i/><i/></div>
 <div className="recipient" dir="auto" style={{fontSize:(name.length>54?3.1:name.length>30?4.5:6.4)+'cqw'}}>{name||'Your name'}</div>
 <div className="attest">has completed the course</div>
 <strong>Systems Thinking for Software Teams</strong>
 <div className="scope">{tracks.length} modules · {coreLessonCount} core lessons · Field review · Architecture kata</div>
 <div className="duration">Estimated core learning effort: {coreHours}</div>
 <footer><span>{preview?'Preview · Not issued':'Issued '+issued}</span>
 <svg viewBox="0 0 100 100" aria-hidden="true">
 {Array.from({length:12},(_,i)=><ellipse key={i} cx="50" cy="50" rx="45" ry="26" transform={'rotate('+15*i+' 50 50)'}/>)}
 <path d="M37 50l9 9 18-20" strokeWidth="4"/></svg>
 <span>Systems Thinking Lab</span></footer>
 </article></div></main>
}
