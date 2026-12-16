const validDate = value => typeof value==='string' && /^[1-9]\d{3}-\d\d-\d\d$/.test(value) &&
  Number.isFinite(Date.parse(value)) && new Date(value).toISOString().slice(0,10)===value
const fail = message => { throw Error(message) }
function label(input,max=80) {
  if(typeof input!=='string'||!input.trim()||input.length>max||/[\r\n\t]/.test(input)) fail('Enter a single line for each name and task, up to '+max+' characters.')
  return input.trim()
}
function count(input,min,max) {
  if(typeof input!=='string'||!/^\d{1,4}$/.test(input)||Number(input)<min||Number(input)>max)
    fail('Use a whole number from '+min+' to '+max+'.')
  return Number(input)
}
function minute(t){
  if(typeof t!=='string'||!/^([01]\d|2[0-3]):[0-5]\d$/.test(t))fail('Enter both times in hours and minutes.')
  return Number(t.slice(0,2))*60+Number(t.slice(3))
}
export function bill(x){
  const minutes=minute(x.end)-minute(x.start)+(x.overnight?1440:0)-count(x.pause,0,1439)
  if(minutes<=0||minute(x.end)-minute(x.start)+(x.overnight?1440:0)>1440)
    fail('Check the finish day and break. Sessions must span at most 24 hours and include at least one working minute.')
  if(typeof x.rate!=='string'||!/^\d{1,6}(\.\d{1,2})?$/.test(x.rate)) fail('Enter a rate from 0 to 999999.99 with up to two decimals.')
  const cents=Math.round(Number(x.rate)*100)
  return {minutes,fee:Math.floor((minutes*cents+30)/60)}
}
export function nextDay(date,every){
  if(!validDate(date))fail('Use a real calendar date.')
  const d=new Date(date)
  d.setUTCDate(d.getUTCDate()+count(every,1,365))
  if(d.getUTCFullYear()>9999)fail('Next date is outside the calendar.')
  return d.toISOString().slice(0,10)
}
export function unpack(kind,data){
  if(!['home','work'].includes(kind)||data?.version!==1||data.kind!==kind||!Array.isArray(data.rows)||data.rows.length>500)
    fail('Use a matching version 1 backup with at most 500 rows.')
  const ids=new Set()
  return data.rows.map(x=>{
    if(!Number.isInteger(x?.id)||x.id<1||x.id>1e9||ids.has(x.id)) fail('Missing or repeated entry number.')
    ids.add(x.id)
    if(!validDate(x.date))fail('Enter a valid date between years 1000 and 9999.')
    const base={id:x.id,date:x.date,group:label(x.group),task:label(x.task,150)}
    if(kind==='work'){
      const {start,end,overnight,pause,rate,billed}=x
      if(typeof overnight!=='boolean'||typeof billed!=='boolean') fail('Check the session options.')
      bill(x)
      return {...base,start,end,overnight,pause,rate,billed}
    }
    const {every,last}=x
    nextDay(x.date,every)
    if(last!==''&&(!validDate(last)||last>=x.date))fail('Next cleaning must be after the last completion.')
    return {...base,every,last,person:label(x.person)}
  })
}
export function complete(x,today){
  return {...x,last:today,date:nextDay(today,x.every)}
}
export function summary(rows){
  return rows.reduce((total,row)=>{
    const {minutes,fee}=bill(row)
    return {minutes:total.minutes+minutes,fee:total.fee+fee,open:total.open+(row.billed?0:fee)}
  },{minutes:0,fee:0,open:0})
}
export function csv(rows,work){
  const lines=work?[['Start date','Client','Task','Start','End','Next day','Break minutes','Rate','Minutes','Fee','Invoiced'],
    ...rows.map(x=>[x.date,x.group,x.task,x.start,x.end,x.overnight,x.pause,x.rate,bill(x).minutes,(bill(x).fee/100).toFixed(2),x.billed])]
    :[['Due','Room','Chore','Person','Every days','Last done'],...rows.map(x=>[x.date,x.group,x.task,x.person,x.every,x.last])]
  const cell=v=>'"'+String(v).replace(/^[=+@-]/,"'$&").replaceAll('"','""')+'"'
  return lines.map(row=>row.map(cell).join(',')).join('\r\n')
}
