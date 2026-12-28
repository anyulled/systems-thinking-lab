export const kataKey='systems-lab:kata:v2'
export const stages=[
 ['Frame the decision','A retailer wants to migrate checkout before peak season. Sales wants immediate confirmation. Finance needs exactly one charge per order. Operations needs recovery without a manual release train. You have two squads and six weeks.','Define the customer outcome, a stock that could grow unnoticed and the boundary of the system. Which constraint would you protect first?','Name an observable customer outcome and a guardrail for financial correctness.','/checkout/'],
 ['Choose boundaries','Orders, billing and notifications share one deployment and one database. Pricing changes often span orders and billing. The mail provider fails independently.','Describe two competing designs. Give each component an owner and mark the synchronous calls, events and transaction boundaries. Which trade-off rules out the alternative?','Explain which changes must be atomic, who coordinates them and what can wait.','/monolith/'],
 ['Stress the design','Peak traffic lasts ten minutes. Each order needs one charge. A worker can process 20 attempts per minute. A proportion of orders generates one extra attempt. Retries enter the same queue. Start empty.','Use the model below. Record the peak backlog, drain time and a capacity decision. What would invalidate the model?','Include units, post-peak demand and one sensitivity check.','/little/'],
 ['Handle the incident','The payment provider records a charge, but its response times out. A replay starts while a delayed confirmation is still in flight. Finance finds 40 mismatches.','Trace the same order through timeout, retry and reconciliation. Describe the identifier, state transitions and recovery owner.','Show how to prevent duplicate effects and resolve an unknown outcome without silently dropping it.','/migration/'],
 ['Plan the rollout','Your first canary uses desktop traffic. Mobile accounts for 80% of peak demand. A rollback restores old code but leaves new payment events in the queue.','Specify a representative canary, numeric stop conditions, rollback procedure and a way to handle queued work. Who can halt rollout?','Cover both customer impact and financial discrepancies. Rehearse replay across versions.','/cohorts/'],
 ['Defend your decision','The CTO offers two more engineers for the final fortnight. The current constraint may be approval time, provider limits or onboarding.','Write the decision record. State the decision, rejected alternative, evidence, remaining uncertainty, accountable owner and review date. What observation would reverse it?','Identify a feedback loop, a delayed cost and a measurable reason to change course.','/decision-rights/']
]
export function stress(rate:number,workers:number,retries:number){
 const incoming=rate*(100+retries)/100,capacity=workers*20
 const backlog=Math.max(0,Math.round((incoming-capacity)*10))
 const spare=capacity-40*(100+retries)/100
 return {incoming,capacity,backlog,drain:backlog===0?0:spare<=0?null:Math.ceil(backlog/spare)}
}
export const decisions:[string,[string,boolean,string][]][]=[
 ['Choose three measures covering customer experience, unfinished work and charge integrity.',[
 ['Time from submission to confirmed payment',true,'This covers the customer journey through the provider response.'],
 ['Deployments per engineer',false,'Deployment volume cannot establish whether a shopper paid successfully.'],
 ['Orders awaiting confirmation',true,'Pending orders are a stock. They can accumulate despite fast acknowledgements.'],
 ['Paid orders with zero or multiple settled charges',true,'Matching orders to settlements reveals missing and duplicate effects.'],
 ['Aggregate revenue alone',false,'A duplicate and a missing charge can cancel in the total.']]],
 ['Pricing and order acceptance must be atomic, email can wait, and only the local database supports transactions. Choose three compatible design decisions.',[
 ['Require email delivery before accepting the order',false,'A mail outage would block a valid sale.'],
 ['Commit price and order together',true,'One transaction protects the pricing invariant.'],
 ['Publish only from memory after commit',false,'A crash after commit can lose the request.'],
 ['Write an outbox entry with the order and let billing handle delivery',true,'The durable handoff survives restart. Billing still needs duplicate protection.'],
 ['Send receipts asynchronously after confirmation',true,'A delayed receipt need not disrupt settlement.']]],
 ['Set the smallest pool that drains the backlog within three minutes after peak. Select both assumptions the estimate relies on.',[
 ['Workers share a queue and sustain their stated rate',true,'Provider limits would reduce effective capacity.'],
 ['Retries disappear immediately after peak',false,'The retry fraction also applies to the 40 orders per minute after peak.'],
 ['Each order generates at most one extra attempt',true,'The calculation includes one extra attempt for the specified fraction.'],
 ['Retries consume no capacity',false,'Retries consume the same slots as original attempts.']]],
 ['The provider supports idempotent requests and status lookup. Select three controls that resolve uncertainty and prevent duplicates.',[
 ['Use a new key after each timeout',false,'A fresh key can turn a retry into a second charge.'],
 ['Keep a stable key for each logical payment',true,'The provider can recognize retries.'],
 ['Keep timeouts pending until billing reconciles provider status',true,'A missing response leaves the financial outcome unknown.'],
 ['Treat a timeout as a definitive decline',false,'The original charge may have succeeded.'],
 ['Deduplicate late confirmations before updating state',true,'Repeated delivery must leave one settlement and one transition.']]],
 ['Finance permits no duplicates. Choose three actions covering exposure, a stop rule and recovery.',[
 ['Sample 1% of both mobile and desktop orders',true,'Both groups remain represented.'],
 ['Use only desktop traffic until the final hour',false,'Most peak users would be absent from the trial.'],
 ['Authorize on-call to halt on the first confirmed duplicate',true,'A specific signal and owner enforce the guardrail.'],
 ['Delete pending events when routing traffic back',false,'Accepted orders could lose their only payment request.'],
 ['Drain events with compatible consumers and reconcile by key',true,'Old code alone cannot undo work already accepted.']]],
 ['Approval waits dominate. New hires need three weeks to work independently. Choose three elements of a testable decision.',[
 ['Add both hires as independent reviewers tomorrow',false,'The ramp-up period exceeds the remaining fortnight.'],
 ['Delegate reversible releases that pass automated checks',true,'Routine requests leave the approval queue.'],
 ['Have the release lead compare approval wait and reversals after one week',true,'An owner, date and paired measures make the decision reviewable.'],
 ['Keep the policy whenever releases increase regardless of harm',false,'Higher throughput could hide unsafe releases.'],
 ['Restore central review if a delegated change causes a duplicate charge',true,'This reversal condition protects the financial constraint.']]]
]
export function grade(i:number,picks:number[]){return decisions[i][1].every((o,j)=>o[1]===picks.includes(j))}
export function minimum(rate:number,retries:number){return Array.from({length:19},(_,i)=>i+2).find(w=>(stress(rate,w,retries).drain??Infinity)<=3)!}
