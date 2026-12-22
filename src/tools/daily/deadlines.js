import {validDate} from './weekly.js'
export const stages={
  gifts:['Idea','Bought','Wrapped','Given'],
  study:['To do','In progress','Ready','Submitted']
}
export const start=kind=>({version:1,kind,rows:[]})
export const entry=(kind,due)=>({name:'',group:'',due,note:'',stage:stages[kind][0],plan:'',actual:kind==='study'?'0':''})
const money=s=>typeof s==='string'&&/^\d{1,7}(\.\d{1,2})?$/.test(s)
const minutes=s=>typeof s==='string'&&/^\d{1,5}$/.test(s)
const cents=s=>Math.round(Number(s)*100)
const amount=n=>(n/100).toFixed(2)
const duration=n=>Math.floor(n/60)+'h '+n%60+'m'
const valid=(s,n)=>typeof s==='string'&&s.length<=n&&s===s.trim()&&!/\s{1}/.test(s.replaceAll(' ',''))
export function check(kind,d){
  if(!Object.hasOwn(stages,kind)||d?.version!==1||d.kind!==kind||Object.keys(d).length!==3||!Array.isArray(d.rows)||d.rows.length>150||JSON.stringify(d).length>60000)throw Error('Use the matching planner and up to 150 short entries.')
  for(const r of d.rows){
    if(!r||Object.keys(r).length!==7||!valid(r.name,60)||!r.name||!valid(r.group,50)||!r.group||!valid(r.note,120))throw Error('Enter a title and a recipient or course. Use a single line per field.')
    if(!validDate(r.due)||!stages[kind].includes(r.stage))throw Error('Choose a valid stage and date from 2000 through 2099.')
    if(kind==='gifts'){
      if(!money(r.plan)||(r.stage==='Idea'?r.actual!=='':!money(r.actual)))throw Error('Enter a budget and, for purchased gifts, the final cost. Use up to seven digits and two decimals.')
    }else if(!minutes(r.plan)||!Number(r.plan)||!minutes(r.actual))throw Error('Estimate 1–99999 minutes. Enter 0–99999 minutes worked.')
  }
}
export function overview({kind,rows},today){
  const gift=kind==='gifts'
  let planned=0,spent=0,left=0,late=0
  const list=rows.map((r,id)=>{
    const open=r.stage!==stages[kind].at(-1)
    const overdue=open&&r.due<today
    if(overdue)late++
    const p=gift?cents(r.plan):Number(r.plan)
    const a=gift?cents(r.actual):Number(r.actual)
    const remaining=gift?(r.stage==='Idea'?p:0):(open?Math.max(0,p-a):0)
    planned+=p
    spent+=a
    left+=remaining
    const info=gift?'Budget '+amount(p)+(r.actual?' · Paid '+amount(a):''):
      duration(a)+' worked · '+(open&&!remaining?'Review estimate':duration(remaining)+' left')
    return {r,id,open,label:r.stage+(overdue?' · Overdue':open&&r.due===today?' · Today':''),
      detail:r.group+' · '+r.due+' · '+info}
  }).sort((a,b)=>Number(b.open)-Number(a.open)||a.r.due.localeCompare(b.r.due))
  const diff=planned-spent-left
  const summary=late+' overdue · '+(gift?
    'Budget '+amount(planned)+' · Paid '+amount(spent)+' · Forecast '+amount(spent+left)+' · '+amount(Math.abs(diff))+(diff<0?' over':' spare'):
    duration(left)+' remaining · '+duration(spent)+' worked · '+list.filter(x=>x.open).length+' open')
  return {list,summary,report:[kind+' · '+today,summary,...list.map(x=>[x.r.name,x.label,x.detail,x.r.note].join(' | '))].join('\n')}
}
