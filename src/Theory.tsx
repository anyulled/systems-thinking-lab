import Deep from "./Deep"
import {SignCheck,Decision,Classify} from './Checks'
import {depth} from './depth'
import {order} from './catalog'
import Mechanism from "./Mechanism"
import Sources from "./Sources"
import type {ReactNode,Ref} from 'react'
import {lessons} from './catalog'
import {cases} from './cases'
import {notes} from './notes'
import {terms} from './terms'
import {Reading} from './Path'

export function Guide({id,headingRef}:{id:number,headingRef?:Ref<HTMLHeadingElement>}){
 return <><h2 ref={headingRef} tabIndex={-1} className="step-heading">Check the mechanism</h2><SignCheck id={id}/><a className="library" href="#theory">Read the theory ↓</a></>
}
export function Aim({id,showTheory=true}:{id:number;showTheory?:boolean}){
 return <div className="aim"><span><strong>Goal</strong> · {notes[id].goal}</span><div className="aim-links">{showTheory&&<a href="#theory">Theory ↓</a>}<a href={"/studio/?lesson="+(lessons[id].slug||"pipeline")}>Studio ↗</a></div></div>
}
export default function Theory({id,children}:{id:number,children?:ReactNode}){
 const l=lessons[id],n=notes[id],c=cases[l.slug]
 return <section className="theory" id="theory" tabIndex={-1}>
 <div className="eyebrow">Theory · {l.concept}</div>
 <h2>{n.title}</h2>
 <p className="lead">{n.text}</p>
 <Mechanism id={id}/><Classify slug={l.slug}/>
 <dl>{n.terms.map(key=><div key={key}><dt><a href={'/glossary/#'+key}>{terms[key][0]} ↗</a></dt>
 <dd>{terms[key][1]}<small>{terms[key][2]}</small></dd></div>)}</dl>
 <Deep id={id}/>
 <div className="application"><div>
 {id===8&&<blockquote>“The purpose of a system is what it does.”<cite>Stafford Beer · POSIWID</cite></blockquote>}
 <h3>{id===8?'One possible interpretation':'How this plays out in software'}</h3>
 {children||<p>{c.concept}</p>}
 <h3>Making the decision</h3><p>{n.decision}</p>
 <Decision id={id}/>
 </div><aside>

 {l.slug==='shared-builds'&&<div id="fishbanks">
 <h3>From build queues to fishing grounds</h3>
 <p>In Fishbanks, players decide how much to fish from a shared stock. Overfishing can reduce future catches. In this CI model, extra builds lengthen the queue while runner capacity stays fixed.</p>
 <a className="lessonLink" href="https://mitsloan.mit.edu/teaching-resources-library/fishbanks-a-renewable-resource-management-simulation" target="_blank" rel="noopener noreferrer">Explore Fishbanks at MIT Sloan ↗</a>
 <a className="library" href="#practice">Test a runner allocation policy →</a>
 </div>}
 <div className="reading"><h3>Concept source</h3><p>{depth[id-35]?.[4]||origins[id]}</p>
 {order.indexOf(id)>0&&<a href={lessons[prior(id)].href}>Builds on · {lessons[prior(id)].concept} →</a>}</div>
 <Sources id={id}/><Reading index={l.module}/></aside></div>
 <div className="studioLinks"><a className="lessonLink" href={"/studio/?lesson="+(l.slug||"pipeline")}>Compare scenarios →</a>{[0,7].includes(id)&&<a className="lessonLink" href={"/studio/?lesson="+(l.slug||"pipeline")+"&tool=2"}>Explore stocks &amp; flows →</a>}{[2,3,9].includes(id)&&<a className="lessonLink" href={"/studio/?lesson="+l.slug+"&tool=3"}>Map team ownership →</a>}</div>
 <div className="pager"><a href="#simulation">↑ Back to simulation</a><a href="/glossary/">All definitions →</a></div>
 </section>
}

const origins=['Russell Ackoff · Management in Small Doses','Donella Meadows · Thinking in Systems','Ludwig von Bertalanffy · General System Theory','Melvin Conway · How Do Committees Invent?','Peter Senge · The Fifth Discipline','Elinor Ostrom · Governing the Commons','Jay Forrester · Industrial Dynamics','Donella Meadows · Thinking in Systems','Stafford Beer · Brain of the Firm','W. Ross Ashby · An Introduction to Cybernetics','Dave Snowden and Mary Boone · A Leader’s Framework for Decision Making','Peter Checkland · Systems Thinking, Systems Practice','Frederick Brooks · The Mythical Man-Month','Donella Meadows · Leverage Points',...Array(7).fill('Peter Senge · The Fifth Discipline, Appendix 2 · Daniel Kim · Systems Archetypes I'),'John Little · A Proof for the Queuing Formula L = λW','John Kingman · The Single Server Queue in Heavy Traffic','Jeffrey Dean and Luiz Barroso · The Tail at Scale','Betsy Beyer et al. · Site Reliability Engineering, chapter 3','Betsy Beyer et al. · Site Reliability Engineering, chapter 6','Donald Reinertsen · The Principles of Product Development Flow','Betsy Beyer et al. · Site Reliability Engineering','Martin Fowler · Monolith First','Martin Kleppmann · Designing Data-Intensive Applications','W. Ross Ashby · An Introduction to Cybernetics','Vivek Rau · Eliminating Toil','Judea Pearl · Causality','Jez Humble and David Farley · Continuous Delivery','Stafford Beer · Brain of the Firm']
function prior(id:number){
 const related=order.slice(0,order.indexOf(id)).reverse().find(i=>notes[i].terms.some(t=>notes[id].terms.includes(t)))
 return related??order[order.indexOf(id)-1]
}
