type Dial=[string,number,number]
type Row=[string,string,string,string,string,string,string,string,Dial,Dial,string[],(a:number,b:number)=>number[],string,string,string,string,string,string,string,string]
export const depth:Row[]=[]
function add(...row:Row){depth.push(row)}
const ack='Russell Ackoff · Systems Thinking in Action',senge='Peter Senge · The Fifth Discipline',bert='Ludwig von Bertalanffy · General System Theory (1968)',beer='Stafford Beer · Brain of the Firm',mead='Donella Meadows · Thinking in Systems',wald='M. Mitchell Waldrop · Complexity (1992)',mont='Diana Montalion · Learning Systems Thinking (2024), chapters 10–12'
const min=Math.min,g=(a:number,b:number)=>Math.max(0,a-b),serial=(a:number,b:number)=>[a*b,a,b],queue=(a:number,b:number)=>[min(a,b),g(a,b),g(b,a)]
add('sociotechnical','Who really ships a change?','Sociotechnical systems','system',mont,
'A deployment bot finishes in seconds. A release still needs an operator with production access.',
'A sociotechnical system produces outcomes through interactions among people, rules and technology. Systems thinking starts with an outcome and traces the relationships that produce it over time. A faster pipeline changes only one relationship.',
'Trace commit to customer. Treat privileges and staffing as design choices alongside automation.',
['Builds',16,40],['Approval slots',10,40],['Changes shipped','Waiting builds','Unused approvals'],queue,'Each build needs one approval. The smaller daily capacity sets delivery. Unused slots expire.',
'Builds wait for approval. Which trial targets the constraint?','Delegate low-risk approvals','Double build agents','Only the approval step is saturated.','Measure approval wait separately','Approval capacity|Authorized changes|Deliveries|++','Extra approvals help until the build supply runs out.')
add('mental-models','One dashboard, two stories','Mental models','local',senge,
'Engineering celebrates closures. Support tracks customers who return with the same problem.',
'A mental model is an assumption about how the world works that guides attention and action. If closure means resolution in your model, a faster bot looks successful. If resolution means restored access, the same data is incomplete.',
'Pair every productivity claim with a result that could disprove it. Verify the customer task after closure.',
['Tickets closed',80,100],['Reopened (%)',25,100],['Durable closures','Reopened','Initially open'],(a,b)=>[a*(100-b)/100,a*b/100,100-a],'Of 100 tickets, a fraction of closures reopen. Assume every remaining closure is durable. Fractional counts are expectations.',
'Which observation contradicts the claim that closure always resolves the problem?','The same task fails after closure','The ticket count falls','A failed task is direct counterevidence.','Compare verified access with closure counts','Closure pressure|Premature closures|Reopened tickets|++','This chain assumes staff respond to pressure by closing unresolved tickets.')
add('iceberg','Below the incident report','Iceberg model','loop',senge+' · systems thinking as a discipline',
'A checkout outage looks isolated until the team plots incidents by release date.',
'The iceberg moves from events to patterns, structures and beliefs. An outage is an event. Friday recurrences form a pattern. A weekly release gate creates the batch. The belief that larger batches are safer sustains the rule. Each deeper claim needs evidence.',
'Inspect release history before blaming the last engineer. Compare similarly sized changes under different rules.',
['Weekly batches',4,12],['Incidents per 100 batches',10,50],['Expected incidents','Batches','Expected clean batches'],(a,b)=>[a*b/10,10*a,10*a-a*b/10],'Over ten weeks multiply batches by incident probability. Per-batch risk stays constant.',
'Which observation describes structure?','The board permits releases only on Friday','Checkout failed on three Fridays','The board rule generates the recurring exposure.','Check whether managers equate batching with safety','Batch frequency|Exposure opportunities|Expected incidents|++','More trials increase expected incident count if per-batch risk stays fixed.')
add('synthesis','From fast APIs to completed orders','Analysis and synthesis','boundary',ack,
'The inventory API meets its target but shoppers abandon checkout.',
'Analysis separates parts to explain their operation. Synthesis explains what a part contributes to a larger whole. A benchmark answers a component question. Synthesis examines why inventory is consulted before purchase and whether a reservation could serve the same purpose.',
'Ackoff describes interacting problems as a mess. Compare component measures with the complete journey before optimizing a single span.',
['API time (ms)',80,200],['Handoff time (ms)',120,300],['Journey time (ms)','API time (ms)','Handoff time (ms)'],(a,b)=>[a+b,a,b],'Two serial stages contribute their full durations. There is no overlap or retry.',
'Which question uses synthesis?','What job does inventory perform for checkout?','Which method allocates the most memory?','Synthesis places the component in the containing system.','Trace checkout completion across owners','Handoff time|Journey time|Deadline misses|++','The second link assumes journeys near a fixed deadline.')
add('learning-organization','Can the second team recover?','Learning organizations','delay',mont+' · '+senge,
'The only engineer who understands recovery is away. Another squad inherits the pager.',
'A learning organization builds the ability to question assumptions and act on shared knowledge. Senge connects personal mastery, mental models, shared vision, team learning and systems thinking. Runbooks store knowledge. Paired drills move it between people.',
'Apply Montalion’s emphasis on knowledge flow. Make decisions discoverable and test transfer with an independent recovery drill.',
['Engineers trained',12,20],['Independent pass rate (%)',75,100],['Expected responders','Expected retraining','Untrained'],(a,b)=>[a*b/100,a*(100-b)/100,20-a],'Twenty engineers are eligible. Expected independent responders equal trained engineers times drill pass rate.',
'Which signal demonstrates transfer?','A second squad restores a clean environment unaided','Runbook page views double','Successful independent action tests usable knowledge.','Capture discrepancies between drills and the runbook','Paired drills|Independent responders|Expert dependence|+−','Repeated practice can spread recovery skills beyond one expert.')
add('open-systems','The queue outside the boundary','Open and closed systems','boundary',bert,
'A team forecasts its queue during a freeze. Partners keep submitting requests.',
'An open system exchanges resources or information with its environment. A closed approximation suppresses selected exchanges. Closing intake in a model changes its behavior while the partner queue outside the boundary may still grow.',
'Specify which exchanges the model excludes and for how long. Reconcile partner and internal demand.',
['External arrivals',8,30],['Service slots',12,30],['Queue tomorrow','Served','Unused slots'],(a,b)=>[g(20+a,b),min(20+a,b),g(b,20+a)],'Twenty requests start inside. External requests arrive before service. No requests disappear.',
'Which change opens the modeled boundary?','Count incoming partner requests','Rename the backlog column','Partner arrivals cross the selected boundary.','Count deferred partner requests','External arrivals|Admitted work|Queue size|++','When service is fixed, extra work can remain inside.')
add('equifinality','Two routes to the same target','Equifinality','system',bert+', p. 75',
'Two deployments begin with different numbers of ready workers.',
'Equifinality means different initial conditions or paths can lead to the same final state. In certain open systems, ongoing regulation makes the long-run state independent of the starting value. Here both architectures adjust toward twenty workers.',
'Compare trajectories before declaring designs equivalent. Measure time below target as well as final capacity.',
['Initial workers',6,40],['Rounds',5,20],['Workers now','Remaining gap','Workers adjusted'],(a,b)=>[a+Math.sign(20-a)*min(Math.abs(20-a),b),g(Math.abs(20-a),b),min(Math.abs(20-a),b)],'Move one worker per round toward twenty, stopping at the target. Gap is absolute distance.',
'Two paths converge at twenty workers. What follows?','Their final capacity agrees','Their cumulative cost agrees','Different paths can incur very different adjustment costs.','Compare time spent below twenty','Worker count|Positive shortfall|Workers added|−+','Below target, a larger worker count reduces the need for additions.')
add('hierarchies','A failure inside a cell','Nested systems','boundary',bert,
'A retailer partitions checkout into cells. A shared control plane still spans the fleet.',
'A nested system contains parts that are themselves systems at a smaller scale. A cell regulates workers while the fleet routes demand across cells. Local isolation limits some failures. Shared identity can cross every cell boundary.',
'Map dependencies at worker, cell and fleet levels. Test correlated outages separately.',
['Cells',8,20],['Failed cells',2,20],['Customers affected','Customers served','Healthy cells'],(a,b)=>[100*min(a,b),100*g(a,b),g(a,b)],'Each cell serves 100 distinct customers. Failed cells cannot exceed installed cells. No failover.',
'Which fault bypasses cell isolation?','Fleet-wide identity loss','A local crash with a healthy replica','All cells require the same identity service.','Map dependencies shared by every cell','Cells lost|Users affected|Support demand|++','This assumes affected customers can contact support.')
add('decomposition','Cutting along the wrong seam','Decomposition and recomposition','coupling',ack,
'A tax rule spans services. Each deployment needs a separate compatibility check.',
'Decomposition divides responsibilities. Recomposition tests whether interfaces still deliver the whole behavior. A technical split by database, API and UI can scatter one policy. Grouping by business invariant can reduce co-change while increasing local complexity.',
'Test an invariant at the system boundary after verifying each part. A lower service count alone proves little.',
['Owners',5,12],['Checks per handoff',3,10],['Cross-owner checks','Handoffs','Owners involved'],(a,b)=>[g(a,1)*b,g(a,1),a],'Owners form a chain. Every adjacent pair needs the chosen checks. No owners means no work.',
'Which test checks recomposition?','Order and invoice totals agree after all handoffs','Each service starts independently','The end-to-end invariant spans the parts.','Replay the same rule change across designs','Owners in chain|Handoffs|Integration checks|++','Each new boundary adds checks under a fixed contract policy.')
add('observer','Whose clock starts first?','Observer perspective','ssm','Gerald Weinberg · An Introduction to General Systems Thinking (1975), chapter 3',
'Operations starts the incident clock at alert time. Customers start at the first failed request.',
'An observer selects which distinctions, events and relationships count as the system. Two correct reports can disagree because they describe different time intervals. Reconstruct the event sequence using one clock before attributing the difference to poor performance.',
'Publish the start and end events for each metric. Validate the boundary against customer reports.',
['Detection delay (min)',15,60],['Repair time (min)',20,60],['Customer outage (min)','Operator interval (min)','Unobserved minutes'],(a,b)=>[a+b,b,a],'Impact starts at the first failure. Repair begins at detection and ends when access returns.',
'Detection improves but repair duration is unchanged. Which measure improves?','Customer outage duration','Time from alert to repair','Earlier detection shortens the interval before the repair clock starts.','Align alert and request timestamps','Detection delay|Customer downtime|Lost sessions|++','With stable demand, additional downtime exposes more sessions.')
add('gall','Build the smallest working path','Gall’s law','probe','John Gall · The Systems Bible (3rd edition, 2002)','A big-bang migration defers integration until every subsystem is ready.',
'Gall’s law is a heuristic for growing complexity from a working simpler system. A small vertical slice exposes interface mistakes early. A mock-only skeleton can postpone exactly the failures the slice should reveal.',
'Pilot one real order through settlement before adding every payment route. Compare early integration overhead with late rework.',
['Unchecked interfaces',8,20],['Rework hours each',4,12],['Rework hours','Checks outstanding','Hours per defect'],serial,'Each unchecked interface hides one incompatibility in this stress case. Hours add across defects.',
'Which slice tests the risky boundary?','One real purchase through settlement','All screens backed by static data','Settlement exercises the integration that could fail.','Compare late defects per interface','Unchecked interfaces|Late discoveries|Rework|++','Delayed checks can hide expensive mistakes.')
add('accidental','The deployment nobody understands','Essential and accidental complexity','coupling','Frederick Brooks · No Silver Bullet (1987)','A statutory tax rule requires one decision. Six tools require the same value in different formats.',
'Essential complexity comes from the problem itself. Accidental complexity comes from the chosen representation or implementation. Removing a duplicate conversion preserves the tax obligation. Removing the obligation changes the problem.',
'Replay a change with one adapter removed and check every required outcome. Some controls encode real constraints.',
['Required rules',6,20],['Duplicate mappings',9,20],['Total steps','Avoidable steps','Required steps'],(a,b)=>[a+b,b,a],'Each rule and each duplicate mapping costs one step. All mappings here are redundant by assumption.',
'Which removal preserves the modeled business requirement?','A duplicate format conversion','A required tax calculation','The conversion changes representation only.','Run identical tax examples before and after','Redundant mappings|Manual steps|Change effort|++','More steps raise effort at fixed cost per step.')
add('dysfunction','When green dashboards hide work','Organizational dysfunction','posiwid',ack,'Teams hit response targets by transferring tickets between queues.',
'Dysfunction arises when locally rewarded behavior undermines a shared purpose. Each transfer meets a target and resets a timer. The customer clock continues. Treat the handoff, incentives and queue as interacting problems.',
'Track time to verified recovery across every queue and reward shared resolution.',
['Transfers',4,12],['Wait per transfer (h)',6,24],['Customer hours','Queue hours','Local hours'],(a,b)=>[2+a*b,a*b,2],'Resolution requires two hours of local work plus serial waits.',
'Which metric exposes the hidden delay?','Elapsed time from first contact to recovery','Latest queue response time','The full interval includes transfers.','Compare transfers before and after introducing the target','Transfer incentives|Transfers|Customer wait|++','Resetting clocks can reward moving work.')
add('resistance','When a control provokes a workaround','Policy resistance','loop',mead+' · system traps','A mandatory gate is slow. Teams route some releases through an unobserved exception path.',
'Policy resistance occurs when actors pursuing different goals respond in ways that undermine an intervention. A gate may reduce defects on the monitored route while increasing bypasses. The slider represents a possible response, not an estimated behavioral law.',
'Track exception volume and defect exposure together. Offer a fast compliant path.',
['Weekly changes',80,100],['Bypass share (%)',25,100],['Unreviewed changes','Reviewed changes','Total demand'],(a,b)=>[a*b/100,a*(100-b)/100,a],'Each change uses exactly one route. The gate reviews every compliant change. Counts are expected values.',
'Which pattern supports resistance?','Bypasses rise after the gate slows','Gate coverage stays high inside the gate','The second measure excludes the very behavior in question.','Trace releases outside the official pipeline','Gate friction|Bypasses|Unreviewed risk|++','This assumes bypasses skip a useful check.')
add('behavior','Reading the shape of a backlog','Behavior over time','stock',mead,'A director sees a backlog of 40 tickets. Last month it was ten.',
'A behavior-over-time graph records the history of a variable. Constant net inflow produces a ramp. Balanced flows produce a plateau. A falling curve that stops at zero reflects the stock boundary. Different mechanisms can produce similar shapes.',
'Plot arrivals, departures and queue size on aligned time axes before inferring a cause.',
['Arrivals per day',13,20],['Days',10,20],['Final tickets','Total arrivals','Completed tickets'],(a,b)=>[g(10+a*b,10*b),a*b,min(10+a*b,10*b)],'Start with ten tickets and finish up to ten each day after arrivals.',
'Which trajectory follows ten arrivals every day?','A plateau at ten tickets','Immediate clearance','Matching flows preserve the initial stock.','Compare the curve with actual daily departures','Daily arrivals|Net inflow|Final stock|++','Hold departures and the observation horizon fixed.')
add('construction','Build a model that can fail','Model construction','flow','Jay Forrester · Industrial Dynamics','A staffing forecast predicts negative unresolved tickets.',
'A simulation model is an explicit hypothesis about which stocks, rates and decisions produce observed behavior. Choose a boundary, units and time step. Specify the initial state, then update it with flows. Challenge extreme inputs before fitting history.',
'Compare a held-out week with the prediction. Investigate systematic residuals before using the model for staffing.',
['New tickets',8,30],['Service limit',16,40],['Remaining tickets','Actual departures','Idle slots'],(a,b)=>[g(12+a,b),min(12+a,b),g(b,12+a)],'Start with 12 tickets. Actual departures cannot exceed available tickets or capacity.',
'Which rule prevents a negative stock?','Cap departures at available work','Subtract every scheduled slot','Scheduled capacity can exceed demand.','Verify initial plus arrivals equals final plus departures','Service capacity|Actual departures|Remaining work|+−','Capacity ceases to help after the queue empties.')
add('leverage-points','Change the rule or add capacity?','Twelve leverage points','leverage','Donella Meadows · Leverage Points: Places to Intervene in a System (1999)','A board can add reviewers or remove an unnecessary approval rule.',
'A leverage point is a place where a change can alter system behavior. Meadows moves from parameters, buffers, structures, delays and feedback loops to information flows, rules, self-organization, goals, paradigms and the ability to transcend paradigms. Local evidence determines actual impact.',
'Compare an extra approval slot with a rule exempting safe changes. Check harm as well as queue length.',
['Mandatory approvals',18,30],['Review slots',12,30],['Waiting','Reviewed','Exempt changes'],(a,b)=>[g(a,b),min(a,b),30-a],'Thirty changes arrive. Only mandatory changes enter the queue. Safety effects are outside the model.',
'Which intervention changes a rule?','Exempt reversible low-risk changes','Buy one more review slot','Exemption changes who must enter the process.','Check reversals among exempt releases','Exemptions|Mandatory reviews|Waiting work|−+','A rule can change demand at its source.')
add('homeostasis','Holding latency inside a band','Homeostasis','regulation','W. Ross Ashby · An Introduction to Cybernetics','An admission controller sheds excess traffic to protect a database.',
'Homeostasis keeps essential variables within viable limits despite disturbances. A regulator needs a signal, a tolerable range and an action that can counter the disturbance. Stable database load can coexist with rejected customers.',
'Monitor admitted load and rejected demand together. Define a degraded service for excess traffic.',
['Incoming requests',90,120],['Maximum shed',20,60],['Admitted requests','Rejected requests','Above safe load'],(a,b)=>[a-min(g(a,60),b),min(g(a,60),b),g(a,60+b)],'Shed only demand above 60, limited by actuator capacity. Measure one interval.',
'What signals an exhausted actuator?','Admitted load remains above 60 at maximum shedding','Incoming demand falls below 60','The controller lacks sufficient corrective action.','Track rejected requests alongside database health','Excess load|Shedding|Admitted traffic|+−','Shedding reduces the controlled load until the actuator saturates.')
add('vsm','Five functions of a viable organization','Viable System Model','variety',beer,'Operations meets targets while nobody scans for upcoming regulatory changes.',
'Beer models viability through five interacting functions. System 1 operates. System 2 coordinates units. System 3 manages internal resources and control, supported by direct audit through 3*. System 4 explores the environment and future. System 5 maintains identity and policy and balances present and future.',
'Trace a regulatory signal from intelligence to policy to operational action. Counting functions only screens for omissions.',
['Functions staffed',4,5],['Reporting links tested',3,5],['Functions with working links','Missing functions','Staffed without links'],(a,b)=>[min(a,b),5-a,g(a,b)],'Each staffed function requires one distinct tested reporting link. Links go to staffed functions first. This checklist cannot prove viability.',
'Which function investigates a future regulation?','System 4, intelligence','System 2, coordination','System 4 scans the external environment.','Check how System 5 reconciles future and present needs','Missing links|Invisible signals|Blind decisions|++','Missing communication can render a staffed function ineffective.')
add('recursion','A platform inside a product group','Organizational recursion','hierarchies',beer,'Product groups own roadmaps but only headquarters can handle routine exceptions.',
'In the Viable System Model, viable operational units can contain smaller viable units with their own regulatory functions. Recursion repeats the capacity to operate, coordinate and adapt at multiple levels. It does not demand identical job titles.',
'Trace which level can sense, decide and act. Preserve a clear route for cross-unit risk.',
['Product groups',6,12],['Local cases per group',7,10],['Central cases','Local cases','All cases'],(a,b)=>[a*(10-b),a*b,10*a],'Each group receives ten independent cases. Unresolved local cases escalate once.',
'Which design illustrates recursion?','Each group can adapt its operations within shared policy','Every unit forwards every choice upward','Local units retain the ability to regulate themselves.','Test escalation for shared failures','Local capability|Escalations|Central load|−+','Local handling absorbs some disturbances.')
add('distributed-control','Who may reverse a deployment?','Distributed control','regulation',beer,'A shared board reviews routine rollbacks and irreversible schema changes together.',
'Distributed control places some decisions near local information while reserving shared constraints for wider coordination. Centralization can pool expertise but introduce waiting and lose context. The useful boundary depends on reversibility and the reach of mistakes.',
'Grant pre-authorized rollback within tested limits. Keep destructive cross-team actions under joint control.',
['Reversible cases',14,20],['Local capacity',8,20],['Central reviews','Local decisions','Shared-risk cases'],(a,b)=>[20-min(a,b),min(a,b),20-a],'Of twenty requests only reversible cases qualify for local handling. All others escalate.',
'Which case warrants wider coordination?','An irreversible shared schema change','A tested rollback confined to one cell','The schema change affects multiple owners.','Audit local rollback failures','Delegated capacity|Local handling|Board load|−+','Delegation reduces board demand while eligible work remains.')
add('adaptive','When clients learn to reroute','Complex adaptive systems','complexity',wald,'Every client chooses yesterday’s fastest region. Today that region is overloaded.',
'A complex adaptive system contains interacting agents that change behavior in response to experience. Local choices change the environment others observe. Following the same stale signal can synchronize clients and produce oscillation.',
'Compare randomized routing with a shared default. Measure both regions before the next adjustment.',
['Clients moving east',30,50],['Regional capacity',60,100],['East overflow','West traffic','East traffic'],(a,b)=>[g(50+a,b),50-a,50+a],'Start with fifty clients in each region. Only west-to-east moves occur this round.',
'Why might yesterday’s fastest route fail today?','Clients changed its load by choosing it','Historical latency guarantees future capacity','The observation influences the process being observed.','Compare rerouting times across clients','East traffic|East latency|East attractiveness|+−','Congestion can make a formerly attractive route less desirable.')
add('self-organization','A convention without a mandate','Self-organization','emergence',wald,'Teams adopt a tracing convention through peer demonstrations.',
'Self-organization produces coordinated patterns through local interactions without central direction. A visible advantage can encourage imitation. Contact structure limits who learns from whom. Adoption alone cannot distinguish imitation from a mandate.',
'Track contacts and adoption dates. Test a voluntary exchange between disconnected groups.',
['Initial adopters',3,20],['Unique contacts each',2,5],['Adopters after one round','New adopters','Remaining teams'],(a,b)=>[min(20,a+a*b),min(20-a,a*b),g(20,a+a*b)],'Twenty teams. Each adopter reaches distinct unconverted teams until none remain. Every contact converts in this upper-bound example.',
'What supports voluntary diffusion?','Adoption follows peer demonstrations without a mandate','All teams receive a mandatory deadline','A mandate provides a competing explanation.','Check for overlapping audiences','Adopters|Demonstrations|New adopters|++','The remaining population limits new adoption.')
add('cynefin','A runbook, a probe or a crisis?','Cynefin domains','probe','David Snowden and Mary Boone · A Leader’s Framework for Decision Making (2007)','A known certificate procedure and a novel change in user behavior need different responses.',
'Cynefin distinguishes contexts by how cause and effect can be understood. Clear work uses established practice. Complicated work calls for expert analysis. Complex situations invite bounded probes, observation and response. In chaos, act first to stabilize. In confusion, separate the situation into parts.',
'After containment, reconsider the domain. A crisis may become an expert diagnosis, then a repeatable procedure.',
['Parallel probes',3,8],['Users per probe',20,100],['Users exposed','Unexposed users','Active probes'],(a,b)=>[a*b,800-a*b,a],'Eight hundred users. Probes use disjoint groups. The exposure count cannot classify the domain.',
'An uncontrolled release is corrupting orders right now. Which response comes first?','Contain writes and reassess','Run a month-long preference experiment','Active damage calls for immediate stabilization.','Use bounded probes for uncertain adoption','Probe size|User exposure|Potential harm|++','Risk depends on consequence as well as exposure.')
add('catwoe','Who can stop the support bot?','CATWOE','ssm','Peter Checkland and John Poulter · Learning for Action (2006), Part 1','Support proposes a bot to restore payroll access. The compliance director can suspend it.',
'CATWOE checks a purposeful activity description, called a root definition. Customers experience consequences. Actors perform work. Transformation describes a change. Worldview explains why it matters. Owners can stop it. Environmental constraints limit action.',
'Agents restore payroll access for employees under identity rules. Verify the transformed user state. Sending a message alone cannot establish recovery.',
['Reset messages',80,100],['Verified access (%)',60,100],['Restored users','Still blocked','Unverified sends'],(a,b)=>[a*b/100,100-a*b/100,a*(100-b)/100],'One hundred blocked users. Each message reaches a different person. Only verified access counts as restored.',
'Who is the owner here?','The director with stop authority','The agent who sends the link','The owner can terminate the activity. The agent is an actor.','Verify the user can retrieve payroll','Successful resets|Restored access|Blocked users|+−','A reset only contributes if access actually returns.')
add('systemic-change','Why the transformation stalls','Systemic transformation','leverage','David Peter Stroh · Systems Thinking for Social Change (2015)','A platform team funds self-service while product managers still reward manual exceptions.',
'Systemic change alters relationships and incentives that reproduce persistent results. Stroh’s process builds readiness, develops shared understanding of contributions to current reality, makes an explicit choice and closes the gap through action and learning.',
'Pilot a shared outcome and remove one incentive for exceptions. Compare durable adoption with initial rollout.',
['Teams enrolled',16,20],['Teams reverting',6,20],['Teams still using platform','Actual reversions','Never enrolled'],(a,b)=>[g(a,b),min(a,b),20-a],'Twenty teams are eligible. Only enrolled teams can revert.',
'Which action addresses shared responsibility?','Map how both groups reward exceptions','Publish enrollment numbers more frequently','Mapping joint incentives exposes a mechanism both sides can change.','Follow teams after onboarding','Exception rewards|Reversions|Sustained adoption|+−','A competing reward can undo an initial migration.')
add('lock-in','The choice that became expensive','Path dependence','reinforcing',wald,'A convenient SDK becomes embedded in every service. Replacing it gets harder each quarter.',
'Path dependence means earlier choices reshape the options and costs available later. A growing installed base attracts tutorials and expertise, making the incumbent attractive for the next project. Past spend is sunk. Future conversion effort still matters.',
'Test a boundary adapter on one workload and measure the remaining cost of exit.',
['Dependent services',12,40],['Hours per conversion',8,20],['Conversion hours','Services requiring migration','Hours after one conversion'],(a,b)=>[a*b,a,g(a,1)*b],'Each service needs one independent conversion. No parallelism discount or shared work.',
'Which cost belongs in today’s exit decision?','Future conversion labor','Last year’s unrecoverable license fee','Past spend cannot be recovered by either choice.','Measure residual dependency after an adapter pilot','Installed base|Available examples|New adoption|++','Feedback can favor the incumbent even when alternatives improve.')
add('architecture-choice','One deployable or independent services?','Architecture trade-offs','coupling','Martin Fowler · Monolith First (2015)','A team must choose between a modular monolith and independent deployments.',
'A deployment boundary trades independent release opportunities against integration and operating costs. A module can encapsulate an invariant inside one process. A service adds network and release boundaries. Both designs may satisfy the same user outcome.',
'Replay actual cross-module changes. Price independent release benefits and operational overhead over the same period.',
['Cross-service handoffs',4,12],['Hours per handoff',3,12],['Service hours','Monolith hours','Service overhead'],(a,b)=>[8+a*b,20,a*b],'One modular release costs twenty hours. Services cost eight hours plus coordination. Both deliver the same change.',
'When handoffs cost more than twelve hours in total, which design costs less here?','Modular monolith','Independent services','Service effort exceeds the fixed twenty hours.','Include recovery burden in a real comparison','Shared changes|Handoffs|Coordination effort|++','Independent deployment helps when work can actually proceed independently.')
add('redesign','Design the organization again','Idealized design','conway','Russell Ackoff, Jason Magidson and Herbert Addison · Idealized Design (2006), chapter 1','Three functional teams pass one customer change across multiple approval queues.',
'Idealized design starts with a replacement you would choose today if the existing arrangement disappeared. The replacement must be technically feasible, viable in its environment and capable of learning. Work backward from a team that can deliver one outcome independently.',
'Pilot one value stream. Compare handoff wait and missed controls before expanding the redesign.',
['Avoidable handoffs',4,10],['Hours waiting each',6,20],['Total wait (h)','Avoidable wait (h)','Mandatory wait (h)'],(a,b)=>[4+a*b,a*b,4],'One independent review always costs four hours. All other waits occur serially.',
'Which redesign respects the stated constraint?','Give one team end-to-end ownership with independent review','Let the author approve every regulated change','Ownership can move while separation of duties remains.','Compare control failures after the pilot','Avoidable handoffs|Queue visits|End-to-end delay|++','A mandatory review imposes a floor on modeled waiting.')
add('ai-intervention','AI adoption beyond code volume','Systemic intervention','local',mont+' · '+ack,'An assistant generates more changes. Reviewers must reconstruct decisions they did not make.',
'A systemic intervention changes a mechanism and observes effects across the whole delivery system. The tool changes production speed and the distribution of understanding. A plausible productivity gain can evaporate in review or rework.',
'Pair assisted changes with decision records. Pause expansion if verified throughput falls.',
['Changes proposed',30,60],['Review hours each',3,10],['Verified changes','Waiting changes','Review hours used'],(a,b)=>{const n=b?min(a,Math.floor(60/b)):a;return [n,a-n,n*b]},'Reviewers have sixty hours. Each change needs a full review. Zero hours represents an idealized cost-free check.',
'More PRs arrive but verified deliveries stay flat. What should guide expansion?','Completed changes and downstream rework','Generated lines alone','One stage can grow while the bottleneck stays fixed.','Test whether another engineer can maintain the change','Review effort per PR|Available review slots|Verified delivery|−+','Larger review costs limit throughput once demand fills the available hours.')

// Extension labs: append-only IDs preserve prior lesson records.
add('metric-validity','Measure the outcome, not the proxy','Measurement validity','local','Agile Manifesto · Principles (2001)',
'A team processes 100 requests but only some restore customer access.',
'A proxy is useful only while it reliably tracks the outcome of interest. A high closure rate may conceal unresolved requests.',
'Sample closures independently and compare verified outcomes with the reported total.',
['Closed requests',80,100],['Verified share (%)',70,100],['Verified outcomes','Unverified closures','Remaining open'],(a,b)=>[a*b/100,a*(100-b)/100,100-a],'Start with 100 requests. Verified outcomes are a fraction of closures.',
'Which evidence validates the proxy?','Customers independently confirm restored access','More tickets are marked closed','Independent verification tests the relationship between proxy and outcome.','Track verification by request type','Verification share|Verified outcomes|Confidence in proxy|++','Confidence should increase only if the sample is representative.')
add('double-loop','Change the target, not only the action','Double-loop learning','loop','Chris Argyris · Double Loop Learning in Organizations (1977)',
'The same alerts recur as a team pursues a fixed weekly closure quota.',
'Single-loop learning adjusts actions against a target; double-loop learning examines the assumptions and objectives that generated the target.',
'Review whether the quota rewards durable resolutions. Agree on a customer-facing target before changing incentives.',
['Closures',80,100],['Repeat share (%)',25,100],['Durable closures','Repeat closures','Unclosed requests'],(a,b)=>[a*(100-b)/100,a*b/100,100-a],'Of 100 requests, a fixed fraction of closures recur.',
'Which decision questions the governing assumption?','Replace closure quotas with verified resolution','Close more requests per hour','The first changes the definition of success.','Audit repeated requests against quota changes','Repeat share|Repeat closures|Hidden demand|++','Repeated closures can conceal unresolved requests.')
add('causal-confounding','Two metrics move together','Confounding variables','system','Judea Pearl · Causality (2000)',
'Teams with automated deployments report lower downtime, but their traffic differs.',
'A confounder influences exposure and outcome; a correlation can therefore persist without the proposed causal relationship.',
'Compare similarly loaded services or design a reversible intervention with a matched comparison.',
['High-load share (%)',40,100],['High-load failures (%)',10,30],['Combined failures (%)','High-load failures per 100','Low-load failures per 100'],(a,b)=>[(a*b+(100-a)*2)/100,a*b/100,(100-a)*.02],'Low-load failure rate is 2%. Aggregate rate weights both groups.',
'What tests the proposed automation effect?','Compare rates within the same load band','Compare unadjusted fleet averages','Stratification addresses the specified load confounder.','Compare baseline traffic and reliability by group','High-load share|High-load exposure|Aggregate failure rate|++','The final sign assumes high-load failures exceed low-load failures.')
add('shared-dependency','Two backups, one shared dependency','Common-cause failure','boundary','Google · Site Reliability Engineering, chapter 3 (2016)',
'Two replicas depend on the same identity provider.',
'Independent redundancy protects against independent faults. A shared dependency creates a failure mode that can defeat both replicas.',
'Test loss of the shared dependency separately from replica failure.',
['Replica failure (%)',10,50],['Shared outage (%)',5,50],['Total outage (%)','Independent joint outage (%)','Shared outage (%)'],(a,b)=>[b+(100-b)*(a/100)**2,100*(a/100)**2,b],'When shared identity is healthy, replicas fail independently. Shared failure defeats both.',
'What removes the shared cause?','Provide independently recoverable identity paths','Add a third replica with the same identity dependency','Replica redundancy cannot cure identity loss.','Inject a shared identity outage','Shared outage probability|Joint unavailability|Customer outage|++','Both replicas depend on the same provider.')
add('interface-contracts','One contract or many translations','Interface coupling','coupling','Melvin Conway · How Do Committees Invent? (1968)',
'Customers change a field that every consumer maps separately.',
'Contract coupling is the coordination required when an interface change affects another component’s assumptions. Version compatibility can decouple deployment dates.',
'Replay old and new consumers against the contract before retiring a version.',
['Consumers',8,20],['Incompatible share (%)',50,100],['Expected coordinated upgrades','Compatible consumers','Total consumers'],(a,b)=>[a*b/100,a*(100-b)/100,a],'Each incompatible consumer needs a coordinated upgrade; all others can remain unchanged.',
'What demonstrates independent deployment?','Old consumers pass against the new provider','All teams deploy together','A simultaneous release cannot establish backward compatibility.','Run compatibility checks against deployed versions','Incompatible share|Coordinated upgrades|Release coordination|++','More incompatible consumers require more upgrade coordination.')
add('modular-cohesion','A rule scattered over many modules','Change cohesion','coupling','David Parnas · On the Criteria To Be Used in Decomposing Systems into Modules (1972)',
'A pricing policy is copied into every client.',
'Information hiding keeps a design decision behind a stable interface. Change cohesion improves when one policy can evolve without editing unrelated modules.',
'Trace actual policy changes and count modules touched and compatibility checks.',
['Policy copies',8,20],['Hours per update',3,10],['Update hours','Duplicate hours','Single-copy hours'],(a,b)=>[a*b,g(a,1)*b,min(a,1)*b],'Every copy costs the same effort to update. This excludes migration and shared-runtime cost.',
'Which refactoring targets the duplication?','Encapsulate the changing policy behind one contract','Create another copy in a new service','One implementation boundary limits propagation.','Measure change spread before and after','Policy copies|Updates per change|Maintenance effort|++','Fixed update cost makes effort proportional to copy count.')
add('debt-quadrant','A shortcut with a repayment plan','Technical debt decisions','reinforcing','Martin Fowler · Technical Debt Quadrant (2009)',
'A team saves time today by postponing a difficult refactoring.',
'Deliberate debt can be prudent when short-term benefit exceeds expected future cost and repayment remains feasible. Inadvertent debt may be discovered only after learning.',
'Record saved effort, repayment cost, expected future touches and a review trigger.',
['Hours saved now',20,50],['Future rework hours',30,100],['Additional hours lost','Hours saved','Future hours spent'],(a,b)=>[g(b,a),a,b],'Additional hours lost are future rework minus saved effort, floored at zero. Compare saved and future hours for a net saving.',
'What justifies a deliberate shortcut?','A credible benefit and explicit repayment trigger','The shortcut is never documented','The decision must remain inspectable as assumptions change.','Compare realized rework with forecast','Future rework|Lifetime cost|Debt pressure|++','The model treats opportunity costs as hours only.')
add('goodhart','A target that changes the game','Metric gaming','posiwid','Donella Meadows · Leverage Points (1999), rules and goals',
'Engineers are rewarded for completed stories, so they split existing stories into smaller tickets.',
'When a measure becomes a target, actors may optimize the counting rule rather than the underlying objective.',
'Compare story counts with completed customer capabilities and sampled quality.',
['Capabilities delivered',12,40],['Tickets per capability',5,10],['Reported tickets','Capabilities','Extra ticket count'],(a,b)=>[a*b,a,a*Math.max(0,b-1)],'Each capability is counted as the selected number of tickets. No additional capabilities result from splitting.',
'Which observation suggests gaming?','Ticket volume rises while capabilities stay flat','Customers receive more useful functionality','The measured proxy changes without the intended outcome.','Audit comparable capability slices','Ticket splitting|Reported tickets|Apparent productivity|++','A ticket-count target rewards the apparent improvement.')
add('sunk-cost','Should the migration continue?','Sunk cost and escalation','local','Barry Staw · Knee-deep in the big muddy (1976)',
'A migration has spent months without reducing operational burden.',
'Irrecoverable expenditure should not decide between future alternatives. Escalation of commitment can make teams protect earlier decisions rather than reassess evidence.',
'Review remaining costs and benefits against a credible alternative, with a pre-agreed stop criterion.',
['Remaining migration hours',60,100],['Alternative hours',35,100],['Migration excess hours','Migration hours','Alternative hours'],(a,b)=>[g(a,b),a,b],'Compare only future effort. Previously spent effort cannot be recovered.',
'Which cost belongs in the comparison?','Remaining work on each option','Hours already spent regardless of the choice','Sunk expenditure is identical across future choices.','Have an independent group reassess the options','Remaining migration effort|Future cost difference|Case for switching|++','The last sign assumes benefits and risks are otherwise equal.')
add('queue-variability','Same throughput, different burst','Arrival variability','stock','John Kingman · The Single Server Queue in Heavy Traffic (1961)',
'Forty changes arrive on Friday instead of evenly through the week.',
'Variability affects waiting even with similar average demand; spare capacity and smoothing absorb bursts.',
'Compare peak queue and delay over a common interval rather than only daily averages.',
['Burst arrivals',40,80],['Daily capacity',20,80],['End-of-day backlog','Completed','Unused slots'],(a,b)=>[g(a,b),min(a,b),g(b,a)],'All arrivals occur before one day of service; start empty.',
'Which trial isolates arrival variability?','Hold weekly arrivals fixed and smooth release times','Double total weekly arrivals','Equal totals separate the schedule from volume.','Plot arrival timestamps and queue peaks','Burst arrivals|Peak demand|Waiting work|++','Capacity stays fixed within the period.')
add('wip-threshold','When admission control helps','Admission control','wip','John Little · A Proof for the Queuing Formula L = λW (1961)',
'A team caps active changes, but customers still submit work.',
'Admission control limits work inside a boundary; total wait only improves if completion, cancellation or demand changes.',
'Track the external queue and verified completions as well as internal WIP.',
['Requests',40,80],['Admission limit',20,80],['Outside waiting','Admitted','Completed'],(a,b)=>[g(a,b),min(a,b),min(15,min(a,b))],'Start empty. Admit at most the limit; complete at most 15 admitted requests.',
'Where does excess demand go?','To a queue outside the boundary','It vanishes when intake closes','Admission moves work but does not remove requests.','Reconcile arrivals with completed and outstanding items','Admission limit|Admitted work|External queue|+−','At fixed demand, more admissions decrease external waiting.')
add('feedback-noise','A controller chasing noise','Measurement noise','delay','W. Ross Ashby · An Introduction to Cybernetics (1956)',
'A scaling controller responds to noisy utilization estimates.',
'Noise is variation in an observation that does not represent the quantity to regulate. A stronger correction may amplify that variation.',
'Separate measurement noise from load changes; test sensitivity to adjustment gain.',
['Measurement error (units)',10,40],['Correction gain (%)',80,100],['Spurious correction','Measurement error','Uncorrected error'],(a,b)=>[a*b/100,a,a*(100-b)/100],'A proportional controller responds to an error entirely caused by noise.',
'Which evidence distinguishes noise from a genuine load shift?','Compare independent measurements over time','Increase gain immediately','Independent observations test whether the signal is reliable.','Replay the same noisy trace using two gains','Correction gain|Spurious correction|Capacity variation|++','This assumes the observation error is fixed.')
add('error-budget','Spend an error budget deliberately','Error budgets','regulation','Google · The Site Reliability Workbook, Error Budget Policy (2018)',
'A team must decide whether to pause feature releases after availability falls.',
'An error budget translates a service objective into allowable failures over a defined period. It supports balancing delivery and reliability.',
'Set an objective with stakeholders and agree what happens when the budget is exhausted.',
['Requests (thousands)',100,200],['Failures',120,400],['Budget remaining','Allowed failures','Observed failures'],(a,b)=>[g(a,b),a,b],'With a 99.9% objective, one failure per thousand requests is allowed; remaining budget is floored at zero; compare observed with allowed to identify overspend.',
'What warrants a policy review?','A sustained exhausted budget with real user impact','Any single failed request regardless of objective','A budget is evaluated over a defined observation period.','Compare outage classes and remaining budget','Failures|Budget consumed|Remaining budget|+−','Allowed failures are fixed for the chosen request volume.')
add('decision-escalation','Route exceptions to the right level','Exception handling','variety','Stafford Beer · Brain of the Firm',
'A central board handles both routine and high-impact decisions.',
'Effective delegation routes routine disturbances to the level with context while escalating situations that exceed its authority or span boundaries.',
'Define local decision rights, escalation triggers and audit evidence.',
['Routine decisions',20,40],['Local capacity',15,40],['Central decisions','Local decisions','Local spare slots'],(a,b)=>[5+g(a,b),min(a,b),g(b,a)],'Five high-impact decisions always go to the board. Unhandled routine decisions also escalate.',
'Which case should remain central?','A policy affecting multiple independent ledgers','A reversible local configuration change','Shared constraints require coordinated authority.','Measure escalation reason and age','Local capacity|Routine coverage|Central demand|+−','High-impact requests still require escalation.')
add('information-delay','Who sees the failing transaction?','Information flow','regulation','Donella Meadows · Leverage Points (1999), information flows',
'Operations learns about failed transactions only after a daily report.',
'Information access and delivery delay change when actors can respond to disturbances, even if technical repair capacity stays constant.',
'Surface verified customer outcome signals to the team authorized to restore service.',
['Detection delay (min)',30,60],['Failure rate per minute',8,30],['Failures before detection','Delay minutes','Failures per minute'],(a,b)=>[a*b,a,b],'Failures occur at a constant rate until detection. Repair after detection is excluded.',
'Which intervention changes information flow?','Send the verified failure signal directly to the owner','Add a weekly management report','Direct information shortens the decision delay.','Compare timestamp of failure with owner notification','Detection delay|Undetected exposure|Failures before detection|++','Constant failure rate makes exposure proportional to delay.')
add('bounded-autonomy','Guardrails without a universal gate','Bounded autonomy','variety','W. Ross Ashby · An Introduction to Cybernetics (1956)',
'One approval policy handles both low-risk and irreversible actions.',
'Bounded autonomy combines delegated authority with constraints that protect shared outcomes. The goal is sufficient responses without uncontrolled risk.',
'Define reversible changes and evidence requirements; keep independent review for high-impact exceptions.',
['Low-risk requests',25,50],['Automated coverage (%)',60,100],['Manual reviews','Automated checks','Total requests'],(a,b)=>[5+a*(100-b)/100,a*b/100,a+5],'Five high-risk requests always receive manual review. Covered routine requests use automated checks.',
'Which constraint preserves safety?','Retain independent approval for irreversible changes','Automatically approve every request','The guardrail distinguishes relevant risk classes.','Audit sampled low-risk changes for missed controls','Automated coverage|Routine checks|Manual review demand|+−','High-risk review demand is unchanged.')
add('tipping-threshold','A convention becomes useful','Threshold effects','complexity','M. Mitchell Waldrop · Complexity (1992)',
'Teams adopt a shared interface only if enough peers support it.',
'A threshold is a condition at which a response changes qualitatively. A simplified adoption rule illustrates possible discontinuity, not a forecast of organizational behavior.',
'Test whether dependencies and incentives explain the observed adoption jump.',
['Existing adopters',8,20],['Minimum peer threshold',10,20],['Teams after round','New adopters','Remaining teams'],(a,b)=>[a>=b?20:a,a>=b?20-a:0,a>=b?0:20-a],'Twenty teams; remaining teams all join if existing adoption reaches their common threshold.',
'What does this model not establish?','Every real team shares the same threshold','A threshold can generate a discontinuity','The uniform threshold is a simplifying assumption.','Interview early and late adopters about constraints','Existing adopters|Threshold satisfaction|New adoption|++','A discontinuous response occurs when the threshold is crossed.')
add('hysteresis','Why reversing policy is not enough','Hysteresis','complexity','John Sterman · Business Dynamics (2000)',
'A service scales up quickly but cannot scale down until demand falls substantially.',
'Hysteresis means a state depends on history. Different transition thresholds can prevent rapid switching, but they also make the return path different.',
'Test both rising and falling demand; compare recovery and excess capacity.',
['Demand units',12,30],['Lower threshold',8,20],['Capacity after fall','Scale-down threshold','Demand'],(a,b)=>[a<b?10:30,b,a],'Start at 30 capacity units; scale down to 10 only when demand falls below the selected threshold.',
'Why test the downward path separately?','The current state affects the response','The same demand always implies the same capacity','History is part of the state variable.','Replay ascending and descending demand traces','Demand|Retention of high capacity|Capacity cost|++','This chain applies only to the descending state.')
add('experiment-power','A pilot misses rare failures','Rare-event detection','probe','Jeffrey Dean and Luiz André Barroso · The Tail at Scale (2013)',
'A pilot sees no failures in a few dozen requests.',
'The absence of observed failure is weak evidence when the event is rare. Detection depends on exposure, representativeness and the failure probability.',
'Choose exposure based on risk and include high-risk configurations; do not infer safety from a zero count alone.',
['Pilot requests',50,200],['Failure chance (%)',2,10],['Detection chance (%)','No failures chance (%)','Expected failures'],(a,b)=>[100*(1-(1-b/100)**a),100*(1-b/100)**a,a*b/100],'Independent requests have the same fixed failure probability.',
'Which conclusion is warranted after zero observations?','Some risk remains compatible with the sample','The system is proven safe','A finite sample cannot exclude rare events.','Compare detection odds for plausible rare failure rates','Pilot requests|Detection opportunities|Detection probability|++','Independence and fixed event probability are assumed.')
add('rollback-frontier','Compare two rollback strategies','Risk and recoverability','batch','Jez Humble and David Farley · Continuous Delivery (2010)',
'A release can be reverted quickly, except for irreversible schema changes.',
'Recoverability is constrained by persistent side effects and contract compatibility, not just deployment speed.',
'Rehearse rollback and forward repair against representative persistent state.',
['Affected users',80,200],['Minutes to recover',20,60],['User-minutes lost','Affected users','Recovery minutes'],serial,'Every affected user loses access for the entire recovery interval.',
'What tests recovery rather than deployment speed?','Restore access with representative migrated data','Measure container startup only','Recovery includes restoring a usable state.','Test the forward repair and rollback path','Recovery duration|Exposure duration|User-minutes lost|++','The affected population is fixed.')
add('value-stream-case','Case · A faster build with slower delivery','End-to-end flow trade-off','throughput','Steve Pereira and Andrew Davis · Flow Engineering',
'A faster build step feeds more changes into a fixed downstream integration queue.',
'Local optimization and queueing interact when faster production exceeds downstream service capacity. End-to-end throughput is the relevant flow.',
'Measure review and integration queues separately; trial small batches before adding more production capacity.',
['Built changes',30,60],['Integration slots',18,60],['Integrated changes','Waiting changes','Unused slots'],queue,'Each change needs one integration slot. Both queues start empty.',
'Which measure tests the claimed productivity gain?','Verified integrated deliveries and queue age','Builds completed alone','Local output omits unfinished demand downstream.','Compare delivery lead time with build speed','Built changes|Integration arrivals|Waiting changes|++','For fixed integration capacity, waiting grows after saturation.')
add('governed-ai-case','Case · AI and shared knowledge','Knowledge transfer and regulation','coordination','Diana Montalion · Learning Systems Thinking (2024)',
'Assisted generation increases output but reviewers cannot explain the changes to operators.',
'Knowledge transfer and requisite variety interact: operators need the distinctions and response options required by real failures.',
'Trial decision records and independent recovery drills; monitor verified delivery and recovery.',
['Assisted changes',30,60],['Explainable share (%)',60,100],['Explainable changes','Unverified knowledge gaps','Total changes'],(a,b)=>[a*b/100,a*(100-b)/100,a],'The selected share can be explained independently by a second engineer; counts are expectations.',
'Which evidence supports adoption?','Independent maintainers can explain and recover changes','Generation volume rises','Output does not establish operational understanding.','Compare independent recovery drill outcomes','Explainable share|Shared operational knowledge|Recovery readiness|++','The last link assumes explanations include relevant failure modes.')
