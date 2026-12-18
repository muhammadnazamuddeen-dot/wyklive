import {useEffect,useRef,useState} from 'react'
import {blank,build,currencies} from './builds'
import './daily.css'

function download(name,text){
  const link=document.createElement('a')
  link.href=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}))
  link.download=name
  link.click()
  setTimeout(()=>URL.revokeObjectURL(link.href),30000)
}

export default function Builder({kind}){
  const quote=kind==='quote'
  const key='wyklive-builder-'+kind
  const empty={label:'',units:quote?'1':'',detail:''}
  const [data,set]=useState(()=>blank(kind))
  const [row,draft]=useState(empty)
  const [edit,index]=useState(-1)
  const [previous,undo]=useState(null)
  const [mode,status]=useState('Loading')
  const [error,warn]=useState('')
  const [pending,ask]=useState(null)
  const last=useRef(null)
  const focus=useRef(null)
  const {rows,title,notes,setting}=data
  const {lines,summary,report}=build(kind,data)
  const locked=mode==='Loading'||!!pending
  const active=edit>=0||row.label!==''||row.detail!==''||row.units!==empty.units
  useEffect(()=>{
    try{
      last.current=localStorage.getItem(key)
      if(last.current!==null){
        const saved=JSON.parse(last.current)
        build(kind,saved)
        set(saved)
      }
      status('Saved locally')
    }catch{status(last.current===null?'Temporary only':'Unreadable save')}
  },[key,kind])
  function change(next,record=true,repair=false){
    try{build(kind,next)}catch(e){warn(e.message);return false}
    if(record) undo(data)
    set(next)
    warn('')
    ask(null)
    if(mode==='Saved locally'||repair){
      try{
        if(localStorage.getItem(key)!==last.current) status('Another tab changed this file. Export and reload.')
        else{
          const raw=JSON.stringify(next)
          localStorage.setItem(key,raw)
          last.current=raw
          status('Saved locally')
        }
      }catch{status('Temporary only')}
    }
    return true
  }
  function cancel(){
    draft(empty)
    index(-1)
    warn('')
  }
  function submit(e){
    e.preventDefault()
    const next=rows.slice()
    next[edit<0?rows.length:edit]={...row,label:row.label.trim(),detail:row.detail.trim()}
    if(change({...data,rows:next})){cancel();focus.current.focus()}
  }
  function move(i,j){
    const next=rows.slice()
    next.splice(j,0,...next.splice(i,1))
    change({...data,rows:next})
  }
  async function restore(e){
    const file=e.target.files[0]
    e.target.value=''
    if(!file)return
    try{
      if(file.size>250000)throw Error()
      const saved=JSON.parse(await file.text())
      build(kind,saved)
      ask({next:saved,label:'Replace this workspace with '+saved.rows.length+' backup rows?'})
      warn('')
    }catch{warn('Invalid backup. Choose a matching JSON file under 250 KB. Your work is unchanged.')}
  }
  const example={...blank(kind),title:quote?'Poster design':'Open house',rows:quote?
    [{label:'Poster',units:'1',detail:'120'},{label:'Size adaptation',units:'2',detail:'25'}]:
    [{label:'Welcome',units:'10',detail:'Host'},{label:'Tour',units:'25',detail:'Guide'}]}
  return <div className="dy">
    <div className="dy-top"><div role="status">{mode}<span>One workspace on this browser. Save each row before leaving. Avoid sensitive details.</span></div>
      <button disabled={locked||active||!previous} onClick={()=>change(previous)}>Undo / redo</button>
      <button disabled={locked||active||!!rows.length} onClick={()=>change(example)}>Load example</button>
      <button disabled={locked||active} onClick={()=>ask({next:blank(kind),label:'Clear this workspace?'})}>Reset</button>
    </div>
    {mode!=='Saved locally'&&mode!=='Loading'&&<p className="dy-error">Changes are temporary. Download a backup before leaving. {mode==='Unreadable save'&&<>
      <button onClick={()=>download('unreadable.txt',last.current)}>Download damaged save</button>
      <button disabled={locked||active} onClick={()=>ask({next:data,repair:true,label:'Overwrite the unreadable save with this workspace?'})}>Repair save</button></>}</p>}
    {pending&&<div className="dy-box" role="alert">{pending.label} <button onClick={()=>change(pending.next,true,pending.repair)}>Confirm</button> <button onClick={()=>ask(null)}>Keep current</button></div>}
    <div className="dy-layout">
      <div className="dy-box">
        <label>{quote?'Quote reference or project':'Event and date'}<input disabled={locked} value={title} maxLength={90} onChange={e=>change({...data,title:e.target.value},false)}/></label>
        {quote?<label>Currency (set before adding items)<select disabled={locked||!!rows.length} value={setting} onChange={e=>change({...data,setting:e.target.value})}>{currencies.map(c=><option key={c}>{c}</option>)}</select></label>:
          <label>Event start (local time)<input type="time" disabled={locked} value={setting} onChange={e=>change({...data,setting:e.target.value})}/></label>}
        <label>{quote?'Scope and validity':'Venue and crew notes'}<input disabled={locked} maxLength={300} value={notes} onChange={e=>change({...data,notes:e.target.value},false)}/></label>
        <form onSubmit={submit}>
          <h3>{edit<0?'New row':'Editing row '+(edit+1)}</h3>
          <label>{quote?'Item or service':'Segment or cue'}<input ref={focus} disabled={locked} maxLength={100} value={row.label} onChange={e=>draft({...row,label:e.target.value})}/></label>
          <div className="dy-grid">
            <label>{quote?'Quantity':'Minutes'}<input disabled={locked} inputMode="numeric" value={row.units} onChange={e=>draft({...row,units:e.target.value})}/></label>
            <label>{quote?'Unit price ('+setting+')':'Lead (optional)'}<input disabled={locked} maxLength={60} inputMode={quote?'decimal':'text'} value={row.detail} onChange={e=>draft({...row,detail:e.target.value})}/></label>
          </div>
          <button disabled={locked} className="dy-main">{edit<0?'Add row':'Save row'}</button>
          {active&&<button type="button" onClick={cancel}>Cancel</button>}
        </form>
        {error&&<p className="dy-error" role="alert">{error}</p>}
      </div>
      <div className="dy-box dy-summary">
        <p>{title||'Working draft'}</p>
        <strong aria-live="polite">{rows.length?summary:'Add a row to begin'}</strong>
        <p>{notes}</p>
        <p>{active?'Save or cancel the current row to export.':'Download text to share or keep a JSON backup to resume later.'}</p>
        <div className="dy-top">
          <button disabled={!rows.length||locked||active} onClick={()=>download(kind+'.txt',report)}>Export text</button>
          <button disabled={locked||active} onClick={()=>download(kind+'.json',JSON.stringify(data))}>Backup</button>
        </div>
        <label>Restore backup<input disabled={locked||active} type="file" accept=".json" onChange={restore}/></label>
      </div>
    </div>
    {lines.map((line,i)=><div className="dy-row" key={i}>
      <div>{i+1}. {line}</div>
      <button disabled={locked||active||!i} onClick={()=>move(i,i-1)}>Up</button>
      <button disabled={locked||active||i===rows.length-1} onClick={()=>move(i,i+1)}>Down</button>
      <button disabled={locked||active} onClick={()=>{index(i);draft(rows[i]);focus.current.focus()}}>Edit</button>
      <button disabled={locked||active} onClick={()=>change({...data,rows:rows.filter((_,j)=>i!==j)})}>Remove</button>
    </div>)}
    <div className="dy-info">
      {quote?<><h2>How to build your quote</h2><p>Choose a currency and add up to 100 services. Enter whole quantities from 1 to 9999 and prices up to 9999999.99 using a decimal point. Each line multiplies integer cents by quantity. The subtotal sums these amounts without taxes, discounts or currency conversion.</p><p>Include delivery and revision limits in the notes. Review the <a href="/blog/write-client-quote">sample client quote</a> before sharing.</p></>:
      <><h2>How to time an event</h2><p>Enter up to 100 consecutive segments, including breaks and room changes. Each starts when the previous one ends. Use positive whole minutes totaling at most 24 hours. Times use one local clock without daylight saving adjustments. The next day is marked after midnight.</p><p>Reorder cues and check the finish against the venue deadline. If a speaker needs a shorter slot, see <a href="/blog/shorten-presentation-five-minutes">how to trim a talk</a>.</p></>}
    </div>
  </div>
}
