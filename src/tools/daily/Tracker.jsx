import {useEffect,useRef,useState} from 'react'
import {localDay} from './workflow'
import {validDate,days} from './weekly'
import {useWorkspace,download} from './useWorkspace'
import {blank,empty,shift,weekOf,validate,toggle,snapshot} from './tracking'
import './daily.css'

export default function Tracker({kind}){
  const habit=kind==='habits'
  const {data,previous,mode,error,warn,pending,ask,last,change,restore}=useWorkspace('wyklive-log-'+kind,kind,blank,validate)
  const [today,day]=useState(()=>localDay())
  const [anchor,pick]=useState('')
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
  const week=weekOf(anchor||today)
  const {list,summary,report}=snapshot(data,today,week)
  const visible=list.filter(x=>(!open||x.open)&&[x.r.name,x.detail,x.r.note].join(' ').toLowerCase().includes(query.trim().toLowerCase()))
  const busy=mode==='Loading'||!!pending
  const locked=busy||!!draft
  const row=draft||{...empty(habit,today),id:-1}
  const bind=k=>({disabled:busy,value:row[k],onChange:e=>set({...row,[k]:e.target.value})})
  const clear=()=>{set(null);warn('')}
  const showAll=()=>{find('');filter(false)}
  function save(e){
    e.preventDefault()
    const {id,...entry}=row
    const rows=data.rows.slice()
    rows[id<0?rows.length:id]={...entry,name:entry.name.trim(),note:entry.note.trim()}
    if(change({...data,rows})){clear();showAll();first.current.focus()}
  }
  const example={...blank(kind),rows:habit?
    [{...empty(true),name:'Read two pages',dates:[today],note:'After breakfast'}]:
    [{...empty(false,today),name:'Drill',person:'Jo',note:'Case and charger'},
      {...empty(false,shift(today,-1)),name:'Atlas',direction:'Borrowed',person:'Lee'}]}
  const replace=(id,record)=>change({...data,rows:data.rows.map((x,i)=>i===id?record:x)})
  function move(n){
    const date=shift(anchor||today,n)
    if(validDate(date))pick(date)
  }
  return <div className="dy">
    <div className="dy-top"><div role="status">{mode}<span>One workspace in this browser. Keep a backup and avoid private details.</span></div>
      <button disabled={locked||!!list.length} onClick={()=>{change(example);showAll();pick('')}}>Load example</button>
      <button disabled={locked||!previous} onClick={()=>{change(previous);showAll()}}>Undo / redo</button>
      <button disabled={locked||!list.length} onClick={()=>ask({label:'Clear the entire history?',next:blank(kind)})}>Reset all</button>
    </div>
    {mode!=='Loading'&&mode!=='Saved locally'&&<div className="dy-error">Changes are temporary. Export before leaving. {mode==='Unreadable save'&&<>
      <button onClick={()=>download('original.txt',last.current)}>Download damaged save</button>
      <button disabled={locked} onClick={()=>ask({label:'Overwrite damaged save with this workspace?',next:data,repair:true})}>Repair save</button></>}</div>}
    {pending&&<div role="alert" className="dy-box">{pending.label} <button onClick={()=>{change(pending.next,true,pending.repair);showAll()}}>Confirm</button> <button onClick={()=>ask(null)}>Cancel change</button></div>}
    <div className="dy-layout">
      <form className="dy-box" onSubmit={save} noValidate>
        <h2>{row.id<0?'Add':'Edit'} {habit?'habit':'item'}</h2>
        <label>{habit?'Habit name':'Item name'}<input ref={first} {...bind('name')} maxLength={60} placeholder={habit?'Read two pages':'Camping tent'}/></label>
        {habit?<label>Days per week<input {...bind('goal')} inputMode="numeric" maxLength={2}/></label>:<>
          <label>Direction<select {...bind('direction')}><option>Lent</option><option>Borrowed</option></select></label>
          <label>{row.direction==='Lent'?'Lent to':'Borrowed from'} (nickname)<input {...bind('person')} maxLength={50}/></label>
          <label>Due date<input type="date" min="2000-01-01" max="2099-12-31" {...bind('due')}/></label>
        </>}
        <label>Note (optional)<input {...bind('note')} maxLength={120} placeholder={habit?'When and where':'Accessories or handoff plan'}/></label>
        {error&&<p role="alert" className="dy-error">{error}</p>}
        <button disabled={busy} className="dy-main">Save entry</button>
        {draft&&<button type="button" onClick={clear}>Cancel</button>}
      </form>
      <div className="dy-box dy-summary">
        <p>{habit?week[0]+' – '+week[6]:'All items · '+today}</p>
        <strong aria-live="polite">{list.length?summary:'Save an entry or load the example'}</strong>
        <p>{draft?'Save or cancel before changing another entry.':habit?'Check off each day below. The text report covers the selected week.':'Mark returned only when all pieces are back. The report includes closed items.'}</p>
        <div className="dy-top"><button disabled={locked||!list.length} onClick={()=>download(kind+'.txt',report)}>Export text</button>
          <button disabled={locked||!list.length} onClick={()=>download(kind+'.json',JSON.stringify(data))}>Backup</button></div>
        <label>Restore backup<input type="file" accept=".json" disabled={locked} onChange={restore}/></label>
      </div>
    </div>
    {habit&&<div className="dy-top"><b>{week[0]} – {week[6]}</b>
      <button disabled={locked||!validDate(shift(anchor||today,-7))} onClick={()=>move(-7)}>Previous week</button>
      <button disabled={locked} onClick={()=>pick('')}>This week</button>
      <button disabled={locked||week[6]>=today} onClick={()=>move(7)}>Next week</button></div>}
    <div className="dy-top"><label>Search records<input type="search" value={query} onChange={e=>find(e.target.value)}/></label>
      <label className="dy-check"><input type="checkbox" checked={open} onChange={e=>filter(e.target.checked)}/>{habit?'Unfinished goals only':'Open items only'}</label></div>
    {!visible.length&&!!list.length&&<p>No matches. <button onClick={showAll}>Show all</button></p>}
    {visible.map(({r,id,label,detail})=><section key={id} className="dy-row" aria-label={r.name}>
      <div><b>{r.name}</b> · {label}<small>{detail}</small>{r.note}
        {habit&&<div className="dy-top">{week.map((d,i)=><label key={d} className="dy-check" style={{flex:'none',minHeight:44}}>
          <input type="checkbox" aria-label={r.name+' '+d} disabled={locked||d>today||!validDate(d)} checked={r.dates.includes(d)} onChange={()=>replace(id,toggle(r,d))}/>{days[i].slice(0,3)} {d.slice(-2)}</label>)}</div>}
      </div>
      {!habit&&<button disabled={locked} onClick={()=>replace(id,{...r,returned:r.returned?'':today})}>{r.returned?'Reopen':'Mark returned'}</button>}
      <button disabled={locked} onClick={()=>{set({...r,id});warn('');first.current.focus()}}>Edit</button>
      <button disabled={locked} onClick={()=>ask({label:'Remove '+r.name+' and its history?',next:{...data,rows:data.rows.filter((_,i)=>i!==id)}})}>Remove</button>
    </section>)}
    <div className="dy-info">{habit?<><h2>Count days toward a weekly goal</h2>
      <p>Choose 1–7 days. Each checked date counts once, Monday through Sunday. Uncheck a mistake or revisit earlier weeks. Future dates are disabled. Changing a target recalculates earlier summaries using that target.</p>
      <p>Keep up to 30 habits and 5,000 dates per habit within the backup limit. See <a href="/blog/restart-habit-after-missing-days">how to restart after missed days</a>.</p></>:<>
      <h2>Follow each item until it comes back</h2><p>Lent means someone has your item. Borrowed means you have theirs. Open items appear first, earliest due date first. An open item becomes overdue the day after its due date on this device. Mark returned records today’s date. Reopen clears that date.</p>
      <p>Track up to 200 records. No reminders are sent. Try these <a href="/blog/ask-for-borrowed-item-back">sample pickup messages</a>.</p></>}
      <p>Dates use the local calendar from 2000 to 2099. Plain-text JSON backups include all history and replace the workspace after confirmation. Maximum saved data is 240 KB.</p>
    </div>
  </div>
}
