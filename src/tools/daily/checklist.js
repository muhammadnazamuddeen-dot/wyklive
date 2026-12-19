export const stages=['To return','Refund pending','Refunded','Kept']
export const blank=kind=>({kind,version:1,rows:[]})
export const empty=pack=>({item:'',group:'',note:'',target:pack?'1':'',value:pack?'0':stages[0]})
const text=(s,n)=>typeof s==='string' && s.length<=n && !/[\p{Cc}\u2028-\u202e]/u.test(s)
const validDate=s=>/^[1-9]\d{3}-\d\d-\d\d$/.test(s) && Number.isFinite(Date.parse(s)) && new Date(s).toISOString().slice(0,10)===s

export function validate(kind,data){
  if(!['packing','returns'].includes(kind)||data?.kind!==kind||data.version!==1||!Array.isArray(data.rows)||data.rows.length>200||
     Object.keys(data).length!==3)throw Error('Use a matching list with up to 200 entries.')
  const seen=new Set()
  for(const r of data.rows){
    if(!text(r?.item,70)||!r.item.trim()||!text(r.group,50)||!r.group.trim()||!text(r.note,100)||!text(r.target,10)||!text(r.value,20)||Object.keys(r).length!==5)
      throw Error('Enter an item and a bag or store. Keep each field on one line.')
    const key=JSON.stringify([r.group,r.item].map(x=>x.trim().toLowerCase()))
    if(seen.has(key))throw Error('That item is already listed here. Edit its row or add a distinguishing detail.')
    seen.add(key)
    if(kind==='packing'){
      if(!/^[1-9]\d{0,2}$/.test(r.target)||!/^(0|[1-9]\d{0,2})$/.test(r.value)||Number(r.value)>Number(r.target))
        throw Error('Use whole quantities from 1 to 999 and a packed count from zero to the quantity. Omit leading zeros.')
    }else if(!stages.includes(r.value)||!validDate(r.target))throw Error('Choose a status and a valid action date from year 1000 to 9999.')
  }
}
export function describe(r,pack,today){
  if(pack)return r.value+' / '+r.target+' packed · '+(Number(r.target)-Number(r.value))+' left'
  if(stages.indexOf(r.value)>=2)return r.value
  const when=r.target<today?'Past action date':r.target===today?'Today':'Upcoming'
  return r.value+' · '+when+' · '+r.target
}
export function overview(data,today){
  validate(data.kind,data)
  const pack=data.kind==='packing'
  const list=data.rows.map((r,i)=>({...r,i,open:pack?r.target!==r.value:stages.indexOf(r.value)<2,label:describe(r,pack,today)}))
  list.sort((a,b)=>Number(b.open)-Number(a.open)||(pack?a.group.localeCompare(b.group):a.target.localeCompare(b.target)))
  const sum=k=>list.reduce((n,r)=>n+Number(r[k]),0)
  const pending=list.filter(r=>r.value===stages[1]).length
  const summary=pack?sum('value')+' of '+sum('target')+' packed':
    list.filter(r=>r.open&&r.target<=today).length+' due or past · '+pending+' pending refund'+(pending===1?'':'s')
  const report=[pack?'Packing list':'Shopping returns',summary,...list.map(r=>[r.group,r.item,r.label,r.note].filter(Boolean).join(' — '))].join('\n')
  return {list,summary,report}
}
