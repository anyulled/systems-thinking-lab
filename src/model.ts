// Unlimited backlog. Same-day handoffs. Neither testing nor review can reject work.
export function simulate(day:number, speed:number, capacity=18){
 const created=16*speed, reviewed=Math.min(created,capacity), shipped=Math.min(reviewed,20)
 return {created,reviewed,shipped,waiting:(created-reviewed)*day,testing:(reviewed-shipped)*day,total:shipped*day}
}
