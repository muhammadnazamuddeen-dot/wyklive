export const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  clean = (s) => s.replace(/[^a-z]/gi, '').toUpperCase(),
  val = (c) => A.indexOf(c),
  names = [
    'Caesar',
    'ROT-13',
    'Shift',
    'Rail fence',
    'Columnar',
    'Vigenère',
    'XOR',
    'Vernam',
    'Book',
    'Running key',
  ];
export function run(j, input, { k, d, source }, back = false) {
  if (back && ![6, 7, 8].includes(j) && /[^a-z\s]/i.test(input))
    throw Error(
      'Use only A–Z and spaces for this ciphertext. Check for extra digits or punctuation.',
    );
  if (back && j === 8 && !/^\d+(?:\s+\d+)*$/.test(input.trim()))
    throw Error('Use whole-number book positions separated by spaces.');
  let binary = j === 6 || j === 7 || j === 8,
    t = back && binary ? input.trim().split(/\s+/) : [...clean(input)],
    n = t.length;
  if (!n || n > 100)
    throw Error('Enter between 1 and 100 letters or code groups.');
  let idx = t.map((_, i) => i),
    order = idx.slice(),
    grid = '',
    rows = [],
    out = [],
    rule = '',
    key = '',
    heads = [],
    fmt = (x) =>
      j === 6
        ? x.toString(16).toUpperCase().padStart(2, '0')
        : x.toString(2).padStart(5, '0'),
    sep = binary ? ' ' : '';
  if (j === 3 || j === 4) {
    let rail = j === 3,
      w = rail ? Math.max(1, d) : k.length,
      groups = Array.from({ length: w }, () => []),
      cols = Array.from(groups, (_, i) => i);
    idx.forEach((i) =>
      groups[
        rail
          ? w === 1
            ? 0
            : w - 1 - Math.abs((i % (2 * w - 2)) - w + 1)
          : i % w
      ].push(i),
    );
    if (!rail) cols.sort((a, b) => val(k[a]) - val(k[b]) || a - b);
    order = cols.flatMap((i) => groups[i]);
    key = rail ? d : k;
    rule = rail
      ? d < 2
        ? 'A zigzag needs at least two rails. The name stays unchanged.'
        : 'Write diagonally down and up across ' +
          d +
          ' rails. Read the rows from top to bottom. To reverse, fill the rows and follow the zigzag.'
      : 'Write across rows under ' +
        k +
        '. Read columns in order ' +
        cols.map((x) => x + 1).join(', ') +
        '. Break ties left to right. To reverse, fill those columns without padding and read across.';
    order.forEach((x, i) => (out[back ? x : i] = t[back ? i : x]));
    let plain = back ? out : t;
    grid = {
      columns: rail ? n : w,
      header: rail ? [] : [...k],
      plain,
      indices: rail
        ? groups.flatMap((g) => idx.map((i) => (g.includes(i) ? i : -1)))
        : idx,
    };
    heads = ['Step', 'Read position', 'Letter', 'Write position'];
    rows = order.map((x, i) => [
      i + 1,
      (back ? i : x) + 1,
      plain[x],
      (back ? x : i) + 1,
    ]);
  } else if (j === 8) {
    key = k;
    rule =
      'Count letters in the keyed passage from 1. Encode with the first matching position. Decode by looking up each number.';
    heads = ['Step', 'Input', 'Passage position', 'Output'];
    t.forEach((x, i) => {
      let a = back ? Number(x) : source.indexOf(x) + 1;
      if (!Number.isInteger(a) || a < 1 || a > source.length)
        throw Error(
          back
            ? 'Use passage positions from 1 to ' + source.length + '.'
            : 'Add the letter ' + x + ' to your reference passage.',
        );
      out.push(back ? source[a - 1] : a);
      rows.push([i + 1, x, a, out[i]]);
    });
    grid = { source };
  } else if (binary) {
    key = k;
    rule =
      'Repeat ' +
      k +
      '. ' +
      (j === 6
        ? 'Use two-digit hexadecimal ASCII bytes.'
        : 'Use five-bit codes with A = 00000 through Z = 11001. This repeated key is not a one-time pad.') +
      ' XOR gives 1 when the bits differ. Applying the same key twice restores the input.';
    heads = ['Step', 'Input', 'Key', 'XOR calculation', 'Output'];
    t.forEach((x, i) => {
      let y = k[i % k.length],
        code = (s) => (j === 6 ? s.charCodeAt(0) : val(s));
      if (back && !(j === 6 ? /^[a-f\d]{2}$/i : /^[01]{5}$/).test(x))
        throw Error(
          j === 6
            ? 'Separate two-digit hex bytes with spaces.'
            : 'Separate five-bit binary groups with spaces.',
        );
      let a = back ? parseInt(x, j === 6 ? 16 : 2) : code(x),
        b = code(y),
        z = a ^ b,
        o = back ? (j === 6 ? String.fromCharCode(z) : A[z]) : fmt(z);
      if (back && (!o || !A.includes(o)))
        throw Error(
          'This code and key do not decode to English capital letters.',
        );
      out.push(o);
      rows.push([i + 1, x, y, fmt(a) + ' ⊕ ' + fmt(b) + ' = ' + fmt(z), o]);
    });
  } else {
    key = j === 1 ? 13 : j < 3 ? d : k;
    let stream =
      j < 3
        ? A[key].repeat(n)
        : j === 5
          ? k.repeat(Math.ceil(n / k.length))
          : source;
    if (stream.length < n)
      throw Error('Extend the running key passage to cover the message.');
    rule =
      (j === 1
        ? 'ROT-13 always uses 13.'
        : j < 3
          ? 'Caesar and Shift both use the last digit, ' + d + '.'
          : j === 5
            ? 'Repeat the text key to form ' + stream.slice(0, n) + '.'
            : 'Continue the text key with passage letters to form ' +
              stream.slice(0, n) +
              '.') +
      ' Use A = 0 to Z = 25. Add to encrypt and subtract to decrypt, wrapping modulo 26.';
    heads = ['Step', 'Input', 'Key', 'Calculation', 'Output'];
    t.forEach((x, i) => {
      let a = val(x),
        b = val(stream[i]),
        z = (a + (back ? -b : b) + 26) % 26;
      out.push(A[z]);
      rows.push([
        i + 1,
        x,
        stream[i] + ' (' + b + ')',
        '(' + a + (back ? ' − ' : ' + ') + b + ') mod 26 = ' + z,
        A[z],
      ]);
    });
  }
  return {
    key,
    rule,
    grid,
    heads,
    rows,
    order,
    value: out.join(back ? '' : sep),
  };
}
