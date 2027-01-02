import {useRef,useState} from 'react'
import {blank,fresh,validateVehicleLog,saveService,removeService,serviceSummary,serviceCsv} from './vehicleLog'
import {localDay} from './mistakes'
import {useWorkspace,download} from './useWorkspace'
import './daily.css'

export default function VehicleLog(){
 const {data,previous,mode,error,warn,pending,ask,last,change,restore}=useWorkspace('wyklive-vehicle-log-v1','vehicle-log',blank,validateVehicleLog)
 const today=localDay()
 const [draft,setDraft]=useState(null)
 const [vehicle,setVehicle]=useState('')
 const [query,setQuery]=useState('')
 const first=useRef(null)
 const row=draft||{...fresh(today),vehicle}
 const busy=mode==='Loading'||!!pending
 const locked=busy||!!draft
 const vehicles=[...new Set(data.rows.map(r=>r.vehicle))].sort((a,b)=>a.localeCompare(b))
 const visible=data.rows.filter(r=>(!vehicle||r.vehicle===vehicle)&&[r.work,r.provider,r.receipt,r.vehicle].some(s=>s.toLowerCase().includes(query.trim().toLowerCase()))).sort((a,b)=>b.day.localeCompare(a.day)||b.id-a.id)
 const summary=serviceSummary(visible)
 const bind=k=>({disabled:busy,value:row[k],onChange:e=>setDraft({...row,[k]:e.target.value})})
 const clear=()=>{setDraft(null);warn('')}
 const unfilter=()=>{setVehicle('');setQuery('')}
 function save(e){
  e.preventDefault()
  try{
   if(row.day>today)throw Error('Record completed work, not a future service date.')
   if(change(saveService(data,row))){clear();setVehicle(row.vehicle.trim());setQuery('');first.current?.focus()}
  }catch(e){warn(e.message)}
 }
 function example(){
  let d=saveService(blank('vehicle-log'),{...fresh(today),vehicle:'Family car',odometer:'45200',work:'Replaced cabin air filter',provider:'Local workshop',cost:'35.50',receipt:'Sample-101'})
  d=saveService(d,{...fresh(today),vehicle:'Family car',odometer:'45200',work:'Checked tire condition',cost:'0'})
  change(d);unfilter()
 }
 return <div className="dy dy-vehicle">
  <div className="dy-top"><div role="status">{mode}<span>Service records stay in this browser. Keep your original receipts separately.</span></div><button disabled={locked||!!data.rows.length} onClick={example}>Load example</button><button disabled={locked||!previous} onClick={()=>{change(previous);unfilter()}}>Undo / redo</button><button disabled={locked||!data.rows.length} onClick={()=>ask({label:'Clear all service records?',next:blank('vehicle-log')})}>Reset all</button></div>
  {mode!=='Loading'&&mode!=='Saved locally'&&<div className="dy-error" role="alert">Changes may be temporary. Export before closing. {mode==='Unreadable save'&&<><button onClick={()=>download('original-vehicle-log.txt',last.current)}>Download damaged save</button> <button disabled={locked} onClick={()=>ask({label:'Replace damaged save with this workspace?',next:data,repair:true})}>Repair save</button></>}</div>}
  {pending&&<div role="alert" className="dy-box">{pending.label} <button onClick={()=>{change(pending.next,true,pending.repair);unfilter()}}>Confirm</button> <button onClick={()=>ask(null)}>Cancel change</button></div>}
  <div className="dy-layout">
   <form className="dy-box" onSubmit={save} noValidate>
    <h2>{row.id?'Edit service '+row.id:'Record completed service'}</h2>
    <label>Vehicle nickname<input ref={first} {...bind('vehicle')} list="vehicle-nicknames" maxLength={80} placeholder="Family car"/></label>
    <datalist id="vehicle-nicknames">{vehicles.map(v=><option key={v} value={v}/>)}</datalist>
    <div className="dy-grid"><label>Service date<input type="date" {...bind('day')} min="2000-01-01" max={today}/></label><label>Odometer (optional)<input {...bind('odometer')} inputMode="numeric" maxLength={8} placeholder="45200"/></label><label>Distance unit<select {...bind('unit')}><option value="km">Kilometres (km)</option><option value="mi">Miles (mi)</option></select></label><label>Workshop or provider (optional)<input {...bind('provider')} maxLength={100}/></label></div>
    <label>Work performed<textarea {...bind('work')} maxLength={400} rows={4} placeholder="What was actually done?"/></label>
    <div className="dy-grid"><label>Cost (optional)<input {...bind('cost')} inputMode="decimal" maxLength={10} placeholder="35.50"/></label><label>Currency code<input {...bind('currency')} maxLength={3} placeholder="USD"/></label></div>
    <label>Receipt reference (optional)<input {...bind('receipt')} maxLength={100} placeholder="Invoice number or filename"/></label>
    {error&&<p role="alert" className="dy-error">{error}</p>}
    <button className="dy-main" disabled={busy}>Save service</button>{draft&&<button type="button" onClick={clear}>Cancel edit</button>}
   </form>
   <div className="dy-box dy-summary"><p>Matching service records</p><strong aria-live="polite">{summary.count} entries</strong><p>Recorded cost (no currency conversion)</p>{summary.totals.length?summary.totals.map(([code,total])=><p key={code}><b>{code} {(total/100).toFixed(2)}</b></p>):<p>No recorded costs.</p>}<p>{summary.unknown} entries with unknown cost. Enter 0 only if nothing was paid.</p><p>CSV exports matching entries; JSON backs up the entire log.</p><div className="dy-top"><button disabled={locked||!visible.length} onClick={()=>download('vehicle-service-log.csv',serviceCsv(visible))}>Export CSV</button><button disabled={locked||!data.rows.length} onClick={()=>download('vehicle-service-log.json',JSON.stringify(data))}>Backup JSON</button></div><label>Restore backup<input type="file" accept=".json" disabled={locked} onChange={restore}/></label></div>
  </div>
  <div className="dy-top"><label>Vehicle filter<select disabled={locked} value={vehicle} onChange={e=>setVehicle(e.target.value)}><option value="">All vehicles</option>{vehicles.map(v=><option key={v}>{v}</option>)}</select></label><label>Search service records<input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Work, shop or receipt"/></label><button disabled={locked} onClick={unfilter}>Clear filters</button></div>
  {!visible.length&&<p>No matching records. Add a completed service or clear filters.</p>}
  <div className="dy-box">{visible.map(r=><div className="dy-row" key={r.id}><div><b>{r.vehicle}: {r.work}</b><small>{r.day} · {r.odometer?r.odometer+' '+r.unit:'Odometer not recorded'} · {r.cost!==''?r.currency+' '+r.cost:'Cost not recorded'}</small>{r.provider&&<p>Provider: {r.provider}</p>}{r.receipt&&<small>Receipt: {r.receipt}</small>}</div><button disabled={locked} onClick={()=>{setDraft({...r});warn('');first.current?.focus()}}>Edit</button><button disabled={locked} onClick={()=>ask({label:'Remove service entry for '+r.vehicle+' on '+r.day+'?',next:removeService(data,r.id)})}>Remove</button></div>)}</div>
  <div className="dy-info"><h2>Keep a usable vehicle service history</h2><p>Use the same nickname for each vehicle. After each completed service, record the date, odometer and unit shown on the vehicle, actual work, provider and receipt reference. Backdated entries are allowed; distances are not added or converted. Costs use decimal amounts with up to two decimal places and are summed as integer hundredths separately for each currency code. Filter by vehicle before exporting a CSV for your records. Save a JSON backup periodically; the limit is 200 entries or 180 KB.</p><p>This is a record keeper, not a diagnostic or maintenance recommendation system. It cannot determine service intervals, roadworthiness or whether a repair was completed correctly. Follow the vehicle manufacturer’s instructions and qualified service advice. Do not enter registration numbers, addresses or other sensitive information; the tool stores text in this browser and does not upload receipts or sync between devices.</p></div>
 </div>
}
