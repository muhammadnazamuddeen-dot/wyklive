export const stages = ['Saved', 'Applied', 'Interview', 'Offer', 'Closed']
export const ratings = ['New', 'Missed', 'Learned']
export function localDay(d = new Date()) {
  return [d.getFullYear(), String(d.getMonth()+1).padStart(2,'0'), String(d.getDate()).padStart(2,'0')].join('-')
}
export function validate(kind, data) {
  if (!['jobs','cards'].includes(kind) || data?.kind !== kind || data.version !== 1 ||
      !Array.isArray(data.items) || data.items.length > 500) throw Error('Use a matching version 1 backup with up to 500 entries.')
  const jobs = kind === 'jobs'
  const ids = new Set()
  return data.items.map(row => {
    if (!Number.isSafeInteger(row?.id) || row.id < 1 || ids.has(row.id)) throw Error('Invalid or duplicate record ID.')
    ids.add(row.id)
    const {id,group,title,detail,status,date} = row
    for (const [value,max,field] of [[group,80,jobs?'Company':'Deck'],[title,200,jobs?'Role':'Question'],[detail,600,jobs?'Next step':'Answer']]) {
      if (typeof value !== 'string' || value.includes(String.fromCharCode(0)) || !value.trim() || value.length > max || /[\r\n]/.test(value))
        throw Error(field+' needs 1–'+max+' characters on one line.')
    }
    if (!(jobs?stages:ratings).includes(status)) throw Error('Unknown status.')
    if (typeof date !== 'string' || (date !== '' && (!jobs || !/^[1-9]\d{3}-\d\d-\d\d$/.test(date) ||
        !Number.isFinite(Date.parse(date)) || new Date(date).toISOString().slice(0,10)!==date))) throw Error('Check the follow-up date (years 1000–9999).')
    return {id,group:group.trim(),title:title.trim(),detail:detail.trim(),status,date}
  })
}
export function due(row, today) {
  return row.status !== 'Closed' && !!row.date && row.date <= today
}
export function selectRows(items, kind, group, filter, search, today) {
  const rows = items.filter(x => (!group || x.group===group) &&
    (!filter || (filter==='Due' ? due(x,today) : x.status===filter)) &&
    [x.title,x.group,x.detail].some(v=>v.toLowerCase().includes(search.trim().toLowerCase())))
  if (kind==='jobs') rows.sort((a,b)=>(a.date||'z').localeCompare(b.date||'z'))
  return rows
}
