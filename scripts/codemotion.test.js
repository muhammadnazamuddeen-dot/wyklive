import test from 'node:test';
import assert from 'node:assert/strict';
import { lessons } from '../src/tools/codemotion/lessons.js';
import { notes, examples } from '../src/tools/codemotion/reference.js';
const lesson = id => lessons.find(item => item.id === id);
test('all 49 native labs generate valid default frames with unique node IDs, valid links and deep dives', () => {
  assert.equal(lessons.length, 49);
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
