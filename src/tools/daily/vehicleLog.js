import {validDate} from './weekly.js'
export const blank=kind=>({kind,version:1,nextId:1,rows:[]})
export const fresh=(day='')=>({id:0,vehicle:'',day,odometer:'',unit:'km',work:'',provider:'',cost:'',currency:'USD',receipt:''})
const lengths={vehicle:80,work:400,provider:100,receipt:100}
export function cents(value){
 if(typeof value!=='string'||!/^\d{1,7}(?:\.\d{1,2})?$/.test(value))throw Error('Use a non-negative cost with up to seven whole digits and two decimal places.')
 const [whole,decimal='']=value.split('.')
 return Number(whole)*100+Number(decimal.padEnd(2,'0'))
}
export function validateVehicleLog(kind,d){
 if(kind!=='vehicle-log'||d?.kind!==kind||d.version!==1||Object.keys(d).length!==4||!Number.isSafeInteger(d.nextId)||d.nextId<1||d.nextId>1000000||!Array.isArray(d.rows)||d.rows.length>200||new TextEncoder().encode(JSON.stringify(d)).length>180000)throw Error('Use a matching vehicle log with at most 200 service entries and 180 KB of text.')
 const ids=new Set()
 for(const r of d.rows){
  if(!r||Object.keys(r).length!==10||!Number.isSafeInteger(r.id)||r.id<1||r.id>=d.nextId||ids.has(r.id))throw Error('Invalid or duplicate service ID.')
  if(!validDate(r.day))throw Error('Choose a valid service date (2000–2099).')
  for(const [key,max] of Object.entries(lengths)){
   const s=r[key]
   if(typeof s!=='string'||s!==s.trim()||s.length>max||(['vehicle','work'].includes(key)&&!s)||[...s].some(c=>(c.charCodeAt(0)<32&&!(key==='work'&&c==='\n'))||c.charCodeAt(0)===127))throw Error('Enter a vehicle nickname and work description within the text limits.')
  }
  if(!['km','mi'].includes(r.unit)||typeof r.odometer!=='string'||(r.odometer!==''&&!/^\d{1,8}$/.test(r.odometer)))throw Error('Enter a whole non-negative odometer reading of up to eight digits, or leave it blank.')
  if(typeof r.currency!=='string'||! /^[A-Z]{3}$/.test(r.currency))throw Error('Enter a three-letter currency code, such as USD.')
  if(r.cost!=='')cents(r.cost)
  ids.add(r.id)
 }
}
export function saveService(d,draft){
 validateVehicleLog('vehicle-log',d)
 const row={...draft}
 for(const key of [...Object.keys(lengths),'currency','cost','odometer']){
  if(typeof row[key]!=='string')throw Error('Invalid field.')
  row[key]=row[key].trim()
 }
 row.currency=row.currency.toUpperCase()
 const isNew=row.id===0
 if(isNew)row.id=d.nextId
 else if(!d.rows.some(r=>r.id===row.id))throw Error('Service entry no longer exists.')
 const next={...d,nextId:d.nextId+Number(isNew),rows:isNew?[...d.rows,row]:d.rows.map(r=>r.id===row.id?row:r)}
 validateVehicleLog('vehicle-log',next)
 return next
}
export function removeService(d,id){
 validateVehicleLog('vehicle-log',d)
 if(!d.rows.some(r=>r.id===id))throw Error('Service entry no longer exists.')
 return {...d,rows:d.rows.filter(r=>r.id!==id)}
}
export function serviceSummary(rows){
 const totals=new Map()
 let unknown=0
 for(const r of rows){
  if(r.cost===''){unknown++;continue}
  totals.set(r.currency,(totals.get(r.currency)||0)+cents(r.cost))
 }
 return {count:rows.length,unknown,totals:[...totals].sort(([a],[b])=>a.localeCompare(b))}
}
export function serviceCsv(rows){
 const q=v=>{const s=String(v);return '"'+(/^[\s]*[=+\-@]/.test(s)?"'"+s:s).replaceAll('"','""')+'"'}
 return [['ID','Vehicle','Date','Odometer','Unit','Work performed','Provider','Cost','Currency code','Receipt reference'],...rows.map(r=>[r.id,r.vehicle,r.day,r.odometer,r.unit,r.work,r.provider,r.cost,r.currency,r.receipt])].map(row=>row.map(q).join(',')).join('\r\n')
}
