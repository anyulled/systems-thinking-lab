import {depth} from './depth'
import {useState,type ReactNode} from 'react'
import {Activity,AlarmClock,ArrowRight,Boxes,Bug,Check,Clock3,Cloud,CodeXml,Database,FileCheck2,Flame,GitBranch,KeyRound,Mail,Monitor,Package,Pause,Play,RefreshCw,Scale,Server,ShieldCheck,Smartphone,Timer,TriangleAlert,Users,Wrench,type LucideIcon} from 'lucide-react'
import {Button} from './ui/button'
import {models} from './models'
import {lessons} from './catalog'
import './illustrations.css'
const blue='#92bbff',gold='#ffd177',green='#74dbc0',red='#ff9684',violet='#c6afff',white='#fafcff',ink='#213450'
const colors=[blue,green,gold,violet,red]
const many=(n:number,f:(i:number)=>ReactNode)=>Array.from({length:n},(_,i)=><g key={i}>{f(i)}</g>)
const fmt=(x:number)=>String(+x.toFixed(2))
const label=(x:number,y:number,s:ReactNode,size=17)=> <text x={x} y={y} fontSize={size} textAnchor="middle" stroke="none" fill="var(--artInk)" fontWeight="750">{s}</text>
const wire=(d:string,on=true)=> <g fill="none" strokeWidth="3" stroke="var(--wire)"><path d={d} opacity=".35"/>{on&&<path d={d} strokeDasharray="6 10" className="current" markerEnd="url(#pointer)"/>}</g>
const path=(a:number,b:number,y=94,on=true)=>wire('M'+a+' '+y+'H'+b,on)
const chip=(x:number,y:number,Icon:LucideIcon,c=blue,r=32)=> <g transform={'translate('+x+' '+y+') scale('+r/32+')'}>
 <rect x="-32" y="-26" rx="10" width="64" height="64" fill={c}/><rect x="-32" y="-32" rx="10" width="64" height="63" fill={c}/>
 <path d="M-23 -25h36" stroke="white" opacity=".7" strokeWidth="3"/>
 <Icon x="-18" y="-18" width={36} height={36} stroke={ink} strokeWidth={2}/></g>
function reservoir(x:number,n:number,max:number,c:string,name:string,hidden:boolean){
 const h=hidden?0:94*Math.min(1,n/max)
 return <g transform={'translate('+x+' 0)'}>
 <ellipse cy="152" rx="57" ry="7" fill="var(--wire)" opacity=".15" stroke="none"/>
 <rect x="-48" y="36" width="96" height="110" rx="10" fill="#e1edfc"/>
 <rect x="-42" y={139-h} width="84" height={h} rx={Math.min(4,h/2)} fill={c} stroke="none" className="water"/>
 {many(5,i=><path d={'M-47 '+(49+i*21)+'h12'}/>)}
 <rect x="-54" y="29" width="108" height="13" rx="5" fill={c}/>
 <rect x="-31" y="76" rx="8" width="62" height="32" fill={white}/><text x="0" y="99" textAnchor="middle" stroke="none" fontWeight="800" fill={ink} fontSize="18">{hidden?'?':fmt(n)}</text>
 {label(0,182,name)}</g>
}
function cells(x:number,y:number,n:number,cols:number,paint:(i:number)=>string,d=20){
 return many(n,i=><g transform={'translate('+(x+i%cols*d)+' '+(y+Math.floor(i/cols)*d)+')'}>
 <rect width={d-4} height={d-4} rx={d*.16} fill={paint(i)} strokeWidth="1.5"/><path d={'M3 3h'+(d-10)} stroke="white" opacity=".7"/></g>)
}
function clock(x:number,y:number,f:number,c:string,r=57){
 const end=2*Math.PI*f
 return <g transform={'translate('+x+' '+y+') scale('+r/57+')'}>
 <circle r="57" cy="5" fill={c}/><circle r="57" fill={white}/>
 <circle r="39" fill="none" stroke={c} strokeWidth="27" strokeDasharray={Math.min(f,1)*245.04+' 246'} transform="rotate(-90)"/>
 {many(12,i=><path transform={'rotate('+30*i+')'} d="M0 -51v6"/>)}
 <path d={'M0 0L'+42*Math.sin(end)+' '+(-42*Math.cos(end))} strokeWidth="4"/><circle r="6" fill={gold}/></g>
}
function people(x:number,y:number,n:number,cols:number,c:string,d=26){
 return many(n,i=><g transform={'translate('+(x+i%cols*d)+' '+(y+Math.floor(i/cols)*d)+') scale('+d/30+')'}>
 <path d="M-11 11v-4a11 9 0 0 1 22 0v4z" fill={c}/><circle cy="-6" r="7" fill={white}/></g>)
}
function topology(n:number,k:number,focus:number,staff:boolean,total:number){
 const pts=Array.from({length:n},(_,i)=>[270+172*Math.cos(i*2*Math.PI/n),91+64*Math.sin(i*2*Math.PI/n)])
 return <>{pts.map(([x,y],i)=>pts.slice(i+1).map(([u,v],j)=><path key={i+'-'+j} d={'M'+x+' '+y+'L'+u+' '+v} stroke="var(--wire)" strokeWidth={focus===i||focus===i+j+1?3:1.5} opacity={focus===i||focus===i+j+1?1:.22}/>))}
 {pts.map(([x,y],i)=><g key={i} transform={'translate('+x+' '+y+')'}>
 {i===focus&&<circle r="26" fill="none" stroke="var(--wire)" strokeDasharray="4 3"/>}
 {staff?people(0,0,1,1,i<6?blue:gold,30):<><rect x="-24" y="-15" width="48" height="30" rx="8" fill={colors[i%5]}/>{many(Math.min(k,total-i*k),j=><circle cx={(j-(Math.min(k,total-i*k)-1)/2)*7} r="2.5" fill={ink} stroke="none"/>)}</>}</g>)}
 {label(270,196,staff?'Blue · existing     Gold · new':'One box per team · one dot per service',16)}</>
}
type Props={id:number,settings:number[],values:number[],predict?:boolean}
export default function Illustration({id,settings:[a,b],values:v,predict=false}:Props){
 const [paused,pause]=useState(false),[focus,select]=useState(0)
 const [p,q,r]=v
 const slug=lessons[id].slug
 const tank=(x:number,n:number,max:number,c:string,name:string)=>reservoir(x,n,max,c,name,predict)
 const network=id===3||id===12
 const n=id===3?p:6+a
 const active=focus%n
 const meter=(x:number,value:number,max:number,c:string)=> <g><rect x={x} y="32" width="42" height="122" fill={white} rx="6"/><rect x={x+5} y={149-112*value/max} width="32" height={112*value/max} fill={c} stroke="none"/></g>
 const trio=(icons:LucideIcon[],names:string[],shade=[blue,gold,green],loop=false)=> <>
 {path(117,224)}{path(312,419)}{loop&&wire('M462 53V22H76V52')}
 {icons.map((icon,i)=><g key={i}>{chip(76+193*i,94,icon,shade[i],37)}{label(76+193*i,172,names[i])}</g>)}</>
 let art:ReactNode,caption=''
 switch(slug){
 case 'technical-debt':
 art=<>{path(106,202,83,a>0)}{path(329,428,83,q>0)}{chip(65,82,CodeXml)}{tank(266,p,400,gold,'Debt · hours')}{chip(470,82,Wrench,green)}
 {label(68,146,'Shortcuts')}{label(471,146,'Cleanup')}{label(153,63,'+'+fmt(a))}{label(381,63,'−'+fmt(q))}
 </>
 caption='Sprint '+b+' · New debt comes from feature work. Rework used '+fmt(r)+' hours before cleanup could begin.'
 break
 case 'checkout':
 {const rows=Math.ceil(a/5),rowY=(i:number)=>94+(Math.floor(i/5)-(rows-1)/2)*41
 const pos=(i:number)=>[135+(i%5)*65,rowY(i)]
 const [lastX,lastY]=pos(a-1)
 art=<>{wire('M71 94H94V'+rowY(0)+'H116')}{wire('M'+(lastX+18)+' '+lastY+'H445V94H459')}
 {chip(39,94,Smartphone,blue,26)}{chip(494,94,Check,green,28)}
 {many(a,i=>{const [x,y]=pos(i)
 return <>{i>0&&(i%5?path(x-45,x-19,y):wire('M414 '+(y-41)+'H427V'+(y-20)+'H110V'+y+'H116'))}{chip(x,y,Server,i===a-1?green:blue,14)}</>})}
 {label(270,197,'All '+a+' calls required · '+b+'% each')}</>}
 caption='Every service is a gate. One failed call stops the entire checkout.'
 break
 case 'teams':case 'staffing':
 art=topology(n,id===3?b:1,active,id===12,a)
 caption=predict&&id===3?'Trace the highlighted team’s connections. Count each pair only once.':id===3?'Team '+(active+1)+' owns '+Math.min(b,a-active*b)+' services and coordinates with '+(n-1)+' other teams.':'Engineer '+(active+1)+' has '+(n-1)+' potential coordination paths per week over '+b+' weeks.'
 break
 case 'firefighting':
 art=<>{trio([Bug,Flame,RefreshCw],[predict?'Faults':p+' faults',predict?'Pages':q+' pages','Restart'],[p?gold:green,q?red:green,blue],true)}{label(268,47,'Restart leaves causes in place',15)}{many(5,i=><rect x={210+i*25} y={187} width={21} height={10} rx={2} fill={a>=4*(i+1)?green:white}/>)}</>
 caption='Week '+b+' · '+a+' prevention hours per week. Each green block funds four hours of prevention. Partial work carries over.'
 break
 case 'shared-builds':
 art=<>{people(30,94-15*(Math.ceil(a/3)-1),a,3,blue,30)}{path(121,205)}{tank(265,r,640,gold,'Builds waiting')}{path(324,400)}
 {many(4,i=>chip(430+52*(i%2),68+52*Math.floor(i/2),Server,green,21))}{label(71,182,'Teams')}{label(455,182,'40 builds/h')}</>
 caption=a+' teams submit '+b+' builds each per hour. The tank holds work left after eight hours.'
 break
 case 'feedback':
 art=<>{chip(72,95,Activity)}{path(109,203)}{chip(249,95,RefreshCw,gold)}{path(291,365)}
 {cells(378,44,30,6,i=>i<q?i<12?green:red:white,22)}{wire('M453 39V15H72V54')}
 {label(76,166,'Sensor')}{label(249,166,'Correct '+b+'%')}{label(444,180,'Replicas')}{label(257,39,a+' ticks of lag',16)}</>
 caption='The controller uses the latest available count. Green cells fill the target of 12. Coral cells exceed it.'
 break
 case 'work-in-progress':case 'migration':
 art=id===7?<>{tank(77,r,120,gold,'Outside')}{path(134,211)}{tank(270,p,130,blue,'Active')}{path(326,403)}{tank(461,q,180,green,'Finished')}</>:<>
 {chip(64,58,Database)}{chip(64,144,Database,violet)}{wire('M100 58H154V93H208')}{wire('M100 144H154V93H208')}{tank(270,p,340,gold,'Discrepancies')}{path(326,414,94,b>0)}{chip(461,94,FileCheck2,green)}{label(460,182,'Repaired')}</>
 caption=id===7?'Day 10 · Read each container as a stock. The first arrow admits '+a+' tickets per day and the team can finish up to '+b+'.':'Two ledgers feed one reconciliation queue. Daily inflow is '+a+' and repair capacity is '+b+'.'
 break
 case 'purpose':case 'platform':case 'decision-rights':
 {const approval=id===8,local=id===9
 const total=approval||local?10:a,split=approval?q:local?a:v[1],limit=approval?q:local?p:q+r
 art=<>{chip(62,95,approval?Clock3:local?Boxes:Users)}{path(102,165)}
 {cells(175,96-12*Math.ceil(total/8),total,8,i=>i<split?green:i<limit?blue:gold,24)}
 {path(376,433)}{chip(477,95,approval?FileCheck2:local?Wrench:Scale,gold)}
 {label(70,174,approval?a+'% full':local?'Platform':'Local')}{label(270,186,total+(local?' cases':' requests'))}{label(469,174,approval?b+' sign-offs':local?'Team':'Board')}</>
 caption=approval?'Green requests clear both staffing and approval. Gold requests wait.':local?'Green uses platform responses, blue uses local ones and gold needs escalation.':'Green decisions stay local, blue go to the board and gold wait for capacity.'
 break}
 case 'rollout':case 'perspectives':case 'cohorts':
 {const first=id===10?a:id===11?q:a,second=id===11?p:100
 art=<>{cells(42,29,100,20,i=>i<first?id===11?green:blue:i<second?id===11?gold:violet:white,20)}
 {chip(486,79,id===10?Timer:id===11?FileCheck2:Smartphone,id===11?green:gold,26)}
 {label(265,165,id===10?'Pilot · '+a+'%':id===11?'Verified / unverified / open':'Mobile · '+a+'%     Desktop · '+(100-a)+'%')}
 {label(265,190,id===10?b+' min until rollback':id===11?'100 support requests':b+'% mobile errors · 1% desktop',15)}</>
 caption=id===10?'Each blue cell exposes 100 users. Four out of each exposed hundred lose access until rollback.':id===11?'Green means verified. Gold means closed without resolution. White remains open.':'Each square is 1% of traffic. Blue represents mobile and purple represents desktop.'
 break}
 case 'release':case 'batches':
 art=<>{cells(32,94-12*Math.ceil((id===13?p:a)/8),id===13?p:a,8,()=>blue,24)}
 {path(230,287)}{chip(334,94,Package,gold,37)}{path(378,424)}{clock(474,94,b/(id===13?60:100),red,42)}
 {label(124,182,'Changes')}{label(333,182,'Batch')}{label(467,182,id===13?b+' min':b+'% risk')}</>
 caption=id===13?'Each release groups four changes per day. A rollback reverses the whole package.':'Each square has the same independent chance of a defect. The dial shows risk per change.'
 break
 case 'limits':case 'underinvestment':
 art=<>{id===14?people(28,92-12*(Math.ceil(a/6)-1),a,6,blue,24):cells(20,88-7*Math.ceil(a/10),a,10,i=>i<q?blue:gold,14)}{path(174,235)}{chip(278,94,id===14?Users:Mail,(id===14?q:p)>0?gold:green,38)}{path(322,396)}{chip(448,94,Check,green,38)}
 {label(91,182,a+(id===14?' referrals':' signups'))}{label(278,182,id===14?b+' mentor h':b+' agents')}{label(448,182,id===14?'Activated':'Assisted')}</>
 caption=id===14?'Each pair of mentor hours opens a place for one team.':'Each square represents one signup. Each agent can help ten people. Unserved customers leave the measurement boundary.'
 break
 case 'fixes':
 art=<>{chip(73,98,Cloud,blue)}{path(111,206,98,a>0)}{chip(250,98,RefreshCw,gold)}
 {many(b,i=>wire('M287 98Q350 '+(98+(i-(b-1)/2)*50)+' 416 98',a>0))}
 {chip(463,98,Server,p>0?red:green)}{wire('M464 57V18H252V57',p>0)}
 {label(73,177,a+' failures')}{label(250,177,b+' retries')}{label(461,177,'80 slots')}</>
 caption='Each branch repeats the failed calls. Excess attempts can feed a second wave.'
 break
 case 'drift':
 art=<>{many(5,i=><path stroke="var(--wire)" opacity=".25" d={'M65 '+(31+30*i)+'H472'}/>)}
 <path d="M65 61H475" stroke={green} strokeWidth="5"/>
 <path d={'M65 31'+Array.from({length:a},(_,i)=>'H'+(65+(i+1)*390/Math.max(1,a))+'v'+b*3).join('')+'H479'} fill="none" stroke={red} strokeWidth="4"/>
 {label(270,191,'Green · actual 89%     Coral · target')}{label(39,36,'99')}{label(39,157,'59')}</>
 caption='Each step lowers the target by '+b+' percentage points. The actual success rate stays fixed.'
 break
 case 'escalation':
 art=<>{chip(61,92,Users,blue)}{chip(479,92,Users,violet)}{path(98,155)}{wire('M440 94H375')}
 {cells(172,46,40,8,i=>i<4+2*a*b?i%2?blue:violet:white,25)}
 {label(66,173,'Team A')}{label(270,180,'40 slots')}{label(474,173,'Team B')}</>
 caption='Each side promotes '+b+' extra tickets per round. White slots are still available to routine work.'
 break
 case 'advantage':
 art=<>{chip(82,98,Database,gold)}{wire('M121 98H170V51H219')}{wire('M170 98V148H219')}
 {chip(254,51,Users,blue,25)}{chip(254,148,Users,violet,25)}
 {cells(301,32,20,10,i=>i<a/5?blue:white,19)}{cells(301,130,20,10,i=>i<(100-a)/5?violet:white,19)}
 {label(84,166,b+' days')}{label(394,92,'Winner · '+a+'%')}{label(394,191,'Challenger · '+(100-a)+'%')}</>
 caption='Each square is 5% of available engineering time. Both pilots have identical productivity.'
 break
 case 'adversaries':
 art=<>{chip(78,98,CodeXml)}{chip(465,98,ShieldCheck,green)}
 {wire('M78 56V27H465V56',a>0)}{wire('M465 142V174H78V142',b*a>0)}
 {label(270,53,a+' contract breaks')}{label(270,159,b+' checks per break')}{chip(270,97,TriangleAlert,gold,23)}</>
 caption='Providers bypass gates. Consumers respond with defensive checks. Follow both directions of the relationship.'
 break
 case 'little':
 art=<>{cells(36,94-10*Math.ceil(a/10),a,10,()=>blue,20)}{path(242,301)}
 {clock(363,94,Math.min(p/60,1),gold,50)}{path(419,464)}{chip(502,94,Check,green,23)}
 {label(133,181,a+' active')}{label(361,181,'Mean time')}{label(493,181,b+'/day')}</>
 caption='Each square is a change in flight. The dial spans 60 working days and shows the average, including blocked time.'
 break
 case 'variance':
 art=<>{[a,20-a].map((count,i)=><g key={i} transform={'translate('+(i*270)+' 0)'}>
 {cells(27,41,20,5,j=>j<count?blue:white,25)}{meter(177,Math.min(b,count+(i?p:0)),b,green)}
 {label(136,185,'Day '+(i+1)+' · '+count+' arrivals')}</g>)}<path d="M270 25v151" stroke="var(--wire)" strokeDasharray="5 6"/></>
 caption='Blue squares arrive that day. Green shows the share of '+b+' review slots used, including carried work.'
 break
 case 'fanout':
 art=<>{many(a,i=>{const y=95+(i-(a-1)/2)*Math.min(33,147/Math.max(a-1,1));return <>{wire('M99 95C160 95 166 '+y+' 252 '+y+'H288C365 '+y+' 380 95 436 95')}<circle cx="270" cy={y} r={Math.min(9,65/a)} fill={gold}/></>})}
 {chip(59,95,Monitor)}{chip(478,95,Timer,gold)}{label(270,196,a+' parallel calls · '+b+'% slow each')}</>
 caption='The page waits at the join until the last required response arrives.'
 break
 case 'budget':
 art=<>{clock(126,93,Math.min(1,a/b),a>b?red:blue)}{path(195,277)}{tank(342,p,200,green,'Remaining')}{tank(475,r,200,red,'Excess')}{label(128,182,a+' of '+b+' used')}</>
 caption='A full dial means the allowance has been spent. Additional errors collect in the excess tank.'
 break
 case 'sampling':
 art=<><rect x="30" y="65" width="480" height="56" fill={white} rx="6"/>
 <rect x="150" width={a*4} y="66" height="54" fill={red} stroke="none"/>
 {many(Math.floor(120/b)+1,i=><g transform={'translate('+(30+4*i*b)+' 0)'}><path d="M0 47V139" stroke="var(--wire)" strokeWidth="3"/><circle cy="47" r="7" fill={i*b>=30&&i*b<30+a?gold:blue}/></g>)}
 {label(61,166,'0 s')}{label(269,166,'60 s')}{label(473,166,'120 s')}</>
 caption='One possible timing. The outage begins at 30 s. Gold probes hit it. The probability model averages over all start times.'
 break
 case 'options':
 art=<>{many(12,i=><g transform={'translate('+(32+i*40)+' 0)'}><rect y="26" width="34" height="118" fill={white} rx="5"/><rect y={142-b*5} width="30" x="2" height={b*5} fill={i<a?gold:green} stroke="none"/>{label(17,169,i+1,15)}</g>)}
 <path d={'M'+(29+40*a)+' 14v135'} stroke="var(--wire)" strokeWidth="4"/>{label(270,196,'Weeks · '+b+' benefit per week',16)}</>
 caption='The launch line separates missed benefit in gold from captured benefit in green.'
 break
 case 'redundancy':
 art=<>{chip(52,97,Users,blue,27)}{path(87,165)}{chip(207,96,KeyRound,gold)}
 {many(2,i=><>{wire('M245 96H310V'+(48+96*i)+'H380')}{chip(418,48+96*i,Cloud,green,27)}{label(492,54+96*i,a+'%')}</>)}
 {label(195,172,'Identity · '+b+'%')}</>
 caption='Percentages show outage risk. The same identity service sits upstream of both regions.'
 break
 case 'monolith':
 art=<>{many(a,i=>{const x=51+i%8*62,y=a>8?57+81*Math.floor(i/8):95;return <>{i%8>0&&path(x-39,x-19,y)}{chip(x,y,Boxes,colors[i%5],19)}</>})}
 {a>8&&wire('M507 57H520V98H18V138H28')}{label(269,190,a+' services · '+b+' h per release')}</>
 caption='One rule changes across every service. Each link crosses an ownership boundary.'
 break
 case 'golden-path':
 art=<>{chip(66,95,Users)}{path(105,206)}{chip(247,95,GitBranch,violet)}
 {wire('M285 95H333V49H420',b<100&&a>0)}{wire('M333 95V146H420',b>0&&a>0)}
 {chip(458,49,Check,green,26)}{chip(458,146,Wrench,gold,26)}
 {label(66,163,a+' teams')}{label(246,164,'Standard')}{label(370,30,100-b+'%')}{label(371,172,b+'%')}</>
 caption='Green follows the standard path. Gold needs four extra support hours per exception.'
 break
 case 'fatigue':
 art=<>{chip(66,93,AlarmClock,red)}{path(108,192)}{clock(265,92,Math.min(1,r/480),red)}{path(333,408,94,p>0)}{chip(458,93,Wrench,green)}
 {label(68,180,a+' pages')}{label(266,180,'8 h shift')}{label(461,180,'Prevention')}</>
 caption='Coral consumes the shift in '+b+'-minute interruptions. White time remains for prevention.'
 break
 default:{
 const d=depth[id-35],left=d[8],right=d[9]
 const icons:[LucideIcon,LucideIcon][]=[[CodeXml,Users],[FileCheck2,RefreshCw],[Package,Flame],[Server,Timer],[Users,ShieldCheck],[Cloud,Server],[Server,RefreshCw],[Boxes,TriangleAlert],[Users,GitBranch],[AlarmClock,Wrench],[GitBranch,Wrench],[Scale,Boxes],[GitBranch,Clock3],[Package,TriangleAlert],[Mail,Clock3],[Mail,Server],[ShieldCheck,Users],[Cloud,ShieldCheck],[Boxes,Activity],[Users,FileCheck2],[RefreshCw,Users],[Cloud,Server],[Users,Activity],[GitBranch,Users],[Mail,KeyRound],[Users,RefreshCw],[Boxes,Wrench],[GitBranch,Timer],[Users,Clock3],[CodeXml,Activity]]
 const [I,J]=icons[id-35]||[Activity,Scale]
 const limit=Math.max(1,...[0,a,left[1],left[2]].flatMap(x=>[0,b,right[1],right[2]].map(y=>d[11](x,y)[0])))
 art=<>{chip(62,55,I,blue,26)}{chip(62,149,J,violet,26)}
 {label(176,34,a+' / '+left[2])}{label(176,128,b+' / '+right[2])}
 {many(2,i=><g transform={'translate(118 '+(47+i*94)+')'}><rect rx="6" width="114" height="14" fill={white}/><rect x="2" y="2" width={110*(i?b/right[2]:a/left[2])} height="10" rx="4" fill={i?violet:blue} stroke="none"/></g>)}
 {wire('M247 54H289V102H344')}{wire('M247 148H289V102H344')}
 {id===49||id===41?<><path d="M354 44V148H516" stroke="var(--wire)"/>
 <polyline stroke="var(--wire)" strokeWidth="4" points={Array.from({length:b+1},(_,i)=>(355+155*i/Math.max(1,b))+','+(146-100*d[11](a,i)[0]/Math.max(a,p,20))).join(' ')}/>
 {label(433,177,id===49?'Backlog':'Workers')}</>:tank(426,p,limit,green,'Result')}</>
 caption=left[0]+' · '+a+'  /  '+right[0]+' · '+b+'  →  '+d[10][0]+(predict?'':' · '+fmt(p))
 if(id===37){
 art=<><path d="M92 183L255 20L434 183Z" fill={blue}/>
 {many(4,i=><g><path d={'M90 '+(66+i*36)+'H440'} stroke="var(--wire)" strokeDasharray={i?'3 4':'10 4'}/>
 <text x="260" y={59+i*36} fill={ink} stroke="none" textAnchor="middle" fontWeight={800} fontSize={15}>{['Event','Pattern','Structure','Belief'][i]}</text></g>)}
 {cells(16,54,12,3,i=>i<a?gold:white,21)}{clock(482,98,b/100,red,40)}</>
 caption=a+' weekly batches · '+b+'% incident risk. The event is the visible tip. Policy and beliefs sit below the surface.'
 }else if(id===53){
 art=<>{many(5,i=>{const x=60+i*105;return <>{i<4&&path(x+35,x+68,89,i<Math.min(a,b)-1)}
 {chip(x,89,[Wrench,RefreshCw,Scale,Activity,ShieldCheck][i],i>=a?white:i<b?green:gold,30)}
 {label(x,36,'S'+(i+1))}{label(x,153,['Operate','Coordinate','Control','Explore','Policy'][i],15)}</>})}</>
 caption='Green functions have tested links. Gold functions lack a tested link. White functions are unstaffed. The row represents a checklist.'
 }else if([42,54,57].includes(id)){
 art=<><rect x="20" y="12" rx="20" width="500" height="184" stroke="var(--wire)" strokeDasharray="5 6" fill="none"/>
 {many(id===57?20:a,i=><g transform={'translate('+(71+i%5*99)+' '+(43+Math.floor(i/5)*42)+')'}><rect x="-40" y="-17" width="80" height="34" rx="7" fill={id===57?i<a?blue:i<p?green:white:id===42?i<b?red:blue:violet}/>
 {id===54?cells(-31,-12,10,5,j=>j<b?green:gold,13):chip(0,0,id===57?Users:Server,white,12)}</g>)}</>
 caption=id===57?'Blue teams initiate adoption. Green teams join in the first round. White teams remain outside.':id===42?'One box per cell, with unavailable cells marked in coral. The outer boundary contains the whole fleet.':'Each box is a product group. Green cases stay local and gold cases escalate.'
 }else if([35,40,50,51,52,55,64].includes(id)){
 art=<>{chip(80,87,I,blue,39)}{path(130,216,87,a>0)}{chip(265,87,J,gold,39)}{path(313,383,87,p>0)}
 {tank(448,p,limit,green,'Result')}{label(80,167,predict&&slug==='sociotechnical'?a+' builds':a,20)}
 {label(263,167,predict&&slug==='sociotechnical'?b+' approval slots':b,20)}</>
 }else if([38,44,45,46,47,61,62,63].includes(id)){
 art=<>{chip(83,68,I,blue)}{path(125,231,68)}{chip(267,68,J,gold)}{path(310,412,68)}{chip(457,68,Check,green)}
 {label(84,127,a)}{label(268,127,b)}{label(459,127,predict?'?':fmt(p))}
 <rect x="41" y="151" width="458" height="20" rx="7" fill={white}/><rect x="44" y="154" width={452*p/limit} height="14" rx="5" stroke="none" fill={green}/>
 {label(270,196,d[10][0],15)}</>
 }
 break
 }
 }
 const detail=id===1?'Debt remaining '+fmt(p)+' hours':models[slug].labels.map((l,i)=>l+' '+fmt(v[i])).join(', ')
 return <figure className={'lessonArt'+(paused?' still':'')}>
 <svg viewBox="0 0 540 210" role="img" aria-label={lessons[id].concept+'. '+caption+(predict?'':' '+detail)}>
 <defs><marker id="pointer" orient="auto" markerWidth="5" markerHeight="5" refX="4" refY="2.5"><path d="M0 0L5 2.5 0 5Z" fill="var(--wire)"/></marker></defs>
 <g fill="none" stroke={ink} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">{art}</g></svg>
 <figcaption><span>{caption}</span>
 {network&&n>1&&<Button variant="outline" aria-label={id===3?'Inspect next team':'Inspect next engineer'} onClick={()=>select((active+1)%n)}><ArrowRight size={17}/></Button>}
 {!network&&![10,11,16,17,18,22,25,26,32,37,42,54,57].includes(id)&&!(id===15&&a===0)&&<Button variant="outline" aria-label={paused?'Play diagram':'Pause diagram'} onClick={()=>pause(!paused)}>{paused?<Play size={15}/>:<Pause size={15}/>}</Button>}</figcaption>
 </figure>
}
