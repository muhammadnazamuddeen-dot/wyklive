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
<div className="mobile-tools"><button id="cm-menu" aria-label="Toggle concept library" aria-controls="cm-sidebar" aria-expanded="false">Browse all concepts</button></div>
<div className="layout"><aside id="cm-sidebar" aria-label="Programming concept library"><div className="sidehead"><h2>Concept library</h2><div className="search"><span>⌕</span><input id="cm-search" placeholder="Find a concept..." aria-label="Search lessons" /></div></div><div id="cm-nav"></div><div className="sidefoot"><span>YOUR PROGRESS</span><div className="progress"><div id="cm-progress"></div></div><p id="cm-progressText">Interactive lesson library</p></div></aside>
<div className="cm-main"><section className="intro"><div><div className="eyebrow" id="cm-category">Algorithms / interactive lab</div><h2 id="cm-title">Bubble sort</h2><p id="cm-description">Compare and swap neighboring values to understand bubble sort.</p></div><span className="pill" id="cm-difficulty"></span></section>
<section className="panel experiment"><div className="experimenttop"><div><span className="eyebrow">SIMULATION INPUT</span><h2>Try your own data</h2><p id="cm-inputHint"></p></div><div className="inputgroup"><input id="cm-custom" aria-label="Simulation input" /><button id="cm-apply" className="primary">Run simulation</button></div></div><div id="cm-presets"></div><div id="cm-error" role="alert"></div></section>
<section className="panel operation-panel" aria-label="Interactive operation workspace">
  <div className="op-heading"><div><span className="eyebrow">PRACTICAL OPERATIONS</span><h2 id="cm-opTitle">Explore the execution</h2><p id="cm-opHelp">Use the guided trace or choose an operation for this concept.</p></div><button id="cm-guided" className="secondary">Guided demo</button></div>
  <div id="cm-opWorkspace" hidden>
    <div className="operation-form"><label htmlFor="cm-operation">Operation<select id="cm-operation"></select></label><div id="cm-opFields"></div><button id="cm-opApply" className="primary">Perform operation</button><button id="cm-opReset" className="secondary">Reset working state</button></div>
    <p id="cm-opState" className="op-state"></p><p id="cm-opResult" role="status"></p>
  </div>
  <div className="trace-actions"><button id="cm-traceCompare">Next comparison</button><button id="cm-traceUpdate">Next state change</button><button id="cm-traceEnd">Show final result</button><span id="cm-traceStatus" role="status"></span></div>
</section>
<div className="workspace"><section className="lab panel"><div className="panelhead"><div>Visualization <small id="cm-stateBadge">READY</small></div><div className="toggle" aria-label="Visualization mode"><button id="cm-mode2">2D</button><button id="cm-mode3" className="selected">3D</button></div></div><div className="controls"><button id="cm-reset" title="Reset" aria-label="Reset simulation">↺</button><button id="cm-prev" title="Previous step" aria-label="Previous step">‹</button><button id="cm-play" className="primary">▷ Play</button><button id="cm-next" title="Next step" aria-label="Next step">›</button><div className="speed"><label htmlFor="cm-speed">Speed</label><select id="cm-speed" defaultValue="1000"><option value="1800">0.5×</option><option value="1000">1×</option><option value="550">2×</option><option value="250">4×</option></select></div></div><div id="cm-viewport"><div id="cm-stage"></div><div className="sceneLabel" id="cm-engine">Loading visualization</div><div id="cm-viewHint">Drag to rotate · click a node to inspect</div><div className="cameraTools"><button id="cm-zoomIn" title="Zoom in" aria-label="Zoom in">+</button><button id="cm-zoomOut" title="Zoom out" aria-label="Zoom out">−</button><button id="cm-cameraReset" title="Reset camera" aria-label="Reset camera">⌂</button><button id="cm-fullscreen" title="Expand visualizer" aria-label="Expand visualizer">⛶</button></div><div className="legend"><span><i className="blueDot"></i> Data</span><span><i className="yellowDot"></i> Active</span><span><i className="greenDot"></i> Complete</span><span><i className="mutedDot"></i> Excluded</span></div></div>
<div className="frameNote" aria-live="polite"><span id="cm-stepTag"></span><div><strong id="cm-stepTitle"></strong><p id="cm-stepDesc"></p></div></div><div className="timeline"><input id="cm-timeline" type="range" min="0" defaultValue="0" aria-label="Execution step" /><span id="cm-counter"></span></div><div className="metrics"><div><label>STEPS</label><strong id="cm-mSteps">0</strong></div><div><label>ACTIVE ITEMS</label><strong id="cm-mActive">0</strong></div><div><label>COMPARISON EVENTS</label><strong id="cm-mCompare">0</strong></div><div><label>UPDATE EVENTS</label><strong id="cm-mUpdate">0</strong></div></div></section>
<section className="panel codepanel"><div className="panelhead">Execution logic <span className="pill mini" id="cm-codeBadge">PSEUDOCODE</span></div><div className="langbar" id="cm-langs"></div><div id="cm-code"></div><div className="codebottom"><span className="green">●</span> <span id="cm-codeNote">Highlight follows current execution step</span></div><div className="detail"><h3>Time and space</h3><p id="cm-insight"></p><div className="complexity"><div><label>TIME / BEHAVIOR</label><strong id="cm-time"></strong></div><div><label>SPACE / MODEL</label><strong id="cm-space"></strong></div></div></div></section></div>
<div className="diagnostics"><section className="panel"><div className="panelhead">State inspector <span className="pill mini" id="cm-watchCount"></span></div><div id="cm-inspection"><div className="inspectLead"><span className="eyebrow">INSPECT A VALUE</span><p id="cm-picked">Select a cell, node, object or disk to inspect its value and state.</p></div><div id="cm-watch"></div></div></section><section className="panel"><div className="panelhead">Execution history <span className="pill mini">JUMP TO STEP</span></div><div id="cm-history"></div></section></div>
<section className="panel theory"><div className="sectiontop"><div><span className="eyebrow">UNDERSTAND THE CONCEPT</span><h2 id="cm-deepHeading"></h2></div></div><div className="theorygrid"><article><span className="eyebrow">How it works</span><p id="cm-mechanism"></p></article><article><span className="eyebrow">Real-world use</span><p id="cm-realWorld"></p></article><article><span className="eyebrow">Common mistakes</span><p id="cm-mistake"></p></article></div></section>
<section className="panel practice"><div><span className="eyebrow">CHECK YOUR UNDERSTANDING</span><h2 id="cm-question"></h2><div id="cm-answers"></div><p id="cm-feedback" aria-live="polite"></p></div><button id="cm-complete" className="secondary">Mark lesson complete ✓</button></section>
<p className="lesson-help">Reference code is for study and is not executed. When the lesson is focused, use the left and right keys to step, or Space to play and pause.</p></div></div>
    </div>
  );
}
