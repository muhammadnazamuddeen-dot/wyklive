import {validDate} from './weekly.js'

export const blank=kind=>({kind,version:1,rows:[]})
export const empty=(habit,date)=>habit?{name:'',goal:'3',dates:[],note:''}:
  {name:'',person:'',direction:'Lent',due:date,returned:'',note:''}
export function shift(date,n){
  return new Date(Date.parse(date)+86400000*n).toISOString().slice(0,10)
}
export function weekOf(date){
  if(!validDate(date))throw Error('Choose a date from 2000 through 2099.')
  const index=(new Date(date).getUTCDay()+6)%7
  return Array.from({length:7},(_,i)=>shift(date,i-index))
}
export function validate(kind,data){
  const habit=kind==='habits'
  if(!['habits','loans'].includes(kind)||data?.kind!==kind||data.version!==1||Object.keys(data).length!==3||
    !Array.isArray(data.rows)||data.rows.length>(habit?30:200))throw Error('Use a matching backup with up to '+(habit?30:200)+' entries.')
  const names=new Set()
  const good=(s,n)=>typeof s==='string'&&s.length<=n&&![...s].some(c=>c.charCodeAt(0)<32)
  for(const row of data.rows){
    if(!row||Object.keys(row).length!==(habit?4:6)||!good(row.name,60)||!row.name.trim()||!good(row.note,120))
      throw Error('Enter a name up to 60 characters and a note up to 120.')
    if(habit){
      const key=row.name.trim().toLowerCase()
      if(names.has(key))throw Error('Give each habit a different name.')
      names.add(key)
      if(typeof row.goal!=='string'||!/^[1-7]$/.test(row.goal))throw Error('Choose 1 to 7 whole days per week.')
      if(!Array.isArray(row.dates)||row.dates.length>5000||!row.dates.every(validDate)||new Set(row.dates).size!==row.dates.length)
        throw Error('Check for repeated or invalid dates. Keep up to 5,000 dates per habit.')
    }else{
      if(!good(row.person,50)||!row.person.trim()||!['Lent','Borrowed'].includes(row.direction))throw Error('Enter a nickname up to 50 characters and choose Lent or Borrowed.')
      if(!validDate(row.due)||(row.returned!==''&&!validDate(row.returned)))throw Error('Use a real return date from 2000 through 2099.')
    }
  }
  if(new TextEncoder().encode(JSON.stringify(data)).length>240000)throw Error('Workspace full. Export a backup and trim old records.')
}
export function toggle(row,date){
  if(!validDate(date))throw Error('Check the selected date.')
  return {...row,dates:row.dates.includes(date)?row.dates.filter(x=>x!==date):[...row.dates,date].sort()}
}
export function snapshot(data,today,week){
  const habits=data.kind==='habits'
  let done=0,late=0
  const list=data.rows.map((r,id)=>{
    if(habits){
      const hits=week.filter(d=>r.dates.includes(d))
      const met=hits.length>=Number(r.goal)
      if(met)done++
      return {id,r,open:!met,label:hits.length+' / '+r.goal+' days · '+(met?'Goal met':(Number(r.goal)-hits.length)+' left'),detail:hits.join(', ')}
    }
    if(r.returned)done++
    else if(r.due<today)late++
    return {id,r,open:!r.returned,label:r.returned?'Returned '+r.returned:(r.due<today?'Overdue · ':r.due===today?'Due today · ':'Due ')+r.due,
      detail:r.direction+(r.direction==='Lent'?' to ':' from ')+r.person}
  })
  if(!habits)list.sort((a,b)=>Number(b.open)-Number(a.open)||a.r.due.localeCompare(b.r.due))
  const summary=habits?done+' of '+list.length+' goals met':(list.length-done)+' open · '+late+' overdue'
  const report=[habits?week[0]+' to '+week[6]:'Items as of '+today,summary,...list.map(({r,label,detail})=>[r.name,detail,label,r.note].filter(Boolean).join(' | '))].join('\n')
  return {list,summary,report}
}
