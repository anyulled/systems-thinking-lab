// Optional enrichment is intentionally separate from activities, progress and assessment.
const foundations = {
 module:0,
 title:'AI Productivity Paradox',
 kind:'Video overview',
 duration:'8 min 15 sec',
 href:'/media/foundations/',
 embed:'https://www.youtube-nocookie.com/embed/X8m54kbqW68',
 watch:'https://youtu.be/X8m54kbqW68',
 poster:'/media/foundations/ai-productivity-paradox.jpg',
} as const
type Video = {module:number;title:string;kind:string;duration:string;href:string;embed:string;watch:string;poster:string;reflection?:string}
const overview = (module:number,title:string,slug:string,id:string,duration:string,reflection:string):Video=>({
 module,title,kind:'Video overview',duration,href:'/media/'+slug+'/',
 embed:'https://www.youtube-nocookie.com/embed/'+id,watch:'https://youtu.be/'+id,poster:'/media/thumbnails/'+id+'.jpg',reflection,
})
export const moduleMedia:Video[] = [
 foundations,
 overview(1,'Microservices Paradox','microservices-paradox','C3sYks5jEBE','8 min 14 sec','When does decomposing a system improve the whole, and when does it merely relocate complexity?'),
 overview(2,'Systemic Dysfunction','systemic-dysfunction','0ht10GTQbIs','9 min 18 sec','Which recurring problem is a symptom of the system, and what structure keeps reproducing it?'),
 overview(3,'Systems Thinking for Teams','systems-thinking-for-teams','757UNYYXBwU','7 min 27 sec','Which stock is accumulating, what changes its inflow and outflow, and where might a feedback delay destabilize it?'),
 overview(4,'Sociotechnical Systems','sociotechnical-systems','A5A0KKb6_hc','7 min 6 sec','Which decisions can be delegated safely, and which constraints require shared governance?'),
 overview(5,'The Doomed Roadmap','the-doomed-roadmap','oqrhipy4mcQ','8 min 21 sec','What evidence would cause you to revise a roadmap rather than continue executing it?'),
 overview(6,'Platform Modernization','platform-modernization','W2eXXtHdrDM','7 min 56 sec','Which system-level outcomes would demonstrate that modernization is working?'),
]
export const mediaForModule=(module:number)=>moduleMedia.filter(asset=>asset.module===module)

// The capstone preparation video is not a module or assessed activity.
export const kataMedia = {
 title:'Architecture Kata',
 duration:'8 min 9 sec',
 href:'/media/architecture-kata/',
 embed:'https://www.youtube-nocookie.com/embed/05-pMVFfdTA',
 watch:'https://youtu.be/05-pMVFfdTA',
 poster:'/media/thumbnails/05-pMVFfdTA.jpg',
} as const
