import {useEffect,useMemo,useState} from 'react'
import {createPortal} from 'react-dom'
import qr from 'qrcode-generator'
import {blank,merge,parse,redeem,sample} from './roster'
import Organizer from './Organizer'
import {update} from './profiles'
import Scanner from './Scanner'
import Desk,{CardDownload} from './Desk'
import '../daily/daily.css'
import './gate.css'

function Ticket({guest,event}){
  const src=useMemo(()=>{
    const matrix=qr(0,'M')
    matrix.addData(guest.code)
    matrix.make()
    return matrix.createDataURL(5,20)
  },[guest.code])
  return <div className="gate-ticket">
    <b>{event.title}</b><small>{[event.date,event.venue].filter(Boolean).join(' · ')}</small>
    <img width="185" height="185" src={src} alt="Test admission QR"/>
    <b>{guest.name}</b><small>{guest.roll} · {guest.section} · TEST ONLY</small>
    <a download="test-pass.gif" href={src}>Download QR</a>
  </div>
}

export default function Gate(){
  const [profile,open]=useState(null)
  useEffect(()=>{
    const lock=()=>open(null)
    window.addEventListener('pagehide',lock)
    return ()=>window.removeEventListener('pagehide',lock)
  },[])
  return profile?<EventDesk profile={profile} exit={()=>open(null)}/>:<Organizer open={open}/>
}

function EventDesk({profile,exit}){
  const [event,setEvent]=useState(blank),[selected,select]=useState('')
  const [message,say]=useState(''),[error,warn]=useState(''),[pending,confirm]=useState(null)
  const [query,search]=useState(''),[filter,show]=useState('All'),[print,setPrint]=useState([])
  const [page,go]=useState(0)
  const {rows}=event
  const current=rows.find(r=>r.code===selected)
  const entered=rows.filter(r=>r.entry).length,served=rows.filter(r=>r.dinner).length
  const filtered=rows.filter(r=>[r.name,r.roll,r.section].join(' ').toLowerCase().includes(query.trim().toLowerCase())&&
    (filter==='All'||(filter==='Waiting'?!r.entry:filter==='Inside'?r.entry&&!r.dinner:r.dinner)))
  const offset=page*20<filtered.length?page*20:0
  useEffect(()=>{
    const sync=()=>update(profile).then(setEvent).catch(exit)
    const listen=e=>{if(!e.key||e.key===profile.id){sync();say('Another tab changed the guest list.');select('');confirm(null)}}
    sync()
    window.addEventListener('storage',listen)
    return ()=>window.removeEventListener('storage',listen)
  },[profile,exit])
  useEffect(()=>{
    if(!print.length)return
    const done=()=>setPrint([])
    window.addEventListener('afterprint',done)
    const timer=setTimeout(()=>window.print(),200)
    return ()=>{clearTimeout(timer);window.removeEventListener('afterprint',done)}
  },[print])
  async function commit(transform,success){
    warn('');say('')
    try{setEvent(await update(profile,transform));say(success);confirm(null)}
    catch(e){warn(e.message)}
  }
  function lookup(code){
    say('');warn('');select('')
    const match=rows.find(r=>r.code===code)
    if(!match){warn('Unknown ticket. Check the event and browser.');return}
    select(code)
    say('Ticket found. Verify the guest before confirming.')
  }
  async function load(e){
    const file=e.target.files[0]
    e.target.value=''
    if(!file)return
    say('');warn('');confirm(null)
    try{
      if(file.size>500000) throw Error('Choose a CSV under 500 KB.')
      confirm(parse(await file.text()))
    }catch(e){warn(e.message)}
  }
  function reset(){
    commit(()=>blank(),'Test cleared.')
    select('');search('');show('All');go(0)
  }
  function view(code){
    lookup(code)
    document.getElementById('gate-scan').scrollIntoView({block:'start'})
  }
  return <div className="dy gate">
    <div className="dy-top"><div><b>Organizer · {profile.name}</b><span>Local test only. Use fictional guests. Sign out of each open tab before leaving this browser.</span></div><button onClick={exit}>Sign out</button>
      {!rows.length&&<button className="dy-main" onClick={()=>commit(d=>merge(d,parse(sample).rows),'Two sample tickets ready. Open a guest below.')}>Load demo guests</button>}
    </div>
    <nav className="gate-links" aria-label="Farewell Gate shortcuts">
      <a href="#gate-overview">Overview</a><a href="#ticket-tools">Ticket desk</a><a href="#gate-scan">Gate scanner</a><a href="#gate-guests">Guests</a>
      <a href="#gate-settings" onClick={()=>{document.getElementById('gate-settings').open=true}}>Event setup</a>
    </nav>
    <section id="gate-overview" className="dy-box dy-summary">
      <h2>{event.title}</h2><p>{[event.date,event.venue].filter(Boolean).join(' · ')}</p>
      <div className="gate-count" aria-live="polite">{[['Tickets',rows.length],['Entered',entered],['Waiting',rows.length-entered],['Dinner',served]].map(([label,n])=><div key={label}>{label}<strong>{n}</strong></div>)}</div>
    </section>
    <Desk event={event} onPrint={()=>setPrint(rows)}/>
    <div id="gate-scan" className="dy-layout">
      <section className="dy-box">
        <h2>Gate desk</h2>
        <p>Open a test pass from the list or scan its QR. Scanning alone never redeems a pass.</p>
        {!current&&<Scanner lookup={lookup}/>}
        {current&&<><Ticket guest={current} event={event}/>
          <p>Entry · {current.entry?new Date(current.entry).toLocaleString():'Waiting'}<br/>Dinner · {current.dinner?new Date(current.dinner).toLocaleString():'Unused'}</p>
          <button className="dy-main" disabled={!!current.entry} onClick={()=>commit(d=>redeem(d,selected,'entry'),'Entry recorded for '+current.name)}>Confirm entry</button>
          <button disabled={!current.entry||!!current.dinner} onClick={()=>commit(d=>redeem(d,selected,'dinner'),'Dinner recorded for '+current.name)}>Redeem dinner</button>
          <div className="dy-top"><button onClick={()=>setPrint([current])}>Print ticket</button><CardDownload guest={current} event={event}/><button onClick={()=>{select('');say('');warn('')}}>Close pass</button></div>
        </>}
        {message&&<p role="status" className="gate-ok">{message}</p>}
      </section>
      <section className="dy-box">
        <h2>Guest list setup</h2>
        <details id="gate-settings"><summary>Event settings</summary>
          <form key={JSON.stringify([event.title,event.date,event.venue])} onSubmit={e=>{
            e.preventDefault()
            const values=Object.fromEntries(new FormData(e.currentTarget))
            if(!values.title.trim()){warn('Enter an event name.');return}
            commit(d=>({...d,...values}),'Event details saved.')
          }}>
            <label>Event name<input name="title" required maxLength={65} defaultValue={event.title}/></label>
            <label>Event date<input name="date" type="date" defaultValue={event.date}/></label>
            <label>Venue<input name="venue" maxLength={70} defaultValue={event.venue}/></label>
            <button>Save settings</button>
          </form>
        </details>
        <p>Use Name, Roll Number, Section and Dinner Paid. Yes, Paid or 1 qualify. Unpaid rows are skipped. Reimporting preserves existing scans and tickets.</p>
        <label>Import test CSV<input type="file" accept=".csv,text/csv" onChange={load}/></label>
        {pending&&<div className="gate-alert">{pending.reset?'Clear this organizer’s event, tickets and scans? Your profile will remain.':(pending.assume?'No payment column. All rows will count as paid. ':'')+pending.rows.length+' eligible, '+pending.skipped+' skipped. Existing guests stay on the list.'}
          <div className="dy-top"><button onClick={()=>{if(pending.reset)reset();else commit(d=>merge(d,pending.rows),'Roster imported.')}}>{pending.reset?'Delete test':'Confirm import'}</button>
            <button onClick={()=>confirm(null)}>Cancel</button></div></div>}
        <div className="dy-top">
          <button disabled={!globalThis.navigator?.locks} onClick={()=>confirm({reset:true})}>Reset test</button>
        </div>
        <small>Up to 500 guests. Reports exclude ticket codes. Clearing site data deletes local records.</small>
      </section>
    </div>
    {error&&<p className="dy-error" role="alert">{error}</p>}
    <section id="gate-guests" className="dy-box">
      <h2>Guests · {filtered.length}</h2>
      <div className="dy-grid">
        <label>Search guests<input type="search" value={query} placeholder="Name, roll or section" onChange={e=>{go(0);search(e.target.value)}}/></label>
        <label>Status<select value={filter} onChange={e=>{go(0);show(e.target.value)}}>{['All','Waiting','Inside','Dinner redeemed'].map(x=><option key={x}>{x}</option>)}</select></label>
      </div>
      {!filtered.length&&<p>{rows.length?'No matches. Change your search or status.':'Load demo guests or import a CSV to issue test passes.'}</p>}
      {filtered.slice(offset,offset+20).map(r=><div key={r.code} className="dy-row">
        <div><b>{r.name}</b><small>{r.roll} · {r.section}</small></div>
        <span>{r.dinner?'Dinner redeemed':r.entry?'Inside':'Waiting'}</span>
        <button onClick={()=>view(r.code)}>Open pass</button><CardDownload event={event} guest={r}/>
      </div>)}
      {filtered.length>20&&<div className="dy-top"><button disabled={!offset} onClick={()=>go(offset/20-1)}>Previous</button><button disabled={offset+20>=filtered.length} onClick={()=>go(offset/20+1)}>Next</button></div>}
    </section>
    {!!print.length&&createPortal(<div className="gate-print">{print.map(r=><Ticket key={r.code} guest={r} event={event}/>)}</div>,document.body)}
  </div>
}
