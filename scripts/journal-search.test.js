import test from 'node:test';
import assert from 'node:assert/strict';
import {filterJournal} from '../src/data/journalSearch.js';
const posts = [
  { title: 'Google Sheets: Freeze rows', excerpt: 'Keep headers visible', category: 'Technology' },
  { title: 'Plan a road trip', excerpt: 'Check departure times', category: 'Travel' },
  { title: 'Study for an exam', excerpt: 'Use a time plan', category: 'Study' },
];
test('journal initial state retains every crawlable article', () => {
  assert.deepEqual(filterJournal(posts, 'All', ''), posts);
  assert.deepEqual(filterJournal(posts, 'All', '  '), posts);
});
test('journal combines case-insensitive keywords, punctuation and category', () => {
  assert.deepEqual(filterJournal(posts, 'All', 'HEADERS google'), [posts[0]]);
  assert.deepEqual(filterJournal(posts, 'Technology', 'sheets: freeze'), [posts[0]]);
  assert.deepEqual(filterJournal(posts, 'Travel', 'plan'), [posts[1]]);
  assert.deepEqual(filterJournal(posts, 'Study', 'road trip'), []);
  assert.deepEqual(filterJournal(posts, 'All', 'nonexistent'), []);
});
