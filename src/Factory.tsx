import {CodeXml,ScanSearch,Check} from 'lucide-react'
const stages=[['Development','#94baff','#5787de'],['Code review','#ffca78','#e19537'],['Testing','#7adac0','#38aa93']]
export default function Factory({rates,queues,running}:{rates:number[],queues:number[],running:boolean}){
 return <svg className={running?'moving':''} viewBox="0 0 660 238" role="img" aria-label={stages.map(([title],i)=>title+' capacity '+rates[i]+' per day').join(', ')}>
 <defs>
 <pattern id="grid" width="17" height="17" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1" fill="#d9dee4"/></pattern>
 <pattern id="rollers" width="15" height="16" patternUnits="userSpaceOnUse"><circle cx="7" cy="8" r="4" fill="white" stroke="#29374b" strokeWidth="1.5"/></pattern>
 <g id="box" stroke="#23334c" strokeWidth="1.7" strokeLinejoin="round"><path fill="#fff3d4" d="M0 0l8 -6h22l-8 6Z"/><path fill="#edb770" d="M22 0l8 -6v20l-8 6Z"/><path fill="#ffda98" d="M0 0h22v20H0Z"/><path fill="white" d="M8 0l8 -6h6l-8 6v7H8Z"/></g>
 </defs>
 <rect width="660" height="238" fill="url(#grid)"/>
 <g stroke="#23334c" strokeWidth="2" strokeLinejoin="round">
 <path d="M24 144l15 -11h596l-9 13" fill="#dde5f1"/>
 <rect x="18" y="144" width="624" height="16" rx="8" fill="#bac8d9"/>
 <rect x="21" y="144" width="616" height="16" fill="url(#rollers)"/>
 {[27,160,368,578].map(x=><g key={x}><g className="cargo"><use href="#box" x={x} y={123}/></g></g>)}
 {[0,1].map(i=><g key={i} transform={'translate('+(215+i*210)+' 123)'}>{Array.from({length:Math.min(8,Math.ceil(queues[i]/20))},(_,j)=><use key={j} href="#box" x={j%2*31} y={-Math.floor(j/2)*22}/>)}</g>)}
 {stages.map(([name,color,shade],i)=>{
 const Icon=[CodeXml,ScanSearch,Check][i]
 return <g key={name} transform={'translate('+(113+i*210)+' 0)'}>
 <ellipse cy="168" rx="64" ry="6" fill="#263954" opacity=".1" stroke="none"/>
 <path fill={shade} d="M-51 64l15-11h88l11 9v92l-15 12h-8V96h-80v68h-11Z"/>
 <path fill={color} d="M-51 64l15-11h88L39 64Z"/>
 <path fill={color} d="M-51 166V71q0-7 7-7h85q7 0 7 7v95H32v-45h-67v45Z"/>
 <path d="M-35 142v-21h67v7h-60Z" fill="#495972"/>
 <rect x="-36" y="74" width="48" height="37" rx="6" fill="white"/>
 <Icon x="-26" y="79" width="28" height="28" strokeWidth="2"/>
 <circle cx="30" cy="82" r="5" fill="#fff"/>
 <path d="M23 95h14m-14 6h14m-14 6h14M-50 155h14m69 0h14"/>
 <path fill={shade} d="M-18 53V41h28v12"/><path d="M-14 42V31q0-7 7-7h6q7 0 7 7v11Z" fill={color}/><path d="M-9 35v-4" stroke="white" strokeLinecap="round"/>
 <g textAnchor="middle" stroke="none" fill="#19283f" fontWeight="750" fontSize="17"><text y="199">{name}</text><text y="221" fontWeight="500" fontSize="15">{rates[i]} PRs/day</text></g>
 </g>})}</g></svg>
}
