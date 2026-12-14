import test from 'node:test';
import assert from 'node:assert/strict';
import { lessons } from '../src/tools/codemotion/lessons.js';
import { notes, examples } from '../src/tools/codemotion/reference.js';
const lesson = id => lessons.find(item => item.id === id);
test('all 63 native labs generate valid default frames with unique node IDs, valid links and deep dives', () => {
  assert.equal(lessons.length, 63);
  for (const item of lessons) {
    assert.ok(notes[item.id], item.id);
    const frames = item.generate(item.initial);
    assert.ok(frames.length, item.id);
    for (const frame of frames) {
      assert.ok(frame.line < item.code.length, item.id);
      assert.equal(new Set(frame.nodes.map(node => node.id)).size, frame.nodes.length, item.id);
      for (const node of frame.nodes) {
        assert.ok(Number.isFinite(node.x) && Number.isFinite(node.y) && Number.isFinite(node.height), item.id);
      }
      for (const [from, to] of frame.edges) {
        assert.ok(frame.nodes.some(node => node.id === from), item.id);
        assert.ok(frame.nodes.some(node => node.id === to), item.id);
      }
    }
  }
  assert.equal(Object.keys(examples).length, 23);
});
test('five sorting algorithms yield numeric ordering for signed, duplicate and boundary inputs', () => {
  let seed = 982451653;
  const next = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0);
  for (const id of ['bubble', 'selection', 'insertion', 'merge', 'quick']) {
    for (let i = 0; i < 60; i++) {
      const input = Array.from({ length: 2 + next() % 9 }, () => next() % 41 - 20);
      const actual = lesson(id).generate(input.join(',')).at(-1).nodes.map(node => +node.label);
      assert.deepEqual(actual, [...input].sort((a,b) => a-b), id);
    }
  }
});
test('search, routes, expressions, recursion, and OOP validate known final states', () => {
  assert.match(lesson('binary').generate('1,3,5;2').at(-1).title, /Not found/);
  assert.deepEqual(lesson('dijkstra').generate('A').at(-1).watch.map(x => x[1]), [0, 4, 2, 9, 11, 13]);
  assert.equal(lesson('word-ladder').generate('cold; warm').at(-1).watch[0][1], 4);
  assert.equal(lesson('postfix').generate('(A+B)*C').at(-1).watch[2][1], 'A B + C *');
  for (let n = 1; n <= 5; n++) assert.equal(lesson('hanoi').generate(String(n)).at(-1).watch[0][1], 2 ** n - 1);
  assert.equal(lesson('sliding').generate('-9,-3,-4,-2;2').at(-1).watch[3][1], -6);
  assert.equal(lesson('encapsulation').generate('100,25,-10').at(-1).watch[0][1], 125);
  assert.throws(() => lesson('postfix').generate('A+()'));
  assert.throws(() => lesson('array').generate('a,b'));
});

import { operationRegistry, createWorkingState, executeOperation } from '../src/tools/codemotion/operations.js';
const runOp=(id,state,op,args={})=>executeOperation(id,state,op,args);
test('all lessons provide executable operations with valid animation frames',()=>{
 assert.equal(Object.keys(operationRegistry).length,lessons.length);
 let total=0,expectedErrors=0;
 for(const l of lessons){
   const def=operationRegistry[l.id];
   const state=createWorkingState(l.id,l.initial);
   for(const [key,action] of Object.entries(def.ops)){
     let snapshot=structuredClone(state);
     let r;
     try {r=runOp(l.id,state,key,Object.fromEntries(action.fields.map(f=>[f.id,f.initial])));}
     catch(error){
       assert.ok(['async:resolve','async:resume','memory:return','memory:free'].includes(l.id+':'+key),l.id+':'+key+' '+error.message);
       assert.deepEqual(state,snapshot);
       expectedErrors++;continue;
     }
     total++;assert.deepEqual(state,snapshot,'operations cannot mutate input state');
     assert.ok(r.frames.length>=2,l.id+':'+key);
     for(const f of r.frames){let ids=new Set(f.nodes.map(n=>n.id));assert.equal(ids.size,f.nodes.length);assert.ok(f.line<r.code.length);for(let [a,b] of f.edges){assert.ok(ids.has(a)&&ids.has(b),l.id+':'+key);}}
   }
 }
 assert.ok(total>=239);assert.equal(expectedErrors,4);
});
test('stack LIFO, queue FIFO, deque endpoints and underflow',()=>{
 let s=createWorkingState('stack','10,20');s=runOp('stack',s,'push',{value:'30'}).state;assert.deepEqual(s,[10,20,30]);
 assert.match(runOp('stack',s,'peek').result,/30/);s=runOp('stack',s,'pop').state;assert.deepEqual(s,[10,20]);assert.throws(()=>runOp('stack',[],'pop'),/empty/);
 let q=createWorkingState('queue','10,20');q=runOp('queue',q,'enqueue',{value:'30'}).state;q=runOp('queue',q,'dequeue').state;assert.deepEqual(q,[20,30]);
 let d=createWorkingState('deque','1,2');d=runOp('deque',d,'pushFront',{value:'0'}).state;d=runOp('deque',d,'pushRear',{value:'3'}).state;d=runOp('deque',d,'popRear').state;assert.deepEqual(d,[0,1,2]);
});
test('arrays and linked lists handle insertion, deletion, update and reversal',()=>{
 for(const id of ['array','linked','doubly','circular-list']){
   let s=createWorkingState(id,'1,2,3');s=runOp(id,s,'insertAt',{index:'1',value:'7'}).state;assert.deepEqual(s,[1,7,2,3]);
   s=runOp(id,s,'deleteAt',{index:'2'}).state;s=runOp(id,s,'update',{index:'1',value:'9'}).state;s=runOp(id,s,'reverse').state;assert.deepEqual(s,[3,9,1]);assert.throws(()=>runOp(id,s,'deleteAt',{index:'8'}));
 }
});
test('circular buffer wraps correctly and refuses overflow',()=>{
 let s=createWorkingState('circular','1,2,3,4,5');assert.equal(s.rear,0);assert.throws(()=>runOp('circular',s,'enqueue',{value:'6'}),/full/);
 s=runOp('circular',s,'dequeue').state;assert.equal(s.front,1);s=runOp('circular',s,'enqueue',{value:'6'}).state;assert.deepEqual(s.slots,[6,2,3,4,5]);assert.equal(s.rear,1);assert.equal(s.size,5);
});
test('BST deletion maintains ordering and heap extractions yield ordered minima',()=>{
 let s=createWorkingState('bst','8,4,12,2,6,10,14');s=runOp('bst',s,'delete',{value:'8'}).state;assert.equal(s.root.v,10);
 assert.equal(runOp('bst',s,'in').result,'2, 4, 6, 10, 12, 14');
 let h=createWorkingState('heap','9,4,7,1,6,2,8');h=runOp('heap',h,'insert',{value:'-5'}).state;let observed=[];
 while(h.length){observed.push(h[0]);h=runOp('heap',h,'extract').state;for(let j=1;j<h.length;j++)assert.ok(h[Math.floor((j-1)/2)]<=h[j]);}
 assert.deepEqual(observed,[-5,1,2,4,6,7,8,9]);
});
test('hash collision and exact key deletion; stable priority; matrix transpose',()=>{
 let h=createWorkingState('hash','12,7,-3');assert.deepEqual(h[2],[12,7,-3]);h=runOp('hash',h,'delete',{value:'7'}).state;assert.deepEqual(h[2],[12,-3]);
 let p=createWorkingState('priority','');p=runOp('priority',p,'enqueue',{value:'40',priority:'1'}).state;p=runOp('priority',p,'enqueue',{value:'20',priority:'1'}).state;assert.match(runOp('priority',p,'peek').result,/40/);p=runOp('priority',p,'dequeue').state;assert.equal(p.items[0].value,20);
 let m=createWorkingState('matrix','1,2,3;4,5,6');assert.deepEqual(runOp('matrix',m,'transpose').state,[[1,4],[2,5],[3,6]]);
});
test('trie deletion retains shared prefix; directed graph traversal avoids cycles; union-find connectivity',()=>{
 let t=createWorkingState('trie','cat,car,dog');t=runOp('trie',t,'delete',{word:'cat'}).state;assert.equal(runOp('trie',t,'prefix',{word:'ca'}).result,'car');
 let g=createWorkingState('graph','A-B,B-C,C-A,C-D');assert.equal(runOp('graph',g,'bfs',{node:'A'}).result,'A, B, C, D.');
 let d=createWorkingState('dsu','1,2,3,4');d=runOp('dsu',d,'union',{a:'1',b:'2'}).state;d=runOp('dsu',d,'union',{a:'2',b:'3'}).state;assert.equal(runOp('dsu',d,'connected',{a:'1',b:'3'}).result,'Connected.');assert.equal(runOp('dsu',d,'connected',{a:'1',b:'4'}).result,'Not connected.');
});
test('set/map invariants, encapsulation and simulated async and memory',()=>{
 let s=createWorkingState('set','1,1,2');s=runOp('set',s,'union',{other:'2,3'}).state;assert.deepEqual(s,[1,2,3]);
 let m=createWorkingState('map','a:1,b:2');m=runOp('map',m,'put',{key:'a',value:'3'}).state;assert.deepEqual(m,[['a',3],['b',2]]);
 let a=createWorkingState('encapsulation','100,25,-10');a=runOp('encapsulation',a,'withdraw',{amount:'120'}).state;assert.equal(a.balance,100);a=runOp('encapsulation',a,'deposit',{amount:'25'}).state;assert.equal(a.balance,125);
 let q=createWorkingState('async','');q=runOp('async',q,'schedule',{task:'fetch'}).state;q=runOp('async',q,'resolve').state;q=runOp('async',q,'resume').state;assert.deepEqual(q.completed,['fetch']);
 let mem=createWorkingState('memory','');mem=runOp('memory',mem,'alloc',{value:'42'}).state;mem=runOp('memory',mem,'call',{name:'foo'}).state;mem=runOp('memory',mem,'return').state;assert.equal(mem.heap.length,1);mem=runOp('memory',mem,'free',{id:'1'}).state;assert.equal(mem.heap.length,0);
});
test('new algorithms return correct signed results and detect cycles',()=>{
 assert.deepEqual(lesson('heap-sort').generate('9,-1,4,4,0').at(-1).nodes.map(n=>+n.label),[-1,0,4,4,9]);
 assert.equal(lesson('counting-sort').generate('4,-1,2,2').at(-1).watch[1][1],'-1, 2, 2, 4');
 assert.match(lesson('prefix-sum').generate('2,4,-1,5,3;1;3').at(-1).desc,/8\./);
 assert.equal(lesson('topological').generate('A-B,B-A').at(-1).title,'Cycle detected');
 assert.match(lesson('kruskal').generate('').at(-1).desc,/Total weight 13/);
 assert.match(lesson('gcd').generate('84,30').at(-1).desc,/6/);
});
