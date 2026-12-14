import { useEffect, useRef } from 'react';
import './codemotion.css';

export default function CodeMotionLab() {
  const root = useRef(null);
  useEffect(() => {
    let disposed = false;
    let cleanup;
    const element = root.current;
    import('./lab.js').then(({ mountLab }) => {
      if (!disposed && element) cleanup = mountLab(element);
    }).catch(error => {
      if (!disposed && element) {
        element.querySelector('#cm-error').textContent = 'The lab could not start. Refresh the page to try again.';
        console.error('CodeMotion Lab startup failed', error);
      }
    });
    return () => {
      disposed = true;
      cleanup?.();
    };
  }, []);
  return (
    <div className="codemotion-native" ref={root} tabIndex={0} aria-label="CodeMotion interactive programming laboratory">
<div className="top"><div className="brand"><span className="logo">◈</span><div>CodeMotion<span> LAB</span><small>INTERACTIVE PROGRAMMING STUDIO</small></div></div><div className="topright"><span className="release">LAB / V2</span><span className="live"><i></i> Simulation engine</span><button id="cm-menu" className="secondary" aria-label="Toggle lesson menu">☰ Lessons</button></div></div>
<div className="layout"><aside id="cm-sidebar"><div className="sidehead"><h2>Concept library</h2><div className="search"><span>⌕</span><input id="cm-search" placeholder="Find a concept..." aria-label="Search lessons" /></div></div><div id="cm-nav"></div><div className="sidefoot"><span>YOUR PROGRESS</span><div className="progress"><div id="cm-progress"></div></div><p id="cm-progressText">49 interactive lessons</p></div></aside>
<div className="cm-main"><section className="intro"><div><div className="eyebrow" id="cm-category">Algorithms / interactive lab</div><h2 id="cm-title">Bubble sort</h2><p id="cm-description">Compare and swap neighboring values to understand bubble sort.</p></div><span className="pill" id="cm-difficulty"></span></section>
<section className="panel experiment"><div className="experimenttop"><div><span className="eyebrow">EXPERIMENT SETUP</span><h2>Configure your simulation</h2><p id="cm-inputHint"></p></div><div className="inputgroup"><input id="cm-custom" aria-label="Simulation input" /><button id="cm-apply" className="primary">Run simulation</button></div></div><div id="cm-presets"></div><div id="cm-error" role="alert"></div></section>
<div className="workspace"><section className="lab panel"><div className="panelhead"><div><span className="green">●</span> Visual execution <small id="cm-stateBadge">READY</small></div><div className="toggle" aria-label="Visualization mode"><button id="cm-mode2">2D</button><button id="cm-mode3" className="selected">3D</button></div></div><div className="controls"><button id="cm-reset" title="Reset" aria-label="Reset simulation">↺</button><button id="cm-prev" title="Previous step" aria-label="Previous step">‹</button><button id="cm-play" className="primary">▷ Play</button><button id="cm-next" title="Next step" aria-label="Next step">›</button><div className="speed"><label htmlFor="cm-speed">Speed</label><select id="cm-speed" defaultValue="1000"><option value="1800">0.5×</option><option value="1000">1×</option><option value="550">2×</option><option value="250">4×</option></select></div></div><div id="cm-viewport"><div id="cm-stage"></div><div className="sceneLabel" id="cm-engine">Loading visualization</div><div id="cm-viewHint">Drag to rotate · click a node to inspect</div><div className="cameraTools"><button id="cm-zoomIn" title="Zoom in" aria-label="Zoom in">+</button><button id="cm-zoomOut" title="Zoom out" aria-label="Zoom out">−</button><button id="cm-cameraReset" title="Reset camera" aria-label="Reset camera">⌂</button><button id="cm-fullscreen" title="Expand visualizer" aria-label="Expand visualizer">⛶</button></div><div className="legend"><span><i className="blueDot"></i> Data</span><span><i className="yellowDot"></i> Active</span><span><i className="greenDot"></i> Complete</span><span><i className="mutedDot"></i> Excluded</span></div></div>
<div className="frameNote" aria-live="polite"><span id="cm-stepTag"></span><div><strong id="cm-stepTitle"></strong><p id="cm-stepDesc"></p></div></div><div className="timeline"><input id="cm-timeline" type="range" min="0" defaultValue="0" aria-label="Execution step" /><span id="cm-counter"></span></div><div className="metrics"><div><label>STEPS</label><strong id="cm-mSteps">0</strong></div><div><label>ACTIVE ITEMS</label><strong id="cm-mActive">0</strong></div><div><label>COMPARISON EVENTS</label><strong id="cm-mCompare">0</strong></div><div><label>UPDATE EVENTS</label><strong id="cm-mUpdate">0</strong></div></div></section>
<section className="panel codepanel"><div className="panelhead">Execution logic <span className="pill mini" id="cm-codeBadge">PSEUDOCODE</span></div><div className="langbar" id="cm-langs"></div><div id="cm-code"></div><div className="codebottom"><span className="green">●</span> <span id="cm-codeNote">Highlight follows current execution step</span></div><div className="detail"><h3>Time and space</h3><p id="cm-insight"></p><div className="complexity"><div><label>TIME / BEHAVIOR</label><strong id="cm-time"></strong></div><div><label>SPACE / MODEL</label><strong id="cm-space"></strong></div></div></div></section></div>
<div className="diagnostics"><section className="panel"><div className="panelhead">State inspector <span className="pill mini" id="cm-watchCount"></span></div><div id="cm-inspection"><div className="inspectLead"><span className="eyebrow">CLICK ANY VISUAL ITEM</span><p id="cm-picked">Select a cell, node, object or disk to inspect its value and state.</p></div><div id="cm-watch"></div></div></section><section className="panel"><div className="panelhead">Execution history <span className="pill mini">JUMP TO STEP</span></div><div id="cm-history"></div></section></div>
<section className="panel theory"><div className="sectiontop"><div><span className="eyebrow">CONCEPT DEEP DIVE</span><h2 id="cm-deepHeading"></h2></div><span className="pill">LEARN THE WHY</span></div><div className="theorygrid"><article><span className="eyebrow">01 / MECHANISM</span><p id="cm-mechanism"></p></article><article><span className="eyebrow">02 / REAL WORLD</span><p id="cm-realWorld"></p></article><article><span className="eyebrow">03 / COMMON MISTAKE</span><p id="cm-mistake"></p></article></div></section>
<section className="panel practice"><div><span className="eyebrow">CHECK YOUR UNDERSTANDING</span><h2 id="cm-question"></h2><div id="cm-answers"></div><p id="cm-feedback" aria-live="polite"></p></div><button id="cm-complete" className="secondary">Mark lesson complete ✓</button></section>
<div className="cm-footer">CodeMotion Lab <span>Concept-first learning · Reference code is not executed · ← → or Space to step/play</span></div></div></div>
    </div>
  );
}
