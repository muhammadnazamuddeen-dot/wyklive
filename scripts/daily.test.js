import test from 'node:test'
import assert from 'node:assert/strict'
import {basket,settle,lineTotal,members,cents,validate} from '../src/tools/daily/ledger.js'
const names=members('Sam, Lee, Alex')
const pay=(price,payer=0,share=[0,1,2])=>({price,payer,share})
test('Grocery lines, half cents and checked totals',()=>{
 assert.equal(lineTotal({qty:'.5',price:'.01'}),1)
 assert.equal(lineTotal({qty:'9999.999',price:'99999999.99'}),99999989990000)
 assert.deepEqual(basket([{qty:'1.5',price:'200',done:true},{qty:'3',price:'.10'}]),{cart:30000,count:1,total:30030})
 assert.equal(basket([]).total,0)
})
test('Reject invalid entries',()=>{
 for(const x of ['','-1','1e4','1.111','NaN','100000000']) assert.throws(()=>cents(x))
 for(const qty of ['0','-1','1.0001','10000',''])assert.throws(()=>lineTotal({qty,price:'1'}))
 for(const n of ['a','a,A','a,,b'])assert.throws(()=>members(n))
 for(const r of [pay('0'),pay('2',3),pay('1',0,[]),pay('2',1,[0,0])])assert.throws(()=>settle(names,[r]))
 assert.throws(()=>validate({currency:'USD',name:'x',budget:'oops',rows:[]},false))
})
test('Multiple payers and unequal participation',()=>{
 assert.deepEqual(settle(names,[pay('900'),pay('300',1)]).balances,[50000,-10000,-40000])
 assert.deepEqual(settle(names,[pay('1.01',0,[2,1])]).balances,[101,-51,-50])
 assert.deepEqual(settle(names,[]).transfers,[])
})
test('Every transfer clears the exact balance including odd cents',()=>{
 for(let i=1;i<=500;i++){
 const {balances,transfers}=settle(names,[pay((i/100).toFixed(2),i%3),pay('13.77',1,[0,2])])
 for(const {from,to,amount} of transfers){balances[names.indexOf(from)]+=amount;balances[names.indexOf(to)]-=amount}
 assert.deepEqual(balances,[0,0,0])
 }
})

import {blank as subscriptionBlank,fresh as subscriptionRow,validateSubscriptions,toCents,nextCycle,reviewDate,summary as subscriptionSummary,subscriptionCsv} from '../src/tools/daily/subscriptions.js'
const sub=(due='2026-01-31',extras={})=>({...subscriptionRow(due),name:'Cloud',amount:'12.99',...extras})
const workspace=rows=>({...subscriptionBlank('subscriptions'),rows})
test('Subscription renewals retain billing day across short months and leap dates',()=>{
 const feb=nextCycle(sub())
 assert.equal(feb.due,'2026-02-28')
 assert.equal(nextCycle(feb).due,'2026-03-31')
 assert.equal(nextCycle(sub('2024-02-29',{cycle:'yearly'})).due,'2025-02-28')
 assert.equal(nextCycle(sub('2026-11-30',{cycle:'quarterly'})).due,'2027-02-28')
 assert.equal(nextCycle(sub('2026-12-28',{cycle:'weekly'})).due,'2027-01-04')
 assert.equal(reviewDate(sub('2027-01-02',{lead:'7'})),'2026-12-26')
 assert.equal(nextCycle(sub('2026-12-28',{reviewed:true})).reviewed,false)
 assert.throws(()=>nextCycle(sub('2099-12-31')))
})
test('Subscription summaries separate currencies, statuses and review dates',()=>{
 const d=workspace([sub('2026-12-28'),sub('2026-12-29',{amount:'120',cycle:'yearly',currency:'EUR',reviewed:true}),sub('2026-12-27',{status:'Cancelled'}),sub('2026-12-27',{amount:'10',cycle:'weekly'}),sub('2027-01-05',{status:'Paused'})])
 validateSubscriptions('subscriptions',d)
 const result=subscriptionSummary(d,'2026-12-28')
 assert.deepEqual(result.totals,[{currency:'EUR',year:'120.00',month:'10.00'},{currency:'USD',year:'675.88',month:'56.32'}])
 assert.equal(result.review,2);assert.equal(result.overdue,1)
 assert.equal(result.list[0].label,'Renewal date passed')
 assert.deepEqual(subscriptionSummary(workspace([]),'2026-12-28').totals,[])
})
test('Subscription save validation rejects malformed, oversized and impossible input',()=>{
 for(const value of ['','-1','1e2','1.234','10000000','Infinity'])assert.throws(()=>toCents(value))
 assert.equal(toCents('9999999.99'),999999999)
 assert.equal(toCents('0'),0)
 for(const extras of [{name:' '},{currency:'XYZ'},{due:'2026-02-29'},{lead:'91'},{anchor:1},{status:'Unknown'},{reviewed:'yes'},{note:'a\nb'},{amount:'-2'}])assert.throws(()=>validateSubscriptions('subscriptions',workspace([sub('2026-01-31',extras)])))
 assert.throws(()=>validateSubscriptions('subscriptions',workspace(Array.from({length:151},()=>sub()))))
 assert.throws(()=>validateSubscriptions('subscriptions',{kind:'subscriptions',version:2,rows:[]}))
 assert.doesNotThrow(()=>validateSubscriptions('subscriptions',JSON.parse(JSON.stringify(workspace([sub('2024-02-29',{anchor:31}),sub('2000-01-01',{amount:'0',lead:'90'})])))))
})
test('Subscription CSV escapes quotes and neutralizes formula-like input',()=>{
 const csv=subscriptionCsv(workspace([sub('2026-01-31',{name:'=1+2',note:'Check "plan", please'})]),'2026-01-01')
 assert.ok(csv.includes('"\'=1+2"'))
 assert.ok(csv.includes('"Check ""plan"", please"'))
 assert.equal(csv.split('\r\n').length,2)
})

import {blank as decisionBlank,fresh as decisionFresh,saveDecision,removeDecision,decisionsSummary,validateDecisions,decisionCsv} from '../src/tools/daily/decisions.js'
const decisionRow=(extra={})=>({...decisionFresh('2026-12-29','Workshop'),title:'Venue',owner:'Organizer',status:'Decided',choice:'Room A',reason:'Fits 20 guests',...extra})
test('Decision log preserves stable IDs, linked replacements and due records',()=>{
 let d=saveDecision(decisionBlank('decisions'),decisionRow({review:'2026-12-29'}))
 d=saveDecision(d,decisionRow({date:'2026-12-30',choice:'Room B',reason:'Attendance rose',replaces:1,review:'2027-01-01'}))
 const s=decisionsSummary(d,'2027-01-01')
 assert.equal(s.decided,1);assert.equal(s.due,1);assert.equal(s.list.find(x=>x.r.id===1).status,'Superseded')
 assert.throws(()=>removeDecision(d,1))
 d=removeDecision(d,2);assert.equal(decisionsSummary(d,'2027-01-01').decided,1)
 d=saveDecision(d,decisionRow({status:'Proposed',choice:'',reason:''}));assert.equal(d.rows.at(-1).id,3)
 assert.equal(decisionsSummary(d,'2027-01-01').proposed,1)
 assert.doesNotThrow(()=>validateDecisions('decisions',JSON.parse(JSON.stringify(d))))
})
test('Decision log rejects invalid dates, ambiguous links, malformed saves and missing rationale',()=>{
 const base=saveDecision(decisionBlank('decisions'),decisionRow())
 for(const row of [decisionRow({date:'2026-02-30'}),decisionRow({review:'2026-12-28'}),decisionRow({reason:''}),decisionRow({owner:''}),decisionRow({replaces:99}),decisionRow({replaces:1,project:'Other project'}),decisionRow({title:'a\nb'}),decisionRow({status:'Unknown'})])assert.throws(()=>saveDecision(base,row))
 const d=saveDecision(base,decisionRow({replaces:1}))
 assert.throws(()=>saveDecision(d,decisionRow({replaces:1})))
 assert.throws(()=>validateDecisions('decisions',{...d,rows:[d.rows[0],d.rows[0]]}))
 assert.throws(()=>validateDecisions('decisions',{...d,version:2}))
 assert.throws(()=>saveDecision(d,{...d.rows[0],status:'Proposed'}))
 assert.throws(()=>validateDecisions('decisions',{...d,nextId:1}))
})
test('Decision log bounds and CSV escaping',()=>{
 let d=decisionBlank('decisions')
 for(let i=0;i<100;i++)d=saveDecision(d,decisionRow({title:'Choice '+i}))
 assert.throws(()=>saveDecision(d,decisionRow()))
 assert.throws(()=>saveDecision(decisionBlank('decisions'),decisionRow({reason:'a'.repeat(601)})))
 const csv=decisionCsv(saveDecision(decisionBlank('decisions'),decisionRow({title:'=1+1',reason:'He said "yes", then left'})),'2026-12-29')
 assert.ok(csv.includes('"\'=1+1"'));assert.ok(csv.includes('"He said ""yes"", then left"'))
})

import {blank as shotBlank,fresh as shotFresh,saveShot,removeShot,validateShots,shotSummary,shotCsv} from '../src/tools/daily/shots.js'
const shot=(extra={})=>({...shotFresh('MUG-W','White mug'),view:'Front',check:'Rim visible',...extra})
test('Shot list creates, edits, removes and preserves stable IDs',()=>{
 let d=saveShot(shotBlank('shots'),shot())
 d=saveShot(d,shot({view:'Top',status:'Captured',file:'top.jpg'}))
 d=saveShot(d,{...d.rows[0],status:'Approved',file:'front.jpg'})
 assert.deepEqual(shotSummary(d.rows),{Planned:0,Captured:1,Reshoot:0,Approved:1,total:2,remaining:1,percent:50})
 d=removeShot(d,2)
 d=saveShot(d,shot({view:'Top',status:'Reshoot',note:'Blur'}))
 assert.equal(d.rows[1].id,3)
 assert.doesNotThrow(()=>validateShots('shots',JSON.parse(JSON.stringify(d))))
 assert.equal(shotSummary([]).percent,0)
})
test('Shot list rejects duplicate or malformed records, invalid file paths and missing checks',()=>{
 let d=saveShot(shotBlank('shots'),shot())
 for(const row of [shot({sku:'mug-w',view:'front'}),shot({view:'A',status:'Approved'}),shot({view:'A',status:'Reshoot'}),shot({view:'A',file:'../a.jpg'}),shot({view:'A',check:''}),shot({view:'A',status:'Unknown'}),shot({view:'A',note:'a'.repeat(301)}),shot({view:'A',sku:10})])assert.throws(()=>saveShot(d,row))
 assert.throws(()=>validateShots('shots',{...d,rows:[d.rows[0],d.rows[0]]}))
 assert.throws(()=>validateShots('shots',{...d,version:2}))
 assert.throws(()=>validateShots('shots',{...d,nextId:1}))
 assert.throws(()=>removeShot(d,3))
})
test('Shot list bounds, percent rounding and CSV neutralization',()=>{
 let d=shotBlank('shots')
 for(let i=0;i<200;i++)d=saveShot(d,shot({view:'View '+i}))
 assert.throws(()=>saveShot(d,shot()))
 const rows=[shot({status:'Approved',file:'=1+1',note:'Check "detail", please'}),shot(),shot()]
 assert.equal(shotSummary(rows).percent,33)
 const csv=shotCsv(rows)
 assert.ok(csv.includes('"\'=1+1"'))
 assert.ok(csv.includes('"Check ""detail"", please"'))
 assert.equal(csv.split('\r\n').length,4)
})
