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
