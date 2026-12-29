import {validDate} from './weekly.js'

export const blank=kind=>({kind,version:1,nextId:1,rows:[]})
export const fresh=(today,project='')=>({id:0,project,title:'',owner:'',date:today,review:'',status:'Proposed',choice:'',alternatives:'',reason:'',trigger:'',replaces:0})
export const states=['Proposed','Decided']
const fields={project:80,title:120,owner:80,choice:280,alternatives:400,reason:600,trigger:300}
const required=['project','title','owner']
const clean=(s,max,multiline=false)=>typeof s==='string'&&s===s.trim()&&s.length<=max&&![...s].some(c=>(c.charCodeAt(0)<32&&!(multiline&&c==='\n'))||c.charCodeAt(0)===127)
export function validateDecisions(kind,d){
  if(kind!=='decisions'||d?.kind!==kind||d.version!==1||Object.keys(d).length!==4||!Number.isSafeInteger(d.nextId)||d.nextId<1||d.nextId>1000000||!Array.isArray(d.rows)||d.rows.length>100||new TextEncoder().encode(JSON.stringify(d)).length>180000)throw Error('Choose a matching decision log backup with up to 100 records and 180 KB of text.')
  const map=new Map()
  for(const r of d.rows){
    if(!r||Object.keys(r).length!==12||!Number.isSafeInteger(r.id)||r.id<1||r.id>=d.nextId||map.has(r.id))throw Error('Invalid or duplicate decision ID.')
    for(const [key,max] of Object.entries(fields))if(!clean(r[key],max,!required.includes(key))||(required.includes(key)&&!r[key]))throw Error('Enter a project, decision topic and owner. Keep all fields within their limits.')
    if(!states.includes(r.status)||!validDate(r.date)||typeof r.review!=='string'||(r.review&&(!validDate(r.review)||r.review<r.date)))throw Error('Choose a status and valid dates; the review cannot be before the record date.')
    if(r.status==='Decided'&&(!r.choice||!r.reason))throw Error('A decided item needs a chosen option and its rationale.')
    if(!Number.isSafeInteger(r.replaces)||r.replaces<0||r.replaces>=r.id)throw Error('A replacement must point to an earlier decision.')
    map.set(r.id,r)
  }
  const replaced=new Set()
  for(const r of d.rows)if(r.replaces){
    const previous=map.get(r.replaces)
    if(!previous||previous.status!=='Decided'||r.status!=='Decided'||previous.project!==r.project||previous.date>r.date||replaced.has(r.replaces))throw Error('Link one earlier decided record in the same project, dated no later than its replacement.')
    replaced.add(r.replaces)
  }
}
export function saveDecision(d,draft){
  const record={...draft}
  for(const key of Object.keys(fields))record[key]=record[key].trim()
  if(record.id===0){
    record.id=d.nextId
    const next={...d,nextId:d.nextId+1,rows:[...d.rows,record]}
    validateDecisions('decisions',next);return next
  }
  if(!d.rows.some(r=>r.id===record.id))throw Error('Decision no longer exists.')
  const next={...d,rows:d.rows.map(r=>r.id===record.id?record:r)}
  validateDecisions('decisions',next);return next
}
export function removeDecision(d,id){
  if(d.rows.some(r=>r.replaces===id))throw Error('Remove or unlink its replacement first to preserve the decision trail.')
  const next={...d,rows:d.rows.filter(r=>r.id!==id)}
  validateDecisions('decisions',next);return next
}
export function decisionsSummary(d,today){
  const replacements=new Map(d.rows.filter(r=>r.replaces).map(r=>[r.replaces,r.id]))
  const list=d.rows.map(r=>{
    const supersededBy=replacements.get(r.id)||0
    const status=supersededBy?'Superseded':r.status
    return {r,status,supersededBy,due:!supersededBy&&!!r.review&&r.review<=today}
  }).sort((a,b)=>Number(b.due)-Number(a.due)||b.r.date.localeCompare(a.r.date)||b.r.id-a.r.id)
  return {list,proposed:list.filter(x=>x.status==='Proposed').length,decided:list.filter(x=>x.status==='Decided').length,due:list.filter(x=>x.due).length}
}
export function decisionCsv(d,today){
  const quote=value=>{const s=String(value);return '"'+(/^[\s]*[=+\-@]/.test(s)?"'"+s:s).replaceAll('"','""')+'"'}
  const headers=['ID','Project','Topic','Owner','Record date','Review by','Status','Chosen option','Alternatives','Rationale','Review trigger','Replaces ID','Superseded by ID']
  return [headers,...decisionsSummary(d,today).list.map(({r,status,supersededBy})=>[r.id,r.project,r.title,r.owner,r.date,r.review,status,r.choice,r.alternatives,r.reason,r.trigger,r.replaces||'',supersededBy||''])].map(row=>row.map(quote).join(',')).join('\r\n')
}
