// Capture to Retrieval Flow MicroSim (Mermaid)
// CANVAS_HEIGHT: 660
// The five-step cycle of personal knowledge management: Capture, Organize, Connect, Retrieve, Use, and
// back to Capture. The learner clicks steps to reveal what each does, then reads three retrieval failures
// and clicks the earlier step that caused each one (one attempt each). Correct: "Yes, " plus the reason;
// incorrect: the causing step and the reason. The causing step is highlighted. Mastery: 3 of 3.
// The failures are illustrative. The diagram is static until the learner clicks.

const STEPS = [
  { id: 'Capture', text: 'Get it down before it is lost.' },
  { id: 'Organize', text: 'Give it a place or a label.' },
  { id: 'Connect', text: 'Link it to related notes.' },
  { id: 'Retrieve', text: 'Search, browse or follow links.' },
  { id: 'Use', text: 'Make something, which creates new material.' }
];

const FAILURES = [
  { f: 'The idea from the hallway chat is nowhere.', cause: 'Capture', why: 'it was never recorded.' },
  { f: 'A search for the vendor name finds nothing, and no related note points to it.', cause: 'Connect', why: 'no link led to it from what you did remember.' },
  { f: 'The note sits among 400 unsorted files with a title of “untitled 31”.', cause: 'Organize', why: 'it has no usable place or label.' }
];

let phase = 'explore'; // explore, ask, answered, done
let fi = 0;
let revealed = new Set();
let focus = null;
let pick = null;
let results = [];
let renderCount = 0;

mermaid.initialize({ startOnLoad: false, theme: 'base', securityLevel: 'loose',
  flowchart: { useMaxWidth: true, htmlLabels: true, curve: 'basis', nodeSpacing: 36, rankSpacing: 34, padding: 12 },
  themeVariables: { fontFamily: 'system-ui, Helvetica, Arial, sans-serif', fontSize: '16px' } });

function diagramSource() {
  const lines = ['flowchart TD'];
  STEPS.forEach(s => {
    lines.push('  ' + s.id + '["' + (revealed.has(s.id) ? '\u2713 ' : '') + s.id + '"]');
  });
  lines.push('  Capture --> Organize --> Connect --> Retrieve --> Use');
  lines.push('  Use -. "new material" .-> Capture');
  lines.push('  classDef step fill:#e6e6fa,stroke:#6a5acd,stroke-width:2px,color:#1b1b1b,font-size:16px,cursor:pointer');
  lines.push('  classDef focus fill:#e0ffff,stroke:#4682b4,stroke-width:3px,color:#1b1b1b,font-size:16px');
  lines.push('  classDef right fill:#dff3e4,stroke:#2e8b57,stroke-width:4px,color:#1b1b1b,font-size:16px');
  lines.push('  classDef wrong fill:#ffe4e1,stroke:#b22222,stroke-width:3px,color:#1b1b1b,font-size:16px');
  lines.push('  class ' + STEPS.map(s => s.id).join(',') + ' step');
  if (phase === 'answered') {
    lines.push('  class ' + FAILURES[fi].cause + ' right');
    if (pick !== FAILURES[fi].cause) lines.push('  class ' + pick + ' wrong');
  } else if (focus) lines.push('  class ' + focus + ' focus');
  lines.push('  linkStyle default stroke:#8a8aa8,stroke-width:2px,font-size:14px');
  return lines.join('\n');
}

async function drawDiagram() {
  const el = document.getElementById('graph');
  const { svg } = await mermaid.render('cycle' + (renderCount++), diagramSource());
  el.innerHTML = svg;
  const s = el.querySelector('svg');
  s.style.maxWidth = '100%';
  s.style.maxHeight = (el.clientHeight - 16) + 'px';
  s.setAttribute('role', 'img');
  s.setAttribute('aria-label', 'Cycle of five steps: Capture, Organize, Connect, Retrieve, Use, then back to Capture.');
  STEPS.forEach(st => {
    const node = el.querySelector('g.node[id*="-' + st.id + '-"]');
    if (!node) return;
    node.style.cursor = 'pointer';
    node.setAttribute('tabindex', '0');
    node.setAttribute('role', 'button');
    node.setAttribute('aria-label', st.id);
    node.addEventListener('click', () => clickStep(st.id));
    node.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); clickStep(st.id); } });
  });
}

function clickStep(id) {
  focus = id;
  if (phase === 'explore' || phase === 'done') revealed.add(id);
  else if (phase === 'ask') {
    pick = id;
    results[fi] = id === FAILURES[fi].cause;
    phase = 'answered';
    revealed.add(FAILURES[fi].cause);
  }
  render();
}

function render() {
  drawDiagram();
  const side = document.getElementById('side');
  let left = '', right = '';
  const n = results.filter(r => r).length;
  if (phase === 'explore') {
    left += '<div class="box"><h2>Where do lost notes get lost?</h2><p>A note travels this cycle from capture to use. Click each step to read what it does.</p>' +
      '<div class="row"><button id="start">Start the failures</button></div></div>';
  } else if (phase === 'ask' || phase === 'answered') {
    left += '<div class="box"><h2>Failure ' + (fi + 1) + ' of 3</h2><p><b>' + FAILURES[fi].f + '</b></p>' +
      (phase === 'ask' ? '<p class="muted">The failure shows up when you search. Click the earlier step that caused it. One attempt.</p>'
        : '<div class="row"><button id="next">' + (fi < 2 ? 'Next failure' : 'See my score') + '</button></div>') + '</div>';
  } else {
    left += '<div class="box ' + (n === 3 ? 'good' : 'bad') + '"><p class="lead">Score: ' + n + ' of 3</p><p>' +
      (n === 3 ? 'Each failure appeared at retrieval but was caused earlier in the cycle.'
        : 'Mastery is 3 of 3. A retrieval failure is usually caused before you search. Press Reset to try again.') + '</p></div>';
  }
  left += '<div class="row"><button id="reset">Reset</button>' + (results.length ? '<span class="muted">Correct so far: ' + n + ' of ' + results.length + '</span>' : '') + '</div>';
  if (phase === 'answered') {
    const F = FAILURES[fi];
    right += results[fi]
      ? '<div class="box good"><p class="lead">Yes, ' + F.why + '</p><p>The cause was at <b>' + F.cause + '</b>.</p></div>'
      : '<div class="box bad"><p class="lead">The cause was at ' + F.cause + ':</p><p>' + F.why.charAt(0).toUpperCase() + F.why.slice(1) + '</p></div>';
  }
  if (revealed.size && phase !== 'answered') {
    right += '<div class="box"><h2>What each step does</h2><p>' + STEPS.filter(s => revealed.has(s.id)).map(s => '<b>' + s.id + ':</b> ' + s.text).join('<br>') + '</p></div>';
  } else if (phase === 'explore' || phase === 'ask') {
    right += '<div class="box quiet"><p>The cycle has five steps. The dotted arrow shows that using notes creates new material to capture.</p></div>';
  }
  side.innerHTML = left + right;
  const bind = (id, fn) => { const el = document.getElementById(id); if (el) el.addEventListener('click', fn); };
  bind('start', () => { phase = 'ask'; fi = 0; focus = null; pick = null; render(); });
  bind('next', () => {
    if (fi < 2) { fi++; phase = 'ask'; } else { phase = 'done'; }
    focus = null; pick = null; render();
  });
  bind('reset', () => { phase = 'explore'; fi = 0; revealed = new Set(); focus = null; pick = null; results = []; render(); });
}

const style = document.createElement('style');
style.textContent = '#graph { display: flex; align-items: center; justify-content: center; padding: 8px; overflow: hidden; } ' +
  '#graph .node:focus { outline: 2px solid #483d8b; } #graph small { font-size: 13px; color: #333; }';
document.head.appendChild(style);
document.documentElement.style.setProperty('--sim-h', '660px');
document.documentElement.style.setProperty('--graph-h', '560px');
document.documentElement.style.setProperty('--graph-h-narrow', '272px');
let lastW = 0;
new ResizeObserver(() => { const w = document.getElementById('graph').clientWidth; if (Math.abs(w - lastW) > 30) { lastW = w; drawDiagram(); } }).observe(document.getElementById('graph'));
render();
