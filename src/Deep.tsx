import {topic,lessons} from './catalog'
import {investigations} from './deep-dives'
import {depth} from './depth'
import {notes} from './notes'
import {models} from './models'
const readings=[
 ['Why a sensible decision goes wrong','Senge · The Fifth Discipline, chapters 2, 9 and 12',
 'A team under pressure ships a patch before investigating the defect. To someone reviewing the incident a month later, the choice looks careless. At the time, the engineer knew the outage cost, had no trace data and could not reach the service owner. Bounded rationality means people choose within limits of information, attention and time.',
 'In a retrospective, a manager asks who approved the patch. The room goes quiet. A defensive routine has protected people from embarrassment while blocking the evidence that would improve the next decision. Dialogue begins by making an assumption available for inspection. Put the timeline beside the information each participant actually had.',
 'Senge describes learning disabilities such as identifying exclusively with one’s position. A team can defend its uptime while customers remain unable to pay. Creative tension comes from holding a concrete vision of reliable checkout alongside an accurate account of today’s failures. Lowering the target relieves the discomfort and removes the reason to learn.'],
 ['What can a service boundary hide?','Weinberg · An Introduction to General Systems Thinking, chapter 3 · Bertalanffy · General System Theory',
 'Imagine a broker and a build farm. Both accept jobs and have finite workers. A correspondence preserving arrivals, departures and queue size lets us reuse a model. Isomorphism is stronger than resemblance. A retry in one system and permanent rejection in the other break that correspondence unless both are explicitly represented.',
 'Black-box reasoning deliberately ignores internals. Increase offered traffic and watch latency, rejection and completion rates. Stable queue depth can indicate dynamic equilibrium, where inflow equals outflow while individual jobs continually change. The same trace can also hide rejected work if the observer sees only admitted requests.',
 'Simplification earns its keep when you state what the model excludes. Configuration drift offers a useful analogy for entropy, but it has no automatic thermodynamic interpretation. Count divergent settings and measure the work required to reconcile them. That gives the team an observable variable.'],
 ['When a control becomes the goal','Gall · The Systems Bible, third edition · Meadows · Thinking in Systems, chapter 5',
 'After a failed release, a team adds a signed checklist. A second incident adds a review board. The system grows by retaining controls long after their original failure modes have changed. The new delay encourages teams to batch work, increasing the impact of the next failure.',
 'This is a system trap. The board sees larger incidents and asks for stronger review. Teams see longer queues and increase batch size again. Both responses make sense locally. Inversion becomes visible when an urgent repair waits for the very control intended to keep customers safe.',
 'Separate failure prevention from evidence production. Compare two similar services, one using small reversible releases with automated checks and another using the board. Track customer impact and time to recover alongside approval counts. Check for changes in traffic and deployment risk before assigning causality.'],
 ['Why two models can fit the same history','Forrester · Industrial Dynamics · Meadows · Thinking in Systems, chapter 1',
 'A backlog of 50 changes can stay flat with five arrivals and five departures a day, or with fifty of each. A graph of queue size alone cannot identify throughput. Behaviour reproduction asks whether a proposed mechanism generates the observed pattern over time. Several mechanisms may pass that test.',
 'Measure flows separately and reserve a later period for validation. A model fitted to normal weeks should make a prediction for the week a reviewer is absent. Record its expected peak and recovery time before inspecting those observations. Repeated errors after releases may reveal a missing rework loop.',
 'Sensitivity analysis changes an assumption while holding others fixed. Near saturation, one extra slot can matter for every remaining day. With idle capacity it may have no effect. Resilience includes the ability to recover from disturbance, so compare recovery time as well as average output.'],
 ['Who gets to choose the goal?','Ackoff · Creating the Corporate Future · Meadows · Thinking in Systems, chapter 6',
 'A purposeful organization can reconsider its ends as well as its methods. Finance can pursue predictable spending, engineering can pursue autonomy and operations can pursue recovery. Their decisions interact. A cost cap can remove standby capacity just as a new deployment policy increases demand for it.',
 'Ackoff calls an interdependent set of problems a mess. Solving each budget request separately can preserve the conditions that generated all of them. Interactive planning involves affected groups in describing a desirable future, then working backward to the capabilities and decisions it requires.',
 'A paradigm shift changes what counts as success. If management treats spare capacity as waste, every quiet hour invites another commitment. If it treats recovery as part of the service, some slack becomes intentional. Test the shift by observing what happens to reserved capacity in the next planning cycle.'],
 ['Why a temporary workaround keeps coming back','Waldrop · Complexity · Checkland · Systems Thinking, Systems Practice · Stroh · Systems Thinking for Social Change',
 'When an unofficial release channel repeatedly returns after a ban, treat it as a possible attractor. The incentives keep drawing behaviour back toward a familiar pattern. Teams adapt their practices to the tool and the platform team adapts its tool to those practices. This reciprocal adjustment is coevolution.',
 'Adoption can be nonlinear. A shared convention may become valuable only once enough neighbouring teams use it. A sudden change suggests a threshold. Calling it a phase transition requires stronger evidence of a qualitative change in collective behaviour than a single jump in usage.',
 'Use Checkland’s rich picture to show actors, tensions, informal routes and who bears risk. Express the situation, develop competing root definitions with CATWOE, build conceptual activity models and compare them with practice. Seek changes that are both desirable and culturally feasible. Act, observe and redraw the picture. The cycle can revisit any earlier step.',
 'Stroh adds a practical sequence. Build readiness with those affected. Face current reality together, including the benefits of the workaround. Choose explicitly which benefits to preserve or relinquish. Bridge the gap through experiments, shared measures and opportunities to correct course.'],
 ['How to distinguish improvement from displacement','Ackoff · Idealized Design · Stroh · Systems Thinking for Social Change',
 'A platform team celebrates a fall in support tickets. Product teams have started keeping their own scripts because the request queue was too slow. The boundary around the support desk makes the intervention look successful. Extend it to include maintenance across teams and the conclusion may reverse.',
 'Use two earlier ideas together. Treat unresolved maintenance as a stock, then use an observer’s perspective to ask whose work is recorded. A sample of repository changes and interviews with on-call engineers can reveal work missing from the ticket system.',
 'Before expanding the platform, agree on a reversal condition. If tickets fall while time spent maintaining local scripts rises, pause expansion and inspect the missing capability. A useful intervention specifies who can stop it and when evidence will be reviewed.']
]
export default function Deep({id}:{id:number}){
 const m=topic(id),[title,source,...body]=readings[m]
 const n=notes[id],l=lessons[id],d=depth[id-35],investigation=investigations[id]??[d[6]+' '+d[19],d[17]+'. '+d[7]]
 return <><details className="deep"><summary>Optional deep dive · {l.concept}</summary>
 <p>{investigation[0]}</p><h3>Investigate independently</h3><p>{investigation[1]}</p>
 <p><strong>Model boundary:</strong> {id===0?'The pipeline model treats stage capacities as fixed over each day.':id===1?'The debt model assumes that rework consumes sprint capacity before feature work and cleanup.':models[l.slug].formula}</p>
 <p><strong>Transfer:</strong> {n.decision}</p>
 <p><small>Optional theory · no effect on completion or assessment</small></p></details>
 <details className="deep"><summary>Optional module reading · {title}</summary>
 <small>Module reading · {source}</small>
 {body.map(p=><p key={p}>{p}</p>)}
 {m===3&&<blockquote>“A stock, then, is the present memory of the history of changing flows within the system.”<cite>Donella Meadows · Thinking in Systems, chapter 1</cite></blockquote>}
 {m===3?<a className="lessonLink" href="/dynamics/">Run the queue experiment →</a>:m>=4?<a className="lessonLink" href="/transformation/">Try the transformation kata →</a>:null}</details></>
}
