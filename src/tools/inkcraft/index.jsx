import { useEffect, useRef, useState } from 'react';
import './inkcraft.css';

const example = `# Study plan
Read chapter 3 before class.

- Review my notes
- Practice five questions`;

function HandwritingGuide() {
  const [message, setMessage] = useState('');
  const sample = useRef(null);

  async function copyExample() {
    try {
      await navigator.clipboard.writeText(example);
      setMessage('Copied. Paste it into Body text.');
    } catch {
      const range = document.createRange();
      range.selectNodeContents(sample.current);
      const selection = window.getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
      setMessage('Copy the selected example and paste it into Body text.');
    }
  }

  return (
    <details className="ink-guide" onToggle={() => setMessage('')}>
      <summary>
        <strong>How to use Inkcraft</strong>
        <span>Paste your notes, choose a pen and download one PDF.</span>
      </summary>
      <div className="ink-guide-content">
        <ol>
          <li><strong>Add your notes.</strong> Replace the sample in <b>Body text</b>. Change <b>Page heading</b> to your title, or leave it blank.</li>
          <li><strong>Format your text.</strong> Start a line with <code>#</code> and a space for a heading, or <code>-</code> and a space for a bullet. Leave a blank line between paragraphs.</li>
          <li><strong>Choose a look.</strong> Under <b>Customize ink</b>, try a ballpoint for the body and a chisel marker for headings. Pick your paper and letter size. The preview updates as you type.</li>
          <li><strong>Check and save.</strong> Use the arrows beside the page count to review long notes. Choose <b>Download all pages as PDF</b> for one file or <b>Download page PNG</b> for the current page.</li>
        </ol>
        <div className="ink-example">
          <h3>Try this in Body text</h3>
          <pre ref={sample}>{example}</pre>
          <button type="button" onClick={copyExample}>Copy example</button>
          <p role="status">{message}</p>
        </div>
      </div>
      <p className="ink-guide-tip"><strong>PDF finish</strong> defaults to <b>Color scan</b> for brighter paper. Choose <b>Grayscale scan</b> for gray tones or <b>Original paper</b> to keep the texture and shadows. Turn on <b>Preview PDF finish</b> to check the result before downloading.</p>
    </details>
  );
}

export default function Inkcraft() {
  const container = useRef(null);
  const [status, setStatus] = useState('loading');
  useEffect(() => {
    let active = true;
    let dispose;
    Promise.all([
      import('./renderer.js'),
      document.fonts.load('400 28px InkcraftNotes'),
      document.fonts.load('700 28px InkcraftNotes'),
    ]).then(([{ mount }]) => {
      if (!active) return;
      dispose = mount(container.current);
      setStatus('ready');
    }).catch(() => { if (active) setStatus('failed'); });
    return () => { active = false; dispose?.(); };
  }, []);
  return (
    <div ref={container} className="inkcraft">
      <p className="ink-guide-tip">Use Inkcraft for your own notes, stationery and creative layouts. It simulates handwriting and scanned paper digitally. Do not use exported pages to impersonate someone, falsify documents or submit work in violation of academic rules.</p>
      <HandwritingGuide />
      <div className="ink-toolbar">
        <p role="status">{status === 'failed' ? 'Could not load the handwriting engine. Reload this page to try again.' : status === 'loading' ? 'Loading pen strokes…' : 'Your text stays in this browser.'}</p>
        <div className="ink-actions">
          <button id="reset" disabled={status !== 'ready'}>Reset studio</button>
          <button id="shuffle" disabled={status !== 'ready'}>New variation</button>
          <button id="print" disabled={status !== 'ready'}>Print</button>
          <button id="pdf" disabled={status !== 'ready'} className="primary">Download all pages as PDF</button>
        </div>
      </div>
      <p id="pdfStatus" role="status" aria-live="polite" />
      <fieldset className="ink-fields" disabled={status !== 'ready'}>
<div className="scan-options">
  <label htmlFor="scanMode">PDF finish</label>
  <select id="scanMode" defaultValue="color">
    <option value="color">Color scan</option>
    <option value="gray">Grayscale scan</option>
    <option value="original">Original paper</option>
  </select>
  <label className="scan-toggle"><input type="checkbox" id="scanPreview" /> Preview PDF finish</label>
  <span>Applies to every page in the PDF.</span>
</div>
<div className="ink-layout">
<aside className="panel editor">
<div className="paneltop">
<span className="step">01</span>
<h2>Write your text</h2>
<span className="subtle">Live</span>
</div>
<label htmlFor="heading">Page heading</label>
<input id="heading" defaultValue="The art of learning" maxLength="250" placeholder="Optional heading" />
<label htmlFor="body">Body text <span className="count" id="count">
</span>
</label>
<textarea id="body" maxLength="25000" spellCheck={true} defaultValue={"Learning is not simply about remembering facts. It is about discovering connections, asking better questions, and making sense of the world around us.\n\n# Small steps, big results\nEvery day is an opportunity to improve. Set a clear goal, practice consistently, and reflect on what you have learned.\n\n- Stay curious.\n- Make mistakes and learn from them.\n- Celebrate small victories.\n\nProgress is built one page at a time."} />
<p className="hint">Use <b># Heading</b> for a section and <b>- Item</b> for a bullet. Include the space.</p>
<div className="minor">
<button className="secondary" id="sample">Load sample</button>
<button className="quiet" id="clear">Clear text</button>
</div>
<div className="notice">
<span>✦</span>
<div>
<b>Make the writing your own.</b>
<p>Choose New variation to change letter shapes, spacing and pen pressure.</p>
</div>
</div>
</aside>
<section className="workspace">
<div className="previewhead">
<div>
<span className="step">02</span>
<h2>Live paper preview</h2>
</div>
<span id="status" className="live">● Ready</span>
</div>
<div className="paperbar">
<div>
<button id="previous" aria-label="Previous page">‹</button>
<span id="pages">Page 1 of 1</span>
<button id="next" aria-label="Next page">›</button>
</div>
<div>
<button id="zoomOut" aria-label="Zoom out">−</button>
<span id="zoomLabel">Fit</span>
<button id="zoomIn" aria-label="Zoom in">+</button>
</div>
</div>
<div id="desk">
<div className="paperwrap" id="paperwrap">
<canvas id="preview" aria-label="Handwritten page preview">
</canvas>
</div>
</div>
<div className="previewfoot">
<span id="dimensions">A4 · 210 × 297 mm</span>
<button className="secondary" id="png">Download page PNG</button>
</div>
</section>
<aside className="panel controls">
<div className="paneltop">
<span className="step">03</span>
<h2>Customize ink</h2>
</div>
<div className="ink-section">
<h3>Body pen</h3>
<div id="pens" className="pen-grid">
<button data-pen="ball" className="selected">
<canvas aria-hidden="true" className="pen-sample" width="130" height="72" />
<span>Ballpoint</span>
</button>
<button data-pen="fountain">
<canvas aria-hidden="true" className="pen-sample" width="130" height="72" />
<span>Fountain</span>
</button>
<button data-pen="gel">
<canvas aria-hidden="true" className="pen-sample" width="130" height="72" />
<span>Gel pen</span>
</button>
<button data-pen="pencil">
<canvas aria-hidden="true" className="pen-sample" width="130" height="72" />
<span>Pencil</span>
</button>
<button data-pen="fine">
<canvas aria-hidden="true" className="pen-sample" width="130" height="72" />
<span>Fineliner</span>
</button>
<button data-pen="brush">
<canvas aria-hidden="true" className="pen-sample" width="130" height="72" />
<span>Brush pen</span>
</button>
</div>
<label htmlFor="style">Writing style</label>
<select id="style">
<option value="script">Everyday pen strokes</option>
<option value="natural">Natural everyday</option>
<option value="neat">Neat classroom</option>
<option value="slant">Slanted cursive-like</option>
<option value="compact">Compact notes</option>
<option value="loose">Loose & expressive</option>
<option value="upright">Upright lettering</option>
</select>
<label htmlFor="ink">Ink color</label>
<div className="colors">
<button data-color="#213c83" style={{'--swatch':'#213c83'}} className="chosen" aria-label="Blue ink">
</button>
<button data-color="#222326" style={{'--swatch':'#222326'}} aria-label="Black ink">
</button>
<button data-color="#8c2335" style={{'--swatch':'#8c2335'}} aria-label="Burgundy ink">
</button>
<button data-color="#226347" style={{'--swatch':'#226347'}} aria-label="Green ink">
</button>
<input id="ink" type="color" defaultValue="#213c83" aria-label="Custom ink color" />
</div>
</div>
<div className="ink-section">
<h3>Heading pen</h3>
<div className="inline">
<label htmlFor="headScript">Hand-drawn lettering</label>
<input id="headScript" type="checkbox" defaultChecked />
</div>
<label htmlFor="headPen">Tip & style</label>
<select id="headPen">
<option value="chisel">Cut / chisel marker</option>
<option value="marker">Round marker</option>
<option value="brush">Brush lettering</option>
<option value="fountain">Fountain pen</option>
<option value="ball">Ballpoint</option>
</select>
<div className="inline">
<label htmlFor="headInk">Heading color</label>
<input id="headInk" type="color" defaultValue="#263349" />
</div>
<label htmlFor="decoration">Decoration</label>
<select id="decoration">
<option value="underline">Hand-drawn underline</option>
<option value="highlight">Highlighter stroke</option>
<option value="double">Double underline</option>
<option value="none">None</option>
</select>
</div>
<div className="ink-section">
<h3>Paper & realism</h3>
<label htmlFor="paper">Paper type</label>
<select id="paper">
<option value="ruled">Ruled notebook</option>
<option value="blank">Plain paper</option>
<option value="grid">Squared graph paper</option>
<option value="dots">Dot grid</option>
<option value="cream">Cream ruled</option>
</select>
<label htmlFor="size">Page size</label>
<select id="size">
<option value="a4">A4 portrait</option>
<option value="letter">US Letter</option>
<option value="a5">A5 notebook</option>
</select>
<div className="inline">
<label htmlFor="marginLine">Notebook margin</label>
<input type="checkbox" id="marginLine" defaultChecked />
</div>
<div className="inline">
<label htmlFor="texture">Paper grain &amp; shading</label>
<input type="checkbox" id="texture" defaultChecked />
</div>
<div className="inline">
<label htmlFor="holes">Binder holes</label>
<input type="checkbox" id="holes" defaultChecked />
</div>
<div className="inline">
<label htmlFor="light">Window light</label>
<input type="checkbox" id="light" defaultChecked />
</div>
<div className="ranges">
<label htmlFor="fontSize">Letter size <output id="fontSizeV">28 px</output>
</label>
<input type="range" id="fontSize" min="16" max="38" defaultValue="28" />
<label htmlFor="spacing">Line spacing <output id="spacingV">1.29×</output>
</label>
<input type="range" id="spacing" min="110" max="200" defaultValue="129" />
<label htmlFor="realism">Natural variation <output id="realismV">65%</output>
</label>
<input type="range" id="realism" min="0" max="100" defaultValue="65" />
<label htmlFor="pressure">Ink pressure <output id="pressureV">60%</output>
</label>
<input type="range" id="pressure" min="10" max="100" defaultValue="60" />
</div>
</div>
</aside>
</div>
      </fieldset>
      <div id="printPages" />
    </div>
  );
}
