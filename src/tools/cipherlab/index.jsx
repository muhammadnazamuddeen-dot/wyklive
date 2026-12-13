import { guide, lessons } from './lessons';
import { useState, useEffect, useRef } from 'react';
import { clean, names, run } from './ciphers';

const example = {
  name: 'Aisha Khan',
  roll: '23',
  key: '',
  book: 'The quick brown fox jumps over the lazy dog. Pack my box with five dozen liquor jugs. A quiet morning brings fresh ideas to every curious student who opens a book.',
};
function solve(fields) {
  const p = clean(fields.name),
    k = clean(fields.key.trim() || fields.name.trim().split(/\s+/).pop()),
    digit = fields.roll.trim().slice(-1);
  if (!p || !k || !/[0-9]/.test(digit)) return null;
  const keys = { k, d: Number(digit), source: k + clean(fields.book) };
  const results = names.map((name, i) => {
    try {
      const enc = run(i, p, keys),
        dec = run(i, enc.value, keys, true);
      if (dec.value !== p) throw Error('Check the input and key.');
      return { enc, dec };
    } catch (e) {
      return { error: e.message };
    }
  });
  return { p, keys, results, fields };
}
function Table({ result, step }) {
  return (
    <div className="cl-scroll">
      <table>
        <thead>
          <tr>
            {result.heads.map((h) => (
              <th key={h}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {result.rows.map((row, i) => (
            <tr key={i} className={step === i ? 'is-current' : ''}>
              {row.map((x, j) => (
                <td key={j}>{x}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
function Diagram({ result, step }) {
  const g = result.grid;
  if (!g) return null;
  if (g.source)
    return (
      <p>
        <b>Keyed passage </b>
        <code>{g.source}</code>
      </p>
    );
  return (
    <div className="cl-scroll">
      <div
        className="cl-grid"
        style={{
          '--cols': g.columns,
          gridTemplateColumns: 'repeat(' + g.columns + ', 2em)',
        }}
      >
        {g.header.map((x, i) => (
          <b key={i}>{x}</b>
        ))}
        {g.indices.map((x, i) => (
          <span
            key={i}
            className={result.order[step] === x ? 'is-current' : ''}
          >
            {g.plain[x] || '·'}
          </span>
        ))}
      </div>
    </div>
  );
}
function Steps({ result: r, back }) {
  const [step, set] = useState(0),
    [playing, play] = useState(false),
    [copy, label] = useState('Copy');
  const strip = useRef(null),
    last = r.rows.length - 1,
    row = r.rows[step];
  useEffect(() => {
    const el = strip.current,
      child = el.children[step];
    el.scrollLeft =
      child.offsetLeft - el.clientWidth / 2 + child.offsetWidth / 2;
    if (!playing) return;
    const timer = setTimeout(() => {
      set(step + 1);
      if (step + 1 >= last) play(false);
    }, 950);
    return () => clearTimeout(timer);
  }, [playing, step, last]);
  function move(i) {
    play(false);
    set(i);
  }
  return (
    <>
      <div className="cl-output">
        <div>
          <small>{back ? 'Recovered plaintext' : 'Ciphertext'}</small>
          <code>{r.value}</code>
        </div>
        <button
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(r.value);
              label('Copied ✓');
            } catch {
              label('Select text to copy');
            }
          }}
        >
          {copy}
        </button>
      </div>
      <h3>1. Prepare the key · {r.key}</h3>
      <p>{r.rule}</p>
      <h3>2. {back ? 'Decrypt' : 'Encrypt'} step by step</h3>
      <Diagram result={r} step={step} />
      <div className="cl-strip" ref={strip}>
        {r.rows.map((a, i) => (
          <button key={i} aria-pressed={step === i} onClick={() => move(i)}>
            {r.grid?.columns ? a[2] : a[1]}
            <br />
            {r.grid?.columns ? '→' : ''}
            {a.at(-1)}
          </button>
        ))}
      </div>
      <div className="cl-bar">
        <button
          disabled={!last}
          onClick={() => {
            if (step === last) set(0);
            play(!playing);
          }}
        >
          {playing ? 'Pause' : '▶ Play'}
        </button>
        <button
          aria-label="Previous step"
          disabled={!step}
          onClick={() => move(step - 1)}
        >
          ‹
        </button>
        <input
          type="range"
          aria-label="Step"
          min="0"
          max={last}
          value={step}
          onChange={(e) => move(+e.target.value)}
        />
        <button
          aria-label="Next step"
          disabled={step === last}
          onClick={() => move(step + 1)}
        >
          ›
        </button>
        <b>
          {step + 1} / {last + 1}
        </b>
      </div>
      <p className="cl-note">
        {r.grid?.columns
          ? 'Move ' +
            row[2] +
            ' from position ' +
            row[1] +
            ' to ' +
            row[3] +
            '.'
          : r.grid?.source
            ? 'Passage position ' +
              row[2] +
              ' holds ' +
              r.grid.source[row[2] - 1] +
              '.'
            : row[1] + ' with key ' + row[2] + ' · ' + row[3] + ' → ' + row[4]}
      </p>
      <h3>3. Check the calculation</h3>
      <Table result={r} step={step} />
    </>
  );
}
function Method({ data, i }) {
  const x = data.results[i],
    [back, toggle] = useState(false),
    [text, edit] = useState(x.enc?.value || ''),
    [decoded, update] = useState(x.dec);
  function decode(e) {
    e.preventDefault();
    try {
      update(run(i, text, data.keys, true));
    } catch (err) {
      update({ error: err.message });
    }
  }
  const r = back ? decoded : x.enc;
  return (
    <>
      <div className="cl-bar">
        <h2>{names[i]}</h2>
        <button aria-pressed={!back} onClick={() => toggle(false)}>
          Encrypt
        </button>
        <button aria-pressed={back} onClick={() => toggle(true)}>
          Decrypt
        </button>
      </div>
      <div className="cl-theory">
        <b>How it works</b>
        <p>{lessons[i].text}</p>
        <details>
          <summary>
            Worked example · {lessons[i].message} → {lessons[i].cipher}
          </summary>
          <p>{lessons[i].forward}</p>
          <p>{lessons[i].reverse}</p>
          <a href={guide + '#' + lessons[i].id}>Read the guide ↗</a>
        </details>
      </div>
      {back && (
        <form onSubmit={decode}>
          <label>
            Ciphertext
            <textarea
              required
              maxLength={1000}
              value={text}
              onChange={(e) => {
                edit(e.target.value);
                update(null);
              }}
            />
          </label>
          <button>Decode</button>
        </form>
      )}
      {back && r?.value && (
        <p role="status">
          {r.value === data.p
            ? 'Matches the normalized plaintext.'
            : 'Different from the current plaintext. Check your key if you expected a match.'}
        </p>
      )}
      {r?.value ? (
        <Steps key={String(back) + r.value} result={r} back={back} />
      ) : (
        <p role="alert">{back ? r?.error : x.error}</p>
      )}
    </>
  );
}
function Paper({ data }) {
  return (
    <div className="cl-paper">
      <h2>Wyklive · CipherLab</h2>
      <p>
        {data.fields.name} · Roll number {data.fields.roll}
      </p>
      <p>
        Plaintext {data.p} · Keys {data.keys.d} and {data.keys.k}
      </p>
      {names.map((n, i) => (
        <p key={n}>
          {n} · {data.results[i].enc?.value || data.results[i].error}
        </p>
      ))}
      {data.results.map((x, i) => (
        <section key={i}>
          <h2>{names[i]}</h2>
          <p>{lessons[i].text}</p>
          {x.error || (
            <>
              <p>{x.enc.rule}</p>
              <Diagram result={x.enc} />
              {[x.enc, x.dec].map((r, j) => (
                <div key={j}>
                  <h3>
                    {j ? 'Decryption' : 'Encryption'} · {r.value}
                  </h3>
                  <Table result={r} />
                </div>
              ))}
            </>
          )}
        </section>
      ))}
    </div>
  );
}
export default function CipherLab() {
  const [fields, change] = useState(example),
    [data, save] = useState(() => solve(example)),
    [i, select] = useState(0),
    [error, warn] = useState('');
  function loadLesson(index) {
    const l = lessons[index];
    const values = {
      name: l.message,
      key: l.key || 'DOG',
      roll: l.roll || '3',
      book: l.book || example.book,
    };
    change(values);
    save(solve(values));
    select(index);
    warn('');
  }
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get('lesson');
    const index = lessons.findIndex((l) => l.id === id);
    if (index >= 0) loadLesson(index);
  }, []);
  const preview = clean(fields.name);
  const textKey = clean(
    fields.key.trim() || fields.name.trim().split(/\s+/).pop(),
  );
  const digit = fields.roll.trim().slice(-1);
  function input(key) {
    return {
      value: fields[key],
      onChange: (e) => {
        change({ ...fields, [key]: e.target.value });
        warn('');
        save(null);
      },
    };
  }
  function submit(e) {
    e.preventDefault();
    const answers = solve(fields);
    if (!answers)
      return warn(
        'Use English letters for your name and key. End your roll number with a digit.',
      );
    save(answers);
    select(10);
  }
  return (
    <div className="cl">
      <div className="cl-screen">
        <form onSubmit={submit} className="cl-form">
          <div className="cl-fields">
            <label>
              Complete name or message
              <input {...input('name')} required maxLength={100} />
            </label>
            <label>
              Roll number
              <input {...input('roll')} required maxLength={40} />
            </label>
            <label>
              Last name key
              <input
                {...input('key')}
                placeholder={
                  clean(fields.name.trim().split(/\s+/).pop()) || 'Automatic'
                }
                maxLength={40}
              />
            </label>
            <button className="button accent">Solve all 10 →</button>
          </div>
          <p className="cl-preview">
            Plaintext <b>{preview || '—'}</b> · Number{' '}
            <b>{/\d/.test(digit) ? digit : '—'}</b> · Text key{' '}
            <b>{textKey || '—'}</b>
          </p>
          {/[^a-z\s]/i.test(fields.name + fields.key) && (
            <p role="status">
              Only A–Z letters count. Check the preview for omitted characters.
            </p>
          )}
          {digit === '0' && <p>Zero leaves Caesar and Shift unchanged.</p>}
          {digit && Number(digit) < 2 && (
            <p>
              Rail fence needs at least two rails. This result stays unchanged.
            </p>
          )}
          <details>
            <summary>Reference passage and key rules</summary>Only A–Z letters
            are used. The last digit and last word supply the keys. Book and
            Running key start with the surname followed by this passage.
            <textarea
              aria-label="Reference passage"
              {...input('book')}
              maxLength={5000}
            />
          </details>
          {error && <p role="alert">{error}</p>}
        </form>
        <div className="cl-bar">
          <button
            onClick={() => {
              change(example);
              save(solve(example));
              select(0);
              warn('');
            }}
          >
            Load example
          </button>
          <a href={guide}>Guide to all 10 ciphers ↗</a>
          <a href="/assets/cipherlab.html" download="CipherLab.html">
            ↓ Classic offline copy
          </a>
          <button disabled={!data} onClick={() => window.print()}>
            Print all / PDF
          </button>
        </div>
        {data ? (
          <div className="cl-layout">
            <nav aria-label="Cipher methods">
              <button aria-pressed={i === 10} onClick={() => select(10)}>
                All results
              </button>
              {names.map((n, j) => (
                <button
                  aria-pressed={i === j}
                  key={n}
                  onClick={() => select(j)}
                >
                  <small>{String(j + 1).padStart(2, '0')}</small> {n}
                </button>
              ))}
            </nav>
            <select
              aria-label="Cipher method"
              value={i}
              onChange={(e) => select(+e.target.value)}
            >
              {[...names, 'All results'].map((n, j) => (
                <option key={n} value={j}>
                  {n}
                </option>
              ))}
            </select>
            <div className="cl-work">
              {i < 10 && (
                <button className="cl-try" onClick={() => loadLesson(i)}>
                  Load {names[i]} exercise
                </button>
              )}
              {i === 10 ? (
                <>
                  <h2>All results</h2>
                  <p>
                    {data.p} · {data.results.filter((x) => x.dec).length}/10
                    verified
                  </p>
                  <div className="cl-scroll">
                    <table>
                      <thead>
                        <tr>
                          <th>Method</th>
                          <th>Key</th>
                          <th>Ciphertext</th>
                          <th>Recovered</th>
                        </tr>
                      </thead>
                      <tbody>
                        {data.results.map((x, j) => (
                          <tr key={j}>
                            <td>
                              <button onClick={() => select(j)}>
                                {names[j]} ↗
                              </button>
                            </td>
                            <td>{x.enc?.key}</td>
                            <td>{x.enc?.value || x.error}</td>
                            <td>{x.dec?.value}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </>
              ) : (
                <Method
                  key={JSON.stringify([i, data.fields])}
                  data={data}
                  i={i}
                />
              )}
            </div>
          </div>
        ) : (
          <p>Choose Solve all 10 to update the workbook.</p>
        )}
        <p>
          For learning only. Use modern encryption for sensitive information.
        </p>
      </div>
      {data && <Paper data={data} />}
    </div>
  );
}
