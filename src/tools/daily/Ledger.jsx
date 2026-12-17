import {useState,useEffect,useRef} from 'react'
import {localDay} from './workflow'
import {append,balance,integer,metrics,verify,report as csv} from './entries'
import './daily.css'

export default function Ledger({kind}){
  const stock=kind==='stock'
  const key='wyklive-log-'+kind
  const [today,setToday]=useState('')
  const empty={name:'',code:'',start:'0',limit:'',value:'',out:false,date:today}
  const [draft,set]=useState(empty)
  const [rows,read]=useState([])
  const [mode,storage]=useState('Loading')
  const [note,tell]=useState('')
  const [pending,ask]=useState(null)
  const [undo,remember]=useState(null)
  const [query,find]=useState('')
  const [only,filter]=useState(false)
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
      if(last.current!==null) read(verify(kind,JSON.parse(last.current)))
      storage('Saved in this browser')
    }catch{storage(last.current===null?'Temporary only • export before leaving':'Unreadable save')}
    return ()=>clearInterval(timer)
  },[key,kind])
  function clear(){find('');filter(false)}
  function notify(message){
    tell(message)
    top.current?.scrollIntoView({block:'center'})
  }
  function save(list,message,reset=false){
    try{
      const clean=verify(kind,pack(list))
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
  const visible=rows.filter(x=>(!only||(stock?balance(x)<=x.limit:balance(x)<x.limit))&&
    [x.code,x.name].some(s=>s.toLowerCase().includes(query.trim().toLowerCase())))
  const totals=metrics(visible,today,stock)
  const active=rows[draft.index]
  function submit(e){
    e.preventDefault()
    try{
      const next=[...rows]
      if(draft.log){
        if(draft.date>localDay())throw Error('Choose today or an earlier date.')
        next[draft.index]=append(kind,active,draft.date,draft.value,draft.out)
      }else{
        const item={name:draft.name,code:draft.code,start:integer(draft.start),limit:integer(draft.limit,stock?0:1),events:active?.events||[]}
        next[draft.index??rows.length]=item
      }
      save(next,'Saved.',true)
    }catch(err){notify(err.message)}
  }
  function edit(x,log){
    set({...empty,...x,index:rows.indexOf(x),log,start:String(x.start),limit:String(x.limit)})
    tell('')
    requestAnimationFrame(()=>first.current?.focus())
  }
  function download(report){
    const value=report?csv(visible,stock):damaged?last.current:JSON.stringify(pack(rows),null,2)
    const link=document.createElement('a')
    link.href=URL.createObjectURL(new Blob([value],{type:report?'text/csv;charset=utf-8':'application/json'}))
    link.download=kind+'-'+today+(report?'.csv':'.json')
    link.click()
    setTimeout(()=>URL.revokeObjectURL(link.href),30000)
  }
  async function restore(e){
    const file=e.target.files[0]
    e.target.value=''
    if(!file)return
    try{
      if(file.size>2000000)throw Error('Choose a backup under 2 MB.')
      const list=verify(kind,JSON.parse(await file.text()))
      ask({list,text:'Replace everything with '+list.length+' backup entries?'})
    }catch(err){notify(err instanceof SyntaxError?'Invalid JSON. Existing data is unchanged.':err.message)}
  }
  function field(k,title,example,numeric=false){
    return <label>{title}<input ref={k==='name'||k==='value'?first:null} required maxLength={numeric?7:100}
      inputMode={numeric?'numeric':'text'} placeholder={example} value={draft[k]}
      onChange={e=>set({...draft,[k]:e.target.value})}/></label>
  }
  return <div className="dy">
    <div className="dy-top" ref={top}><div><b>{rows.length} / 300 entries</b><span>{mode}</span></div>
      <button disabled={busy} onClick={()=>download(false)}>Backup JSON</button>
      <label>Restore JSON<input type="file" accept=".json" disabled={busy} onChange={restore}/></label>
      <button disabled={busy} onClick={()=>ask({list:[],text:'Clear all entries and the draft?'})}>Reset</button>
      {undo&&<button disabled={busy||!!active} onClick={()=>{if(save(undo,'Last change undone.',true))remember(null)}}>Undo</button>}
    </div>
    <div role="status">{note}</div>
    {damaged&&<p className="dy-error">Export the unreadable data before restoring or clearing it.</p>}
    {pending&&<div role="alert" className="dy-row">{pending.text}
      <button onClick={()=>save(pending.list,'List updated.',true)}>Confirm</button>
      <button onClick={()=>ask(null)}>Cancel</button></div>}
    {!busy&&!damaged&&<>
      <div className="dy-layout">
        <form className="dy-box" onSubmit={submit}>
          {draft.log?<><h2>{active.name}</h2><p>{stock?'In stock':'Last page'} {balance(active)}</p>
            {stock&&<label>Movement<select value={draft.out?'out':'in'} onChange={e=>set({...draft,out:e.target.value==='out'})}>
              <option value="in">Stock in</option><option value="out">Stock out</option>
            </select></label>}
            {field('value',stock?'Units moved':'Last page finished',stock?'4':'75',true)}
            <label>Log date<input type="date" required min={active.events.at(-1)?.date||'1000-01-01'} max={today} value={draft.date} onChange={e=>set({...draft,date:e.target.value})}/></label>
          </>:<>
            <h2>{active?'Edit':'Add'} {stock?'item':'book'}</h2>
            {field('name',stock?'Item name':'Book title',stock?'Blue notebook':'The Secret Garden')}
            {field('code',stock?'SKU or unique code':'Author',stock?'NB-01':'Frances Hodgson Burnett')}
            <div className="dy-grid">
              {field('start',stock?'Opening units':'Pages already read','0',true)}
              {field('limit',stock?'Reorder at':'Total pages',stock?'5':'250',true)}
            </div>
            {active&&<small>Changing the opening value recalculates every later balance using the recorded changes.</small>}
          </>}
          <button className="dy-main">{draft.log?'Save log':active?'Save changes':stock?'Add item':'Add book'}</button>
          <button type="button" onClick={()=>set(empty)}>{active?'Cancel':'Clear form'}</button>
        </form>
        <aside className="dy-box dy-summary" aria-live="polite">
          <h2>{stock?'Stock overview':'Reading today'}</h2>
          <strong>{stock?totals.marked+' low':totals.today+' pages'}</strong>
          <p>{stock?totals.count+' units · Net change today '+totals.today:totals.marked+' finished · '+(visible.length-totals.marked)+' in progress'}</p>
          <p>Showing {visible.length} of {rows.length}. Totals and CSV follow the filters. JSON backs up the entire list.</p>
          <p>{stock?'An item is low when its remaining units reach or fall below its reorder level. Alerts appear here only.':'Start with the number of pages already finished. Only new logged pages count toward today.'}</p>
        </aside>
      </div>
      <div className="dy-top">
        <label>{stock?'Find item or SKU':'Find book or author'}<input type="search" value={query} onChange={e=>find(e.target.value)}/></label>
        <label className="dy-check"><input type="checkbox" checked={only} onChange={e=>filter(e.target.checked)}/>{stock?'Low stock only':'Unfinished only'}</label>
        <button onClick={clear}>Clear filters</button>
        <button onClick={()=>download(true)} disabled={!visible.length}>Export CSV</button>
      </div>
      {!visible.length&&<p>{rows.length?'No matches. Clear filters to see all entries.':'Your list is empty. Add an entry above.'}</p>}
      {visible.map(x=>{
        const n=balance(x)
        return <section className="dy-box" key={rows.indexOf(x)}>
          <small>{x.code}</small><h3>{x.name}</h3>
          <p>{stock?n+' units · '+(n<=x.limit?'Low stock':'Above target')+' · Reorder at '+x.limit:
            n+' / '+x.limit+' pages · '+(x.limit-n)+' remaining'}</p>
          {!stock&&<progress aria-label={'Progress for '+x.name} max={x.limit} value={n}/>}
          <div className="dy-row">
            <button disabled={!!active||(!stock&&n===x.limit)} onClick={()=>edit(x,true)}>{stock?'Move stock':n===x.limit?'Finished':'Log pages'}</button>
            <button disabled={!!active} onClick={()=>edit(x,false)}>Edit</button>
            <button disabled={!!active} onClick={()=>{ask({list:rows.filter(y=>y!==x),text:'Remove '+x.name+' and its history? This clears the draft.'});notify('')}}>Remove</button>
          </div>
          <details><summary>History ({x.events.length})</summary>
            <p>Opening {x.start}</p>
            {x.events.map((e,i)=><p key={i}>{e.date} · {e.change>0?'+':''}{e.change} {stock?'units':'pages'}</p>)}
            {!!x.events.length&&<button disabled={!!active} onClick={()=>save(rows.map(y=>y===x?{...x,events:x.events.slice(0,-1)}:y),'Last log removed. Undo to restore.')}>Remove last log</button>}
          </details>
        </section>
      })}
    </>}
    <div className="dy-info">
      {stock?<><h2>Record deliveries and sales</h2><p>Give each variant a unique code. Start with 12 units, receive 4 and issue 11 to leave 5. A reorder level of 5 flags this item immediately. Use Low stock only and export the history for a restock review. See <a href="/blog/small-shop-stocktake">how to count stock without double counting</a>.</p></>:
      <><h2>Start halfway through a book</h2><p>Enter 60 pages already read, then log page 82. This adds 22 pages to the selected day. Log the last page completed each time using the same edition. Rereads do not add pages. Try these <a href="/blog/reading-slump">ways to get back into reading</a>.</p></>}
      <p>Enter whole numbers up to 9,999,999. Add logs in date order using your local calendar. To fix a mistake, remove the latest log under History and enter the correction. Limit of 10,000 logs across 300 entries.</p>
      <p>Use one browser tab. Data stays on this device until cleared. Avoid sensitive records. Back up regularly and before changing devices. Restoring JSON replaces the whole list after confirmation. Drafts and one-step undo are temporary.</p>
    </div>
  </div>
}
