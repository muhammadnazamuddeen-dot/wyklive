import test from 'node:test';
import assert from 'node:assert/strict';
import { gpa, finalGrade, breakEven, utm, wordCount, jsonFormat, contrast, tiles, dates, statistics, aspectRatio, percentageChange } from '../src/tools/utility/calculations.js';

const metrics = result => Object.fromEntries(result.metrics.map(item => [item.label, item.value]));
test('GPA weights credit hours, allows zero points, rejects bad rows, zero credits and above-scale values', () => {
  assert.equal(metrics(gpa({ scale: '4', courses: '4,3\n3.3,4\n3.7,3' }))['Weighted GPA'], '3.6300 / 4');
  assert.equal(metrics(gpa({ scale: '5', courses: '0,2\n5,2' }))['Weighted GPA'], '2.5000 / 5');
  for (const courses of ['','4,0','4.01,3','a,3','4,3,2','3,Infinity']) assert.throws(() => gpa({ scale: '4', courses }));
});
test('Final grade handles targets and completed courses', () => {
  assert.equal(metrics(finalGrade({ coursework: '82,25\n90,35', target: '85' }))['Required remaining score'], '82.5%');
  assert.equal(metrics(finalGrade({ coursework: '82,25\n90,35', target: '95' }))['Required remaining score'], '107.5% (unreachable)');
  assert.equal(metrics(finalGrade({ coursework: '100,80', target: '70' }))['Required remaining score'], '0%');
  assert.equal(metrics(finalGrade({ coursework: '80,100', target: '70' }))['Required remaining score'], 'No remaining work');
  assert.throws(() => finalGrade({ coursework: '70,80\n90,30', target: '90' }));
  assert.throws(() => finalGrade({ coursework: '70,80', target: '101' }));
});
test('Break-even uses integer minor currency units and whole-unit ceilings', () => {
  const values = { fixed: '1210.00', price: '50', variable: '30', units: '75' };
  const result = metrics(breakEven(values));
  assert.equal(result['Break-even units'], '61');
  assert.equal(result['Revenue at minimum whole-unit threshold'], '3,050.00');
  assert.equal(result['Profit at planned sales'], '290.00');
  assert.equal(metrics(breakEven({ fixed: '0.30', price: '0.20', variable: '0.10', units: '3' }))['Break-even units'], '3');
  assert.equal(metrics(breakEven({ ...values, fixed: '0' }))['Break-even units'], '0');
  assert.throws(() => breakEven({ ...values, price: '30' }));
  assert.throws(() => breakEven({ ...values, fixed: '0.001' }));
  assert.throws(() => breakEven({ ...values, units: '1.5' }));
});
test('UTM preserves other query parameters and hash, escapes values and validates URL', () => {
  const data = { url: 'https://example.com/?plan=one&plan=two&utm_source=old&utm_term=stale#quote', source: 'linked in', medium: 'social', campaign: 'summer & sale', term: '', content: 'a/b' };
  const result = new URL(utm(data).output);
  assert.deepEqual(result.searchParams.getAll('plan'), ['one','two']);
  assert.equal(result.searchParams.get('utm_source'), 'linked in');
  assert.equal(result.searchParams.get('utm_campaign'), 'summer & sale');
  assert.equal(result.searchParams.get('utm_content'), 'a/b');
  assert.equal(result.searchParams.has('utm_term'), false);
  assert.equal(result.hash, '#quote');
  for (const url of ['javascript:alert(1)','https://user:password@example.com','example.com','file:///etc/passwd']) assert.throws(() => utm({ ...data, url }));
  assert.throws(() => utm({ ...data, source: ' ' }));
});
test('Word counter handles punctuation, combining characters, emoji, blank text and reading time', () => {
  const result = metrics(wordCount({ text: 'Hello, world!', speed: '120' }));
  assert.equal(result.Words,'2'); assert.equal(result.Characters,'13'); assert.equal(result['Characters excluding whitespace'],'12');
  assert.equal(result['Estimated reading time'],'0m 1s');
  const unicode = metrics(wordCount({ text: 'e\u0301 👩‍💻\n\n你好', speed: '220' }));
  assert.equal(unicode.Paragraphs,'2');
  assert.equal(unicode.Characters,'7');
  assert.equal(metrics(wordCount({text:'',speed:'220'})).Words,'0');
  assert.throws(() => wordCount({text:'abc',speed:'0'}));
});
test('JSON formatter preserves precision and tokens; rejects invalid or excessive nesting', () => {
  const sample='{"id":9007199254740993,"exp":1e999,"x":[{},[],"a\\n\\\"b"],"id":1}';
  for (const indent of ['0','2','4']) {
    const out=jsonFormat({text:sample,indent}).output;
    assert.equal(jsonFormat({text:out,indent:'0'}).output,sample);
    assert.doesNotThrow(() => JSON.parse(out));
  }
  for (const text of ['','{"a":1,}','{a:1}','[NaN]',"['x']", '['.repeat(101)+'0'+']'.repeat(101)]) assert.throws(() => jsonFormat({text,indent:'2'}));
});
test('WCAG contrast checks exact thresholds and shorthand colors', () => {
  const result=metrics(contrast({foreground:'#000',background:'#fff'}));
  assert.equal(result['Contrast ratio'],'21.0000:1'); assert.equal(result['AAA normal text (7:1)'],'Pass');
  assert.equal(metrics(contrast({foreground:'FFF',background:'FFFFFF'}))['Contrast ratio'],'1.0000:1');
  assert.equal(metrics(contrast({foreground:'#777',background:'#fff'}))['AA normal text (4.5:1)'],'Fail');
  assert.equal(metrics(contrast({foreground:'#767676',background:'#fff'}))['AA normal text (4.5:1)'],'Pass');
  assert.throws(() => contrast({foreground:'#abcd',background:'#fff'}));
});
test('Tile calculation rounds exact decimal ratios correctly and validates packs', () => {
  const input={length:'4',width:'3',tileLength:'60',tileWidth:'60',waste:'10',perBox:'4'};
  const result=metrics(tiles(input)); assert.equal(result['Estimated tiles'],'37');assert.equal(result['Boxes to buy'],'10');
  assert.equal(metrics(tiles({...input,length:'1.2',width:'1.2',waste:'0'}))['Estimated tiles'],'4');
  assert.equal(metrics(tiles({...input,length:'1.200001',width:'1.2',waste:'0'}))['Estimated tiles'],'5');
  assert.throws(() => tiles({...input,perBox:'1.5'}));assert.throws(() => tiles({...input,tileWidth:'0'}));
});
test('Date duration handles leap days, inclusive intervals and weekdays', () => {
  const input={start:'2026-12-14',end:'2026-12-21',inclusive:'no'};
  assert.equal(metrics(dates(input))['Calendar days'],'7');
  assert.equal(metrics(dates(input))['Monday–Friday days'],'5');
  assert.equal(metrics(dates({...input,inclusive:'yes'}))['Monday–Friday days'],'6');
  assert.equal(metrics(dates({start:'2024-02-28',end:'2024-03-01',inclusive:'no'}))['Calendar days'],'2');
  assert.equal(metrics(dates({start:'0001-01-01',end:'0001-01-02',inclusive:'no'}))['Calendar days'],'1');
  assert.throws(() => dates({start:'2026-02-29',end:'2026-03-01',inclusive:'no'}));
  assert.throws(() => dates({...input,end:'2026-12-13'}));
});
test('Statistics checks types of spread, singleton, repeated numbers and numeric cancellation', () => {
  const result=metrics(statistics({data:'2,4,4,4,5,5,7,9'}));
  assert.equal(result.Mean,'5');assert.equal(result.Median,'4.5');assert.equal(result['Population SD'],'2');
  assert.ok(Math.abs(Number(result['Sample SD'])-Math.sqrt(32/7))<1e-10);
  assert.equal(metrics(statistics({data:'10'}))['Sample SD'],'Requires at least 2 values');
  assert.equal(metrics(statistics({data:'2; 2; 2'}))['Population SD'],'0');
  assert.ok(Math.abs(Number(metrics(statistics({data:'1e100,1,-1e100'})).Mean)-1/3)<1e-10);
  assert.throws(()=>statistics({data:'1,abc'}));assert.throws(()=>statistics({data:''}));
});

test('Aspect ratio reduces dimensions, handles both directions and rounds pixels', () => {
  const input = { width:'1920', height:'1080', target:'1280', dimension:'width' };
  assert.equal(metrics(aspectRatio(input))['Original aspect ratio'], '16:9');
  assert.equal(metrics(aspectRatio(input))['New height'], '720 px');
  assert.equal(metrics(aspectRatio({...input, dimension:'height', target:'720'}))['New width'], '1,280 px');
  assert.equal(metrics(aspectRatio({...input, target:'101'}))['New height'], '57 px');
  assert.match(aspectRatio({...input, target:'101'}).note, /rounded/);
  assert.equal(metrics(aspectRatio({width:'1',height:'1',target:'1',dimension:'width'}))['New height'],'1 px');
  for (const extra of [{width:'0'},{height:'1.5'},{target:'1000001'},{dimension:'both'},{width:'bad'},{width:'1000000',height:'1',target:'1'}]) assert.throws(()=>aspectRatio({...input,...extra}));
});
test('Percentage change differentiates increase, decrease, zero and undefined baseline', () => {
  assert.equal(metrics(percentageChange({original:'80',updated:'100'}))['Percentage change'], '+25%');
  assert.equal(metrics(percentageChange({original:'100',updated:'80'}))['Percentage change'], '-20%');
  assert.equal(metrics(percentageChange({original:'100',updated:'0'}))['Percentage change'], '-100%');
  assert.equal(metrics(percentageChange({original:'6',updated:'6'}))['Direction'], 'No change');
  assert.equal(metrics(percentageChange({original:'0.000001',updated:'0.000002'}))['Percentage change'], '+100%');
  for (const original of ['0','-1','NaN','Infinity','', '0.0000001']) assert.throws(()=>percentageChange({original,updated:'1'}));
  for (const updated of ['-1','abc','1000000000001']) assert.throws(()=>percentageChange({original:'1',updated}));
});

import {validate, due, selectRows, localDay} from '../src/tools/daily/workflow.js'
const job = {id:1,group:' Studio ',title:'Writer',detail:'Email',status:'Interview',date:'2028-02-29'}
const card = {...job,date:'',status:'New'}
const checkRows=(kind,items)=>validate(kind,{kind,items,version:1})
test('job reminders use local days, respect closed stages and sort undated last',()=>{
  const day=localDay(new Date(2028,1,29,23))
  assert.equal(day,job.date)
  assert.equal(due(job,day),true)
  assert.equal(due(job,'2028-02-28'),false)
  const rows=checkRows('jobs',[{...job,id:2,date:''},job,{...job,id:3,status:'Closed'}])
  assert.deepEqual(selectRows(rows,'jobs','','','STUDIO',day).map(x=>x.id),[1,3,2])
  assert.deepEqual(selectRows(rows,'jobs','','Due','',day),[rows[1]])
  for(const date of ['2027-02-29','2028-04-31','2027-1-1',null,0]) assert.throws(()=>checkRows('jobs',[{...job,date}]))
  assert.throws(()=>checkRows('jobs',[card]))
})
test('flashcard backup limits, deck and retry selection preserve original records',()=>{
  const rows=checkRows('cards',[card,{...card,id:2,status:'Missed'},{...card,id:3,group:'Art',status:'Missed'}])
  assert.deepEqual(selectRows(rows,'cards','Studio','Missed','mail'),[rows[1]])
  assert.equal(rows.length,3)
  const full=Array.from({length:500},(_,i)=>({...card,id:i+1,detail:'a'.repeat(600)}))
  assert.equal(checkRows('cards',full).length,500)
  for(const items of [[...full,{...card,id:501}],[card,card],[null],[job],...[{date:job.date},{detail:'  '},{title:'a'.repeat(201)},{group:1},{status:'bad'},{id:0}].map(x=>[{...card,...x}])]) assert.throws(()=>checkRows('cards',items))
  assert.throws(()=>validate('cards',{version:1,kind:'jobs',items:[]}))
  assert.deepEqual(checkRows('cards',[]),[])
})

import {bill, summary, csv, complete, nextDay, unpack} from '../src/tools/daily/plans.js'
const session={id:1,group:'A',task:'Proofs',date:'2026-12-16',start:'09:00',end:'10:30',overnight:false,pause:'15',rate:'24',billed:false}
const chore={id:1,group:'Hall',task:'Sweep',person:'Pat',every:'7',last:'',date:'2026-12-16'}
const backup=(kind,rows)=>unpack(kind,{kind,version:1,rows})
test('timesheets subtract breaks, cross midnight, round half cents and separate invoiced fees',()=>{
  assert.deepEqual(bill(session),{minutes:75,fee:3000})
  const night={...session,id:2,start:'23:30',end:'00:30',overnight:true,billed:true}
  assert.deepEqual(summary(backup('work',[session,night])),{minutes:120,fee:4800,open:3000})
  assert.equal(bill({...session,end:'09:16',rate:'0.30'}).fee,1)
  assert.equal(bill({...night,start:'00:30',pause:'0'}).minutes,1440)
  assert.equal(bill({...session,rate:'0'}).fee,0)
  assert.match(csv([{...session,group:'=SUM(2)',task:'A,"B"'}],true),/'=SUM\(2\)","A,""B"""/)
  for(const x of [{end:'08:00'},{pause:'90'},{rate:'1e3'},{rate:'0.123'},{start:'24:00'},{overnight:true},{billed:1},{pause:'-1'}])
    assert.throws(()=>backup('work',[{...session,...x}]))
})
test('cleaning recurrence follows completion through leap day and year boundaries',()=>{
  assert.equal(nextDay('2028-02-28','1'),'2028-02-29')
  assert.equal(nextDay('2026-12-31','365'),'2027-12-31')
  const done=complete(chore,'2026-12-29')
  assert.deepEqual(backup('home',[done]),[{...chore,last:'2026-12-29',date:'2027-01-05'}])
  assert.match(csv([done],false),/2027-01-05/)
  for(const x of [{every:'0'},{every:'366'},{every:4},{date:'2026-02-29'},{person:' '},{last:chore.date},{date:'9999-12-31'}])
    assert.throws(()=>backup('home',[{...chore,...x}]))
})
test('backups reject wrong versions, repeated IDs, invalid records and overflow',()=>{
  for(const kind of ['work','home']){
    const item=kind==='work'?session:chore
    const full=Array.from({length:500},(_,i)=>({...item,id:i+1}))
    assert.equal(backup(kind,full).length,500)
    assert.throws(()=>unpack(kind,{version:2,kind,rows:[]}))
    assert.throws(()=>unpack(kind,{version:1,kind:kind==='home'?'work':'home',rows:[]}))
    for(const rows of [[null],[item,item],[...full,item],[{...item,id:0}],[{...item,task:'x'.repeat(151)}]])assert.throws(()=>backup(kind,rows))
  }
})

import {verify,append,balance,metrics as logMetrics,integer,report} from '../src/tools/daily/entries.js'
const record={name:'Paper',code:'A',limit:5,start:12,events:[]}
const logDay='2028-02-29'
const verifyRows=(kind,rows)=>verify(kind,{version:1,kind,rows})
test('inventory additions, issues, zero and inclusive reorder point',()=>{
  const incoming=append('stock',record,logDay,'4')
  const low=append('stock',incoming,logDay,'11',true)
  assert.deepEqual(logMetrics([low],logDay,true),{today:-7,count:5,marked:1})
  assert.equal(balance(append('stock',low,logDay,'5',true)),0)
  assert.throws(()=>append('stock',low,logDay,'6',true))
  assert.throws(()=>append('stock',incoming,'2027-02-29','2'))
  assert.throws(()=>verifyRows('stock',[record,{...record,code:' a '}]))
  assert.match(report([{...low,name:'=SUM(1)'}],true),/'=SUM/)
  assert.equal(record.events.length,0)
})
test('reading log excludes opening progress, sums sessions, stops at the last page',()=>{
  const item={...record,start:60,limit:100}
  const first=append('books',item,logDay,'82')
  const last=append('books',first,logDay,'100')
  assert.deepEqual(logMetrics([last],logDay,false),{today:40,count:100,marked:1})
  assert.equal(logMetrics([first],'2028-03-01',false).today,0)
  assert.match(report([first],false),/"22","82"/)
  for(const x of ['60','0','101','5.5','-2',''])assert.throws(()=>append('books',item,logDay,x))
  assert.throws(()=>append('books',first,'2028-02-28','90'))
  assert.throws(()=>verifyRows('books',[record]))
})
test('log backup boundaries, invalid structures and date validation',()=>{
  assert.equal(integer('9999999'),9999999)
  assert.throws(()=>integer('10000000'))
  for(const kind of ['stock','books']){
    const item={...record,start:0,limit:9999999}
    assert.throws(()=>verify(kind,{version:1,kind:kind==='stock'?'books':'stock',rows:[]}))
    const full=Array.from({length:300},(_,i)=>({...item,code:String(i)}))
    assert.equal(verifyRows(kind,full).length,300)
    for(const rows of [[null],[...full,item],[{...item,events:[{date:'2026-02-29',change:1}]}],[{...item,events:Array(10001).fill({date:logDay,change:1})}],[{...item,events:[{date:logDay,change:'3'}]}]])assert.throws(()=>verifyRows(kind,rows))
  }
})

import {blank,build} from '../src/tools/daily/builds.js'
test('quote cents, free items, limits and backup validation',()=>{
  const row={label:'Copy',units:'3',detail:'0.10'}
  const quote={...blank('quote'),rows:[row,{...row,detail:'0'}]}
  assert.equal(build('quote',quote).summary,'Subtotal USD 0.30')
  assert.equal(build('quote',JSON.parse(JSON.stringify(quote))).report,build('quote',quote).report)
  const max={...row,units:'9999',detail:'9999999.99'}
  assert.equal(build('quote',{...quote,rows:Array(100).fill(max)}).total,999999999*9999*100)
  for(const bad of [{units:'0'},{units:'1.5'},{detail:'.5'},{detail:'1e5'},{detail:'-1'},{detail:'1.123'},{label:'\n'}]){
    assert.throws(()=>build('quote',{...quote,rows:[{...row,...bad}]}))
  }
  for(const bad of [{setting:'XYZ'},{version:2},{rows:Array(101).fill(max)},{notes:42},{rows:[null]}])
    assert.throws(()=>build('quote',{...quote,...bad}))
})
test('run sheet recomputes adjacent times and carries midnight once',()=>{
  const row={label:'Intro',units:'10',detail:'Host'}
  const event={...blank('event'),setting:'23:50',rows:[row,{...row,units:'20'}]}
  assert.equal(build('event',event).lines[1],'00:00 (+1 day) – 00:20 (+1 day) · Intro (20 min) · Host')
  assert.match(build('event',{...event,rows:event.rows.slice().reverse()}).lines[1],/^00:10/)
  assert.equal(build('event',{...event,rows:[{...row,units:'1440'}]}).total,1440)
  assert.equal(build('event',blank('event')).total,0)
  for(const bad of [{setting:'24:00'},{setting:'19:60'},{rows:[row,{...row,units:'1431'}]},{rows:[{...row,units:'-1'}]},{rows:[{...row,detail:{}}]},blank('quote')])
    assert.throws(()=>build('event',{...event,...bad}))
})

import * as lists from '../src/tools/daily/checklist.js'
test('packing totals count units and reject ambiguous or corrupted entries',()=>{
  const shirt={...lists.empty(true),item:'Shirt',group:'Bag',target:'999',value:'998'}
  const bag={...lists.blank('packing'),rows:[shirt,{...shirt,group:'Other',target:'1',value:'1'}]}
  assert.equal(lists.overview(bag).summary,'999 of 1000 packed')
  assert.equal(lists.overview(bag).list[1].open,false)
  assert.deepEqual(lists.overview(JSON.parse(JSON.stringify(bag))),lists.overview(bag))
  for(const bad of [{value:'1000'},{target:'0'},{value:'-1'},{value:'2.5'},{target:'1e2'},{group:' '},{note:'a\nb'},{item:null},{value:'01'}])
    assert.throws(()=>lists.validate('packing',{...bag,rows:[{...shirt,...bad}]}))
  assert.throws(()=>lists.validate('packing',{...bag,rows:[shirt,{...shirt,item:' shirt '}]}))
  assert.throws(()=>lists.validate('packing',{...bag,version:0}))
  assert.throws(()=>lists.validate('packing',{...bag,rows:Array(201).fill(shirt)}))
})
test('return action dates handle leap years, closed items and refund follow-ups',()=>{
  const item={...lists.empty(false),item:'Hat',group:'Shop',target:'2028-02-29'}
  const returns={...lists.blank('returns'),rows:[item,{...item,item:'Coat',target:'2028-02-28',value:'Refund pending'},{...item,item:'Cap',value:'Kept'}]}
  const result=lists.overview(returns,'2028-02-29')
  assert.equal(result.summary,'2 due or past · 1 pending refund')
  assert.match(result.list[0].label,/Past action date/)
  assert.match(result.list[1].label,/Today/)
  assert.match(lists.overview(returns,'2028-02-27').list[0].label,/Upcoming/)
  for(const bad of [{target:'2027-02-29'},{target:'2028-13-01'},{target:''},{value:'Unknown'},{note:3}])
    assert.throws(()=>lists.validate('returns',{...returns,rows:[{...item,...bad}]}))
  assert.throws(()=>lists.validate('returns',lists.blank('packing')))
  assert.throws(()=>lists.validate('returns',null))
})

import * as week from '../src/tools/daily/weekly.js'
test('Meal plan sorts slots and sums matching units in thousandths',()=>{
  const row={name:'Soup',day:'Tuesday',value:'Lunch',note:'0.1 kg RED  onion\n1 g red onion'}
  const plan={...week.blank('meal'),rows:[row,{...row,day:'Monday',note:'0.2 kg red onion\n0.001 g salt'}]}
  week.validate('meal',plan)
  const result=week.summarize(plan)
  assert.equal(result.rows[0].id,1)
  assert.deepEqual(result.items,['red onion · g × 1','red onion · kg × 0.3','salt · g × 0.001'])
  assert.throws(()=>week.validate('meal',{...plan,rows:[row,row]}))
  assert.equal(week.ingredients('9999.999 ml water')[0][2],9999999)
  for(const note of ['','0 g rice','1 kg','-2 g milk','0.0001 l milk','2 oz oil','10000 each apple','1 g tea\n'.repeat(13),null])
    assert.throws(()=>week.validate('meal',{...plan,rows:[{...row,note}]}))
})
test('Practice totals include Sunday across years and separate the following Monday',()=>{
  const row={day:'2026-12-28',name:'Prelude',value:'1',note:''}
  const log={...week.blank('music'),rows:[row,{...row,day:'2027-01-03',name:'PRELUDE',value:'119'},{...row,day:'2027-01-04',value:'1440'}]}
  week.validate('music',log)
  const result=week.summarize(log,'2027-01-01')
  assert.deepEqual(result.items,['prelude × 120 min'])
  assert.match(result.heading,/Goal met/)
  assert.equal(week.summarize(log,'2027-01-04').rows.length,1)
  assert.ok(week.validDate('2024-02-29'))
  for(const bad of [{day:'2026-02-29'},{day:'2026-13-01'},{name:' '},{value:'0'},{value:'1440'},{value:'1.5'},{note:[]}])
    assert.throws(()=>week.validate('music',{...log,rows:[row,{...row,...bad}]}))
  for(const bad of [{goal:'10081'},{goal:'0'},{goal:1},{version:2},{kind:'meal'},{rows:Array(101).fill(row)},{rows:null}]){
    assert.throws(()=>week.validate('music',{...log,...bad}))
  }
})

import * as tracking from '../src/tools/daily/tracking.js'
test('Item loans sort open records first and a due date stays current through today',()=>{
  const today='2026-12-21'
  const item={...tracking.empty(false,today),name:'Camera',person:'Sam'}
  const data={...tracking.blank('loans'),rows:[item,{...item,due:'2026-12-19',returned:today},{...item,due:'2026-12-20',direction:'Borrowed'}]}
  tracking.validate('loans',data)
  const result=tracking.snapshot(data,today)
  assert.equal(result.summary,'2 open · 1 overdue')
  assert.deepEqual(result.list.map(x=>x.id),[2,0,1])
  assert.match(result.report,/Borrowed from Sam/)
  assert.match(result.report,/Due today/)
  for(const bad of [{due:'2025-02-29'},{direction:'Other'},{person:'  '},{returned:null},{note:'a'.repeat(121)}])
    assert.throws(()=>tracking.validate('loans',{...data,rows:[{...item,...bad}]}))
  assert.throws(()=>tracking.validate('loans',{...data,rows:Array(201).fill(item)}))
})
test('Weekly habits count a date once across New Year and permit undoing a check',()=>{
  const week=tracking.weekOf('2027-01-03')
  assert.deepEqual([week[0],week[6]],['2026-12-28','2027-01-03'])
  const habit={...tracking.empty(true),name:'Walk',goal:'1',dates:['2026-12-27']}
  const marked=tracking.toggle(habit,week[6])
  const data={...tracking.blank('habits'),rows:[marked]}
  tracking.validate('habits',data)
  assert.equal(tracking.snapshot(data,week[6],week).list[0].label,'1 / 1 days · Goal met')
  assert.deepEqual(tracking.toggle(marked,week[6]),habit)
  assert.equal(tracking.shift('2024-02-28',1),'2024-02-29')
  for(const bad of [{goal:'0'},{goal:7},{goal:'8'},{dates:[week[0],week[0]]},{dates:['2024-02-31']},{dates:null},{name:''}])
    assert.throws(()=>tracking.validate('habits',{...data,rows:[{...habit,...bad}]}))
  assert.throws(()=>tracking.validate('habits',{...data,rows:[habit,{...habit,name:' WALK '}]}))
  assert.throws(()=>tracking.validate('loans',data))
  assert.throws(()=>tracking.weekOf('bad'))
})

import {entry as deadline, check as checkBoard, overview, start as board} from '../src/tools/daily/deadlines.js'
for(const kind of ['study','gifts']){
  test(kind+' backup rejects malformed values and enforces size and date limits',()=>{
    const row={...deadline(kind,'2028-02-29'),name:'Sample',group:'A',plan:'1',actual:kind==='study'?'0':''}
    const save={...board(kind),rows:Array(150).fill(row)}
    checkBoard(kind,save)
    for(const patch of [{name:' '},{group:3},{due:'2027-02-29'},{stage:'done'},{plan:'-2'},{actual:'1e2'},{note:[]},{extra:2},kind==='study'?{plan:'0'}:{stage:'Wrapped'}]){
      assert.throws(()=>checkBoard(kind,{...save,rows:[{...row,...patch}]}))
    }
    assert.throws(()=>checkBoard(kind,{...save,rows:[...save.rows,row]}))
    assert.throws(()=>checkBoard(kind,{...save,version:2}))
  })
}
test('forecast replaces plans with actuals and keeps delivered purchases',()=>{
  const row={...deadline('gifts','2026-12-22'),name:'Pen',group:'A',plan:'0.10'}
  const data={...board('gifts'),rows:[{...row,actual:'0.20',stage:'Given'},row]}
  checkBoard('gifts',data)
  assert.equal(overview(data,row.due).summary,'0 overdue · Budget 0.20 · Paid 0.20 · Forecast 0.30 · 0.10 over')
})
test('submitted work and overruns never offset other homework',()=>{
  const row={...deadline('study','2026-12-22'),name:'Essay',group:'A',plan:'90',actual:'29'}
  const data={...board('study'),rows:[{...row,stage:'Submitted'},row,{...row,actual:'110',due:'2026-12-21'}]}
  checkBoard('study',data)
  const {summary,list}=overview(data,row.due)
  assert.equal(summary,'1 overdue · 1h 1m remaining · 2h 48m worked · 2 open')
  assert.deepEqual(list.map(x=>x.id),[2,1,0])
})

test('a new assignment starts with zero minutes worked and can be saved without extra input',()=>{
  const row={...deadline('study','2026-12-22'),name:'Essay',group:'English',plan:'45'}
  assert.equal(row.actual,'0')
  const save={...board('study'),rows:[row]}
  checkBoard('study',save)
  assert.match(overview(save,row.due).summary,/0h 45m remaining/)
  assert.equal(deadline('gifts',row.due).actual,'')
})

test('quote and event backups reject unknown fields at workspace and row levels',()=>{
  for (const kind of ['quote','event']) {
    const row={label:'Sample',units:'1',detail:kind==='quote'?'2':'Lead'}
    const data={...blank(kind),rows:[row]}
    assert.doesNotThrow(()=>build(kind,data))
    assert.throws(()=>build(kind,{...data,unexpected:'x'.repeat(260000)}))
    assert.throws(()=>build(kind,{...data,rows:[{...row,unexpected:'x'}]}))
    assert.throws(()=>build(kind,{...data,rows:[null]}))
  }
})
