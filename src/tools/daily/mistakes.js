import {validDate} from './weekly.js'
export const blank=kind=>({kind,version:1,nextId:1,rows:[]})
export const types=['Concept','Calculation','Reading','Time management','Other']
export const statuses=['Open','Retry','Resolved']
export const fresh=(date='')=>({id:0,course:'',topic:'',reference:'',type:'Concept',cause:'',fix:'',due:date,status:'Open',attempt:'',evidence:''})
export const localDay=(now=new Date())=>[now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-')
const lengths={course:80,topic:100,reference:100,cause:300,fix:300,evidence:300}
const required=['course','topic','cause','fix']
export function validateMistakes(kind,d){
 if(kind!=='mistakes'||d?.kind!==kind||d.version!==1||Object.keys(d).length!==4||!Number.isSafeInteger(d.nextId)||d.nextId<1||d.nextId>1000000||!Array.isArray(d.rows)||d.rows.length>200||new TextEncoder().encode(JSON.stringify(d)).length>180000)throw Error('Use a matching mistake log with up to 200 entries and 180 KB of text.')
 const ids=new Set()
 for(const r of d.rows){
  if(!r||Object.keys(r).length!==11||!Number.isSafeInteger(r.id)||r.id<1||r.id>=d.nextId||ids.has(r.id))throw Error('Invalid or duplicate entry ID.')
  for(const [k,max] of Object.entries(lengths)){
   const s=r[k]
   if(typeof s!=='string'||s.trim()!==s||s.length>max||(required.includes(k)&&!s)||[...s].some(c=>(c.charCodeAt(0)<32&&!(c==='\n'&&['cause','fix','evidence'].includes(k)))||c.charCodeAt(0)===127))throw Error('Enter the course, topic, cause and correction within the field limits.')
  }
  if(!types.includes(r.type)||!statuses.includes(r.status)||!validDate(r.due))throw Error('Choose an error type, status and valid review date (2000–2099).')
  if(r.status==='Open'){
   if(r.attempt!==''||r.evidence!=='')throw Error('An open entry has no retest yet. Select Retry or Resolved to record an attempt.')
  }else{
   if(!validDate(r.attempt)||!r.evidence)throw Error('Record the retest date and what happened.')
   if(r.status==='Retry'&&r.due<=r.attempt)throw Error('Schedule the next review after your failed retest date.')
  }
  ids.add(r.id)
 }
}
export function saveMistake(d,draft){
 validateMistakes('mistakes',d)
 const row={...draft}
 for(const k of Object.keys(lengths)){
  if(typeof row[k]!=='string')throw Error('Invalid text field.')
  row[k]=row[k].trim()
 }
 const isNew=row.id===0
 if(isNew)row.id=d.nextId
 else if(!d.rows.some(r=>r.id===row.id))throw Error('Entry no longer exists.')
 const next={...d,nextId:d.nextId+Number(isNew),rows:isNew?[...d.rows,row]:d.rows.map(r=>r.id===row.id?row:r)}
 validateMistakes('mistakes',next)
 return next
}
export function removeMistake(d,id){
 validateMistakes('mistakes',d)
 if(!d.rows.some(r=>r.id===id))throw Error('Entry no longer exists.')
 return {...d,rows:d.rows.filter(r=>r.id!==id)}
}
export function mistakeSummary(d,today){
 validateMistakes('mistakes',d)
 if(!validDate(today))throw Error('Invalid review date.')
 const unresolved=d.rows.filter(r=>r.status!=='Resolved')
 return {total:d.rows.length,resolved:d.rows.length-unresolved.length,due:unresolved.filter(r=>r.due<=today).length,overdue:unresolved.filter(r=>r.due<today).length}
}
export function mistakeCsv(rows){
 const q=v=>{const s=String(v);return '"'+(/^[\s]*[=+\-@]/.test(s)?"'"+s:s).replaceAll('"','""')+'"'}
 return [['ID','Course','Topic','Question reference','Error type','Cause','Correction','Next review','Status','Last retest','Evidence'],...rows.map(r=>[r.id,r.course,r.topic,r.reference,r.type,r.cause,r.fix,r.due,r.status,r.attempt,r.evidence])].map(row=>row.map(q).join(',')).join('\r\n')
}
