function label(s) {
  if(typeof s!=='string'||!s.trim()||s.length>100||/[\r\n\t]/.test(s))throw Error('Use 1–100 characters on one line for each label.')
  return s.trim()
}
export function integer(s,min=0) {
  if(typeof s!=='string'||!/^\d{1,7}$/.test(s)||Number(s)<min)
    throw Error('Enter a whole number from '+min+' to 9,999,999.')
  return Number(s)
}
function amount(n,min=0){
  if(!Number.isInteger(n)||n<min||n>9999999)throw Error('Quantity or page count outside limits.')
  return n
}
export function balance(item) {
  return item.events.reduce((n,x)=>n+x.change,item.start)
}
export function verify(kind,pack){
  if(!['stock','books'].includes(kind)||pack?.version!==1||pack.kind!==kind||!Array.isArray(pack.rows)||pack.rows.length>300)
    throw Error('Use a matching version 1 backup with up to 300 entries.')
  const seen=new Set()
  const stock=kind==='stock'
  let count=0
  return pack.rows.map(row=>{
    const name=label(row?.name), code=label(row.code)
    const key=JSON.stringify(stock?[code.toLowerCase()]:[name.toLowerCase(),code.toLowerCase()])
    if(seen.has(key))throw Error(stock?'This SKU already exists.':'That title and author already exist.')
    seen.add(key)
    const start=amount(row.start), limit=amount(row.limit,stock?0:1)
    if(!stock&&start>limit)throw Error('The starting page exceeds the book length.')
    if(!Array.isArray(row.events)||(count+=row.events.length)>10000)throw Error('Keep at most 10,000 log records per backup.')
    let n=start, previous=''
    const events=row.events.map(e=>{
      const date=e?.date
      if(typeof date!=='string'||!/^[1-9]\d{3}-\d\d-\d\d$/.test(date)||!Number.isFinite(Date.parse(date))||
        new Date(date).toISOString().slice(0,10)!==date||date<previous)
        throw Error('Use a valid date on or after the last log date.')
      previous=date
      if(!Number.isInteger(e.change)||!e.change||(!stock&&e.change<0))throw Error('Log a positive quantity or a later page.')
      n+=e.change
      if(n<0)throw Error('There are too few units in stock.')
      if(!stock&&n>limit)throw Error('This page exceeds the book length.')
      amount(n)
      return {date,change:e.change}
    })
    return {name,code,start,limit,events}
  })
}
export function append(kind,item,date,value,out=false){
  const n=integer(value,1)
  const change=kind==='books'?n-balance(item):out?-n:n
  return verify(kind,{kind,version:1,rows:[{...item,events:[...item.events,{date,change}]}]})[0]
}
export function metrics(rows,date,stock){
  const totals={count:0,today:0,marked:0}
  for(const item of rows){
    const n=balance(item)
    totals.count+=n
    totals.marked+=Number(stock?n<=item.limit:n===item.limit)
    for(const e of item.events)if(e.date===date)totals.today+=e.change
  }
  return totals
}
export function report(rows,stock){
  const lines=[stock?['Item','SKU','Reorder level','Date','Movement','Balance']:['Book','Author','Total pages','Date','Pages read','Last page']]
  for(const x of rows){
    let n=x.start
    lines.push([x.name,x.code,x.limit,'Opening','',n])
    for(const e of x.events){
      n+=e.change
      lines.push([x.name,x.code,x.limit,e.date,e.change,n])
    }
  }
  const cell=v=>'"'+(typeof v==='string'?v.replace(/^[=+@-]/,"'$&").replaceAll('"','""'):v)+'"'
  return lines.map(line=>line.map(cell).join(',')).join('\r\n')
}
