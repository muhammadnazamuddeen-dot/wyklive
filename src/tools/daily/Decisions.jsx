import {useEffect,useRef,useState} from 'react'
import {localDay} from './workflow'
import {blank,fresh,states,validateDecisions,saveDecision,removeDecision,decisionsSummary,decisionCsv} from './decisions'
import {useWorkspace,download} from './useWorkspace'
import './daily.css'

export default function Decisions(){
  const {data,previous,mode,error,warn,pending,ask,last,change,restore}=useWorkspace('wyklive-decision-log-v1','decisions',blank,validateDecisions)
  const [today,setToday]=useState(()=>localDay())
  const [draft,setDraft]=useState(null)
  const [query,setQuery]=useState('')
  const [project,setProject]=useState('')
  const [filter,setFilter]=useState('All')
  const first=useRef(null)
  useEffect(()=>{
    const refresh=()=>setToday(localDay())
    const timer=setInterval(refresh,30000)
    window.addEventListener('focus',refresh)
    return ()=>{clearInterval(timer);window.removeEventListener('focus',refresh)}
  },[])
  const {list,proposed,decided,due}=decisionsSummary(data,today)
  const busy=mode==='Loading'||!!pending
  const locked=busy||!!draft
  const row=draft||fresh(today,project)
  const projects=[...new Set(data.rows.map(r=>r.project))].sort()
  const replacements=list.filter(x=>x.r.id<(row.id||data.nextId)&&x.r.project===row.project.trim()&&x.r.status==='Decided'&&(!x.supersededBy||x.supersededBy===row.id))
  const visible=list.filter(x=>(!project||x.r.project===project)&&(filter==='All'||(filter==='Review due'?x.due:x.status===filter))&&[x.r.project,x.r.title,x.r.owner,x.r.choice,x.r.alternatives,x.r.reason,x.r.trigger].some(s=>s.toLowerCase().includes(query.trim().toLowerCase())))
  const bind=k=>({disabled:busy,value:row[k],onChange:e=>setDraft({...row,[k]:e.target.value,...(k==='project'||k==='status'?{replaces:0}:{})})})
  const clear=()=>{setDraft(null);warn('')}
  const showAll=()=>{setQuery('');setProject('');setFilter('All')}
  const focus=()=>first.current?.focus()
  function save(e){
    e.preventDefault()
    try{if(change(saveDecision(data,row))){clear();showAll();focus()}}catch(e){warn(e.message)}
  }
  function remove(r){
    try{ask({label:'Remove decision D'+r.id+' ('+r.title+')?',next:removeDecision(data,r.id)})}catch(e){warn(e.message)}
  }
  const example={...blank('decisions'),nextId:3,rows:[
    {...fresh(today,'Workshop'),id:1,title:'Check-in layout',owner:'Event lead',status:'Decided',choice:'Use one check-in desk',alternatives:'Two desks or self-check-in',reason:'Keep one volunteer available for setup.',trigger:'Revisit if registrations exceed 30.',review:today},
    {...fresh(today,'Workshop'),id:2,title:'Feedback collection',owner:'Facilitator',alternatives:'Paper cards or optional form',review:today}
  ]}
  return <div className="dy dy-decisions">
    <div className="dy-top"><div role="status">{mode}<span>Private to this browser; not a shared team workspace. Back up important decisions.</span></div>
      <button disabled={locked||!!list.length} onClick={()=>{change(example);showAll()}}>Load example</button>
      <button disabled={locked||!previous} onClick={()=>{change(previous);showAll()}}>Undo / redo</button>
      <button disabled={locked||!list.length} onClick={()=>ask({label:'Clear every decision?',next:blank('decisions')})}>Reset all</button>
    </div>
    {mode!=='Loading'&&mode!=='Saved locally'&&<div className="dy-error" role="alert">Changes are temporary. Export before leaving. {mode==='Unreadable save'&&<><button onClick={()=>download('original-decision-log.txt',last.current)}>Download damaged save</button> <button disabled={locked} onClick={()=>ask({label:'Replace damaged save with this workspace?',next:data,repair:true})}>Repair save</button></>}</div>}
    {pending&&<div role="alert" className="dy-box">{pending.label} <button onClick={()=>{change(pending.next,true,pending.repair);showAll()}}>Confirm</button> <button onClick={()=>ask(null)}>Cancel change</button></div>}
    <div className="dy-layout">
      <form className="dy-box" onSubmit={save} noValidate>
        <h2>{row.id?'Edit decision D'+row.id:'Add a decision'}</h2>
        <label>Project<input ref={first} {...bind('project')} placeholder="Workshop" maxLength={80}/></label>
        <label>Decision topic<input {...bind('title')} placeholder="Where should registration take place?" maxLength={120}/></label>
        <div className="dy-grid">
          <label>Decision owner<input {...bind('owner')} placeholder="Role or nickname" maxLength={80}/></label>
          <label>Status<select {...bind('status')}>{states.map(s=><option key={s}>{s}</option>)}</select></label>
          <label>Record date<input type="date" min="2000-01-01" max="2099-12-31" {...bind('date')}/></label>
          <label>Review by (optional)<input type="date" min={row.date||'2000-01-01'} max="2099-12-31" {...bind('review')}/></label>
        </div>
        <label>Chosen option (required when decided)<textarea rows={3} {...bind('choice')} maxLength={280} placeholder="One check-in desk"/></label>
        <label>Alternatives considered<textarea rows={3} {...bind('alternatives')} maxLength={400} placeholder="Two desks; self-check-in"/></label>
        <label>Rationale (required when decided)<textarea rows={3} {...bind('reason')} maxLength={600} placeholder="Keep a volunteer available for room setup"/></label>
        <label>Review trigger (optional)<textarea rows={3} {...bind('trigger')} maxLength={300} placeholder="Revisit if registrations exceed 30"/></label>
        {row.status==='Decided'&&<label>Replaces an earlier decision (optional)<select disabled={busy} value={row.replaces} onChange={e=>setDraft({...row,replaces:Number(e.target.value)})}><option value={0}>No replacement</option>{replacements.map(x=><option key={x.r.id} value={x.r.id}>D{x.r.id} · {x.r.title}</option>)}</select></label>}
        {error&&<p role="alert" className="dy-error">{error}</p>}
        <button className="dy-main" disabled={busy}>Save decision</button>
        {draft&&<button type="button" onClick={clear}>Cancel edit</button>}
      </form>
      <div className="dy-box dy-summary">
        <p>All project decisions · {today}</p>
        <strong aria-live="polite">{proposed} proposed · {decided} current decisions · {due} to review</strong>
        <p>Proposed and current decisions with a review date on or before today appear in Review due. Replaced records remain in the log.</p>
        <div className="dy-top"><button disabled={locked||!list.length} onClick={()=>download('decision-log.csv',decisionCsv(data,today))}>Export CSV</button><button disabled={locked||!list.length} onClick={()=>download('decision-log.json',JSON.stringify(data))}>Backup JSON</button></div>
        <label>Restore backup<input type="file" accept=".json" disabled={locked} onChange={restore}/></label>
      </div>
    </div>
    <div className="dy-top">
      <label>Search decisions<input type="search" value={query} onChange={e=>setQuery(e.target.value)}/></label>
      <label>Project filter<select value={project} onChange={e=>setProject(e.target.value)}><option value="">All projects</option>{projects.map(p=><option key={p}>{p}</option>)}</select></label>
      <label>Status filter<select value={filter} onChange={e=>setFilter(e.target.value)}>{['All','Review due','Proposed','Decided','Superseded'].map(s=><option key={s}>{s}</option>)}</select></label>
    </div>
    {!list.length&&<p>No decisions yet. Add a proposed choice or load the workshop example.</p>}
    {!visible.length&&!!list.length&&<p>No matching decisions. <button onClick={showAll}>Show all</button></p>}
    {visible.map(({r,status,supersededBy,due:needsReview})=><section className="dy-row" key={r.id} aria-label={'Decision D'+r.id+': '+r.title}>
      <div><b>D{r.id} · {r.title}</b> · {status}{needsReview?' · Review due':''}
        <small>{r.project} · {r.owner} · {r.date}{r.review?' · Review '+r.review:''}</small>
        {r.choice&&<p><b>Choice:</b> {r.choice}</p>}{r.alternatives&&<p><b>Alternatives:</b> {r.alternatives}</p>}{r.reason&&<p><b>Why:</b> {r.reason}</p>}{r.trigger&&<p><b>Revisit if:</b> {r.trigger}</p>}
        {r.replaces>0&&<p>Replaces D{r.replaces}</p>}{supersededBy>0&&<p>Replaced by D{supersededBy}</p>}
      </div>
      <button disabled={locked} onClick={()=>{setDraft({...r});warn('');focus()}}>Edit</button>
      {status==='Decided'&&<button disabled={locked} onClick={()=>{setDraft({...fresh(today,r.project),title:r.title,owner:r.owner,status:'Decided',replaces:r.id});warn('');focus()}}>Record replacement</button>}
      <button disabled={locked} onClick={()=>remove(r)}>Remove</button>
    </section>)}
    <div className="dy-info">
      <h2>Keep the reasoning, not just the final answer</h2>
      <p>Create a proposed record while options are open. Once the owner makes a choice, mark it Decided and enter both the choice and reason. Use a review date or a specific trigger for revisiting assumptions. If a decision changes, create a new decided replacement; the old record becomes Superseded automatically, keeping the chain intact.</p>
      <p>A record is due for review when its chosen calendar date is today or earlier and it has not been replaced. IDs stay stable when entries are edited or removed. A replacement must refer to one earlier decided record in the same project; referenced records cannot be deleted until unlinked. Export the entire log as CSV or keep a matching JSON backup to restore later. CSV formula-like text is escaped.</p>
      <p>Up to 100 records, dates 2000–2099, and 180 KB per workspace. Browser storage can be cleared; this is not a tamper-proof audit log, team sync system or reminder service. Avoid confidential project data. Read <a href="/blog/project-decision-log">what goes in a project decision log</a> for a practical example, or compare the <a href="https://www.atlassian.com/software/confluence/templates/decision/">Atlassian decision documentation template</a> for team workflows.</p>
    </div>
  </div>
}
