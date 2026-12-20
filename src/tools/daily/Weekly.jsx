import {useRef,useState} from 'react'
import {blank,days,slots,validate,summarize,validDate} from './weekly'
import {localDay} from './workflow'
import {download,useWorkspace} from './useWorkspace'
import './daily.css'

export default function Weekly({kind}){
  const meal=kind==='meal'
  const {data,previous,mode,error,warn,pending,ask,last,change,restore}=useWorkspace('wyklive-week-'+kind,kind,blank,validate)
  const [date,choose]=useState(()=>localDay())
  const [draft,set]=useState(null)
  const first=useRef(null)
  const {items,heading,range,rows,report}=summarize(data,date)
  const busy=!!pending||mode==='Loading'
  const locked=busy||!!draft
  const row=draft||{day:meal?'Monday':date,value:meal?'Dinner':'',name:'',note:'',id:-1}
  const bind=k=>({disabled:busy,value:row[k],onChange:e=>set({...row,[k]:e.target.value})})
  const example={...data,rows:meal?[
    {day:'Monday',value:'Dinner',name:'Rice bowl',note:'180 g rice\n2 each eggs'},
    {day:'Tuesday',value:'Lunch',name:'Rice salad',note:'120 g rice\n1 each cucumber'}
  ]:[{day:date,value:'25',name:'Sonata',note:'Start at bar 15. Count the rest aloud.'}]}
  function save(e){
    e.preventDefault()
    const {id,...entry}=row
    const next=data.rows.slice()
    next[id<0?next.length:id]={...entry,name:entry.name.trim(),note:entry.note.trim()}
    if(change({...data,rows:next})){
      if(!meal)choose(row.day)
      set(null)
      first.current.focus()
    }
  }
  return <div className="dy">
    <div className="dy-top"><div role="status">{mode}<span>Save each entry in this browser. Avoid private details. Download a backup before clearing site data.</span></div>
      <button disabled={locked||!!data.rows.length} onClick={()=>change(example)}>Load example</button>
      <button disabled={locked||!previous} onClick={()=>change(previous)}>Undo / redo</button>
      <button disabled={locked} onClick={()=>ask({next:blank(kind),label:'Reset all entries across all days and settings?'})}>Reset all</button>
    </div>
    {mode!=='Loading'&&mode!=='Saved locally'&&<div className="dy-error">Temporary changes only. Export before leaving. {mode==='Unreadable save'&&<>
      <button onClick={()=>download('original.txt',last.current)}>Download damaged save</button>
      <button disabled={locked} onClick={()=>ask({label:'Overwrite damaged save with the current workspace?',next:data,repair:true})}>Repair save</button></>}</div>}
    {pending&&<div className="dy-box" role="alert">{pending.label} <button onClick={()=>change(pending.next,true,pending.repair)}>Confirm</button> <button onClick={()=>ask(null)}>Cancel change</button></div>}
    {!meal&&<div className="dy-top">
      <label>Show week containing<input type="date" min="2000-01-01" max="2099-12-31" disabled={locked} value={date} onChange={e=>{if(validDate(e.target.value))choose(e.target.value)}}/></label>
      <button disabled={locked} onClick={()=>choose(localDay())}>This week</button>
      <form key={data.goal} onSubmit={e=>{e.preventDefault();change({...data,goal:e.target.elements.goal.value})}}>
        <label>Weekly target in minutes<input disabled={locked} name="goal" inputMode="numeric" maxLength={5} defaultValue={data.goal}/></label><button disabled={locked}>Set goal</button>
      </form></div>}
    <div className="dy-layout">
      <form className="dy-box" noValidate onSubmit={save}>
        <h2>{row.id<0?'Add':'Edit'} {meal?'meal':'session'}</h2>
        <label>{meal?'Dish':'Piece or exercise'}<input ref={first} {...bind('name')} maxLength={70}/></label>
        <div className="dy-grid">{meal?<><label>Day<select {...bind('day')}>{days.map(x=><option key={x}>{x}</option>)}</select></label>
          <label>Meal<select {...bind('value')}>{slots.map(x=><option key={x}>{x}</option>)}</select></label></>:<>
          <label>Session date<input type="date" min="2000-01-01" max="2099-12-31" {...bind('day')}/></label>
          <label>Minutes<input inputMode="numeric" maxLength={4} {...bind('value')}/></label></>}</div>
        <label>{meal?'Ingredients, one per line':'Notes and next step (optional)'}
          <textarea style={{display:'block',width:'100%',fontSize:16,padding:10,border:'1px solid #aaa49c',borderRadius:8}} rows={5} maxLength={meal?900:300} {...bind('note')} placeholder={meal?'200 g rice\n1 each onion':'Repeat bars 5–8 slowly'}/></label>
        <small>{meal?'Quantity, unit and food. Use g, kg, ml, l, each, cup, tsp or tbsp.':'Log whole minutes. Use a separate session for each piece.'}</small>
        {error&&<p className="dy-error" role="alert">{error}</p>}
        <button disabled={busy} className="dy-main">Save entry</button>
        {draft&&<button type="button" onClick={()=>{set(null);warn('')}}>Cancel</button>}
      </form>
      <div className="dy-box dy-summary" aria-live="polite">
        <p>{range}</p><strong>{heading}</strong><h3>{meal?'Grocery list':'Time by piece'}</h3>
        {items.length?items.map(x=><p key={x}>{x}</p>):<p>{data.rows.length?'No entries this week. Select another date or add a session.':'Add an entry or load the example to begin.'}</p>}
        <button disabled={!rows.length||locked} onClick={()=>download(kind+'-week.txt',report)}>Export week</button>
      </div>
    </div>
    {rows.map(r=><div className="dy-row" key={r.id}><div><b>{r.day} · {r.value}{!meal&&' min'} · {r.name}</b><small style={{whiteSpace:'pre-line'}}>{r.note}</small></div>
      <button disabled={locked} onClick={()=>{set(r);warn('');first.current.focus()}}>Edit</button>
      <button disabled={locked} onClick={()=>change({...data,rows:data.rows.filter((_,i)=>i!==r.id)})}>Remove</button>
    </div>)}
    <div className="dy-top"><button disabled={locked} onClick={()=>download(kind+'.json',JSON.stringify(data))}>Back up all ({data.rows.length})</button>
      <label>Restore JSON<input type="file" accept=".json" disabled={locked} onChange={restore}/></label></div>
    <section className="dy-info">{meal?<><h2>From menu to shopping list</h2><p>Plan one dish per slot in this reusable week. Enter up to 12 lines per meal, each from 0.001 to 9999.999 units with a food name up to 60 characters. Use decimals, such as 0.5 cup oats.</p>
      <p>Quantities add in thousandths for matching names and units, ignoring case and extra spaces. Keep spelling and units consistent. Rice in kg stays separate from rice in g. Check pantry stock against the totals before shopping. Read <a href="/blog/weekly-dinner-menu">how to plan dinners for busy evenings</a>.</p></>:<>
      <h2>Review a week of practice</h2><p>Select any date to see Monday through Sunday. Minutes add by piece regardless of letter case. The current target applies to every week. Log up to 100 sessions across all weeks, with dates in 2000–2099 and up to 1,440 minutes a day.</p>
      <p>Export the week as text before sharing it. Back up all sessions before starting a fresh journal. Try these <a href="/blog/music-practice-journal">sample practice notes</a> to pick your next step.</p></>}</section>
  </div>
}
