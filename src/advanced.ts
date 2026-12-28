type Dial=[string,number,number,number,number]
type Option=[string,boolean,string]
const dial=(label:string,value:number,max:number,min=0,step=1):Dial=>[label,min,max,step,value]
const round=(x:number)=>Number(x.toFixed(2))
const range=(n:number)=>Array.from({length:n},(_,i)=>i)
function lab(slug:string,title:string,concept:string,related:string,
 a:Dial,b:Dial,labels:string[],run:(x:number,y:number)=>number[],formula:string,
 intro:string,definition:string,mechanism:string,decision:string,experiment:string,
 evidence:[string,string,string,string],trap:[string,string],transfer:[string,string,string,string]){
 const controls:[Dial,Dial]=[a,b]
 const model={controls,labels,run,formula,unit:''}
 const id=advanced.length+14
 function predict(i:number,x:number,y:number){
 const result=round(run(x,y)[i])
 const alternatives=[...new Set(controls.flatMap((d,k)=>range(1+(d[2]-d[1])/d[3]).map(j=>{
 const v=d[1]+j*d[3];return round((k?run(x,v):run(v,y))[i])})).concat([result*2+1,result+2,0]))].filter(v=>v!==result).sort((u,v)=>Math.abs(result-u)-Math.abs(result-v))
 const right=(id+i*2)%3,picks=alternatives.slice(0,2);picks.splice(right,0,result)
 return {ask:'Use '+a[0].toLowerCase()+' = '+x+' and '+b[0].toLowerCase()+' = '+y+'. What is “'+labels[i]+'” (rounded to two decimals if needed)?',picks:picks.map(String),right,why:formula+' At these settings, '+labels.map((l,j)=>l.toLowerCase()+' = '+round(run(x,y)[j])).join(', ')+'.'}
 }
 const options:Option[]=[[evidence[0],true,evidence[1]],[evidence[2],true,evidence[3]]]
 options.splice(id%3,0,[trap[0],false,trap[1]])
 const right=id%2
 const practice=[predict(1,a[4]===a[2]?a[1]:a[2],b[4]),predict(2,a[4],b[4]===b[1]?b[2]:b[1]),{ask:transfer[0],right,picks:right?[transfer[2],transfer[1]]:[transfer[1],transfer[2]],why:transfer[3]}]
 advanced.push({slug,title,concept,model,practice,term:[concept,definition,intro] as [string,string,string],
 note:{terms:[slug,related],title:concept+' in practice',text:definition+' '+mechanism,decision,task:experiment,goal:'Evaluate '+concept.toLowerCase()+' by changing one assumption at a time.'},
 activity:{intro,...predict(0,a[4],b[4]),experiment,concept:formula,field:transfer[0]+' Which observation would change your answer?',quiz:'Which two checks would help test the explanation in this case?',options}})
}
type Question={ask:string,right:number,picks:string[],why:string}
type Note={terms:string[],title:string,text:string,decision:string,task:string,goal:string}
export const advanced:{slug:string,title:string,concept:string,model:{controls:[Dial,Dial],labels:string[],run:(x:number,y:number)=>number[],formula:string,unit:string},term:[string,string,string],note:Note,activity:Question&{intro:string,experiment:string,concept:string,field:string,quiz:string,options:Option[]},practice:Question[]}[]=[]
lab('limits','The onboarding plateau','Limits to growth','constraint',
dial('Teams referred',18,30),dial('Mentor hours',24,60),['Teams activated','Teams waiting','Unused hours'],(x,y)=>[Math.min(x,Math.floor(y/2)),Math.max(0,x-Math.floor(y/2)),Math.max(y-2*x,y%2)],
'Each new team needs two uninterrupted mentor hours. Only whole teams activate this week.',
'Successful adopters recommend the platform. Referrals grow while weekly activations flatten.',
'A reinforcing process encounters a constraint that weakens its effect.','Every activated team can recruit others. Once coaching fills up, extra referrals produce waiting. This one-week snapshot isolates the ceiling. Test the referral loop separately over several weeks.',
'Trial paired onboarding and record time to independent deployment. A faster induction can move the queue to production support.','Find the mentor budget that clears 18 referrals.',
['Trace referrals to existing users','This tests the source of growth.','Compare mentor calendars with waiting time','Saturation should coincide with a growing wait.'],['Count registered accounts alone','Registration precedes activation.'],
['Referrals double but coaches are idle. What deserves investigation?','A missing prerequisite','Buying more coaching time','Idle capacity points to a different constraint, such as access approval.'])
lab('fixes','The retry storm','Fixes that fail','delay',
dial('Failed calls',40,100),dial('Retries per failure',3,6),['Excess requests','Retry traffic','Spare slots'],(x,y)=>[Math.max(0,x*y-80),x*y,Math.max(0,80-x*y)],
'A saturated dependency recovers with 80 spare slots. Each failed call sends its full retry budget in the next window. Excess requests fail again.',
'An immediate retry rescues a transient timeout. During an outage, clients synchronize and overwhelm recovery.',
'An intervention relieves a symptom while its delayed consequences recreate the problem.','A client sees one timeout. The dependency sees the sum of all retries. When new failures trigger another wave, individual recovery policies can prolong an outage.',
'Cap retries across layers and introduce jitter. Track successful customer operations alongside requests so that dropping work cannot masquerade as recovery.','Keep 40 failures and find the largest retry budget that fits.',
['Correlate retry bursts with second failures','Timing tests the delayed effect.','Compare capped and uncapped clients','A controlled comparison isolates retries.'],['Measure only first-attempt latency','It omits all subsequent traffic.'],
['What if failures occur before the retry wave?','Look for an initiating fault','Blame retries for the first failure','Retries can amplify an outage without starting it.'])
lab('drift','The moving service target','Eroding goals','balancing',
dial('Target cuts',3,8),dial('Points per cut',2,5),['Reported target (%)','Gap to actual (points)','Original gap hidden'],(x,y)=>[99-x*y,Math.max(0,99-x*y-89),Math.min(10,x*y)],
'Actual success stays at 89%. Each cut lowers the original 99% target by a fixed number of percentage points. The hidden gap cannot exceed ten points.',
'After every missed quarter, the service owner negotiates a lower threshold. Users still see the same failures.',
'A performance gap shrinks because the standard moves toward current performance.','Restoring reliability takes weeks. Editing a dashboard takes minutes. Both actions reduce the reported gap, but a relaxed target also reduces pressure to repair the system.',
'Keep the original threshold visible. Renegotiate it when customer needs change and record the evidence for that decision.','Make the indicator green without improving the service.',
['Plot target history','This reveals movement of the reference.','Compare failed journeys over time','Users can still encounter the same failure rate.'],['Check only today’s compliance badge','It suppresses the previous standard.'],
['When is a lower target defensible?','Customers accept slower overnight processing','The dashboard has been red for weeks','A changed service need can justify a new standard. Repeated misses alone provide no such evidence.'])
lab('escalation','The priority arms race','Escalation','reinforcing',
dial('Rounds',4,8),dial('Extra urgent tickets',3,6),['Urgent tickets','Regular slots left','Urgent overflow'],(x,y)=>[4+2*x*y,Math.max(0,40-4-2*x*y),Math.max(0,4+2*x*y-40)],
'Two teams start with two urgent tickets each. Each round both promote the same number of additional tickets before a single 40-slot allocation.',
'One squad marks more work urgent to protect its share. Its neighbor matches the move.',
'Each actor responds to a perceived disadvantage in a way that increases the pressure on the other.','Both teams defend their relative position. Their shares stay equal while the shared priority signal loses meaning. The rounds represent reciprocal responses, an assumption worth checking in ticket history.',
'Replace private severity rules with a shared impact test and a jointly managed emergency lane. Review incidents that waited too long.','Find when routine work loses its last slot.',
['Compare the timing of promotions','A reciprocal response should follow the other team’s action.','Check customer impact by severity','This detects inflation in the label.'],['Infer competition from ticket volume alone','An outage can raise both teams’ volumes.'],
['A real outage affects both squads at once. What should you test?','A common cause','Which squad escalated first by seconds','Shared exposure can explain synchronized behavior without rivalry.'])
lab('advantage','The pilot that always wins','Success to the successful','reinforcing',
dial('Winner share (%)',70,100,50,5),dial('Engineering days',40,80,10,10),['Winner output','Challenger output','Output gap'],(x,y)=>[x*y/100,(100-x)*y/100,(2*x-100)*y/100],
'Two pilots deliver one unit per engineering day. The prior winner gets the chosen share of the next budget. Fractional days are allowed.',
'The faster pilot gets more staff. Its larger output secures next quarter’s funding.',
'An early lead attracts resources that help the leader win again.','Raw output combines staffing and effectiveness. Here equal productivity produces unequal results, and a funding rule based on those results would perpetuate the initial advantage.',
'Reserve a small exploration budget and compare value per day at comparable maturity. Look for an opportunity cost before reallocating staff.','Equalize funding and observe the output gap.',
['Normalize output by staffing','This separates resource access from productivity.','Trace allocations after each win','The allocation rule closes the loop.'],['Rank by total deliveries only','This repeats the selection rule.'],
['A challenger improves per day but loses in total. Which trial is informative?','Equal budgets for one cycle','Double the winner’s budget','Comparable resources make differences in productivity easier to see.'])
lab('underinvestment','The support ceiling','Growth and underinvestment','delay',
dial('Weekly signups',60,100),dial('Support agents',4,10),['Unserved signups','Assisted signups','Unused capacity'],(x,y)=>[Math.max(0,x-10*y),Math.min(x,10*y),Math.max(0,10*y-x)],
'Each agent assists ten new customers per week. Unserved customers leave. Finance sees only assisted signups.',
'Finance sees flat adoption and declines a hiring request. Prospective users leave before activation.',
'Insufficient capacity suppresses observed demand, weakening the case for investing in capacity.','A plateau can be read as market saturation. If finance funds only observed activations, the missing customers become invisible to the next budget cycle.',
'Measure abandoned requests and trial a temporary capacity increase before making permanent hires. Track retention after activation.','Raise demand twice without increasing observed adoption.',
['Observe abandoned contacts','They expose unmet demand.','Trial an extra shift','This tests whether capacity limits adoption.'],['Use only completed activations','These are capped by current staffing.'],
['Extra agents stay idle while signups stall. What changes?','The capacity hypothesis weakens','Underinvestment is confirmed','Unused assistance suggests another barrier.'])
lab('adversaries','When partner teams split','Accidental adversaries','coupling',
dial('Unannounced changes',6,12),dial('Defensive checks per change',3,8),['Joint hours lost','Repair hours','Check hours'],(x,y)=>[x*(2+y),2*x,x*y],
'Each contract break costs two repair hours. Every extra defensive check costs one hour per break across both teams.',
'API owners accelerate releases. Consumers add approval gates that slow providers, who start bypassing the gates.',
'Partners undermine a shared goal through protective actions that harm each other.','Both groups want fast, safe delivery. Each response makes sense locally. More bypasses make gates attractive, and more gates make bypasses attractive. The model prices a round of this loop.',
'Agree on compatibility rules and jointly own a consumer contract suite. Compare escaped breaks and both teams’ effort.','Contrast halving breaks with halving defensive work.',
['Trace bypasses after new gates','This tests one direction of the loop.','Trace gates after breakages','This tests the return path.'],['Ask only the provider about intent','Intent cannot reveal both effects.'],
['A joint test catches incompatibility before release. Which pathway changes first?','Breaks reaching consumers','Consumers’ need for stable interfaces','Early detection removes a trigger for defensive action.'])
lab('little','How long does a change wait?','Little’s law','wip',
dial('Average active changes',30,60,5,5),dial('Changes delivered daily',6,12,1),['Mean time (days)','Weekly deliveries','Active per weekly delivery'],(x,y)=>[x/y,5*y,x/(5*y)],
'In a stable system with consistent boundaries, mean time equals average work in progress divided by throughput. Use five working days per week.',
'The board averages thirty changes in flight. Six leave each day. A manager promises every change in five days.',
'Little’s law relates long-run average inventory, throughput and time in a system.','The mean includes time blocked between teams. It says nothing about the oldest change or the distribution of waits. A growing backlog makes a short observation window misleading.',
'Match the entry and exit events in your telemetry. Track the 90th percentile separately when negotiating a delivery commitment.','Find two settings with the same average time but different throughput.',
['Check arrivals against departures','Persistent divergence challenges stability.','Compare start and finish definitions','The same population must cross both boundaries.'],['Treat the mean as a deadline','Individual waits vary.'],
['Can a change take twenty days when the mean is five?','Yes, if others are quicker','No, five is the limit','An average constrains the sum of durations, not each observation.'])
lab('variance','The idle reviewer paradox','Arrival variability','stock',
dial('First-day arrivals',16,20,10),dial('Reviews per day',10,16,5),['Day one queue','Day two queue','Unused first-day slots'],(x,y)=>[Math.max(0,x-y),Math.max(0,Math.max(0,x-y)+20-x-y),Math.max(0,y-x)],
'Twenty requests arrive across two days. Reviews happen after arrivals. Spare capacity expires each evening and unfinished requests carry over.',
'Average demand matches capacity. A burst before release still leaves work waiting overnight.',
'Variability describes how unevenly events occur around their average.','A spare slot cannot travel backward in time. Two schedules with identical throughput can impose very different waits on authors. This two-day example isolates burst timing.',
'Compare hourly arrivals with reviewer availability. Trial staggered submissions before adding headcount.','Keep ten reviews per day and move work into the first day.',
['Measure queue length at day end','This captures overnight waiting.','Plot arrival timestamps','This reveals clustering.'],['Compare only two-day totals','Totals erase the burst.'],
['If a burst moves to the last day, can earlier idle time absorb it?','No, slots expire','Yes, average capacity is unchanged','Unused capacity cannot process work that has yet to arrive.'])
lab('fanout','The slowest dependency','Tail latency','emergence',
dial('Parallel calls',8,20,1),dial('Slow calls (%)',5,20),['Slow journeys (%)','Fast journeys (%)','Expected slow calls per journey'],(x,y)=>[100*(1-(1-y/100)**x),100*(1-y/100)**x,x*y/100],
'All parallel responses are required. Independent calls have identical slow probability p. All are fast with probability (1 − p) raised to the call count. Expected slow calls equal count times p.',
'Each widget usually loads quickly. A page that waits for every widget often misses its deadline.',
'Tail latency concerns the slow end of a response-time distribution.','A parallel join waits for the slowest required branch. Even low individual probabilities accumulate across many chances to miss the deadline. Shared cache misses can invalidate independence.',
'Defer optional widgets and measure time to useful content. Track missing data so that a fast but empty page cannot pass.','Find the first call count at which more than a quarter of journeys are slow at 5%.',
['Inspect the last completing branch','The join waits for it.','Measure simultaneous slow calls','Correlation changes the calculation.'],['Sum all parallel durations','That models serial execution.'],
['Every call slows on exactly the same requests. How does risk change with fan-out?','It stays at the shared slow rate','It increases independently','Perfectly overlapping slow events count once.'])
lab('budget','When to pause releases','Error budget','regulation',
dial('Failed requests',60,200,0,10),dial('Allowed failures',100,200,10,10),['Failures left','Budget consumed (%)','Excess failures'],(x,y)=>[Math.max(0,y-x),100*x/y,Math.max(0,x-y)],
'A fixed window permits a specified count of failures. Consumption equals actual failures divided by allowance times 100. Remaining allowance floors at zero.',
'Two teams debate a Friday release. They share an objective but disagree on when to stop taking risks.',
'An error budget quantifies tolerated unreliability over an agreed window.','The budget becomes feedback only when a team links consumption to action. Counting requests weights each attempt equally, which can hide severe harm concentrated in a small customer group.',
'Agree on pause and restart rules in advance. Review high-impact incidents separately and inspect burn rate before the window closes.','Exhaust the allowance, then increase failures again.',
['Check the observation window','Different windows can change the decision.','Segment failures by customer','Aggregate counts can conceal concentrated harm.'],['Assume unused budget guarantees a safe release','It describes past consumption.'],
['Half the budget disappears on day one of a month. What matters next?','Current burn rate','Whether half remains today','At that pace the allowance will run out long before the window ends.'])
lab('sampling','The outage between probes','Observability and sampling','delay',
dial('Outage seconds',12,60,1),dial('Probe interval in seconds',30,60,5,5),['Detection chance (%)','Miss chance (%)','Probes per minute'],(x,y)=>[100*Math.min(1,x/y),100*Math.max(0,1-x/y),60/y],
'Instantaneous periodic probes meet one outage with uniformly random start phase. Detection probability is duration divided by interval, capped at one. Probe rate is 60 divided by interval.',
'Customers report twelve seconds of errors while every scheduled health check is green.',
'Sampling observes a process at selected times and can miss changes between measurements.','A short interruption can fit inside the blind interval. If the outage is synchronized with a scheduled job, the random-phase assumption fails and the probe may always miss it.',
'Combine synthetic probes with request-level outcomes. Consider monitoring cost and the time needed to act on an alert.','Find the longest available interval that guarantees detection for twelve seconds.',
['Align logs with probe times','This identifies blind intervals.','Inspect job schedules','Regular timing can bias the sample.'],['Infer continuous uptime from green probes','Gaps remain unobserved.'],
['A failure always occurs halfway between probes. What helps diagnose it?','Independent request traces','More history at the same phase','Repeated samples at the same offset preserve the blind spot.'])
lab('options','The cost of waiting','Cost of delay','leverage',
dial('Weeks until launch',4,12),dial('Weekly benefit',8,20,1),['Benefit missed','Benefit captured','Weeks live'],(x,y)=>[x*y,(12-x)*y,12-x],
'Across twelve weeks, benefit starts after launch at a constant weekly rate. Ignore discounting, implementation costs and risk.',
'A platform improvement saves engineers time each week. A committee wants to postpone it until the next planning cycle.',
'Cost of delay is the value forgone when an outcome arrives later.','A delay matters in relation to a counterfactual launch date. The rate might change sharply around a compliance deadline or a seasonal peak. The constant-rate assumption is a starting point.',
'Estimate a range with affected teams. Compare the benefit of earlier delivery with the opportunity cost of displacing other work.','Compare a two-week delay at twice the benefit with a four-week delay.',
['Measure actual time saved after launch','This tests the rate assumption.','Identify seasonal demand','Timing may change value.'],['Rank by engineering effort alone','Effort omits the benefit of earlier use.'],
['A deadline eliminates all value after week six. What must change?','The benefit curve','Only the unit of currency','A cliff cannot be represented by a constant rate.'])
lab('redundancy','Two regions, one identity provider','Common-mode failure','boundary',
dial('Regional outage (%)',10,30),dial('Shared outage (%)',2,10),['Journey outage (%)','Availability (%)','Both regions down independently (%)'],(x,y)=>[y+(100-y)*(x/100)**2,(100-y)*(1-(x/100)**2),x*x/100],
'Identity must work. Given healthy identity, regional outages are independent with probability p. Journey outage equals shared outage plus the healthy fraction times p squared. Regional overlap alone is p squared.',
'A failover drill succeeds. A global identity incident still locks customers out of both regions.',
'A common-mode failure disables multiple alternatives through one shared dependency.','Redundancy reduces the independent component of risk. Adding regions leaves the identity floor intact. This model assumes instant failover, so recovery delays would reduce availability further.',
'Map identity, DNS and configuration dependencies. Exercise failover with a missing shared service and define which operations can safely degrade.','Set regional risk to zero and inspect the residual outage.',
['Trace shared authentication','Both paths may require it.','Compare simultaneous regional failures','Overlap tests independence.'],['Count regions alone','Region count hides common dependencies.'],
['Which change directly lowers the outage floor?','Improve shared identity availability','Add another dependent region','Every region still requires the same identity service.'])
lab('monolith','Case · A distributed monolith','Change amplification','conway',
dial('Services touched',6,16,1),dial('Release hours per service',2,6,1),['Release effort (hours)','Adjacent handoffs','Hours beyond one release'],(x,y)=>[x*y,x-1,(x-1)*y],
'One pricing change crosses a chain of services with separate owners. Each service needs equal release effort. Each adjacent pair hands off once. Hours measure effort, even when work overlaps.',
'Checkout is split into services. A tax exemption still needs one coordinated release train.',
'Change amplification measures how widely one logical change propagates.','A service boundary can reduce runtime coupling while leaving policy duplicated. Map changes alongside ownership. The same six deployments can be cheap under automation and costly under manual coordination.',
'Compare a cohesive pricing module with a shared service. Replay the last three rule changes against each design and include migration effort.','Halve release effort, then halve the number of services instead.',
['Mine co-change history','Repeated joint edits indicate shared reasons to change.','Trace release approvals','This identifies organizational handoffs.'],['Count repositories as independent deploys','Separate repositories can still ship together.'],
['Automation halves release cost but retains joint edits. What persists?','Policy coupling','The original deployment effort','Automation changes execution cost while the rule remains scattered.'])
lab('migration','Case · Two ledgers disagree','Reconciliation backlog','stock',
dial('Daily mismatches',24,60),dial('Daily repairs',20,60),['Open after five days','Total repaired','Unused repair slots'],(x,y)=>[Math.max(0,40+5*(x-y)),Math.min(5*y,40+5*x),Math.max(0,5*y-40-5*x)],
'Start with 40 discrepancies. New mismatches arrive before repairs each day for five days. Every repair clears one record and unused capacity expires.',
'A bank runs its old and new ledgers in parallel. Both report healthy writes, yet reconciliation exceptions grow.',
'A reconciliation backlog counts discrepancies awaiting a verified resolution.','Write success describes each system separately. Agreement is a property of the pair. Delayed events can produce temporary differences, while missing transactions require intervention.',
'Separate transient lag from durable discrepancies with a watermark. Assign an owner to every unresolved balance before choosing a cutover date.','Find the minimum daily repairs to finish day five at zero with 24 arrivals.',
['Group discrepancies by age','Late events may converge without repair.','Compare transaction identifiers','Matching totals can conceal offsetting errors.'],['Rely on green write dashboards','Local success does not establish agreement.'],
['Both ledgers total the same amount. Can individual accounts still disagree?','Yes, offsetting errors can cancel','No, equal totals prove parity','A misplaced credit may leave the aggregate unchanged.'])
lab('golden-path','Case · The mandatory platform','Exception demand','variety',
dial('Teams migrating',30,60),dial('Unsupported teams (%)',20,100,0,5),['Exceptions expected','Standard migrations','Support hours'],(x,y)=>[x*y/100,x*(100-y)/100,x*y/25],
'Each migrating team has the same chance of needing an exception. Each exception costs four support hours. Counts are expected values.',
'Platform adoption reaches its target. The central support team now approves dozens of deviations.',
'Exception demand is work created when a standard route cannot handle real operating conditions.','A mandate can increase usage while reducing autonomy. Rare constraints may need an escape route, while repeated exceptions can reveal a missing capability in the shared path.',
'Classify exceptions by risk and frequency. Offer a supported extension for common needs and keep a reviewed route for rare cases.','Double migration volume and halve the exception rate.',
['Sample exception reasons','Repeated needs suggest missing features.','Measure approval wait','A central queue can erase self-service gains.'],['Report adoption alone','Mandatory usage hides friction.'],
['A rare workload needs custom isolation. What preserves local variety?','A reviewed extension point','An unconditional ban','An explicit exception path accommodates legitimate variation.'])
lab('fatigue','Case · The pager that never stops','Interrupt load','burden',
dial('Pages per shift',12,24),dial('Minutes per page',20,60,5,5),['Minutes left for prevention','Overflow minutes','Total interrupt minutes'],(x,y)=>[Math.max(0,480-x*y),Math.max(0,x*y-480),x*y],
'One eight-hour shift has 480 minutes. Each page consumes handling and recovery time. All remaining minutes are available for prevention.',
'Responders restore service quickly. Each shift ends before anyone tackles the recurring alert.',
'Interrupt load consumes attention that could otherwise remove future sources of disruption.','Fast response is valuable, yet an exclusive focus on recovery can starve prevention. The model shows lost time. To establish a feedback loop, link missed fixes to subsequent pages.',
'Protect a rotating prevention shift and compare recurrence by alert signature. Audit missed incidents before suppressing alerts.','Find the page count that leaves two hours for prevention at 20 minutes per page.',
['Trace repeat alerts to deferred fixes','This tests the return link.','Measure recovery time after pages','Handling time alone can understate cost.'],['Reward pages resolved per engineer','This rewards activity even when recurrence grows.'],
['Page volume falls after muting alerts. What confirms improvement?','Fewer customer incidents too','A quieter dashboard alone','A quieter signal may conceal unchanged harm.'])
lab('cohorts','Case · The misleading canary','Selection bias','probe',
dial('Mobile users (%)',20,100,0,5),dial('Mobile errors (%)',10,30),['Overall errors (%)','Mobile errors per 1,000 users','Desktop errors per 1,000 users'],(x,y)=>[(x*y+100-x)/100,x*y/10,(100-x)/10],
'Each user makes one request. Desktop error rate stays at 1%. Weight each rate by its population share. Both counts use 1,000 total users.',
'A desktop-heavy canary passes. Production traffic is mostly mobile and users report failed payments.',
'Selection bias arises when inclusion in a sample distorts the inference about the intended population.','Stable segment rates can produce different overall results as traffic mix changes. Increasing a biased sample reduces random noise but leaves the composition problem intact.',
'Stratify the rollout by device and payment route. Define a per-segment stop condition before exposure grows.','Change mobile share from 20% to 80% with fixed error rates.',
['Compare device mix across cohorts','This checks representativeness.','Inspect per-device error rates','This separates composition from behavior.'],['Collect more desktop traffic only','Mobile exposure stays untested.'],
['All segment rates hold steady but the total rises. What could explain it?','A shift toward riskier segments','A necessary regression in every segment','The aggregate is a weighted average.'])
lab('batches','Case · Release night','Batch exposure','batch',
dial('Changes per release',12,24,1),dial('Defect chance (%)',5,20),['Releases with defects (%)','Clean releases (%)','Expected defects per release'],(x,y)=>[100*(1-(1-y/100)**x),100*(1-y/100)**x,x*y/100],
'Each change independently introduces one defect with probability p. A clean batch requires every change to be clean. Expected defects equal batch size times p.',
'The release board approves larger batches to reduce the number of meetings. Rollback now reverses unrelated changes.',
'Batch exposure describes how much work shares one release or rollback decision.','A smaller batch reduces the chance of any defect in one release. Across a fixed set of changes the expected defect count is unchanged unless testing or engineering practice also changes.',
'Measure user impact and recovery time per month alongside per-release failure rates. Trial separate activation flags on one reversible path.','Compare batches of 12 and 3 while holding defect probability fixed.',
['Measure changes reversed together','This captures collateral rollback.','Compare equal change volumes','This controls for release frequency.'],['Compare failure percentages alone','The denominator changes with batch size.'],
['Split twelve changes into four releases. What stays constant here?','Expected defects across twelve changes','Chance of a defect in each release','The model keeps per-change risk fixed.'])
lab('decision-rights','Case · The architecture board','Decision latency','regulation',
dial('Requests per week',20,40),dial('Delegated decisions',8,20),['Central queue growth','Local decisions','Board decisions'],(x,y)=>[Math.max(0,x-y-8),Math.min(x,y),Math.min(8,Math.max(0,x-y))],
'Local teams decide up to the delegated limit immediately. A board handles eight remaining requests per week. Start with an empty queue.',
'One architecture board reviews every deployment. Teams wait weeks to approve routine changes while novel risks receive little attention.',
'Decision latency is the time between recognizing a need and obtaining an actionable decision.','The model counts delayed decisions as a proxy for future waiting. Delegation can shorten the queue while shifting risk to teams without the information needed to manage it.',
'Delegate reversible choices with automated checks. Escalate changes to shared contracts and audit a sample of local outcomes.','Find the smallest delegation limit that prevents buildup at 20 requests.',
['Compare decision age by risk','Averages hide delayed critical work.','Audit local reversals','A faster decision can transfer rework downstream.'],['Count meetings alone','Meeting frequency omits capacity and demand.'],
['A local change can corrupt a shared ledger. Which route fits?','Escalate across ownership boundaries','Treat it as routine because the code is small','The consequence extends beyond the local team.'])
export const bridges=[[3,13],[2,7],[9,20],[1,4],[10,2],[13,6],[8,11]]
import {depth} from './depth.ts'
for(const [slug,title,concept,related,source,intro,definition,decision,x,y,labels,run,formula,ask,yes,no,why,check,chain,mechanism] of depth){
 const a=dial(x[0],x[1],x[2]),b=dial(y[0],y[1],y[2])
 const metric=labels[0],base=round(run(a[4],b[4])[0]),other=round(run(a[2],b[4])[0])
 lab(slug,title,concept,related,a,b,labels,run,formula,intro,definition,mechanism,decision,'Vary one input at a time.',
 [check,mechanism,decision,definition],[no,why],[ask,yes,no,why])
 const current=advanced.at(-1)!
 current.activity.quiz='Which statements are defensible for this case?'
 const direction=other>base?'fall':other<base?'rise':'change'
 current.activity.options.splice(advanced.length%4,0,['With the second input fixed at '+y[1]+', raising '+x[0].toLowerCase()+' from '+x[1]+' to '+x[2]+' makes '+metric.toLowerCase()+' '+direction+'.',false,'The model moves from '+base+' to '+other+'. '+formula])
 current.note.goal='Test how '+concept.toLowerCase()+' affects this decision.'
 if(slug==='sociotechnical'){
  current.note.goal='Find out whether faster builds or more approvals would ship more changes.'
  current.activity.ask='How many changes can ship today?'
  current.activity.why='Each build needs one approval. With '+a[4]+' builds and '+b[4]+' approval slots, '+(a[4]-b[4])+' builds must wait.'
 }
}
