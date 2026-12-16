import {useState,useEffect,useRef} from 'react'
import {localDay} from './workflow'
import {bill,complete,csv,summary,unpack} from './plans'
import './daily.css'

const money=cents=>(cents/100).toFixed(2)
const duration=m=>Math.floor(m/60)+' h '+m%60+' min'
export default function Planner({kind}){
  const work=kind==='work'
  const key='wyklive-planner-'+kind
  const [today,setToday]=useState('')
  const empty={group:'',task:'',date:today,...(work?
    {start:'',end:'',rate:'',pause:'0',overnight:false,billed:false}:
    {person:'',last:'',every:'7'})}
  const [draft,set]=useState(empty)
  const [rows,read]=useState([])
  const [mode,storage]=useState('Loading')
  const [note,tell]=useState('')
  const [pending,ask]=useState(null)
  const [undo,remember]=useState(null)
  const [query,find]=useState('')
  const [only,filter]=useState(false)
  const [from,since]=useState('')
  const [to,until]=useState('')
  const last=useRef(null)
  const top=useRef(null)
  const first=useRef(null)
  const pack=list=>({kind,rows:list,version:1})
  const damaged=mode==='Unreadable save'
  const busy=!!pending||mode==='Loading'
  useEffect(()=>{
    setToday(localDay())
    set(x=>({...x,date:localDay()}))
    const timer=setInterval(()=>setToday(localDay()),30000)
    try{
      last.current=localStorage.getItem(key)
      if(last.current!==null) read(unpack(kind,JSON.parse(last.current)))
      storage('Saved in this browser')
    }catch{storage(last.current===null?'Temporary only • export before leaving':'Unreadable save')}
    return ()=>clearInterval(timer)
  },[key,kind])
  function clear(){find('');filter(false);since('');until('')}
  function notify(message){
    tell(message)
    top.current?.scrollIntoView({block:'center'})
  }
  function save(list,message,reset=false){
    try{
      const clean=unpack(kind,pack(list))
      const raw=JSON.stringify(pack(clean))
      if(!mode.startsWith('Temporary')){
        try{
          if(localStorage.getItem(key)!==last.current){
            notify('A different tab changed this list. Export your copy, then reload.')
            return
          }
          localStorage.setItem(key,raw)
          last.current=raw
          storage('Saved in this browser')
        }catch{storage('Temporary only • export before leaving')}
      }
      remember(damaged?null:rows)
      read(clean)
      ask(null)
      if(reset){set(empty);clear()}
      notify(message)
      return true
    }catch(e){notify(e.message)}
  }
  function submit(e){
    e.preventDefault()
    const id=draft.id||rows.length+1
    const next={...draft,id}
    if(!draft.id)while(rows.some(x=>x.id===next.id))next.id++
    const list=draft.id?rows.map(x=>x.id===id?next:x):[...rows,next]
    if(save(list,draft.id?'Changes saved.':'Entry added.',true)&&!draft.id){
      set({...empty,group:draft.group.trim(),...(work?{rate:draft.rate,date:draft.date}:{person:draft.person})})
    }
  }
  const invalid=from&&to&&from>to
  const visible=rows.filter(x=>(!only||(work?!x.billed:x.date<=today))&&
    (!from||x.date>=from)&&(!to||x.date<=to)&&
    [x.group,x.task,x.person||''].some(s=>s.toLowerCase().includes(query.trim().toLowerCase())))
    .sort((a,b)=>work?b.date.localeCompare(a.date):a.date.localeCompare(b.date))
  const totals=work&&summary(visible)
  function change(x){
    try{save(rows.map(y=>x.id===y.id?(work?{...x,billed:!x.billed}:complete(x,localDay())):y),'Updated.')}
    catch(e){notify(e.message)}
  }
  function download(report){
    const value=report?csv(visible,work):damaged?last.current:JSON.stringify(pack(rows),null,2)
    const link=document.createElement('a')
    link.href=URL.createObjectURL(new Blob([value],{type:report?'text/csv;charset=utf-8':'application/json'}))
    link.download=(work?'timesheet':'cleaning')+'-'+today+(report?'.csv':'.json')
    link.click()
    setTimeout(()=>URL.revokeObjectURL(link.href),30000)
  }
  async function restore(e){
    const file=e.target.files[0]
    e.target.value=''
    if(!file)return
    try{
      if(file.size>2000000)throw Error('Choose a backup under 2 MB.')
      const list=unpack(kind,JSON.parse(await file.text()))
      ask({list,text:'Replace everything with '+list.length+' backup entries?'})
    }catch(err){notify(err instanceof SyntaxError?'Invalid JSON. Existing data is unchanged.':err.message)}
  }
  function field(k,title,example,type='text',props={}){
    return <label>{title}<input ref={k==='group'?first:null} required type={type} maxLength={k==='task'?150:80} placeholder={example} {...props} value={draft[k]} onChange={e=>set({...draft,[k]:e.target.value})}/></label>
  }
  return <div className="dy">
    <div className="dy-top" ref={top}><div><b>{rows.length} / 500 entries</b><span>{mode}</span></div>
      <button disabled={busy} onClick={()=>download(false)}>Backup JSON</button>
      <label>Restore JSON<input type="file" accept=".json" disabled={busy} onChange={restore}/></label>
      <button disabled={busy} onClick={()=>ask({list:[],text:'Clear all entries and the draft?'})}>Reset</button>
      {undo&&<button disabled={busy||!!draft.id} onClick={()=>{if(save(undo,'Last change undone.',true))remember(null)}}>Undo</button>}
    </div>
    <div role="status">{note}</div>
    {damaged&&<p className="dy-error">Export the unreadable data before restoring or clearing it.</p>}
    {pending&&<div role="alert" className="dy-row">{pending.text}
      <button onClick={()=>save(pending.list,'List updated.',true)}>Confirm</button>
      <button onClick={()=>ask(null)}>Cancel</button></div>}
    {!busy&&!damaged&&<>
      <div className="dy-layout">
        <form className="dy-box" onSubmit={submit}>
          <h2>{draft.id?'Edit':'New'} {work?'session':'chore'}</h2>
          {field('group',work?'Client':'Room',work?'Acorn Studio':'Kitchen')}
          {field('task',work?'Work description':'Chore',work?'Edit photos':'Wipe shelves')}
          {field('date',work?'Start date':'Next due date','','date',{min:'1000-01-01',max:'9999-12-31'})}
          {work?<><div className="dy-grid">{field('start','Start','','time')}{field('end','Finish','','time')}</div>
            <label className="dy-check"><input type="checkbox" checked={draft.overnight} onChange={e=>set({...draft,overnight:e.target.checked})}/>Finish next day</label>
            <div className="dy-grid">{field('pause','Break (minutes)','15','text',{inputMode:'numeric'})}{field('rate','Hourly rate','25.00','text',{inputMode:'decimal'})}</div>
          </>:<>
            {field('person','Assigned to','Sam')}
            {field('every','Repeat every (1–365 days)','7','text',{inputMode:'numeric'})}
            {draft.last&&<button type="button" onClick={()=>set({...draft,last:''})}>Clear last completion</button>}
          </>}
          <button className="dy-main">{draft.id?'Save changes':work?'Log session':'Add chore'}</button>
          <button type="button" onClick={()=>set(empty)}>{draft.id?'Cancel edit':'Clear form'}</button>
        </form>
        <aside className="dy-box dy-summary" aria-live="polite">
          <h2>{work?'Time & fees':'Due through today'}</h2>
          {work?<><strong>{duration(totals.minutes)}</strong><p>Total fee {money(totals.fee)}</p><p>Unbilled {money(totals.open)}</p><p>Use one currency throughout. Each entry is counted independently, including overlapping sessions.</p></>:<>
            <strong>{visible.filter(x=>x.date<=today).length} due</strong>
            <p>{visible.filter(x=>x.date<today).length} overdue · {visible.filter(x=>x.date>today).length} upcoming</p>
            <p>Mark a chore done to schedule its next date from today. Dates follow your device calendar.</p></>}
          <p>Totals reflect {visible.length} visible entries. Export a CSV for this view or back up all rows as JSON.</p>
        </aside>
      </div>
      <div className="dy-top">
        <label>{work?'Search clients or tasks':'Search room, chore or person'}<input type="search" value={query} onChange={e=>find(e.target.value)}/></label>
        <label>From<input type="date" value={from} onChange={e=>since(e.target.value)}/></label>
        <label>Through<input type="date" value={to} onChange={e=>until(e.target.value)}/></label>
        <label className="dy-check"><input type="checkbox" checked={only} onChange={e=>filter(e.target.checked)}/>{work?'Unbilled only':'Due only'}</label>
        <button onClick={clear}>Clear filters</button>
        <button onClick={()=>download(true)} disabled={!visible.length}>Export CSV</button>
      </div>
      {invalid?<p role="alert">Choose an end date on or after the start date.</p>:!visible.length&&<p>{rows.length?'No matches. Try clearing filters.':'Your list is empty. Add an entry above.'}</p>}
      {visible.map(x=><div key={x.id} className="dy-row">
        <div><small>{x.group} · {x.date} · {work?(x.billed?'Invoiced':'Unbilled'):(x.date<today?'Overdue':x.date===today?'Due today':'Upcoming')}</small>
          <b>{x.task}</b>
          {work?<p>{x.start} – {x.end}{x.overnight?' (+1 day)':''} · {x.pause} min break · {duration(bill(x).minutes)} at {x.rate}/h · Fee {money(bill(x).fee)}</p>:
          <p>{x.person} · Every {x.every} days · Last done {x.last||'—'}</p>}
        </div>
        <button disabled={!!draft.id||(!work&&x.last===today)} onClick={()=>change(x)}>{work?(x.billed?'Reopen':'Mark invoiced'):'Done today'}</button>
        <button disabled={!!draft.id} onClick={()=>{set(x);first.current?.focus()}}>Edit</button>
        <button disabled={!!draft.id} onClick={()=>{ask({list:rows.filter(y=>y.id!==x.id),text:'Remove “'+x.task+'” and clear the draft?'});top.current?.scrollIntoView({block:'center'})}}>Remove</button>
      </div>)}
    </>}
    <div className="dy-info">
      {work?<><h2>Prepare a timesheet for a client</h2><p>Enter local clock times up to 24 hours apart. A 09:00 to 10:30 session with a 15-minute break yields 75 minutes. At 24 per hour the fee is 30.00. Each fee is working minutes × hourly rate ÷ 60, rounded half up to two decimals before adding. Use rates up to 999999.99. Adjust clock changes manually.</p><p>Filter by client name and start dates, check the list and download the matching rows. Mark sessions invoiced after sending the bill. See <a href="/blog/track-freelance-billable-hours">how to document billable work</a>.</p></>:<><h2>Make a cleaning rota that adjusts</h2><p>Enter one task per room and choose its first due date. Finish a seven-day task on Monday and it returns next Monday, even if it was overdue. Use Due only to plan today and export the household list to share. For alternating assignments, edit the person after each turn. See <a href="/blog/roommate-cleaning-rota">a sample roommate rota</a>.</p></>}
      <p>Use one tab and avoid sensitive information. Entries stay in this browser until cleared. Drafts are temporary. Export a backup regularly. Restoring JSON replaces all entries after confirmation. There is no cloud sync or automatic notification.</p>
    </div>
  </div>
}
