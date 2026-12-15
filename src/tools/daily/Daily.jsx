import { useState, useEffect } from 'react'
import { basket, cents, check, currencies, lineTotal, members, nameOf, settle, validate } from './ledger'
import './daily.css'

const format = new Intl.NumberFormat('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})
const read = (form,key) => String(form.get(key) ?? '').trim()
export default function Daily({split}) {
  const key = split ? 'wyklive.groups.v1' : 'wyklive.groceries.v1'
  const [books,setBooks] = useState([])
  const [selected,select] = useState(0)
  const [edit,setEdit] = useState(-1)
  const [warning,warn] = useState('')
  const [error,fail] = useState('')
  const [undo,remember] = useState(null)
  const [ready,setReady] = useState(false)
  const [snapshot,setSnapshot] = useState(null)
  const [version,bump] = useState(0)
  const noun = split ? 'group' : 'list'
  const unit = split ? 'expense' : 'item'
  const book = books[selected]
  const row = book?.rows[edit]
  useEffect(()=>{
    try {
      const raw = localStorage.getItem(key)
      const data = JSON.parse(raw ?? '[]')
      check(Array.isArray(data),'Invalid data')
      setBooks(data.map(b=>validate(b,split)))
      setSnapshot(raw)
    } catch { warn('Saved data unavailable. This session is temporary. Download your summary before leaving.') }
    setReady(true)
  },[key,split])
  function reset(i) {
    select(i); setEdit(-1); fail(''); bump(v=>v+1)
  }
  function save(next, i, restoring=false) {
    next.forEach(b=>validate(b,split))
    if (!warning) {
      try {
        if(localStorage.getItem(key)!==snapshot) {
          fail('Another tab changed your data. Reload this page before editing.')
          return
        }
        const raw = JSON.stringify(next)
        localStorage.setItem(key,raw)
        setSnapshot(raw)
      } catch { warn('Browser storage is full or disabled. Changes are temporary. Download your summary.') }
    }
    remember(restoring ? null : {books,selected})
    setBooks(next); reset(i)
  }
  function update(changes) {
    save(books.map((b,i)=>i===selected ? {...b,...changes} : b),selected)
  }
  function handle(fn) {
    return e=>{
      e.preventDefault()
      try { fn(new FormData(e.currentTarget)) }
      catch (err) { fail(err.message) }
    }
  }
  function create(f) {
    const name=nameOf(f.get('name'))
    check(!books.some(b=>b.name.toLowerCase()===name.toLowerCase()),'Choose a unique '+noun+' name.')
    const data = split ? {names:members(read(f,'names'))} : {budget:read(f,'budget')}
    save([...books,{name, currency:read(f,'currency'),rows:[],...data}],books.length)
  }
  function submit(f) {
    check(edit>=0 || book.rows.length<500,'This workspace holds 500 entries. Start another '+noun+'.')
    const item = {label:nameOf(f.get('label')),price:read(f,'price')}
    if(split) {
      item.payer=Number(f.get('payer'))
      item.share=f.getAll('share').map(Number)
    } else {
      item.qty=read(f,'qty'); item.done=row?.done ?? false
    }
    const rows=[...book.rows]
    rows[edit<0 ? rows.length : edit]=item
    update({rows})
  }
  const money = amount=>book.currency+' '+format.format(amount/100)
  const stats = book && (split ? settle(book.names,book.rows) : basket(book.rows))
  const budget = book && !split && book.budget!=='' ? cents(book.budget) : null
  const transfers = split && book ? stats.transfers.map(t=>t.from+' pays '+t.to+' '+money(t.amount)) : []
  function detail(r) {
    return split ? book.names[r.payer]+' paid for '+r.share.map(i=>book.names[i]).join(', ') : r.qty+' × '+money(cents(r.price))
  }
  function download() {
    const lines=[book.name,...book.rows.map(r=>(split?'':r.done?'[x] ':'[ ] ')+r.label+' | '+detail(r)+' | '+money(split?cents(r.price):lineTotal(r))),
      'Total '+money(stats.total),...(split ? [...book.names.map((n,i)=>n+' net '+money(stats.balances[i])),...transfers] : ['In cart '+money(stats.cart),...(budget===null?[]:['Budget '+money(budget)])])]
    const link=document.createElement('a')
    link.href=URL.createObjectURL(new Blob([lines.join('\n')],{type:'text/plain;charset=utf-8'}))
    link.download='wyklive-'+noun+'.txt';link.click()
    setTimeout(()=>URL.revokeObjectURL(link.href),3000)
  }
  const amountInput=(label,name,value,placeholder)=><label>{label}<input name={name} inputMode="decimal" defaultValue={value} placeholder={placeholder} maxLength={14}/></label>
  return <div className="dy">
    <div className="dy-top">
      <span>{warning || (ready?'Saved on this browser only · No account required':'Opening local workspace…')}</span>
      {undo && <button onClick={()=>save(undo.books,undo.selected,true)}>Undo last change</button>}
    </div>
    {ready && <>
      <div className="dy-top">
        <label>My {noun}s<select value={selected} onChange={e=>reset(Number(e.target.value))}>
          {books.map((b,i)=><option key={b.name} value={i}>{b.name}</option>)}
          <option value={books.length}>+ New {noun}</option>
        </select></label>
        {book && <><button onClick={()=>reset(books.length)}>+ New {noun}</button><button onClick={download}>Download summary</button></>}
      </div>
      {error && <p className="dy-error" role="alert">{error}</p>}
      {!book ? <form className="dy-box" onSubmit={handle(create)}>
        <h2>Start a {noun}</h2>
        <div className="dy-grid"><label>{split?'Group':'List'} name<input name="name" maxLength={70} placeholder={split?'Weekend trip':'Weekly groceries'}/></label>
        <label>Currency<select name="currency">{currencies.map(c=><option key={c}>{c}</option>)}</select></label></div>
        {split?<label>People, separated by commas<input name="names" placeholder="Sam, Lee, Alex" maxLength={2840}/><small>Use 2–40 unique names. The roster stays fixed for this group.</small></label>:amountInput('Spending limit (optional)','budget','','e.g. 3000')}
        <button className="dy-main">Create {noun}</button>
      </form>:<>
      <div className="dy-layout">
        <div className="dy-box">
          <h2>{book.name}</h2>
          <form key={version} onSubmit={handle(submit)}>
            <label>{split?'What was paid for?':'Item and unit'}<input name="label" maxLength={70} defaultValue={row?.label} placeholder={split?'Taxi to station':'Apples (kg)'}/></label>
            <div className="dy-grid">{split?<label>Paid by<select name="payer" defaultValue={row?.payer}>{book.names.map((n,i)=><option value={i} key={n}>{n}</option>)}</select></label>:amountInput('Quantity','qty',row?.qty??'1','1')}
            {amountInput((split?'Amount':'Unit price')+' ('+book.currency+')','price',row?.price,'0.00')}</div>
            {split && <fieldset><legend>Split equally between</legend>{book.names.map((n,i)=><label className="dy-check" key={n}><input type="checkbox" name="share" value={i} defaultChecked={row?row.share.includes(i):true}/>{n}</label>)}</fieldset>}
            <button className="dy-main">{edit<0?'Add '+unit:'Save changes'}</button>
            {edit>=0 && <button type="button" onClick={()=>reset(selected)}>Cancel</button>}
          </form>
        </div>
        <section className="dy-box dy-summary" aria-live="polite">
          <span>{split?'Group total':'Planned total'}</span><strong>{money(stats.total)}</strong>
          {split ? <><h3>Who pays whom</h3>
          {transfers.length?transfers.map(t=><p key={t}>{t}</p>):<p>{book.rows.length?'All settled.':'Add an expense to see transfers.'}</p>}
          <h3>Net balances</h3>{book.names.map((n,i)=><p key={n}>{n} · {stats.balances[i]<0?'owes ':stats.balances[i]>0?'receives ':''}{money(Math.abs(stats.balances[i]))}</p>)}</>:<>
          <p>In cart · {stats.count}/{book.rows.length} · {money(stats.cart)}</p>
          <p>Still to buy · {money(stats.total-stats.cart)}</p>
          {budget!==null && <h3>{stats.total>budget?'Over budget by ':'Budget left after list '}{money(Math.abs(budget-stats.total))}</h3>}
          <form key={book.name+version} onSubmit={handle(f=>update({budget:read(f,'budget')}))}>
          {amountInput('Budget (clear to remove)','budget',book.budget,'Optional')}<button disabled={edit>=0}>Update budget</button></form></>}
        </section>
      </div>
      <section className="dy-box"><h2>{split?'Expense history':'Shopping list'}</h2>
      {!book.rows.length && <p>Your {noun} is ready. Add the first {unit} above.</p>}
      {book.rows.map((r,i)=><div className="dy-row" key={i}>
        {!split && <input type="checkbox" aria-label={'In cart: '+r.label} checked={r.done} disabled={edit>=0} onChange={()=>update({rows:book.rows.map((v,k)=>k===i?{...v,done:!v.done}:v)})}/>}
        <div><b style={{textDecoration:r.done?'line-through':'none'}}>{r.label}</b><small>{detail(r)}</small></div>
        <b>{money(split?cents(r.price):lineTotal(r))}</b>
        <button disabled={edit>=0} onClick={()=>{reset(selected);setEdit(i);setTimeout(()=>document.querySelector('.dy [name=label]')?.focus(),0)}}>Edit</button>
        <button disabled={edit>=0} onClick={()=>update({rows:book.rows.filter((_,k)=>i!==k)})}>Remove</button>
      </div>)}
      </section>
      <button onClick={()=>{if(window.confirm('Delete this '+noun+' and its entries?'))save(books.filter((_,i)=>i!==selected),0)}}>Delete {noun}</button>
      </>}
    </>}
    <section className="dy-info">
      {split?<><h2>How to split group expenses</h2><p>Create a group for a trip, household or dinner. Record each payment once, choose the payer and select everyone who shared that cost. You can exclude the payer. Use a single currency per group.</p><h3>What if two people paid?</h3><p>If Sam paid 900 for dinner and Lee paid 300 for a taxi shared by all three friends, each owes 400 in total. Lee pays Sam 100 and Alex pays Sam 400. For one bill paid by two people, enter each payment separately with the same participants.</p><p>Each entry splits equally to the smallest currency unit. Extra cents go to participants in roster order. Suggested transfers balance everyone’s net position. They do not send money. Download the summary before settling.</p><a href="/blog/plan-a-one-day-trip">Plan a group day trip</a> · <a href="/tools/grocery-budget-planner">Plan shared groceries</a></>:<><h2>How to make a grocery list on a budget</h2><p>Enter your spending limit and the price per unit for each item. For 1.5 kg of apples at 200 per kg, enter 1.5 and 200. The planner adds 300 to your list. Check the item in store to count it in your cart.</p><h3>Can I change prices while shopping?</h3><p>Use Edit to replace estimates with shelf prices. The remaining budget includes every planned item, even unchecked ones. Each line rounds half up to two decimal places. Include taxes or fees in your prices or add a separate line.</p><a href="/blog/weekly-grocery-shopping-budget">Plan a weekly grocery budget</a> · <a href="/tools/shared-expense-tracker">Split a household bill</a></>}
      <p>Lists stay in this browser profile. Anyone using it can see them. Clearing site data removes them. Download a text summary to keep a copy. No cloud sync.</p>
    </section>
  </div>
}
