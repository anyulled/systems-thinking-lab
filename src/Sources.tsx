import {advanced,bridges} from './advanced'
import {lessons} from './catalog'
import {verifiedQuotes} from './verified-quotes'
const sources=[
 ['Donella Meadows','Leverage Points · §9','Delays in feedback loops are common causes of oscillations.','https://www.donellameadows.org/wp-content/userfiles/Leverage_Points.pdf#page=10'],
 ['Melvin Conway','Conway’s Law',"a design whose structure is a copy of the organization's communication structure.",'https://melconway.com/Home/Conways_Law.html'],
 ['Martin Fowler','Monolith First','Any refactoring of functionality between services is much harder than it is in a monolith.','https://martinfowler.com/bliki/MonolithFirst.html'],
 ['Agile Manifesto authors','Principles behind the Agile Manifesto','The best architectures, requirements, and designs emerge from self-organizing teams.','https://agilemanifesto.org/principles.html'],
 ['Carla Geisser, quoted by Vivek Rau','Eliminating Toil','If a human operator needs to touch your system during normal operations, you have a bug.','https://sre.google/sre-book/eliminating-toil/']
]
export default function Sources({id}:{id:number}){
 const entry=advanced[id-14]
 if(!entry)return null
 const source=({fixes:0,underinvestment:4,adversaries:1,sampling:0,monolith:2,"golden-path":3,fatigue:4,"decision-rights":3} as Record<string,number>)[entry.slug]
 const [author,title,quote,url]=sources[source]||[]
 const links=bridges[id-28]
 const verified=verifiedQuotes[id]
 return <div className="reading">{verified&&<><h3>Read critically · optional</h3><blockquote>“{verified.quote}”<cite>{verified.author}</cite></blockquote><a href={verified.url} target="_blank" rel="noreferrer">{verified.title} ↗</a><p>{verified.prompt}</p></>}{url&&<><h3>Read critically</h3><blockquote>“{quote}”<cite>{author}</cite></blockquote><a href={url} target="_blank" rel="noreferrer">{title} ↗</a>
 <a href="#practice">Test the argument against the case →</a></>}
 {links&&<><h3>Connect the cases</h3>{links.map(i=><a key={i} href={lessons[i].href}>{lessons[i].concept} →</a>)}<a href="#practice">Check the case decision →</a></>}</div>
}
