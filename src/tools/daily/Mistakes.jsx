import {useRef,useState} from 'react'
import {blank,fresh,localDay,types,statuses,validateMistakes,saveMistake,removeMistake,mistakeSummary,mistakeCsv} from './mistakes'
import {useWorkspace,download} from './useWorkspace'
import './daily.css'

export default function Mistakes(){
 const {data,previous,mode,error,warn,pending,ask,last,change,restore}=useWorkspace('wyklive-exam-mistakes-v1','mistakes',blank,validateMistakes)
 const [draft,setDraft]=useState(null)
 const [query,setQuery]=useState('')
 const [filter,setFilter]=useState('All')
 const first=useRef(null)
 const today=localDay()
 const row=draft||fresh(today)
 const busy=mode==='Loading'||!!pending
 const locked=busy||!!draft
 const summary=mistakeSummary(data,today)
 const visible=data.rows.filter(r=>(filter==='All'||(filter==='Due'?r.status!=='Resolved'&&r.due<=today:r.status===filter))&&[r.course,r.topic,r.reference,r.type,r.cause,r.fix,r.evidence].some(v=>v.toLowerCase().includes(query.trim().toLowerCase()))).sort((a,b)=>Number(a.status==='Resolved')-Number(b.status==='Resolved')||a.due.localeCompare(b.due)||a.id-b.id)
 const bind=k=>({disabled:busy,value:row[k],onChange:e=>setDraft({...row,[k]:e.target.value})})
 const showAll=()=>{setQuery('');setFilter('All')}
 const clear=()=>{setDraft(null);warn('')}
 function save(e){
  e.preventDefault()
  try{if(row.status!=='Open'&&row.attempt>today)throw Error('Retest date cannot be in the future.');if(change(saveMistake(data,row))){clear();showAll();first.current?.focus()}}catch(e){warn(e.message)}
 }
 function example(){
  let d=saveMistake(blank('mistakes'),{...fresh(today),course:'Mathematics',topic:'Graph scales',reference:'Practice set A, Q4',type:'Reading',cause:'Counted grid squares as units.',fix:'Write the value of one square before calculating.'})
  d=saveMistake(d,{...fresh(today),course:'Physics',topic:'Units',reference:'Worksheet 2, Q1',type:'Calculation',cause:'Mixed centimetres and metres.',fix:'Convert every length to metres on the first line.',status:'Resolved',attempt:today,evidence:'Solved a new mixed-unit question without notes.'})
  change(d);showAll()
 }
 return <div className="dy dy-mistakes">
  <div className="dy-top"><div role="status">{mode}<span>Text stays in this browser. Export a backup before clearing browser data.</span></div><button disabled={locked||!!data.rows.length} onClick={example}>Load example</button><button disabled={locked||!previous} onClick={()=>{change(previous);showAll()}}>Undo / redo</button><button disabled={locked||!data.rows.length} onClick={()=>ask({label:'Clear every mistake?',next:blank('mistakes')})}>Reset all</button></div>
  {mode!=='Loading'&&mode!=='Saved locally'&&<div className="dy-error" role="alert">Changes are temporary. Export before closing. {mode==='Unreadable save'&&<><button onClick={()=>download('original-mistake-log.txt',last.current)}>Download damaged save</button> <button disabled={locked} onClick={()=>ask({label:'Replace damaged save with this workspace?',next:data,repair:true})}>Repair save</button></>}</div>}
  {pending&&<div role="alert" className="dy-box">{pending.label} <button onClick={()=>{change(pending.next,true,pending.repair);showAll()}}>Confirm</button> <button onClick={()=>ask(null)}>Cancel change</button></div>}
  <div className="dy-layout">
   <form className="dy-box" onSubmit={save} noValidate>
    <h2>{row.id?'Edit mistake '+row.id:'Log a mistake'}</h2>
    <div className="dy-grid"><label>Course<input ref={first} {...bind('course')} maxLength={80} placeholder="Mathematics"/></label><label>Topic<input {...bind('topic')} maxLength={100} placeholder="Graph scales"/></label></div>
    <label>Question reference (optional)<input {...bind('reference')} maxLength={100} placeholder="Practice set A, Q4"/></label>
    <label>Error type<select {...bind('type')}>{types.map(t=><option key={t}>{t}</option>)}</select></label>
    <label>What caused the mistake?<textarea {...bind('cause')} rows={2} maxLength={300} placeholder="Counted squares as units"/></label>
    <label>Correction or next practice action<textarea {...bind('fix')} rows={2} maxLength={300} placeholder="Write the value of one square first"/></label>
    <div className="dy-grid"><label>Review date<input {...bind('due')} type="date" min="2000-01-01" max="2099-12-31"/></label><label>Status<select disabled={busy} value={row.status} onChange={e=>setDraft({...row,status:e.target.value,...(e.target.value==='Open'?{attempt:'',evidence:''}:{attempt:row.attempt||today})})}>{statuses.map(s=><option key={s}>{s}</option>)}</select></label></div>
    {row.status!=='Open'&&<><label>Last retest date<input {...bind('attempt')} type="date" min="2000-01-01" max={today}/></label><label>Retest evidence<textarea {...bind('evidence')} rows={2} maxLength={300} placeholder="What happened on a fresh problem without notes?"/></label></>}
    {row.status==='Retry'&&<p>Set the review date after the last retest.</p>}
    {error&&<p role="alert" className="dy-error">{error}</p>}
    <button className="dy-main" disabled={busy}>Save mistake</button>{draft&&<button type="button" onClick={clear}>Cancel edit</button>}
   </form>
   <div className="dy-box dy-summary"><p>{summary.total} logged · {summary.resolved} resolved</p><strong aria-live="polite">{summary.due} due for review</strong><p>{summary.overdue} overdue · {summary.total-summary.resolved} unresolved</p><p>Due includes open or retry entries with review dates on or before today. Resolved entries are excluded.</p><button disabled={locked||!data.rows.length} onClick={()=>download('exam-mistake-log.csv',mistakeCsv(data.rows))}>Export CSV</button> <button disabled={locked||!data.rows.length} onClick={()=>download('exam-mistake-log.json',JSON.stringify(data))}>Backup JSON</button><label>Restore backup<input type="file" accept=".json" disabled={locked} onChange={restore}/></label></div>
  </div>
  <div className="dy-top"><label>Search mistakes<input type="search" value={query} onChange={e=>setQuery(e.target.value)}/></label><label>Review filter<select value={filter} onChange={e=>setFilter(e.target.value)}>{['All','Due',...statuses].map(s=><option key={s}>{s}</option>)}</select></label></div>
  {!data.rows.length&&<p>No mistakes logged. Add a marked question or load the example.</p>}
  {!visible.length&&!!data.rows.length&&<p>No matching entries. <button onClick={showAll}>Show all</button></p>}
  {visible.map(r=><section className="dy-row" key={r.id} aria-label={'Mistake '+r.id+': '+r.topic}><div><b>{r.course} · {r.topic}</b> · {r.status}<small>{r.type}{r.reference?' · '+r.reference:''}{r.status!=='Resolved'?' · Review '+r.due:''}</small><p><b>Cause:</b> {r.cause}</p><p><b>Correction:</b> {r.fix}</p>{r.attempt&&<p><b>Retest {r.attempt}:</b> {r.evidence}</p>}</div><button disabled={locked} onClick={()=>{setDraft({...r});warn('');first.current?.focus()}}>Edit / retest</button><button disabled={locked} onClick={()=>ask({label:'Remove '+r.topic+'?',next:removeMistake(data,r.id)})}>Remove</button></section>)}
  <div className="dy-info"><h2>Turn marked answers into a retest plan</h2><p>Record the first wrong decision, not just the final answer. Choose a correction you can apply to a different question. Set a review date. After attempting a fresh problem without the answer key, edit the entry to Retry if the same difficulty remains or Resolved if you can explain and apply the correction. Retry requires a later review date and both outcomes require evidence. The log retains the latest retest rather than a complete attempt history.</p><p>Use the Due filter to plan today’s work. Export all entries as CSV for a spreadsheet or JSON for a restorable backup. Up to 200 entries and 180 KB of text; no accounts, synchronization or automatic grading. Avoid storing identifying or confidential exam content.</p><p>Read <a href="/blog/exam-mistake-log">how to review a graded exam with a mistake log</a> or see <a href="https://www.cmu.edu/teaching/designteach/teach/examwrappers/">Carnegie Mellon’s exam wrapper resources</a>.</p></div>
 </div>
}
