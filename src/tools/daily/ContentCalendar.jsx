import {useRef,useState} from 'react'
import {blank,fresh,channels,formats,statuses,validateCalendar,savePost,removePost,shiftDay,weekDays,calendarSummary,calendarCsv} from './contentCalendar'
import {localDay} from './mistakes'
import {validDate} from './weekly'
import {useWorkspace,download} from './useWorkspace'
import './daily.css'

export default function ContentCalendar(){
 const {data,previous,mode,error,warn,pending,ask,last,change,restore}=useWorkspace('wyklive-content-calendar-v1','content-calendar',blank,validateCalendar)
 const today=localDay()
 const [start,setStart]=useState(today)
 const [scope,setScope]=useState('Week')
 const [draft,setDraft]=useState(null)
 const [query,setQuery]=useState('')
 const [channel,setChannel]=useState('All')
 const [filter,setFilter]=useState('All')
 const first=useRef(null)
 const row=draft||fresh(start)
 const busy=mode==='Loading'||!!pending
 const locked=busy||!!draft
 const days=weekDays(start)
 const selected=data.rows.filter(r=>scope==='All dates'||days.includes(r.day))
 const summary=calendarSummary(selected,today)
 const visible=selected.filter(r=>(channel==='All'||r.channel===channel)&&(filter==='All'||r.status===filter)&&[r.topic,r.caption,r.asset,r.channel].some(v=>v.toLowerCase().includes(query.trim().toLowerCase()))).sort((a,b)=>a.day.localeCompare(b.day)||(a.time||'24:00').localeCompare(b.time||'24:00')||a.id-b.id)
 const groups=scope==='Week'?days:[...new Set(visible.map(r=>r.day))]
 const bind=k=>({disabled:busy,value:row[k],onChange:e=>setDraft({...row,[k]:e.target.value})})
 const clear=()=>{setDraft(null);warn('')}
 const unfilter=()=>{setQuery('');setChannel('All');setFilter('All')}
 function save(e){
  e.preventDefault()
  try{if(row.status==='Published'&&row.day>today)throw Error('Use Ready for a future post; mark Published after it goes live.');if(change(savePost(data,row))){setStart(row.day);clear();unfilter();first.current?.focus()}}catch(e){warn(e.message)}
 }
 function example(){
  let d=savePost(blank('content-calendar'),{...fresh(today),topic:'New ceramic collection',channel:'Instagram',format:'Carousel',caption:'Show three angles and invite readers to browse the collection.',asset:'collection-front.webp',status:'Ready'})
  d=savePost(d,{...fresh(shiftDay(today,2)||today),topic:'Behind the scenes',channel:'LinkedIn',format:'Text',status:'Draft',caption:'Explain how samples are checked before dispatch.'})
  change(d);setStart(today);setScope('Week');unfilter()
 }
 return <div className="dy dy-calendar">
  <div className="dy-top"><div role="status">{mode}<span>Plans stay in this browser. Nothing is automatically posted.</span></div><button disabled={locked||!!data.rows.length} onClick={example}>Load example</button><button disabled={locked||!previous} onClick={()=>{change(previous);setScope('All dates');unfilter()}}>Undo / redo</button><button disabled={locked||!data.rows.length} onClick={()=>ask({label:'Clear all posts?',next:blank('content-calendar')})}>Reset all</button></div>
  {mode!=='Loading'&&mode!=='Saved locally'&&<div className="dy-error" role="alert">Changes are temporary. Export before closing. {mode==='Unreadable save'&&<><button onClick={()=>download('original-calendar.txt',last.current)}>Download damaged save</button> <button disabled={locked} onClick={()=>ask({label:'Replace damaged save with this workspace?',next:data,repair:true})}>Repair save</button></>}</div>}
  {pending&&<div role="alert" className="dy-box">{pending.label} <button onClick={()=>{change(pending.next,true,pending.repair);setScope('All dates');unfilter()}}>Confirm</button> <button onClick={()=>ask(null)}>Cancel change</button></div>}
  <div className="dy-layout">
   <form className="dy-box" onSubmit={save} noValidate>
    <h2>{row.id?'Edit post '+row.id:'Plan a post'}</h2>
    <label>Post topic<input ref={first} {...bind('topic')} maxLength={100} placeholder="Product launch, behind the scenes…"/></label>
    <div className="dy-grid"><label>Publish date<input type="date" {...bind('day')} min="2000-01-01" max="2099-12-31"/></label><label>Time (optional, local plan)<input type="time" {...bind('time')}/></label><label>Platform<select {...bind('channel')}>{channels.map(c=><option key={c}>{c}</option>)}</select></label><label>Format<select {...bind('format')}>{formats.map(f=><option key={f}>{f}</option>)}</select></label></div>
    <label>Caption or content brief<textarea {...bind('caption')} rows={4} maxLength={700} placeholder="Key message and call to action"/></label>
    <label>Asset reference (optional)<input {...bind('asset')} maxLength={160} placeholder="Filename or short note, not an upload"/></label>
    <label>Status<select {...bind('status')}>{statuses.map(s=><option key={s}>{s}</option>)}</select></label>
    {error&&<p role="alert" className="dy-error">{error}</p>}
    <button className="dy-main" disabled={busy}>Save post</button>{draft&&<button type="button" onClick={clear}>Cancel edit</button>}
   </form>
   <div className="dy-box dy-summary"><p>{scope==='Week'?'Selected seven-day window':'All dates'} · {summary.total} posts</p><strong aria-live="polite">{summary.published} published · {summary.ready} ready</strong><p>{summary.overdue} overdue; unpublished posts planned before today.</p><p>Exports include every date and platform, even when the calendar is filtered.</p><div className="dy-top"><button disabled={locked||!data.rows.length} onClick={()=>download('content-calendar.csv',calendarCsv(data.rows))}>Export CSV</button><button disabled={locked||!data.rows.length} onClick={()=>download('content-calendar.json',JSON.stringify(data))}>Backup JSON</button></div><label>Restore backup<input type="file" accept=".json" disabled={locked} onChange={restore}/></label></div>
  </div>
  <div className="dy-top"><label>Calendar view<select value={scope} onChange={e=>setScope(e.target.value)}><option value="Week">Seven days</option><option>All dates</option></select></label>{scope==='Week'&&<><button disabled={locked||!shiftDay(start,-7)} onClick={()=>setStart(shiftDay(start,-7))}>Previous 7 days</button><label>Start date<input type="date" value={start} min="2000-01-01" max="2099-12-31" disabled={locked} onChange={e=>{if(validDate(e.target.value))setStart(e.target.value)}}/></label><button disabled={locked||!shiftDay(start,7)} onClick={()=>setStart(shiftDay(start,7))}>Next 7 days</button><button disabled={locked} onClick={()=>setStart(today)}>Today</button></>}</div>
  <div className="dy-top"><label>Search posts<input type="search" value={query} onChange={e=>setQuery(e.target.value)}/></label><label>Platform filter<select value={channel} onChange={e=>setChannel(e.target.value)}>{['All',...channels].map(c=><option key={c}>{c}</option>)}</select></label><label>Status filter<select value={filter} onChange={e=>setFilter(e.target.value)}>{['All',...statuses].map(s=><option key={s}>{s}</option>)}</select></label></div>
  {!visible.length&&<p>No matching posts. Add a post, change dates or clear filters. <button onClick={unfilter}>Clear filters</button></p>}
  <div className="dy-calendar-days">{groups.map(day=><section key={day} className="dy-box dy-calendar-day" aria-label={'Posts for '+day}><h3><time dateTime={day}>{new Intl.DateTimeFormat('en',{weekday:'short',month:'short',day:'numeric',year:'numeric',timeZone:'UTC'}).format(new Date(day+'T00:00:00Z'))}</time>{day===today?' · Today':''}</h3>{!visible.some(r=>r.day===day)&&<p>No matching posts</p>}{visible.filter(r=>r.day===day).map(r=><div className="dy-row" key={r.id}><div><b>{r.topic}</b><small>{r.channel} · {r.format} · {r.time||'Any time'} · {r.status}{r.status!=='Published'&&r.day<today?' · Overdue':''}</small>{r.caption&&<p>{r.caption}</p>}{r.asset&&<small>Asset: {r.asset}</small>}</div><button disabled={locked} onClick={()=>{setDraft({...r});warn('');first.current?.focus()}}>Edit</button><button disabled={locked} onClick={()=>{setDraft({...r,id:0,status:'Draft'});warn('');first.current?.focus()}}>Duplicate as draft</button><button disabled={locked} onClick={()=>ask({label:'Remove '+r.topic+'?',next:removePost(data,r.id)})}>Remove</button></div>)}<button disabled={locked} onClick={()=>{setDraft(fresh(day));first.current?.focus()}}>Add post for this date</button></section>)}</div>
  <div className="dy-info"><h2>Plan a week of posts without connecting accounts</h2><p>Use one entry per platform and date, with a topic, format, copy or a short brief, and a reference to your media file. Mark an idea Draft while writing, Ready after checking the text and media, and Published only after you post it yourself. Duplicate a draft to adapt it for another platform. Seven-day view shows seven calendar dates starting on the chosen date; all-dates view includes the full workspace. Counts use the selected date scope, not search filters.</p><p>Date and time are your local planning labels; there is no automatic scheduling, time-zone conversion, upload, analytics or team sync. The calendar allows up to 150 posts or 180 KB of text. Save a JSON backup to restore later and use CSV to share a spreadsheet. Keep sensitive material out of local browser storage.</p><p>For ideas, see <a href="/blog/social-media-marketing-small-business-weekly-plan">a weekly small-business social media plan</a> and <a href="https://buffer.com/resources/social-media-calendar-template/">Buffer’s guide to content calendars</a>.</p></div>
 </div>
}
