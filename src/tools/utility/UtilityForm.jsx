import { useState } from 'react';
import { ClipboardCopy, RotateCcw } from 'lucide-react';

export default function UtilityForm({ tool }) {
  const defaults = Object.fromEntries(tool.fields.map(field => [field.id, field.initial]));
  const [values, setValues] = useState(defaults);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [copyStatus, setCopyStatus] = useState('');

  function change(id, value) {
    setValues(previous => ({ ...previous, [id]: value }));
    setResult(null);
    setError('');
    setCopyStatus('');
  }

  function calculate(event) {
    event.preventDefault();
    setCopyStatus('');
    try {
      setResult(tool.calculate(values));
      setError('');
    } catch (exception) {
      setResult(null);
      setError(exception instanceof Error ? exception.message : 'Could not calculate. Check the inputs.');
    }
  }

  async function copy() {
    const content = [...result.metrics.map(item => item.label + ': ' + item.value), result.output].filter(Boolean).join('\n');
    try {
      await navigator.clipboard.writeText(content);
      setCopyStatus('Copied.');
    } catch {
      setCopyStatus('Copy unavailable. Select and copy the result manually.');
    }
  }

  return (
    <div className="utility">
      <div className="utility-layout">
        <form className="utility-panel" onSubmit={calculate} noValidate>
          <h2>Enter your values</h2>
          <div className="utility-fields">
            {tool.fields.map(field => {
              const id = 'utility-' + field.id;
              return (
                <div className={'utility-field' + (field.type === 'textarea' || field.full ? ' utility-full' : '')} key={field.id}>
                  <label htmlFor={id}>{field.label}</label>
                  {field.type === 'textarea' ? (
                    <textarea id={id} rows={6} maxLength={field.maxLength} value={values[field.id]} onChange={event => change(field.id, event.target.value)} aria-describedby={field.help ? id + '-help' : undefined} />
                  ) : field.type === 'select' ? (
                    <select id={id} value={values[field.id]} onChange={event => change(field.id, event.target.value)}>
                      {field.choices.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                    </select>
                  ) : (
                    <input id={id} type={field.type || 'text'} inputMode={!field.type ? 'decimal' : undefined} maxLength={field.id === 'url' ? 8192 : 300} value={values[field.id]} onChange={event => change(field.id, event.target.value)} aria-describedby={field.help ? id + '-help' : undefined} />
                  )}
                  {field.help && <small id={id + '-help'}>{field.help}</small>}
                </div>
              );
            })}
          </div>
          <div className="actions utility-actions">
            <button type="submit" className="button accent">{['utm-builder','json-formatter'].includes(tool.slug) ? 'Generate' : 'Calculate'}</button>
            <button type="button" className="button secondary" onClick={() => {setValues(defaults);setResult(null);setError('');setCopyStatus('');}}><RotateCcw size={16}/> Reset example</button>
          </div>
          {error && <p role="alert" className="utility-error">{error}</p>}
        </form>

        <section className="utility-panel utility-result" aria-labelledby="utility-result-heading">
          <div className="utility-result-header">
            <h2 id="utility-result-heading">Results</h2>
            {result && <button type="button" className="text-link" onClick={copy}><ClipboardCopy size={17}/> Copy</button>}
          </div>
          {!result ? <p className="utility-placeholder">Enter your values and select the action to see your results.</p> : (
            <>
              <div className="utility-metrics" aria-live="polite">
                {result.metrics.map(item => <div key={item.label}><small>{item.label}</small><strong>{item.value}</strong></div>)}
              </div>
              {result.output !== undefined && <textarea className="utility-output" aria-label="Generated result" readOnly rows={tool.slug === 'json-formatter' ? 12 : 5} value={result.output}/>}
              {result.colors && <div className="utility-color-preview" style={{ color: result.colors.foreground, backgroundColor: result.colors.background }}><strong>Readable headings</strong><p>Preview your normal text against this background.</p></div>}
              {result.note && <p className="utility-note">{result.note}</p>}
              <p role="status">{copyStatus}</p>
            </>
          )}
        </section>
      </div>
      <section className="utility-explainer">
        <h2>How it works</h2>
        <p>{tool.method}</p>
        {tool.source && <p><a href={tool.source[1]} target="_blank" rel="noreferrer">{tool.source[0]}</a></p>}
        <a className="text-link" href={'/blog/' + tool.guide}>Read the step-by-step guide</a>
      </section>
    </div>
  );
}
