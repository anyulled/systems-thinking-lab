import {Checkbox} from './ui/checkbox'
import {RadioGroup,RadioGroupItem} from './ui/radio-group'
export function Pick({options,pick,choose,disabled=false}:{options:string[],pick:number,choose:(n:number)=>void,disabled?:boolean}){
 return <RadioGroup className="picks" aria-label="Choose one answer" disabled={disabled} value={String(pick)} onValueChange={v=>choose(Number(v))}>
 {options.map((text,i)=><label className="option" key={i}><RadioGroupItem value={String(i)}/>{text}</label>)}</RadioGroup>
}
export function Multi({text,checked,disabled,toggle}:{text:string,checked:boolean,disabled:boolean,toggle:()=>void}){
 return <label className="option multi"><Checkbox disabled={disabled} checked={checked} onCheckedChange={toggle}/>{text}</label>
}
