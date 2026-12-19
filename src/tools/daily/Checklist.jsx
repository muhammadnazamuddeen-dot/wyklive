import {useState,useRef,useEffect} from 'react'
import {localDay} from './workflow'
import {useWorkspace,download} from './useWorkspace'
import {blank,empty,validate,overview,stages} from './checklist'
import './daily.css'

export default function Checklist({kind}){
  const pack=kind==='packing'
  const {data,previous,mode,error,warn,pending,ask,last,change,restore}=useWorkspace('wyklive-list-'+kind,kind,blank,validate)
  const [today,day]=useState('')
  const [row,set]=useState(()=>empty(pack))
  const [editing,edit]=useState(-1)
  const [query,find]=useState('')
  const [open,filter]=useState(false)
  const first=useRef(null)
  useEffect(()=>{
    const refresh=()=>day(localDay())
    refresh()
    const timer=setInterval(refresh,30000)
    window.addEventListener('focus',refresh)
    return ()=>{clearInterval(timer);window.removeEventListener('focus',refresh)}
  },[])
  const {list,summary,report}=overview(data,today)
  const visible=list.filter(r=>(!open||r.open)&&[r.item,r.group,r.note,r.label].join(' ').toLowerCase().includes(query.trim().toLowerCase()))
  const active=editing!==-1||Object.keys(empty(pack)).some(k=>empty(pack)[k]!==row[k])
  const busy=mode==='Loading'||!!pending
  const locked=busy||active
  const clean=()=>{set(empty(pack));edit(-1);warn('')}
  const showAll=()=>{find('');filter(false)}
  function submit(e){
    e.preventDefault()
    const next=data.rows.slice()
    next[editing<0?next.length:editing]={...row,item:row.item.trim(),group:row.group.trim(),note:row.note.trim()}
    if(change({...data,rows:next})){clean();showAll();first.current.focus()}
  }
  function field(k,label,max,type='text',placeholder=''){
    return <label>{label}<input ref={k==='item'?first:null} type={type} maxLength={max} disabled={busy} placeholder={placeholder}
      inputMode={pack&&['value','target'].includes(k)?'numeric':undefined} value={row[k]} onChange={e=>set({...row,[k]:e.target.value})}/></label>
  }
  const example={...blank(kind),rows:pack?
    [{...empty(true),item:'Shirts',group:'Carry-on',target:'3',value:'1'},{...empty(true),item:'Charger',group:'Day bag'}]:
    [{...empty(false),item:'Sweater',group:'Example store',target:today,note:'Check drop-off cutoff'}]}
  return <div className="dy">
    <div className="dy-top"><div role="status">{mode}<span>One list per browser. Save each entry. Avoid private information and keep a backup.</span></div>
      <button disabled={locked||!!list.length} onClick={()=>{change(example);showAll()}}>Load example</button>
      <button disabled={locked||!previous} onClick={()=>{change(previous);showAll()}}>Undo / redo</button>
      {pack&&<button disabled={locked||!list.length} onClick={()=>ask({label:'Keep quantities and clear packed counts?',next:{...data,rows:data.rows.map(r=>({...r,value:'0'}))}})}>New trip</button>}
      <button disabled={locked||!list.length} onClick={()=>ask({label:'Remove all entries?',next:blank(kind)})}>Clear list</button>
    </div>
    {mode!=='Loading'&&mode!=='Saved locally'&&<div className="dy-error">Changes are temporary. Back up before leaving. {mode==='Unreadable save'&&<>
      <button onClick={()=>download('original.txt',last.current)}>Download damaged save</button>
      <button disabled={locked} onClick={()=>ask({label:'Replace the unreadable save with the current list?',next:data,repair:true})}>Repair save</button></>}</div>}
    {pending&&<div role="alert" className="dy-box">{pending.label} <button onClick={()=>{change(pending.next,true,pending.repair);showAll()}}>Confirm</button> <button onClick={()=>ask(null)}>Cancel change</button></div>}
    <div className="dy-layout">
      <form className="dy-box" onSubmit={submit} noValidate>
        <h2>{editing<0?'Add an item':'Edit item'}</h2>
        {field('item','Item',70,'text',pack?'Walking socks':'Blue sweater')}
        {field('group',pack?'Bag or traveler':'Store',50)}
        <div className="dy-grid">
          {field('target',pack?'Quantity':row.value===stages[1]?'Refund follow-up date':'Action date',10,pack?'text':'date')}
          {pack?field('value','Already packed',3):<label>Status<select disabled={busy} value={row.value} onChange={e=>set({...row,value:e.target.value})}>{stages.map(x=><option key={x}>{x}</option>)}</select></label>}
        </div>
        {field('note','Note (optional)',100,'text',pack?'Pack after laundry':'Expected credit and receipt location')}
        {error&&<p role="alert" className="dy-error">{error}</p>}
        <button disabled={busy} className="dy-main">{editing<0?'Add item':'Save changes'}</button>
        {active&&<button type="button" onClick={clean}>Cancel</button>}
      </form>
      <div className="dy-box dy-summary">
        <p>Whole list · {list.length} entries</p>
        <strong aria-live="polite">{list.length?summary:'Start with an item or load the example'}</strong>
        <p>{active?'Save or cancel your edit before changing other items.':'Export all items as text or save a JSON backup to restore later.'}</p>
        <div className="dy-top"><button disabled={locked||!list.length} onClick={()=>download(kind+'.txt',report)}>Export text</button>
        <button disabled={locked||!list.length} onClick={()=>download(kind+'.json',JSON.stringify(data))}>Backup</button></div>
        <label>Restore backup<input type="file" accept=".json" disabled={locked} onChange={restore}/></label>
      </div>
    </div>
    <div className="dy-top">
      <label>Search list<input type="search" value={query} onChange={e=>find(e.target.value)}/></label>
      <label className="dy-check"><input type="checkbox" checked={open} onChange={e=>filter(e.target.checked)}/>{pack?'Still to pack':'Open returns only'}</label>
    </div>
    {!visible.length&&!!list.length&&<p>No matches. <button onClick={showAll}>Show all</button></p>}
    {visible.map(({i,label,item,group,value,target,note})=>{
      const update=v=>change({...data,rows:data.rows.map((r,j)=>i===j?{...r,value:v}:r)})
      return <div className="dy-row" key={i} role="group" aria-label={group+' '+item}>
        <div><strong>{item}</strong> · {group}<small>{label}</small>{note}</div>
        {pack?<><button disabled={locked||value==='0'} onClick={()=>update(String(Number(value)-1))}>Unpack one</button>
          <button disabled={locked||value===target} onClick={()=>update(String(Number(value)+1))}>Pack one</button>
          <button disabled={locked||value===target} onClick={()=>update(target)}>Pack all</button></>:
          value===stages[1]&&<button disabled={locked} onClick={()=>update(stages[2])}>Mark refunded</button>}
        <button disabled={locked} onClick={()=>{edit(i);set(data.rows[i]);first.current.focus()}}>Edit</button>
        <button disabled={locked} onClick={()=>change({...data,rows:data.rows.filter((_,j)=>i!==j)})}>Remove</button>
      </div>
    })}
    <div className="dy-info">{pack?<><h2>Pack by bag or person</h2>
      <p>Enter 1–999 units per item. Count pairs as one if you use pairs throughout. Progress adds packed units across all bags. Pack all finishes one row. Use Still to pack to see what remains, then New trip to reuse the list.</p>
      <p>For layered outfits, read <a href="/blog/pack-two-climates">how to pack for two climates</a>.</p></>:<><h2>From return deadline to credit</h2>
      <p>Enter the seller’s deadline and note what must happen by then. After drop-off, edit the status to Refund pending and replace the date with your follow-up date. Mark refunded once the credit matches.</p>
      <p>Due counts include open items dated today or earlier on this device. Pending refunds can also be due. Dates are checked while this page is open. No alerts are sent. See <a href="/blog/track-online-returns">how to reconcile a partial credit</a>.</p></>}
      <p>Keep up to 200 entries. Give repeat items in the same group different names. Backups contain plain text and replace the current list after confirmation.</p>
    </div>
  </div>
}
