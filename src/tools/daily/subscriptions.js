import { validDate } from './weekly.js'

export const cycles = {weekly:'Weekly',monthly:'Monthly',quarterly:'Every 3 months',yearly:'Yearly'}
export const currencies = ['USD','EUR','GBP','PKR','INR','CAD','AUD','NZD','SGD','AED','SAR','ZAR','CHF']
export const states = ['Active','Paused','Cancelled']
const annual = {weekly:52,monthly:12,quarterly:4,yearly:1}
const DAY=86400000
export const blank=kind=>({kind,version:1,rows:[]})
export const fresh=today=>({name:'',amount:'',currency:'USD',cycle:'monthly',due:today,anchor:Number(today.slice(-2)),lead:'7',status:'Active',reviewed:false,note:''})
const safeText=(s,max)=>typeof s==='string'&&s.length<=max&&s===s.trim()&&![...s].some(c=>c.charCodeAt(0)<32||c.charCodeAt(0)===127)
export function toCents(s){
  if(typeof s!=='string'||!/^\d{1,7}(?:\.\d{1,2})?$/.test(s))throw Error('Enter a cost from 0 to 9999999.99, with up to two decimal places.')
  const [whole,decimal='']=s.split('.')
  return Number(whole)*100+Number(decimal.padEnd(2,'0'))
}
export const money=n=>(n/100).toFixed(2)
function lastDay(y,m){return new Date(Date.UTC(y,m+1,0)).getUTCDate()}
function dateAt(y,m,d){return new Date(Date.UTC(y,m,d)).toISOString().slice(0,10)}
export function validateSubscriptions(kind,d){
  if(kind!=='subscriptions'||d?.kind!==kind||d.version!==1||Object.keys(d).length!==3||!Array.isArray(d.rows)||d.rows.length>150||JSON.stringify(d).length>90000)throw Error('Choose the matching subscription backup with up to 150 short records.')
  for(const r of d.rows){
    if(!r||Object.keys(r).length!==10||!safeText(r.name,80)||!r.name||!safeText(r.note,180))throw Error('Enter a service name and use single-line notes (up to 180 characters).')
    toCents(r.amount)
    if(!currencies.includes(r.currency)||!Object.hasOwn(cycles,r.cycle)||!states.includes(r.status)||typeof r.reviewed!=='boolean')throw Error('Choose a supported currency, billing cycle and status.')
    if(!validDate(r.due)||!Number.isInteger(r.anchor)||r.anchor<1||r.anchor>31||typeof r.lead!=='string'||!/^\d{1,2}$/.test(r.lead)||Number(r.lead)>90)throw Error('Enter a valid date in 2000–2099, a billing day from 1–31 and 0–90 review days.')
    if(r.cycle!=='weekly'){
      const [y,m,d]=r.due.split('-').map(Number)
      if(d!==Math.min(r.anchor,lastDay(y,m-1)))throw Error('Billing day must match the renewal date (or the last day of a shorter month).')
    }
  }
}
export function reviewDate(r){
  return new Date(Date.parse(r.due)-Number(r.lead)*DAY).toISOString().slice(0,10)
}
export function nextCycle(r){
  if(!validDate(r.due)||!Object.hasOwn(cycles,r.cycle)||!Number.isInteger(r.anchor)||r.anchor<1||r.anchor>31)throw Error('Check the renewal date and billing cycle.')
  let next
  if(r.cycle==='weekly')next=new Date(Date.parse(r.due)+7*DAY).toISOString().slice(0,10)
  else{
    const [y,m]=r.due.split('-').map(Number)
    const date=new Date(Date.UTC(y,m-1+({monthly:1,quarterly:3,yearly:12}[r.cycle]),1))
    const year=date.getUTCFullYear(),month=date.getUTCMonth()
    next=dateAt(year,month,Math.min(r.anchor,lastDay(year,month)))
  }
  if(!validDate(next))throw Error('The next renewal falls outside the supported 2000–2099 dates.')
  return {...r,due:next,reviewed:false}
}
export function summary(d,today){
  const totals=new Map()
  let review=0,overdue=0
  const list=d.rows.map((r,id)=>{
    const active=r.status==='Active',action=reviewDate(r)
    if(active){
      totals.set(r.currency,(totals.get(r.currency)||0)+toCents(r.amount)*annual[r.cycle])
      if(!r.reviewed&&action<=today)review++
      if(r.due<today)overdue++
    }
    const label=!active?r.status:r.due<today?'Renewal date passed':r.due===today?'Renews today':r.reviewed?'Reviewed':action<=today?'Review due':'Upcoming'
    return {r,id,action,label,active,sort: r.reviewed?r.due:action}
  }).sort((a,b)=>Number(b.active)-Number(a.active)||a.sort.localeCompare(b.sort)||a.id-b.id)
  return {list,review,overdue,totals:[...totals].sort(([a],[b])=>a.localeCompare(b)).map(([currency,cents])=>({currency,year:money(cents),month:money(Math.round(cents/12))}))}
}
// Quotes protect commas; prefix formula-like values so a spreadsheet will not execute notes.
function quote(value){
  const raw=String(value)
  return '"'+(/^[\s]*[=+\-@]/.test(raw)?"'"+raw:raw).replaceAll('"','""')+'"'
}
export function subscriptionCsv(data,today){
  const headers=['Service','Currency','Cost per charge','Billing cycle','Next recorded renewal','Review by','Status','Reviewed','Review note']
  const {list}=summary(data,today)
  return [headers,...list.map(({r,action})=>[r.name,r.currency,r.amount,cycles[r.cycle],r.due,action,r.status,r.reviewed?'Yes':'No',r.note])].map(row=>row.map(quote).join(',')).join('\r\n')
}
