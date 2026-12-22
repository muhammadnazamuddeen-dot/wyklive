export const currencies = ['USD','EUR','GBP','PKR','INR','CAD','AUD','AED','BDT','PHP','ZAR','NZD']
export function blank(kind) {
  return {version:1,kind,title:'',setting:kind==='quote'?'USD':'09:00',notes:'',rows:[]}
}

function check(ok,message) {
  if (!ok) throw new Error(message)
}
function field(value,max,required=false) {
  return typeof value==='string' && value.length<=max && (!required || value.trim()) &&
    !/[\p{Cc}\u2028-\u202e]/u.test(value)
}
const pad=n=>String(n).padStart(2,'0')
const money=n=>Math.floor(n/100)+'.'+pad(n%100)
const time=n=>pad(Math.floor(n/60)%24)+':'+pad(n%60)+(n>=1440?' (+1 day)':'')

export function build(kind,data) {
  check(['quote','event'].includes(kind) && data?.kind===kind && data.version===1 &&
    Object.keys(data).length===6 && Array.isArray(data.rows) && data.rows.length<=100,'Use a matching backup with up to 100 rows.')
  const {rows,title,notes,setting}=data
  const quote=kind==='quote'
  check(field(title,90) && field(notes,300),'Check the title and notes.')
  check(field(setting,5) && (quote?currencies.includes(setting):/^([01]\d|2[0-3]):[0-5]\d$/.test(setting)),
    quote?'Select a supported currency.':'Enter a valid start time.')
  const start=quote?0:Number(setting.slice(0,2))*60+Number(setting.slice(3))
  let total=0
  const lines=rows.map(row=>{
    check(row && Object.keys(row).length===3 && field(row.label,100,true) && field(row.detail,60) && field(row.units,4) && /^[1-9]\d{0,3}$/.test(row.units),
      'Enter a name and a whole number from 1 to 9999 without leading zeros.')
    const {label,detail,units}=row
    if (quote) {
      check(/^\d{1,7}(\.\d{1,2})?$/.test(detail),'Enter a unit price from 0 to 9999999.99 with up to two decimals.')
      const [whole,part='']=detail.split('.')
      const cents=100*Number(whole)+Number(part.padEnd(2,'0'))
      const amount=cents*Number(units)
      total+=amount
      return label+' · '+units+' × '+money(cents)+' = '+setting+' '+money(amount)
    }
    const from=time(start+total)
    total+=Number(units)
    check(total<=1440,'Keep the entire event within 1,440 minutes.')
    return from+' – '+time(start+total)+' · '+label+' ('+units+' min)'+(detail?' · '+detail:'')
  })
  const summary=quote?'Subtotal '+setting+' '+money(total):total+' min · Ends '+time(start+total)
  const report=[(quote?'Quote':'Run of show')+(title?' — '+title:''),'',...lines,'',summary,notes].join('\n')
  return {lines,summary,report,total}
}
