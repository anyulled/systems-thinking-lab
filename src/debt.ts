export function forecast(budget:number, start=1){
 let debt=40, total=0
 return Array.from({length:12},(_,i)=>{
   const rework=Math.min(100,debt/4)
   const cleanup=i+1<start?0:Math.min(budget,debt,100-rework)
   const features=100-rework-cleanup
   debt+=features*.2-cleanup
   total+=features
   return {features,total,debt,rework,cleanup}
 })
}
