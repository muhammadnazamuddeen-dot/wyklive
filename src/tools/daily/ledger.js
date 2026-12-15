export const currencies = ['PKR','USD','EUR','GBP','AED','INR','CAD','AUD','SAR','BDT']
export function check(ok, message) {
  if (!ok) throw Error(message)
}
export function nameOf(raw) {
  const s = String(raw ?? '').trim().normalize('NFC')
  check(s.length && s.length <= 70 && !/[\r\n]/.test(s), 'Enter a name of 1–70 characters.')
  return s
}
function fixed(raw, digits, limit, label) {
  const s = String(raw).trim()
  check((digits === 2 ? /^(?:\d{1,8}(?:\.\d{1,2})?|\.\d{1,2})$/ : /^(?:\d{1,4}(?:\.\d{1,3})?|\.\d{1,3})$/).test(s),
    label + ' needs a number with up to ' + digits + ' decimal places. Use a dot and no commas.')
  const [whole, fraction = ''] = s.split('.')
  const value = Number(whole + fraction.padEnd(digits, '0'))
  check(value <= limit, label + ' is too large.')
  return value
}
export const cents = v => fixed(v, 2, 9999999999, 'Amount')
export function members(s) {
  const names = s.split(',').map(nameOf)
  check(names.length >= 2 && names.length <= 40, 'Enter 2–40 names separated by commas.')
  check(new Set(names.map(n=>n.toLowerCase())).size === names.length, 'Use a distinct name for each person.')
  return names
}
export function lineTotal(row) {
  const q = fixed(row.qty, 3, 9999999, 'Quantity')
  check(q > 0, 'Quantity must be greater than zero.')
  return Number((BigInt(cents(row.price)) * BigInt(q) + 500n) / 1000n)
}
export function basket(rows) {
  return rows.reduce((a,r)=>{
    const cost = lineTotal(r)
    a.total += cost
    if (r.done) { a.cart += cost; a.count++ }
    return a
  }, {total:0,cart:0,count:0})
}
export function settle(names, rows) {
  const balances = names.map(()=>0)
  let total = 0
  for (const row of rows) {
    const amount = cents(row.price)
    const ids = row.share
    const valid = i => Number.isInteger(i) && i >= 0 && i < names.length
    check(amount > 0, 'Enter an expense above zero.')
    check(valid(row.payer), 'Select a payer.')
    check(Array.isArray(ids) && ids.length && ids.every(valid) && new Set(ids).size === ids.length, 'Select at least one participant, once each.')
    total += amount
    balances[row.payer] += amount
    const base = Math.floor(amount / ids.length)
    const order = [...ids].sort((a,b)=>a-b)
    order.forEach((i,k)=>{balances[i] -= base + Number(k < amount % ids.length)})
  }
  const left = [...balances], transfers = []
  let j = 0
  for (let i=0;i<left.length;i++) {
    while (left[i] < 0) {
      while (left[j] <= 0) j++
      const amount = Math.min(-left[i], left[j])
      transfers.push({from:names[i], to:names[j], amount})
      left[i] += amount
      left[j] -= amount
    }
  }
  return {total, balances, transfers}
}
export function validate(book, split) {
  check(currencies.includes(book.currency) && Array.isArray(book.rows) && book.rows.length <= 500, 'Invalid saved list.')
  nameOf(book.name)
  book.rows.forEach(r=>nameOf(r.label))
  if (split) {
    check(Array.isArray(book.names) && members(book.names.join(',')).length === book.names.length, 'Invalid names.')
    settle(book.names,book.rows)
  } else {
    if (book.budget !== '') cents(book.budget)
    basket(book.rows)
  }
  return book
}
