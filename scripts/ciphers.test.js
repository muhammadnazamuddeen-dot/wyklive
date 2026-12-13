import test from 'node:test';
import assert from 'node:assert/strict';
import { run, A, names } from '../src/tools/cipherlab/ciphers.js';
import { lessons } from '../src/tools/cipherlab/lessons.js';
function check(i, plain, key, cipher) {
  assert.equal(run(i, plain, key).value, cipher);
  assert.equal(run(i, cipher, key, true).value, plain);
}
lessons.forEach((l, i) =>
  test(l.title, () => {
    const k = l.key || 'DOG';
    check(
      i,
      l.message,
      {
        k,
        d: Number(l.roll || 3),
        source: k + (l.book || A).replaceAll(' ', ''),
      },
      l.cipher,
    );
  }),
);
test('Standard rail fence and ragged duplicate columns', () => {
  check(3, 'WEAREDISCOVEREDFLEEATONCE', { d: 3 }, 'WECRLTEERDSOEEFEAOCAIVDEN');
  check(4, 'ABCDEFGH', { k: 'LEE' }, 'BEHCFADG');
  check(
    4,
    'WEAREDISCOVEREDFLEEATONCE',
    { k: 'ZEBRAS' },
    'EVLNACDTESEAROFODEECWIREE',
  );
});
test('Reject malformed ciphertext and short sources', () => {
  const keys = { k: 'ABC', d: 3, source: 'ABC' };
  for (const [i, t] of [
    [0, 'ABC!'],
    [8, '1e0'],
    [8, '0'],
    [8, '4'],
    [6, 'ZZ'],
    [7, '0110'],
    [7, '11111'],
  ])
    assert.throws(() => run(i, t, keys, true));
  assert.throws(() => run(9, 'ABCD', keys));
  assert.throws(() => run(8, 'D', keys));
});
test('All roll digits and message lengths', () => {
  for (let d = 0; d <= 9; d++)
    for (const n of [1, 2, 5, 26, 99, 100])
      names.forEach((_, i) => {
        const k = 'LEE',
          source = k + A.repeat(4),
          plain = A.repeat(4).slice(0, n);
        const cipher = run(i, plain, { k, d, source }).value;
        assert.equal(run(i, cipher, { k, d, source }, true).value, plain);
      });
});
