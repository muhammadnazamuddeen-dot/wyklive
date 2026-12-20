import test from 'node:test'
import assert from 'node:assert/strict'
import {blank,merge,parse,redeem,report,sample} from '../src/tools/gate/roster.js'
test('Farewell Gate filters payments, supports quoted CSV, preserves roll numbers',()=>{
  const result=parse(sample)
  assert.equal(result.rows.length,2)
  assert.equal(result.skipped,1)
  assert.equal(result.rows[0].roll,'001')
  assert.equal(parse('Student Name;Roll No;Paid\n"Smith, J";04;ہاں').rows[0].name,'Smith, J')
  assert.equal(parse('Name,ID\nA,1').assume,true)
  for(const raw of ['','Name,ID\nX,1\nY,1','Name,ID,Paid\nA,1,no','Name,ID\n,1','Name,ID,Roll\nA,1,1'])assert.throws(()=>parse(raw))
})
test('Farewell Gate rejects invalid tickets, duplicate or out-of-order scans and keeps state after reimport',()=>{
  const {rows}=parse(sample)
  const d=merge(blank(),rows),code=d.rows[0].code
  assert.notEqual(code,d.rows[1].code)
  assert.throws(()=>redeem(d,code,'dinner'))
  assert.throws(()=>redeem(d,'wrong','entry'))
  const inside=merge(redeem(d,code,'entry'),rows)
  assert.throws(()=>redeem(inside,code,'entry'))
  const served=redeem(inside,code,'dinner')
  assert.throws(()=>redeem(served,code,'dinner'))
  assert.throws(()=>merge(served,[{...rows[0],name:'Other'}]))
  assert.ok(!report(served).includes(code))
  assert.match(report(merge(blank(),parse('Name,ID\n=TEST,3').rows)),/'=TEST/)
})

import {filename} from '../src/tools/gate/cards.js'
test('Ticket filenames cannot create paths or collide after normalization',()=>{
  assert.equal(filename({roll:'../001'},0),'pass-001-___001.png')
  assert.notEqual(filename({roll:'A/B'},1),filename({roll:'A_B'},2))
})
