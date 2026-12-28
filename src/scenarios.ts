import {models} from './models.ts'
export type Dial=[string,number,number,number,number]
type Scenario={controls:Dial[],labels:string[],formula:string,run:(v:number[])=>number[],insight:string,series?:string}
export const scenarios:Record<string,Scenario>={}
for(const [key,m] of Object.entries(models))scenarios[key]={...m,run:([a,b])=>m.run(a,b),insight:'Change one input at a time. Which outcome improves, and which cost moves elsewhere?',series:m.unit}
scenarios.pipeline={
 controls:[['Coding speed',1,3,.25,2],['Reviewers',1,8,1,3],['WIP limit (PRs)',6,120,2,60],['Testing slots / day',5,50,1,20],['Days',1,30,1,30]],
 labels:['Waiting outside','In review queue','In testing queue','Shipped'],series:'day',
 formula:'16 PRs per day at normal speed. Admit up to the WIP limit at the start of each day, counting both internal queues. Each reviewer handles six PRs. Testing follows review on the same day. Excess demand waits outside. The chart tracks both internal queues combined.',
 insight:'Lower the WIP limit. Check whether a shorter internal queue means less waiting across the whole system.',
 run:([speed,people,cap,testing,days])=>{
 let outside=0,review=0,test=0,total=0,series=[0]
 for(let i=0;i<days;i++){
 outside+=16*speed
 const take=Math.min(outside,cap-review-test)
 review+=take;outside-=take
 const reviewed=Math.min(review,people*6)
 review-=reviewed;test+=reviewed
 const done=Math.min(test,testing)
 total+=done;test-=done;series.push(review+test)
 }
 return [outside,review,test,total,...series]
 }}
scenarios['technical-debt']={
 controls:[['Cleanup budget (h)',0,40,5,20],['First cleanup sprint',1,12,1,1],['Feature commitment (h)',0,100,5,0],['Debt added per feature hour (%)',0,50,5,20],['Rework per debt hour (%)',0,50,5,25]],
 labels:['Outstanding debt (h)','Total feature hours','Total rework (h)'],series:'sprint',
 formula:'Start with 40 debt hours and 100 hours per sprint. Rework consumes capacity first. The feature commitment reserves remaining hours before cleanup. Any unused hours go to features. Debt grows with feature work and falls with cleanup. The chart tracks debt over 12 sprints.',
 insight:'Try protecting 90 feature hours per sprint. When does a nominal cleanup budget stop buying actual cleanup?',
 run:([budget,start,pressure,rate,cost])=>{
 let debt=40,total=0,spent=0,series=[40]
 for(let i=1;i<=12;i++){
 const rework=Math.min(100,debt*cost/100)
 const clean=i<start?0:Math.min(budget,debt,Math.max(0,100-rework-pressure))
 const work=100-rework-clean
 debt+=work*rate/100-clean;total+=work;spent+=rework;series.push(debt)
 }
 return [debt,total,spent,...series]
 }}
function extend(key:string,extra:Dial[],labels:string[],formula:string,insight:string,run:Scenario['run'],series=''){
 scenarios[key]={controls:[...models[key].controls,...extra],labels,formula,insight,run,series}
}
extend('staffing',[['Onboarding weeks',0,10,1,3],['Hours per pair / week',0,3,.5,1],['Mentoring per newcomer (h)',0,15,1,10]],models.staffing.labels,
 'Six incumbents contribute 30 hours each per week. New hires contribute five hours during onboarding and 25 after. Subtract mentoring during onboarding and coordination for each distinct pair each week. Net project hours floor at zero. The chart accumulates project hours.',
 'Pin a run with no hires. Which combinations recover the onboarding cost before the deadline?',
 ([n,w,ramp,overhead,mentor])=>{
 const pairs=(6+n)*(5+n)/2*overhead,series=[0]
 for(let i=1;i<=w;i++)series.push(series[i-1]+Math.max(0,180+n*(i<=ramp?5-mentor:25)-pairs))
 return [n*mentor*Math.min(w,ramp),pairs*w,series[w],...series]
 },'week')
extend('firefighting',[['Recoveries per week',1,30,1,10],['New faults per week',0,6,1,2],['Impact per unresolved page (h)',1,8,1,2]],['Active faults','Unresolved pages','Cumulative impact (h)'],
 'Each of 12 initial faults generates a weekly page until fixed. Recovery clears queued pages. Each four prevention hours retire one fault, carrying partial hours forward. Each unresolved page costs the selected impact every week. The chart tracks unresolved pages.',
 'Compare investing in recovery with retiring recurring faults. Check both the final backlog and accumulated impact.',
 ([a,b,cap,fresh,cost])=>{
 let faults=12,q=0,loss=0,series=[0]
 for(let i=1;i<=b;i++){q=Math.max(0,q+faults-cap);loss+=q*cost;faults=Math.max(0,faults+fresh-Math.floor(i*a/4)+Math.floor((i-1)*a/4));series.push(q)}
 return [faults,q,loss,...series]
 },'week')
extend('platform',[['Adoption (%)',0,100,10,100],['Cost per standard response (h)',1,12,1,4]],['Handled per 100','Escalations per 100','Operating hours'],
 'Ten equally frequent case types each require a distinct response. Local teams cover their types directly. Of the remaining types covered by the platform, only adopters use it. Each local response costs six hours. All maintained paths incur cost.',
 'Lower adoption while holding templates constant. Compare funding one more template with supporting more users of an existing path.',
 ([a,b,adopt,cost])=>{const covered=10*(b+Math.min(a,10-b)*adopt/100);return [covered,100-covered,a*cost+b*6]})
extend('purpose',[['Locally authorized requests',0,10,1,0],['Minutes per signature',15,120,15,60]],['Requests resolved','Waiting for people','Waiting for approval','Desk minutes used'],
 'Ten requests require two spare team hours each. Of 100 hours, booked time is unavailable. Handle locally authorized work first. The approval desk has 480 minutes for whole requests. This model does not measure risk avoided.',
 'Delegate two requests. Did the queue move? Compare with freeing team time instead.',
 ([booked,signatures,local,delay])=>{const staffed=Math.min(10,Math.floor((100-booked)/2)),remote=Math.max(0,staffed-local),approved=signatures?Math.min(remote,Math.floor(480/(delay*signatures))):remote;return [staffed-remote+approved,10-staffed,remote-approved,approved*delay*signatures]})
export const defaults=(s:Scenario)=>s.controls.map(d=>d[4])
export type Link={source:string,target:string,sign:number,delay:boolean}
export function cycles(ids:string[],edges:Link[]){
 const found:{path:string[],sign:number,delay:boolean}[]=[]
 function walk(path:string[],sign:number,delay:boolean){
 for(const e of edges.filter(e=>e.source===path.at(-1))){
 if(e.target===path[0])found.push({path,sign:sign*e.sign,delay:delay||e.delay})
 else if(!path.includes(e.target)&&ids.indexOf(e.target)>ids.indexOf(path[0]))walk([...path,e.target],sign*e.sign,delay||e.delay)
 }}
 for(const id of ids)walk([id],1,false)
 return found
}
export function analyze(owners:string[],edges:Link[],success:number){
 const reachable=new Set(['0'])
 for(let i=0;i<owners.length;i++)for(const e of edges)if(reachable.has(e.source))reachable.add(e.target)
 const active=edges.filter(e=>reachable.has(e.source))
 const cross=active.filter(e=>owners[+e.source]!==owners[+e.target])
 const pairs=new Set(cross.map(e=>[owners[+e.source],owners[+e.target]].sort().join('/')))
 return [reachable.size,cross.length,pairs.size,100*(success/100)**reachable.size]
}
