import {useRef,useState} from 'react'
import {blank,fresh,statuses,validateShots,saveShot,removeShot,shotSummary,shotCsv} from './shots'
import {useWorkspace,download} from './useWorkspace'
import './daily.css'

export default function Shots(){
  const {data,previous,mode,error,warn,pending,ask,last,change,restore}=useWorkspace('wyklive-photo-shot-list-v1','shots',blank,validateShots)
  const [draft,setDraft]=useState(null)
  const [query,setQuery]=useState('')
  const [sku,setSku]=useState('')
  const [filter,setFilter]=useState('All')
  const first=useRef(null)
  const row=draft||fresh()
  const busy=mode==='Loading'||!!pending
  const locked=busy||!!draft
  const codes=[...new Set(data.rows.map(r=>r.sku))].sort()
  const visible=data.rows.filter(r=>(!sku||r.sku===sku)&&(filter==='All'||filter===r.status)&&[r.sku,r.product,r.view,r.setup,r.check,r.file,r.note].some(v=>v.toLowerCase().includes(query.trim().toLowerCase())))
  const totals=shotSummary(data.rows)
  const clear=()=>{setDraft(null);warn('')}
  const showAll=()=>{setQuery('');setSku('');setFilter('All')}
  const bind=k=>({disabled:busy,value:row[k],onChange:e=>setDraft({...row,[k]:e.target.value})})
  const focus=()=>first.current?.focus()
  function save(e){
    e.preventDefault()
    try{if(change(saveShot(data,row))){clear();showAll();focus()}}catch(e){warn(e.message)}
  }
  const example={...blank('shots'),nextId:5,rows:[
    {...fresh('MUG-W','White mug'),id:1,view:'Front',setup:'White sweep, eye level',check:'Entire handle and rim visible',status:'Approved',file:'MUG-W-front.jpg'},
    {...fresh('MUG-W','White mug'),id:2,view:'Texture detail',setup:'Side window light',check:'Ribbed surface sharp',status:'Reshoot',note:'Move the white card away; texture is too flat.'},
    {...fresh('MUG-W','White mug'),id:3,view:'Top',setup:'Overhead, aligned handle',check:'Interior and rim sharp',status:'Captured',file:'MUG-W-top.jpg'},
    {...fresh('MUG-B','Blue mug'),id:4,view:'Front',setup:'Same front framing',check:'Color matches item'}
  ]}
  return <div className="dy dy-shots">
    <div className="dy-top"><div role="status">{mode}<span>Only text records are saved in this browser. No photos are uploaded.</span></div>
      <button disabled={locked||!!data.rows.length} onClick={()=>{change(example);showAll()}}>Load example</button>
      <button disabled={locked||!previous} onClick={()=>{change(previous);showAll()}}>Undo / redo</button>
      <button disabled={locked||!data.rows.length} onClick={()=>ask({label:'Clear every shot?',next:blank('shots')})}>Reset all</button>
    </div>
    {mode!=='Loading'&&mode!=='Saved locally'&&<div className="dy-error" role="alert">Changes are temporary. Export before closing this page. {mode==='Unreadable save'&&<><button onClick={()=>download('original-shot-list.txt',last.current)}>Download damaged save</button> <button disabled={locked} onClick={()=>ask({label:'Replace damaged save with this workspace?',next:data,repair:true})}>Repair save</button></>}</div>}
    {pending&&<div role="alert" className="dy-box">{pending.label} <button onClick={()=>{change(pending.next,true,pending.repair);showAll()}}>Confirm</button> <button onClick={()=>ask(null)}>Cancel change</button></div>}
    <div className="dy-layout">
      <form className="dy-box" onSubmit={save} noValidate>
        <h2>{row.id?'Edit shot '+row.id:'Add a shot'}</h2>
        <div className="dy-grid">
          <label>Product code / SKU<input ref={first} {...bind('sku')} placeholder="MUG-W" maxLength={60}/></label>
          <label>Product name<input {...bind('product')} placeholder="White mug" maxLength={80}/></label>
        </div>
        <label>Shot name<input {...bind('view')} placeholder="Front, texture, packaging…" maxLength={80}/></label>
        <label>Setup and angle (optional)<textarea rows={2} {...bind('setup')} maxLength={240} placeholder="White sweep, eye level"/></label>
        <label>Acceptance check<textarea rows={2} {...bind('check')} maxLength={240} placeholder="Handle and rim visible, no cropped edges"/></label>
        <div className="dy-grid">
          <label>Status<select {...bind('status')}>{statuses.map(s=><option key={s}>{s}</option>)}</select></label>
          <label>File reference (for captured / approved)<input {...bind('file')} maxLength={180} placeholder="MUG-W-front.jpg"/></label>
        </div>
        <label>Notes (required for reshoot)<textarea rows={3} {...bind('note')} maxLength={300} placeholder="What needs attention?"/></label>
        {error&&<p role="alert" className="dy-error">{error}</p>}
        <button className="dy-main" disabled={busy}>Save shot</button>
        {!!draft&&<button type="button" onClick={clear}>Cancel edit</button>}
      </form>
      <div className="dy-box dy-summary">
        <p>All shots · {totals.total} planned deliverables</p>
        <strong aria-live="polite">{totals.Approved} approved · {totals.remaining} left</strong>
        <p>{totals.Planned} planned · {totals.Captured} captured · {totals.Reshoot} reshoot</p>
        <label>Approval progress: {totals.percent}%<progress value={totals.Approved} max={totals.total||1}/></label>
        <div className="dy-top"><button disabled={locked||!data.rows.length} onClick={()=>download('product-shot-list.csv',shotCsv(data.rows))}>Export CSV</button><button disabled={locked||!data.rows.length} onClick={()=>download('product-shot-list.json',JSON.stringify(data))}>Backup JSON</button></div>
        <label>Restore backup<input type="file" accept=".json" disabled={locked} onChange={restore}/></label>
      </div>
    </div>
    <div className="dy-top">
      <label>Search shots<input type="search" value={query} onChange={e=>setQuery(e.target.value)}/></label>
      <label>Product code filter<select value={sku} onChange={e=>setSku(e.target.value)}><option value="">All product codes</option>{codes.map(c=><option key={c}>{c}</option>)}</select></label>
      <label>Status filter<select value={filter} onChange={e=>setFilter(e.target.value)}>{['All',...statuses].map(s=><option key={s}>{s}</option>)}</select></label>
    </div>
    {!data.rows.length&&<p>No shots yet. Add each required image or load the example.</p>}
    {!visible.length&&!!data.rows.length&&<p>No matching shots. <button onClick={showAll}>Show all</button></p>}
    {visible.map(r=><section className="dy-row" key={r.id} aria-label={'Shot '+r.id+': '+r.view}>
      <div><b>{r.sku} · {r.view}</b> · {r.status}<small>{r.product}{r.file?' · '+r.file:''}</small>
      {r.setup&&<p><b>Setup:</b> {r.setup}</p>}<p><b>Check:</b> {r.check}</p>{r.note&&<p><b>Notes:</b> {r.note}</p>}</div>
      <button disabled={locked} onClick={()=>{setDraft({...r});warn('');focus()}}>Edit</button>
      <button disabled={locked} onClick={()=>{setDraft({...fresh(r.sku,r.product),setup:r.setup});warn('');focus()}}>Add another view</button>
      <button disabled={locked} onClick={()=>ask({label:'Remove '+r.sku+' · '+r.view+'?',next:removeShot(data,r.id)})}>Remove</button>
    </section>)}
    <div className="dy-info">
      <h2>Plan the deliverable, then check the actual photograph</h2>
      <p>Use one row per product variant and desired photograph, with a unique shot name within each product code. Specify the setup and a visible acceptance check, such as a readable label or complete handle. After a photograph is taken, record its filename and mark it Captured. If a check fails, switch to Reshoot and explain why; after review, mark the correct reference Approved. Approval progress is approved rows divided by all rows, rounded to the nearest percent. It is not a quality score.</p>
      <p>Search by code, product, image name or notes, or filter the list by status. All records are included in CSV and JSON exports. Keep the JSON backup for restoring later. Reuse the workspace for a new shoot after exporting and resetting. Up to 200 shots and 180 KB of text; no images, links, team sync or automatic image inspection. Keep original photo files separately and avoid confidential data.</p>
      <p>For a simple setup, read <a href="/blog/take-better-product-photos-with-phone">how to take product photos with a phone</a> or <a href="https://help.shopify.com/en/manual/products/product-media/product-photography">Shopify’s product photography guide</a>.</p>
    </div>
  </div>
}
