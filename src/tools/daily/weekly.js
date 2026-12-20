export const days=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday']
export const slots=['Breakfast','Lunch','Dinner']
export const blank=kind=>({kind,version:1,goal:'120',rows:[]})
export function ingredients(text){
  const lines=text.trim().split('\n')
  if(lines.length>12) throw Error('Use up to 12 ingredients per meal.')
  return lines.map((line,i)=>{
    const match=/^(\d{1,4}(?:\.\d{1,3})?) +(g|kg|ml|l|each|cup|tsp|tbsp) +(.{1,60})$/i.exec(line.trim())
    if(!match||!Number(match[1]))throw Error('Check ingredient '+(i+1)+'. Try 200 g rice or 0.5 cup oats.')
    return [match[3].toLowerCase().replace(/ +/g,' '),match[2].toLowerCase(),Math.round(Number(match[1])*1000)]
  })
}
export function validDate(day){
  return typeof day==='string'&&/^20\d\d-\d\d-\d\d$/.test(day)&&Number.isFinite(Date.parse(day))&&new Date(day).toISOString().slice(0,10)===day
}
const minutes=(s,max)=>typeof s==='string'&&/^[1-9]\d{0,4}$/.test(s)&&Number(s)<=max
export function validate(kind,d){
  if(!['meal','music'].includes(kind)||d?.kind!==kind||d.version!==1||Object.keys(d).length!==4||!Array.isArray(d.rows)||d.rows.length>100||JSON.stringify(d).length>60000)throw Error('Use a matching backup with up to 100 entries.')
  if(!minutes(d.goal,10080))throw Error('Enter a weekly goal of 1 to 10080 whole minutes.')
  const seen=new Map()
  for(const r of d.rows){
    if(!r||Object.keys(r).length!==4||typeof r.name!=='string'||!r.name.trim()||r.name.length>70||typeof r.note!=='string'||[...r.name+r.note.replaceAll('\n','')].some(c=>c.charCodeAt(0)<32))throw Error('Enter a name up to 70 characters and check your notes.')
    if(kind==='meal'){
      if(!days.includes(r.day)||!slots.includes(r.value)||r.note.length>900)throw Error('Choose a day and meal and limit ingredients to 900 characters.')
      if(seen.has(r.day+r.value))throw Error('This meal slot is taken. Edit the existing meal or choose another time.')
      seen.set(r.day+r.value,true)
      ingredients(r.note)
    }else{
      if(!validDate(r.day))throw Error('Choose a real date from 2000 through 2099.')
      if(!minutes(r.value,1440)||r.note.length>300)throw Error('Use 1 to 1440 whole minutes and up to 300 characters of notes.')
      const total=(seen.get(r.day)||0)+Number(r.value)
      if(total>1440)throw Error('Daily sessions cannot exceed 1440 minutes.')
      seen.set(r.day,total)
    }
  }
}
export function summarize(d,date){
  const meal=d.kind==='meal'
  const totals=new Map()
  let start='',end='',total=0
  if(!meal&&validDate(date)){
    const monday=Date.parse(date)-((new Date(date).getUTCDay()+6)%7)*86400000
    start=new Date(monday).toISOString().slice(0,10)
    end=new Date(monday+6*86400000).toISOString().slice(0,10)
  }
  const order=r=>days.indexOf(r.day)*3+slots.indexOf(r.value)
  const rows=d.rows.map((r,id)=>({...r,id})).filter(r=>meal||(r.day>=start&&r.day<=end))
    .sort((a,b)=>meal?order(a)-order(b):b.day.localeCompare(a.day)||b.id-a.id)
  function add(key,n){totals.set(key,(totals.get(key)||0)+n)}
  for(const r of rows){
    if(meal)for(const [name,unit,qty] of ingredients(r.note))add(name+' · '+unit,qty)
    else{total+=Number(r.value);add(r.name.trim().toLowerCase(),Number(r.value))}
  }
  const items=[...totals].sort(([a],[b])=>a.localeCompare(b)).map(([key,n])=>key+' × '+(meal?n/1000:n+' min'))
  const heading=meal?rows.length+' of 21 meals':total+' / '+d.goal+' min · '+(total>=Number(d.goal)?'Goal met':(Number(d.goal)-total)+' min left')
  const range=meal?'Weekly menu':start+' – '+end
  const report=[range,heading,...rows.map(r=>r.day+' · '+r.value+(meal?'':' min')+' · '+r.name+'\n'+r.note),'',meal?'Grocery list':'Time by piece',...items].join('\n')
  return {items,heading,range,rows,report}
}
