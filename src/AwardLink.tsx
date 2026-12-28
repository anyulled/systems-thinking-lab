import {Award} from 'lucide-react'
import {useEffect,useState} from 'react'
import {issueDate,readProgress} from './learning'

export default function AwardLink({showLocked=false}){
 const [earned,set]=useState(false)
 useEffect(()=>{
  function sync(){
   try{set(Boolean(issueDate(localStorage,readProgress(localStorage))))}catch{set(false)}
  }
  sync()
  window.addEventListener('storage',sync)
  window.addEventListener('pageshow',sync)
  window.addEventListener('progress-saved',sync)
  return ()=>{window.removeEventListener('storage',sync);window.removeEventListener('pageshow',sync);window.removeEventListener('progress-saved',sync)}
 },[])
 if(!earned&&!showLocked)return null
 return <a className="lessonLink award-link" href="/certificate/"><Award size={23}/><span>{earned?'Print your certificate':'Certificate of completion'}<small>{earned?'Personalise or save as PDF':'View completion requirements'}</small></span> →</a>
}
