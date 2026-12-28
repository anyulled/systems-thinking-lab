import {Input} from "./ui/input"
import {Card} from "./ui/card"
import {useState} from 'react'
import {terms} from './terms'
import {lessons} from './catalog'
import {notes} from './notes'
export default function Glossary(){
 const [query,set]=useState('')
 const matches=Object.entries(terms).filter(([,v])=>v.join(' ').toLowerCase().includes(query.trim().toLowerCase())).sort((a,b)=>a[1][0].localeCompare(b[1][0],'en'))
 return <main><div className="eyebrow">Reference</div><h1>Systems thinking glossary</h1>
 <p className="intro">New to systems thinking? Start with <a href="#system" onClick={()=>set('')}>systems</a>, <a href="#stock" onClick={()=>set('')}>stocks</a> and <a href="#flow" onClick={()=>set('')}>flows</a>.</p>
 <Input className="search" type="search" aria-label="Search terms and examples" placeholder="Search terms and examples" value={query} onChange={e=>set(e.target.value)}/>
 <p role="status">{matches.length} terms</p>
 <div className="shelf">{matches.map(([key,[name,definition,example]])=><Card key={key} id={key} className="entry"><h2>{name}</h2><p>{definition}</p><p className="hint">{example}</p><div className="related">Related · {Array.from(new Set(notes.filter(n=>n.terms.includes(key)).flatMap(n=>n.terms))).filter(k=>k!==key).map(k=><a href={"#"+k} key={k} onClick={()=>set("")}>{terms[k][0]}</a>)}</div>{lessons.filter(l=>notes[l.id].terms.includes(key)).map(l=><a className="library" key={l.id} href={l.href}>{l.title} →</a>)}</Card>)}</div></main>
}
