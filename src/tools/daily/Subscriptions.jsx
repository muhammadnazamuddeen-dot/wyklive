import {useEffect,useRef,useState} from 'react'
import {localDay} from './workflow'
import {blank,fresh,cycles,currencies,states,validateSubscriptions,summary,nextCycle,subscriptionCsv} from './subscriptions'
import {useWorkspace,download} from './useWorkspace'
import './daily.css'

export default function Subscriptions(){
  const {data,previous,mode,error,warn,pending,ask,last,change,restore}=useWorkspace('wyklive-subscriptions-v1','subscriptions',blank,validateSubscriptions)
  const [today,setToday]=useState(()=>localDay())
  const [draft,setDraft]=useState(null)
  const [query,setQuery]=useState('')
  const [filter,setFilter]=useState('All')
  const first=useRef(null)
  useEffect(()=>{
    const refresh=()=>setToday(localDay())
    const timer=setInterval(refresh,30000)
    window.addEventListener('focus',refresh)
    return ()=>{clearInterval(timer);window.removeEventListener('focus',refresh)}
  },[])
  const {list,totals,review,overdue}=summary(data,today)
  const active=list.filter(x=>x.active).length
  const busy=mode==='Loading'||!!pending
  const locked=busy||!!draft
  const row=draft||{...fresh(today),id:-1}
  const visible=list.filter(x=>(filter==='All'||(filter==='Needs review'?x.active&&!x.r.reviewed&&x.action<=today:x.r.status===filter))&&[x.r.name,x.r.note,x.r.currency].join(' ').toLowerCase().includes(query.trim().toLowerCase()))
  const bind=k=>({disabled:busy,value:row[k],onChange:e=>setDraft({...row,[k]:e.target.value,...(['amount','currency','cycle','lead','status'].includes(k)?{reviewed:false}:{})})})
  const clear=()=>{setDraft(null);warn('')}
  const showAll=()=>{setQuery('');setFilter('All')}
  const replace=(id,r)=>({...data,rows:data.rows.map((item,index)=>index===id?r:item)})
  const focusForm=()=>{first.current?.focus()}
  function save(e){
    e.preventDefault()
    const {id,...item}=row
    const next={...item,name:item.name.trim(),note:item.note.trim()}
    const rows=data.rows.slice()
    rows[id<0?rows.length:id]=next
    if(change({...data,rows})){clear();showAll();focusForm()}
  }
  const example={...blank('subscriptions'),rows:[
    {...fresh(today),name:'Cloud storage',amount:'2.99',note:'Check storage usage before keeping.'},
    {...fresh(today),name:'Design software',amount:'96',cycle:'yearly',lead:'30',note:'Review before annual renewal.'},
    {...fresh(today),name:'Language learning',amount:'0',status:'Cancelled',reviewed:true,note:'Example only: cancellation already confirmed.'}
  ]}
  function roll(id,r){
    try{
      const next=nextCycle(r)
      ask({label:'Provider renewal confirmed? Move '+r.name+' from '+r.due+' to '+next.due+' and reopen its review?',next:replace(id,next)})
    }catch(e){warn(e.message)}
  }
  return <div className="dy">
    <div className="dy-top"><div role="status">{mode}<span>Saved in this browser only. No bank connection or automated cancellation.</span></div>
      <button disabled={locked||!!list.length} onClick={()=>{change(example);showAll()}}>Load example</button>
      <button disabled={locked||!previous} onClick={()=>{change(previous);showAll()}}>Undo / redo</button>
      <button disabled={locked||!list.length} onClick={()=>ask({label:'Clear every subscription?',next:blank('subscriptions')})}>Reset all</button>
    </div>
    {mode!=='Loading'&&mode!=='Saved locally'&&<div className="dy-error" role="alert">Changes are temporary. Export before leaving. {mode==='Unreadable save'&&<>
      <button onClick={()=>download('original-subscriptions.txt',last.current)}>Download damaged save</button>
      <button disabled={locked} onClick={()=>ask({label:'Replace damaged save with this workspace?',next:data,repair:true})}>Repair save</button></>}</div>}
    {pending&&<div role="alert" className="dy-box">{pending.label} <button onClick={()=>{change(pending.next,true,pending.repair);showAll()}}>Confirm</button> <button onClick={()=>ask(null)}>Cancel change</button></div>}
    {error&&!draft&&<p role="alert" className="dy-error">{error}</p>}
    <div className="dy-layout">
      <form className="dy-box" onSubmit={save} noValidate>
        <h2>{row.id<0?'Add subscription':'Edit subscription'}</h2>
        <label>Service or membership<input ref={first} {...bind('name')} placeholder="Cloud storage" maxLength={80}/></label>
        <div className="dy-grid">
          <label>Cost per charge<input inputMode="decimal" maxLength={10} {...bind('amount')} placeholder="12.99"/></label>
          <label>Currency<select {...bind('currency')}>{currencies.map(c=><option key={c}>{c}</option>)}</select></label>
          <label>Billing cycle<select {...bind('cycle')}>{Object.entries(cycles).map(([key,label])=><option key={key} value={key}>{label}</option>)}</select></label>
          <label>Next recorded renewal<input disabled={busy} type="date" min="2000-01-01" max="2099-12-31" value={row.due} onChange={e=>setDraft({...row,due:e.target.value,anchor:Number(e.target.value.slice(-2))||1,reviewed:false})}/></label>
          {row.cycle!=='weekly'&&<label>Usual billing day (1–31)<input type="number" min="1" max="31" step="1" disabled={busy} value={row.anchor||''} onChange={e=>setDraft({...row,anchor:Number(e.target.value)})}/><small>31 uses the last day in shorter months.</small></label>}
          <label>Review days before renewal<input inputMode="numeric" maxLength={2} {...bind('lead')}/></label>
          <label>Status<select {...bind('status')}>{states.map(s=><option key={s}>{s}</option>)}</select></label>
        </div>
        <label>Review note (optional)<input {...bind('note')} maxLength={180} placeholder="Check usage; verify cancellation terms"/></label>
        <p><small>Enter the provider-confirmed date and amount. For a free trial, use the first expected paid renewal. Do not enter card details, passwords or account numbers.</small></p>
        {error&&draft&&<p role="alert" className="dy-error">{error}</p>}
        <button disabled={busy} className="dy-main">Save subscription</button>
        {draft&&<button type="button" onClick={clear}>Cancel edit</button>}
      </form>
      <div className="dy-box dy-summary">
        <p>Review dashboard · {today}</p>
        <strong aria-live="polite">{active} active · {review} to review · {overdue} past renewal</strong>
        {totals.length?<div>{totals.map(t=><div key={t.currency}><h3>{t.currency} {t.month} / month</h3><p>{t.currency} {t.year} / year (estimated)</p></div>)}</div>:<p>Add a subscription to see recurring spending estimates.</p>}
        <p>Monthly estimates are annualized cost divided by 12. Currency totals stay separate.</p>
        <div className="dy-top"><button disabled={locked||!list.length} onClick={()=>download('subscriptions.csv',subscriptionCsv(data,today))}>Export CSV</button>
          <button disabled={locked||!list.length} onClick={()=>download('subscriptions.json',JSON.stringify(data))}>Backup JSON</button></div>
        <label>Restore backup<input type="file" accept=".json" disabled={locked} onChange={restore}/></label>
      </div>
    </div>
    <div className="dy-top"><label>Search subscriptions<input type="search" value={query} onChange={e=>setQuery(e.target.value)}/></label>
      <label>Filter<select value={filter} onChange={e=>setFilter(e.target.value)}>{['All','Needs review',...states].map(s=><option key={s}>{s}</option>)}</select></label></div>
    {!list.length&&<p>No subscriptions yet. Add your first one or try the example.</p>}
    {!visible.length&&!!list.length&&<p>No matching subscriptions. <button onClick={showAll}>Show all</button></p>}
    {visible.map(({r,id,action,label,active:isActive})=><section key={id} className="dy-row" aria-label={r.name}>
      <div><b>{r.name}</b> · {label}<small>{r.currency} {r.amount} · {cycles[r.cycle]} · Review by {action} · Renewal {r.due}</small>{r.note}</div>
      <button disabled={locked} onClick={()=>{setDraft({...r,id});warn('');focusForm()}}>Edit</button>
      {isActive&&<><button disabled={locked} onClick={()=>change(replace(id,{...r,reviewed:!r.reviewed}))}>{r.reviewed?'Reopen review':'Mark reviewed'}</button>
        <button disabled={locked} onClick={()=>roll(id,r)}>Confirm renewal</button></>}
      <button disabled={locked} onClick={()=>ask({label:'Remove '+r.name+' from your list?',next:{...data,rows:data.rows.filter((_,i)=>i!==id)}})}>Remove</button>
    </section>)}
    <div className="dy-info">
      <h2>Keep track of renewals before they happen</h2>
      <p>Start with your receipts and service account pages. Record the amount and next confirmed date, then choose how many days earlier you want to review. After deciding whether to keep a plan, mark it reviewed. When you have verified the renewal with the provider, Confirm renewal advances one billing cycle and reopens the review. Edit dates if the provider uses a different schedule.</p>
      <h3>How dates and totals work</h3>
      <p>Review day = recorded renewal date minus your chosen number of calendar days (0–90). A passed renewal stays visible until you confirm or edit it; the tool does not assume that a charge succeeded. Weekly cycles move seven days; monthly, quarterly and yearly cycles use the usual billing day, capped at the destination month’s last day. Estimates multiply charges by 52, 12, 4 or 1 per year and divide by 12 for monthly averages. Only active records count, and no exchange rates are applied.</p>
      <h3>Privacy and limits</h3>
      <p>Store up to 150 records, with dates from 2000 to 2099 and a maximum of two decimal places per supported currency. Data remains in browser storage, which can be cleared by the browser. Download a JSON backup for recovery, or CSV for review in a spreadsheet. This tool does not send reminders while closed, check bank transactions or cancel any service. Verify renewal dates, notice periods and charges directly with providers.</p>
      <p>Need to identify missing services first? Read <a href="/blog/find-forgotten-subscriptions">how to find forgotten subscriptions across multiple accounts</a>.</p>
    </div>
  </div>
}
