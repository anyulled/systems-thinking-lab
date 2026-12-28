export function week(cap:number,outage:number,extra:number){
 let queue=100
 return [30,25,20,15,10].map((incoming,i)=>{
  const available=queue+incoming
  const reviewed=Math.min(available,Math.max(0,cap-(i===1?outage:0)+(i>1?extra:0)))
  queue=available-reviewed
  return {incoming,reviewed,queue}
 })
}
// Metrics are illustrative. Three policy choices per round, ordered by option index.
export function outcome(p:number[]){
 let lead=18,trust=50,risk=20,load=70
 const changes=[
 [[0,6,0,2],[-2,-6,2,4],[0,2,-2,1]],
 [[-3,0,1,2],[-1,4,0,-6],[0,0,-3,2]],
 [[0,-8,-2,6],[1,8,0,-3],[0,3,-1,0]],
 [[-3,1,-3,-5],[-4,-2,3,7],[0,2,-5,2]],
 [[-2,-3,3,5],[-1,4,-2,-6],[-3,1,1,2]],
 [[-2,0,1,4],[0,5,-4,-7],[-2,1,-2,-3]],
 [[2,2,-6,-2],[-2,-5,5,4],[0,4,-3,-4]],
 [[-2,-2,2,3],[0,4,-2,-4],[-1,1,-3,1]]
 ]
 const events:string[]=[]
 p.forEach((v,i)=>{
  const [a,b,c,d]=changes[i][v]
  lead+=a;trust+=b;risk+=c;load+=d
  if(i===3&&p[1]===0){lead+=5;load+=8;events.push('Extra code reached a saturated review queue. Five days of waiting erased the initial gain.')}
  if(i===5&&trust<50){lead+=3;events.push('Teams bypassed the rollout. Parallel release paths added three days.')}
  if(i===6&&load>72){risk+=8;events.push('Overloaded responders missed a recovery step. Change failures rose eight points.')}
  if(i===7&&p[3]===0&&p[5]===2){lead-=2;events.push('Contract tests let the pilot team release independently, saving two days.')}
  lead=Math.max(1,lead);risk=Math.max(1,risk);load=Math.min(100,load)
 })
 return {metrics:[lead,trust,risk,load],events}
}
