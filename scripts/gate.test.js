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

import {access,update,validateEvent} from '../src/tools/gate/profiles.js'
test('Local organizers isolate the same roll number, reject foreign passes and preserve migrations',async t=>{
  const data=new Map()
  const mock=(key,value)=>{
    const prior=Object.getOwnPropertyDescriptor(globalThis,key)
    Object.defineProperty(globalThis,key,{value,configurable:true})
    t.after(()=>{if(prior)Object.defineProperty(globalThis,key,prior);else delete globalThis[key]})
  }
  mock('navigator',{locks:{request:(_,fn)=>fn()}})
  mock('localStorage',{getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)})
  const legacy='wyklive-gate-v1', old=merge(blank(),parse(sample).rows),code=old.rows[0].code
  data.set(legacy,JSON.stringify(old))
  const password=crypto.randomUUID()
  await assert.rejects(access('aa',password,true))
  await assert.rejects(access('test','short',true))
  const a=await access('Organizer.A',password,true,true)
  assert.ok(!data.has(legacy))
  assert.equal((await update(a)).rows[0].code,code)
  assert.ok(!data.get(a.id).includes(code))
  await assert.rejects(access('organizer.A',password,true))
  await assert.rejects(access('organizer.a',password+'x'))
  const b=await access('Organizer.B',password,true)
  assert.equal((await update(b)).rows.length,0)
  await update(b,d=>merge(d,parse(sample).rows))
  await assert.rejects(update(b,d=>redeem(d,code,'entry')))
  await update(a,d=>redeem(d,code,'entry'))
  assert.ok((await update(await access('ORGANIZER.A',password))).rows[0].entry)
  assert.equal((await update(b)).rows[0].entry,'')
  assert.throws(()=>validateEvent({...old,rows:[...old.rows,...old.rows]}))
  data.set(b.id,data.get(a.id))
  await assert.rejects(access('organizer.b',password))
})
