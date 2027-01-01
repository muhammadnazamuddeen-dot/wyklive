import {validDate} from './weekly.js'
export const blank=kind=>({kind,version:1,nextId:1,rows:[]})
export const channels=['Instagram','Facebook','LinkedIn','TikTok','YouTube','Pinterest','X','Blog','Other']
export const formats=['Image','Carousel','Video','Text','Story','Article','Other']
export const statuses=['Idea','Draft','Ready','Published']
export const fresh=(day='')=>({id:0,day,time:'',channel:'Instagram',format:'Image',topic:'',caption:'',asset:'',status:'Idea'})
const limits={topic:100,caption:700,asset:160}
export function validateCalendar(kind,d){
 if(kind!=='content-calendar'||d?.kind!==kind||d.version!==1||Object.keys(d).length!==4||!Number.isSafeInteger(d.nextId)||d.nextId<1||d.nextId>1000000||!Array.isArray(d.rows)||d.rows.length>150||new TextEncoder().encode(JSON.stringify(d)).length>180000)throw Error('Use a matching content calendar with up to 150 posts and 180 KB of text.')
 const ids=new Set()
 for(const r of d.rows){
  if(!r||Object.keys(r).length!==9||!Number.isSafeInteger(r.id)||r.id<1||r.id>=d.nextId||ids.has(r.id))throw Error('Invalid or duplicate post ID.')
  if(!validDate(r.day)||typeof r.time!=='string'||(r.time!==''&&!/^([01]\d|2[0-3]):[0-5]\d$/.test(r.time)))throw Error('Choose a real date (2000–2099) and optional 24-hour time.')
  if(!channels.includes(r.channel)||!formats.includes(r.format)||!statuses.includes(r.status))throw Error('Choose a valid platform, format and status.')
  for(const [key,max] of Object.entries(limits)){
   const s=r[key]
   if(typeof s!=='string'||s!==s.trim()||s.length>max||[...s].some(c=>(c.charCodeAt(0)<32&&!(c==='\n'&&key==='caption'))||c.charCodeAt(0)===127))throw Error('Check the text fields and their length limits.')
  }
  if(!r.topic)throw Error('Enter a post topic.')
  if(['Ready','Published'].includes(r.status)&&!r.caption)throw Error('Add copy or a short content brief before marking a post Ready or Published.')
  ids.add(r.id)
 }
}
export function savePost(d,draft){
 validateCalendar('content-calendar',d)
 const row={...draft}
 for(const key of Object.keys(limits)){if(typeof row[key]!=='string')throw Error('Invalid text field.');row[key]=row[key].trim()}
 const isNew=row.id===0
 if(isNew)row.id=d.nextId
 else if(!d.rows.some(r=>r.id===row.id))throw Error('Post no longer exists.')
 const next={...d,nextId:d.nextId+Number(isNew),rows:isNew?[...d.rows,row]:d.rows.map(r=>r.id===row.id?row:r)}
 validateCalendar('content-calendar',next)
 return next
}
export function removePost(d,id){
 validateCalendar('content-calendar',d)
 if(!d.rows.some(r=>r.id===id))throw Error('Post no longer exists.')
 return {...d,rows:d.rows.filter(r=>r.id!==id)}
}
export function shiftDay(day,days){
 if(!validDate(day)||!Number.isInteger(days)||Math.abs(days)>7)return ''
 const d=new Date(day+'T00:00:00Z');d.setUTCDate(d.getUTCDate()+days)
 const key=d.toISOString().slice(0,10)
 return validDate(key)?key:''
}
export function weekDays(start){return Array.from({length:7},(_,i)=>shiftDay(start,i)).filter(Boolean)}
export function calendarSummary(rows,today){
 if(!validDate(today))throw Error('Invalid current date.')
 return {total:rows.length,published:rows.filter(r=>r.status==='Published').length,ready:rows.filter(r=>r.status==='Ready').length,overdue:rows.filter(r=>r.status!=='Published'&&r.day<today).length}
}
export function calendarCsv(rows){
 const q=v=>{const s=String(v);return '"'+(/^[\s]*[=+\-@]/.test(s)?"'"+s:s).replaceAll('"','""')+'"'}
 return [['ID','Date','Time (local plan)','Platform','Format','Topic','Caption or brief','Asset reference','Status'],...rows.map(r=>[r.id,r.day,r.time,r.channel,r.format,r.topic,r.caption,r.asset,r.status])].map(row=>row.map(q).join(',')).join('\r\n')
}
