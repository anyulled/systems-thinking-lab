export const modules=['Foundations','General systems theory','Systemic dysfunction','System dynamics','Cybernetics and organizational design','Complexity and systemic change','Applied systems thinking']
export const lessons=[
 ['','The AI productivity paradox','Local optimization','ai'],
 ['technical-debt','The technical debt trap','Reinforcing feedback','debt'],
 ['checkout','The checkout that never finishes','Boundaries and emergence'],
 ['teams','Who owns checkout?','Conway’s law'],
 ['firefighting','The firefighting team','Shifting the burden'],
 ['shared-builds','The crowded build cluster','Tragedy of the commons'],
 ['feedback','The autoscaler that overshoots','Feedback delays'],
 ['work-in-progress','The invisible backlog','Stocks and flows'],
 ['purpose','What does the organization reward?','POSIWID'],
 ['platform','One platform, many teams','Requisite variety'],
 ['rollout','The uncertain rollout','Safe-to-fail probes'],
 ['perspectives','When is a ticket resolved?','Soft systems methodology'],
 ['staffing','The late migration','Coordination costs'],
 ['release','The release train','Intervention design']
].map(([slug,title,concept,key],id)=>({id,slug,title,concept,module:Math.floor(id/2),href:slug?'/'+slug+'/':'/',key:'systems-lab:'+(key||slug)+':v1'}))
export const resources=[
 {books:['Donella Meadows · Thinking in Systems','Peter Senge · The Fifth Discipline','Russell Ackoff · Management in Small Doses','Diana Montalion · Learning Systems Thinking'],task:'Revisit one familiar chapter. Sketch a stock that grows while a team metric improves.',link:'https://donellameadows.org/archives/leverage-points-places-to-intervene-in-a-system/',label:'Meadows · Leverage Points',quote:'A change in purpose changes a system profoundly, even if every element and interconnection remains the same.',by:'Donella Meadows · Thinking in Systems, chapter 1'},
 {books:['Gerald Weinberg · An Introduction to General Systems Thinking','Ludwig von Bertalanffy · General System Theory','Matthew Skelton and Manuel Pais · Team Topologies'],task:'Draw the request path and the communication path for the same change. Mark every boundary that appears on just one map.',link:'https://melconway.com/research/committees.html',label:'Mel Conway · How Do Committees Invent?',quote:'Therefore, flexibility of organization is important to effective design.',by:'Melvin Conway · How Do Committees Invent? (1968)'},
 {books:['John Gall · The Systems Bible (3rd edition, 2002)','Peter Senge · The Fifth Discipline, systems archetypes','Gene Kim, Kevin Behr and George Spafford · The Phoenix Project'],task:'Draw two loops for a recurring incident. Label the quick relief and the slow side effect. Compare your diagram with the workbook.',link:'https://thesystemsthinker.com/wp-content/uploads/2016/03/Systems-Archetypes-Basics-WB002E.pdf',label:'The Systems Thinker · Systems Archetype Basics (PDF)'},
 {books:['Jay Forrester · Industrial Dynamics','Donella Meadows · Thinking in Systems, chapters 1–2','Steve Pereira and Andrew Davis · Flow Engineering'],task:'Sketch the next ten observations before running a model. Circle the first point where your prediction diverges.',link:'https://live.ocw.mit.edu/courses/15-988-system-dynamics-self-study-fall-1998-spring-1999/mit15_988_f98_textbook.pdf',label:'MIT · A Guide to Learning System Dynamics (PDF)'},
 {books:['Stafford Beer · Brain of the Firm','W. Ross Ashby · An Introduction to Cybernetics, chapter 11','Russell Ackoff · Creating the Corporate Future'],task:'Collect three decisions that contradict a stated goal. Ask which exceptions teams can handle locally and which require escalation.',link:'https://ashby.info/Ashby-Introduction-to-Cybernetics.pdf#page=110',label:'Ashby · Requisite variety (PDF)',quote:'variety can destroy variety.',by:'W. Ross Ashby · An Introduction to Cybernetics, chapter 11'},
 {books:['Peter Checkland · Systems Thinking, Systems Practice','David Peter Stroh · Systems Thinking for Social Change','M. Mitchell Waldrop · Complexity','Dave Snowden and collaborators · Cynefin: Weaving Sense-Making into the Fabric of Our World'],task:'Draw the situation from the perspectives of support and a customer. Design one reversible probe where their accounts disagree.',link:'https://www.open.edu/openlearn/science-maths-technology/engineering-technology/rich-pictures',label:'OpenLearn · Drawing rich pictures'},
 {books:['Frederick Brooks · The Mythical Man-Month','Nicole Forsgren, Jez Humble and Gene Kim · Accelerate','Susanne Kaiser · Architecture for Flow','Jez Humble and David Farley · Continuous Delivery'],task:'Write a decision record with an owner, a measurable outcome, a review date and a condition for reversing the intervention.',link:'https://donellameadows.org/archives/leverage-points-places-to-intervene-in-a-system/',label:'Meadows · Choosing an intervention'}
]
import {advanced} from './advanced.ts'
modules.push('Systems archetypes','Quantitative reasoning','Cross-module case studies')
for(const [i,l] of advanced.entries())lessons.push({id:i+14,slug:l.slug,title:l.title,concept:l.concept,module:7+Math.floor(i/7),href:'/'+l.slug+'/',key:'systems-lab:'+l.slug+':v1'})
resources.push(
 {books:['Peter Senge · The Fifth Discipline, Appendix 2','Daniel H. Kim · Systems Archetypes I'],task:'Draw the symptom, intervention and delayed consequence. Identify a competing explanation.',link:resources[2].link,label:'Systems Archetype Basics · Workbook'},
 {books:['John D. C. Little · A Proof for the Queuing Formula L = λW (1961)','Jeffrey Dean and Luiz André Barroso · The Tail at Scale (2013)','John Sterman · Business Dynamics (2000)'],task:'Check units, boundary conditions and sensitivity before trusting a numerical result.',link:'https://doi.org/10.1287/opre.9.3.383',label:'Little · Operations Research 9(3), 383–387'},
 {books:['Melvin Conway · How Do Committees Invent? (1968)','Betsy Beyer et al. · Site Reliability Engineering (2016)','Martin Fowler · Monolith First (2015)'],task:'Take the opposite role in a design review. Which cost is missing from the proposal?',link:'https://doi.org/10.1145/2408776.2408794',label:'Dean & Barroso · The Tail at Scale'})
export const firstLesson=(module:number)=>module<7?lessons[tracks[module][0]]:lessons.find(l=>l.module===module)!
export const tracks=[
 [35,36,37,38,39,0],[40,41,42,43,44,2,3],[45,46,47,48,4,5,14,15,16,17,18,19,20],
 [49,50,7,1,6,21,22,23,24,25,26,27,51],[52,8,9,53,54,55],[56,57,58,10,11,59,60,61],[12,13,62,63,64,28,29,30,31,32,33,34]
]
export const coreLessonCount=65
export const extensionTracks=[[65,66,67],[68,69,70],[71,72,73],[74,75,76],[77,78,79,80],[81,82,83],[84,85,86]]
export const coreTracks=tracks.map(ids=>[...ids])
for(const [i,ids] of extensionTracks.entries())tracks[i].push(...ids)
export const order=tracks.flat()
export const coreOrder=coreTracks.flat()
export const nextLesson=(id:number)=>lessons[order[order.indexOf(id)+1]]
export const previousLesson=(id:number)=>lessons[order[order.indexOf(id)-1]]
export const topic=(id:number)=>tracks.findIndex(ids=>ids.includes(id))
for(const l of lessons)if(l.id>=35)l.module=topic(l.id)
