export const blank=kind=>({kind,version:1,nextId:1,rows:[]})
export const statuses=['Planned','Captured','Reshoot','Approved']
export const fresh=(sku='',product='')=>({id:0,sku,product,view:'',setup:'',check:'',file:'',status:'Planned',note:''})
const lengths={sku:60,product:80,view:80,setup:240,check:240,file:180,note:300}
const required=['sku','product','view','check']
const clean=(s,max,multiline)=>typeof s==='string'&&s.trim()===s&&s.length<=max&&![...s].some(c=>(c.charCodeAt(0)<32&&!(multiline&&c==='\n'))||c.charCodeAt(0)===127)
const key=r=>JSON.stringify([r.sku.toLowerCase(),r.view.toLowerCase()])
export function validateShots(kind,d){
  if(kind!=='shots'||d?.kind!==kind||d.version!==1||Object.keys(d).length!==4||!Number.isSafeInteger(d.nextId)||d.nextId<1||d.nextId>1000000||!Array.isArray(d.rows)||d.rows.length>200||new TextEncoder().encode(JSON.stringify(d)).length>180000)throw Error('Use a matching shot list with up to 200 records and 180 KB of text.')
  const ids=new Set(),keys=new Set()
  for(const r of d.rows){
    if(!r||Object.keys(r).length!==9||!Number.isSafeInteger(r.id)||r.id<1||r.id>=d.nextId||ids.has(r.id))throw Error('Invalid or duplicate shot ID.')
    for(const [field,max] of Object.entries(lengths))if(!clean(r[field],max,['setup','check','note'].includes(field))||(required.includes(field)&&!r[field]))throw Error('Enter a product code, name, shot name and acceptance check within the field limits.')
    if(!statuses.includes(r.status))throw Error('Choose a valid shot status.')
    if(['Captured','Approved'].includes(r.status)&&!r.file)throw Error('Enter a file reference for a captured or approved shot.')
    if(r.status==='Reshoot'&&!r.note)throw Error('Explain what needs to change before reshooting.')
    if(r.file&&(/[\\/]/.test(r.file)||r.file==='.'||r.file==='..'))throw Error('Enter a filename or short reference, not a path.')
    const k=key(r)
    if(keys.has(k))throw Error('This product code already has a shot with that name. Edit it instead.')
    ids.add(r.id);keys.add(k)
  }
}
export function saveShot(d,draft){
  const row={...draft}
  for(const field of Object.keys(lengths)){
    if(typeof row[field]!=='string')throw Error('Invalid text field.')
    row[field]=row[field].trim()
  }
  const isNew=row.id===0
  if(isNew)row.id=d.nextId
  else if(!d.rows.some(r=>r.id===row.id))throw Error('Shot no longer exists.')
  const next={...d,nextId:d.nextId+Number(isNew),rows:isNew?[...d.rows,row]:d.rows.map(r=>r.id===row.id?row:r)}
  validateShots('shots',next)
  return next
}
export function removeShot(d,id){
  if(!d.rows.some(r=>r.id===id))throw Error('Shot no longer exists.')
  const next={...d,rows:d.rows.filter(r=>r.id!==id)}
  validateShots('shots',next)
  return next
}
export function shotSummary(rows){
  const totals=Object.fromEntries(statuses.map(s=>[s,0]))
  for(const r of rows)totals[r.status]++
  return {...totals,total:rows.length,remaining:rows.length-totals.Approved,percent:rows.length?Math.round(100*totals.Approved/rows.length):0}
}
export function shotCsv(rows){
  const q=v=>{const s=String(v);return '"'+(/^[\s]*[=+\-@]/.test(s)?"'"+s:s).replaceAll('"','""')+'"'}
  return [['ID','Product code','Product','Shot','Setup / angle','Acceptance check','Status','File reference','Notes'],...rows.map(r=>[r.id,r.sku,r.product,r.view,r.setup,r.check,r.status,r.file,r.note])].map(row=>row.map(q).join(',')).join('\r\n')
}
