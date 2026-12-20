import Papa from 'papaparse'

export const sample = 'Name,Roll Number,Section,Dinner Paid\nGuest One,001,A,Yes\nGuest Two,002,B,Paid\nGuest Three,003,A,No'
export const blank = () => ({title:'Farewell Night',date:'',venue:'',rows:[]})
export function parse(text) {
  const {data,errors}=Papa.parse(text.replace(/^\uFEFF/,''),{skipEmptyLines:'greedy',delimitersToGuess:[',',';','\t']})
  if(errors.length||data.length<2||data.length>501) throw Error('Choose a valid CSV with a header and 1–500 guest rows.')
  const headers=data.shift().map(h=>h.toLowerCase().replace(/[^a-z0-9]/g,''))
  function column(names){
    const ids=headers.flatMap((h,i)=>names.includes(h)?[i]:[])
    if(ids.length>1) throw Error('Remove duplicate columns.')
    return ids[0]??-1
  }
  const n=column(['name','studentname','fullname']), r=column(['roll','rollno','rollnumber','studentid','id'])
  const s=column(['section','class','grade','classsection']), p=column(['dinnerpaid','paid','payment','dinnerpayment'])
  if(n<0||r<0) throw Error('Include Name and Roll Number columns.')
  const rows=[],seen=new Set()
  for(const values of data){
    const fields=values.map(x=>x.trim())
    if(fields.length!==headers.length) throw Error('Check the number of columns in each row.')
    const name=fields[n],roll=fields[r],section=fields[s]||''
    if(!name||!roll||name.length>70||roll.length>32||section.length>32||/[\r\n]/.test(name+roll+section)) throw Error('Each row needs a name (1–70 characters) and roll number (1–32). Keep sections under 33 characters.')
    if(seen.has(roll)) throw Error('Duplicate roll number. Use one row per guest.')
    seen.add(roll)
    if(p<0||['yes','paid','1','true','y','done','haan','ہاں'].includes(fields[p].toLowerCase())) rows.push({name,roll,section})
  }
  if(!rows.length)throw Error('No paid guests found. Check the Dinner Paid column.')
  return {rows,skipped:data.length-rows.length,assume:p<0}
}
export function merge(event,incoming){
  const records=new Map(event.rows.map(r=>[r.roll,r]))
  for(const r of incoming){
    const old=records.get(r.roll)
    if(old&&old.name!==r.name)throw Error('Roll '+r.roll+' belongs to another name. Check your CSV.')
    records.set(r.roll,{...(old||{code:'FAREWELL:'+crypto.randomUUID(),entry:'',dinner:''}),...r})
  }
  if(records.size>500) throw Error('Limit this test to 500 guests.')
  return {...event,rows:[...records.values()]}
}
export function redeem(event,code,action){
  const guest=event.rows.find(r=>r.code===code)
  if(!guest||!['entry','dinner'].includes(action))throw Error('Invalid ticket or action.')
  if(guest[action])throw Error(action==='entry'?'Already entered.':'Dinner already redeemed.')
  if(action==='dinner'&&!guest.entry)throw Error('Check in at the entrance first.')
  return {...event,rows:event.rows.map(r=>r===guest?{...r,[action]:new Date().toISOString()}:r)}
}
export function report(event){
  return Papa.unparse([['Name','Roll Number','Section','Entry UTC','Dinner UTC'],...event.rows.map(r=>[r.name,r.roll,r.section,r.entry,r.dinner])],{escapeFormulae:true})
}

// Serialize competing confirmations across tabs. Do not grant entry on storage failure.
export async function update(transform){
  if(!navigator.locks) throw Error('Open this test in a current browser over HTTPS with storage enabled.')
  return navigator.locks.request('wyklive-gate-v1',()=>{
    const key='wyklive-gate-v1'
    const raw=localStorage.getItem(key)
    const current=raw===null?blank():JSON.parse(raw)
    if(!Array.isArray(current?.rows)||current.rows.length>500||!['title','date','venue'].every(k=>typeof current[k]==='string')||
      !current.rows.every(r=>r&&['code','roll','name','section','entry','dinner'].every(k=>typeof r[k]==='string')&&r.code.startsWith('FAREWELL:')&&r.name&&r.roll&&(!r.dinner||r.entry)))throw Error('Unreadable event data. Clear the test to restart.')
    if(!transform)return current
    const next=transform(current)
    localStorage.setItem(key,JSON.stringify(next))
    return next
  })
}
