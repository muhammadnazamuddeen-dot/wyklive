import {useEffect,useRef,useState} from 'react'
import {localDay} from './workflow'
import {entry,stages,check,overview,start} from './deadlines'
import {useWorkspace,download} from './useWorkspace'
import './daily.css'

export default function Deadlines({kind}){
  const gift=kind==='gifts'
  const {data,previous,mode,error,warn,pending,ask,last,change,restore}=useWorkspace('wyklive-log-'+kind,kind,start,check)
  const [today,day]=useState(()=>localDay())

  const [draft,set]=useState(null)
  const [query,find]=useState('')
  const [open,filter]=useState(false)
  const first=useRef(null)
  useEffect(()=>{
    const refresh=()=>day(localDay())
    const timer=setInterval(refresh,30000)
    window.addEventListener('focus',refresh)
    return ()=>{clearInterval(timer);window.removeEventListener('focus',refresh)}
  },[])

  const {list,summary,report}=overview(data,today)
  const visible=list.filter(x=>(!open||x.open)&&[x.r.name,x.detail,x.r.note].join(' ').toLowerCase().includes(query.trim().toLowerCase()))
  const busy=mode==='Loading'||!!pending
  const locked=busy||!!draft
  const row=draft||{...entry(kind,today),id:-1}
  const bind=k=>({disabled:busy,value:row[k],onChange:e=>set({...row,[k]:e.target.value})})
  const clear=()=>{set(null);warn('')}
  const showAll=()=>{find('');filter(false)}
  function save(e){
    e.preventDefault()
    const {id,...entry}=row
    if(gift&&entry.stage==='Idea')entry.actual=''
    const rows=data.rows.slice()
    rows[id<0?rows.length:id]={...entry,name:entry.name.trim(),group:entry.group.trim(),note:entry.note.trim()}
    if(change({...data,rows})){clear();showAll();first.current.focus()}
  }
  const example={...start(kind),rows:[gift?
    {...entry(kind,today),name:'Sketchbook',group:'Sam',plan:'18',actual:'15.50',stage:'Bought'}:
    {...entry(kind,today),name:'Graph exercise',group:'Math',plan:'90',actual:'20',stage:'In progress'}]}
  return <div className="dy">
    <div className="dy-top"><div role="status">{mode}<span>One workspace in this browser. Keep a backup and avoid private details.</span></div>
      <button disabled={locked||!!list.length} onClick={()=>{change(example);showAll()}}>Load example</button>
      <button disabled={locked||!previous} onClick={()=>{change(previous);showAll()}}>Undo / redo</button>
      <button disabled={locked||!list.length} onClick={()=>ask({label:'Clear the entire history?',next:start(kind)})}>Reset all</button>
    </div>
    {mode!=='Loading'&&mode!=='Saved locally'&&<div className="dy-error">Changes are temporary. Export before leaving. {mode==='Unreadable save'&&<>
      <button onClick={()=>download('original.txt',last.current)}>Download damaged save</button>
      <button disabled={locked} onClick={()=>ask({label:'Overwrite damaged save with this workspace?',next:data,repair:true})}>Repair save</button></>}</div>}
    {pending&&<div role="alert" className="dy-box">{pending.label} <button onClick={()=>{change(pending.next,true,pending.repair);showAll()}}>Confirm</button> <button onClick={()=>ask(null)}>Cancel change</button></div>}
    <div className="dy-layout">
      <form className="dy-box" onSubmit={save} noValidate>
        <h2>{row.id<0?'Add':'Edit'} {gift?'gift':'assignment'}</h2>
        <label>{gift?'Gift idea':'Assignment'}<input ref={first} {...bind('name')} maxLength={60}/></label>
        <label>{gift?'Recipient nickname':'Course'}<input {...bind('group')} maxLength={50}/></label>
        <label>{gift?'Give by':'Due date'}<input type="date" min="2000-01-01" max="2099-12-31" {...bind('due')}/></label>
        <label>Stage<select {...bind('stage')}>{stages[kind].map(s=><option key={s}>{s}</option>)}</select></label>
        <label>{gift?'Budget (one currency)':'Estimated minutes'}<input {...bind('plan')} inputMode={gift?'decimal':'numeric'}/></label>
        {(!gift||row.stage!=='Idea')&&<label>{gift?'Total paid':'Minutes worked so far'}<input {...bind('actual')} inputMode={gift?'decimal':'numeric'} placeholder="0"/></label>}
        <label>Next step (optional)<input {...bind('note')} maxLength={120}/></label>
        {error&&<p role="alert" className="dy-error">{error}</p>}
        <button disabled={busy} className="dy-main">Save entry</button>
        {draft&&<button type="button" onClick={clear}>Cancel</button>}
      </form>
      <div className="dy-box dy-summary">
        <p>All records · {today}</p>
        <strong aria-live="polite">{list.length?summary:'Save an entry or load the example'}</strong>
        <p>{draft?'Save or cancel before changing another entry.':'Edit to update progress. Totals and downloads include filtered records.'}</p>
        <div className="dy-top"><button disabled={locked||!list.length} onClick={()=>download(kind+'.txt',report)}>Export text</button>
          <button disabled={locked||!list.length} onClick={()=>download(kind+'.json',JSON.stringify(data))}>Backup</button></div>
        <label>Restore backup<input type="file" accept=".json" disabled={locked} onChange={restore}/></label>
      </div>
    </div>
    <div className="dy-top"><label>Search records<input type="search" value={query} onChange={e=>find(e.target.value)}/></label>
      <label className="dy-check"><input type="checkbox" checked={open} onChange={e=>filter(e.target.checked)}/>Open items only</label></div>
    {!visible.length&&!!list.length&&<p>No matches. <button onClick={showAll}>Show all</button></p>}
    {visible.map(({r,id,label,detail})=><section key={id} className="dy-row" aria-label={r.name}>
      <div><b>{r.name}</b> · {label}<small>{detail}</small>{r.note}
      </div>
      <button disabled={locked} onClick={()=>{set({...r,id});warn('');first.current.focus()}}>Edit</button>
      <button disabled={locked} onClick={()=>ask({label:'Remove '+r.name+' and its history?',next:{...data,rows:data.rows.filter((_,i)=>i!==id)}})}>Remove</button>
    </section>)}
    <div className="dy-info">{gift?<><h2>Can the rest of the list fit?</h2>
      <p>Use one currency with up to two decimal places. Forecast adds paid costs to budgets for unbought ideas. Spare is total budget minus forecast. Returning to Idea removes the paid amount. Mark Given to close.</p>
      <a href="/blog/set-gift-budget">Set a realistic gift budget</a></>:<>
      <h2>Plan the next study block</h2><p>Enter a total estimate and cumulative minutes worked, up to 99,999 each. Each open task contributes the estimate minus work, floored at zero. Review estimates when time runs out. Only Submitted closes a task. Check exact cutoff times with your course.</p>
      <a href="/blog/prioritize-assignments">Prioritize competing assignments</a></>}
      <p>Up to 150 entries. Open items come first by deadline and become overdue the following local day. No reminders are sent.</p>
      <p>Dates use the local calendar from 2000 to 2099. Plain-text JSON backups include all history and replace the workspace after confirmation. Maximum saved data is 240 KB.</p>
    </div>
  </div>
}
