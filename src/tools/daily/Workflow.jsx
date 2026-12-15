import {useEffect, useRef, useState} from 'react'
import {validate, localDay, selectRows, due, stages, ratings} from './workflow'
import './daily.css'

export default function Workflow({kind}) {
  const jobs = kind==='jobs'
  const key='wyklive-v1-'+kind
  const blank={group:'',title:'',detail:'',date:'',status:jobs?'Saved':'New'}
  const [items,setItems]=useState([])
  const [draft,setDraft]=useState(blank)
  const [mode,setMode]=useState('Loading')
  const [message,say]=useState('')
  const [pending,setPending]=useState(null)
  const [search,find]=useState('')
  const [group,choose]=useState('')
  const [filter,show]=useState('')
  const [queue,study]=useState([])
  const [open,reveal]=useState(false)
  const [today,day]=useState(localDay)
  const last=useRef(null)
  const first=useRef(null)
  const rows=selectRows(items,kind,group,filter,search,today)
  const current=items.find(x=>x.id===queue[0])
  const blocked=mode==='Loading'||mode==='Unreadable backup'
  const pack=list=>({kind,version:1,items:list})
  useEffect(()=>{
    const timer=setInterval(()=>day(localDay()),30000)
    try {
      last.current=localStorage.getItem(key)
      if(last.current!==null) setItems(validate(kind,JSON.parse(last.current)))
      setMode('Saved on this browser')
    } catch {
      setMode(last.current===null?'Temporary session • export before leaving':'Unreadable backup')
    }
    return ()=>clearInterval(timer)
  },[kind,key])
  function save(list,notice) {
    try {
      const clean=validate(kind,pack(list))
      const raw=JSON.stringify(pack(clean))
      if(!mode.startsWith('Temporary')){
        try {
          if(localStorage.getItem(key)!==last.current) {
            say('Another tab changed this list. Export any local work and reload before editing.')
            return false
          }
          localStorage.setItem(key,raw)
          last.current=raw
          setMode('Saved on this browser')
        } catch { setMode('Temporary session • export before leaving') }
      }
      setItems(clean)
      setPending(null)
      say(notice)
      return true
    } catch(e){say(e.message);return false}
  }
  function clearFilters(){choose('');find('');show('')}
  function submit(e){
    e.preventDefault()
    const list=draft.id?items.map(x=>x.id===draft.id?draft:x):[...items,{...draft,id:Math.max(0,...items.map(x=>x.id))+1}]
    if(save(list,draft.id?'Changes saved.':'Added to list.')){
      clearFilters()
      setDraft({...blank,group:jobs?'':draft.group.trim()})
      first.current?.focus()
    }
  }
  function field(name,label,example,max){
    return <label>{label}<input ref={name==='group'?first:null} required maxLength={max} placeholder={example} value={draft[name]} onChange={e=>setDraft({...draft,[name]:e.target.value})}/></label>
  }
  function download(){
    const blob=new Blob([mode==='Unreadable backup'?last.current:JSON.stringify(pack(items),null,2)],{type:'application/json'})
    const link=document.createElement('a')
    link.href=URL.createObjectURL(blob)
    link.download=kind+'-'+today+'.json'
    link.click()
    setTimeout(()=>URL.revokeObjectURL(link.href),30000)
  }
  async function restore(e){
    const file=e.target.files[0]
    e.target.value=''
    if(!file)return
    try {
      if(file.size>3000000)throw Error('Choose a JSON file under 3 MB.')
      const list=validate(kind,JSON.parse(await file.text()))
      setPending({list,text:'Replace all entries with '+list.length+' from this backup?'})
      say('')
    }catch(err){say(err instanceof SyntaxError?'Invalid JSON. Your list is unchanged.':err.message)}
  }
  function rate(status){
    if(save(items.map(x=>x.id===current.id?{...x,status}:x),queue.length===1?'Round complete. Choose Missed to retry.':'')){
      study(queue.slice(1));reveal(false)
    }
  }
  return <div className="dy">
    <div className="dy-top"><div><b>{items.length} / 500 {jobs?'applications':'cards'}</b><span>{mode}</span></div>
      <button disabled={mode==='Loading'} onClick={download}>Export JSON</button>
      <label>Restore backup<input type="file" accept=".json" onChange={restore}/></label>
      <button onClick={()=>setPending({list:[],text:'Clear all saved entries and drafts?'})}>Reset</button>
    </div>
    {mode==='Unreadable backup'&&<p className="dy-error">Stored data could not be read. Export a copy before restoring or resetting.</p>}
    {pending&&<div className="dy-row" role="alert">{pending.text}
      <button onClick={()=>{if(save(pending.list,'List updated.')){clearFilters();study([]);setDraft(blank)}}}>Confirm</button>
      <button onClick={()=>setPending(null)}>Cancel</button></div>}
    <p role="status" className={message?'dy-error':''}>{message}</p>
    {!blocked&&!pending&&(current?<section className="dy-box">
      <small>{current.group} · {queue.length} remaining</small>
      <h2>{current.title}</h2>
      {open?<><p aria-live="polite">{current.detail}</p>
        <button className="dy-main" onClick={()=>rate('Missed')}>Missed it</button>
        <button onClick={()=>rate('Learned')}>Got it</button></>:<button className="dy-main" onClick={()=>reveal(true)}>Reveal answer</button>}
      <button onClick={()=>study([])}>End round</button>
    </section>:<>
      <div className="dy-layout">
        <form className="dy-box" onSubmit={submit}>
          <h2>{draft.id?'Edit':'Add'} {jobs?'application':'card'}</h2>
          {field('group',jobs?'Company':'Deck',jobs?'North Studio':'Biology',80)}
          {field('title',jobs?'Role':'Question',jobs?'Junior designer':'Which organelle contains chlorophyll in plants?',200)}
          {field('detail',jobs?'Next step or outcome':'Answer',jobs?'Send portfolio':'Chloroplast',600)}
          {jobs&&<><label>Stage<select aria-label="Stage" value={draft.status} onChange={e=>setDraft({...draft,status:e.target.value})}>{stages.map(s=><option key={s}>{s}</option>)}</select></label>
            <label>Follow-up date (optional)<input type="date" min="1000-01-01" max="9999-12-31" value={draft.date} onChange={e=>setDraft({...draft,date:e.target.value})}/></label></>}
          <button className="dy-main">{draft.id?'Save changes':jobs?'Add application':'Add card'}</button>
          <button type="button" onClick={()=>setDraft(blank)}>{draft.id?'Cancel edit':'Clear form'}</button>
        </form>
        <aside className="dy-box dy-summary"><h2>{jobs?'Follow-ups':'Review progress'}</h2>
          <strong>{jobs?items.filter(x=>due(x,today)).length+' due':items.filter(x=>x.status==='Learned').length+' learned'}</strong>
          <p>{jobs?'Due includes open applications dated today or earlier, using your device calendar. No email reminders.':'Try recalling the answer before revealing it. Each rating replaces the last one.'}</p>
          <p>Saved entries stay in this browser until cleared. Export regularly and before switching devices. Avoid private or sensitive information. Drafts are temporary.</p>
        </aside>
      </div>
      <div className="dy-top">
        <label>Search entries<input type="search" value={search} onChange={e=>find(e.target.value)}/></label>
        {!jobs&&<label>Study deck<select aria-label="Study deck" value={group} onChange={e=>choose(e.target.value)}><option value="">All decks</option>{[...new Set(items.map(x=>x.group))].map(s=><option key={s}>{s}</option>)}</select></label>}
        <label>Filter<select aria-label="Filter" value={filter} onChange={e=>show(e.target.value)}><option value="">All statuses</option>{(jobs?['Due',...stages]:ratings).map(s=><option key={s}>{s}</option>)}</select></label>
        <button onClick={clearFilters}>Show all</button>
        {!jobs&&<button className="dy-main" disabled={!rows.length||!!draft.id} onClick={()=>{study(rows.map(x=>x.id));reveal(false);say('');first.current?.form.scrollIntoView({block:'center'})}}>Study {rows.length} {rows.length===1?"card":"cards"}</button>}
      </div>
      {!rows.length&&<p>{items.length?'No matches. Clear filters to see everything.':'Add your first entry above or restore a backup.'}</p>}
      {rows.map(x=><div className="dy-row" key={x.id}>
        <div><small>{x.group} · {x.status} {jobs&&x.date} {due(x,today)&&' · Due'}</small><b>{x.title}</b><p>{x.detail}</p></div>
        <button disabled={!!draft.id} onClick={()=>{setDraft(x);first.current?.focus()}}>Edit</button>
        <button disabled={!!draft.id} onClick={()=>{setPending({list:items.filter(y=>y.id!==x.id),text:'Remove “'+x.title+'”?'});window.scrollTo(0,0)}}>Remove</button>
      </div>)}
    </>)}
    <div className="dy-info">{jobs?<><h2>Build a follow-up list</h2><p>Record the next action after each conversation. Set a date after the promised reply window and filter by Due. Dated entries appear earliest first. Mark a finished search Closed to keep its history. See <a href="/blog/follow-up-after-interview">sample interview follow-ups</a>.</p></>:<><h2>Study just the questions you missed</h2><p>Use the same deck name for related cards. Turn <a href="/blog/cornell-notes-example">lecture cues</a> into questions, select a deck and study the visible cards once in list order. Choose Missed for a shorter second round. Edit a card to correct its wording without losing its rating.</p></>}
    <p>Restore replaces the whole list after confirmation. Export first to keep the previous version. Use one tab at a time.</p></div>
  </div>
}
