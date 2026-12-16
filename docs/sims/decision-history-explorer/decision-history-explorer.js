// Decision History Explorer MicroSim (vis-network)
// CANVAS_HEIGHT: 780
// A synthetic history of six decision records joined by based_on links. In each of three scenarios one
// decision is superseded (it stays in the history with status superseded). The learner clicks the accepted
// decisions that need review, then checks. A decision needs review when it is accepted and reaches the
// superseded one by one or more based_on links. Two attempts per scenario, with the hint "Follow based_on
// more than one step, and check status." Then the chains are traced. Mastery: 3 of 3 within two attempts.

const DECISIONS = [
  { id: 'D1', text: 'Keep all data in the EU', status: 'accepted', basedOn: [], x: -170, y: -170 },
  { id: 'D2', text: 'Reject vendor B', status: 'accepted', basedOn: ['D1'], x: -180, y: 0 },
  { id: 'D3', text: 'Choose vendor A', status: 'accepted', basedOn: ['D2'], x: -170, y: 170 },
  { id: 'D4', text: 'Run reports on a replica', status: 'accepted', basedOn: [], x: 170, y: -170 },
  { id: 'D5', text: 'Move finance export to the replica', status: 'accepted', basedOn: ['D4'], x: 180, y: 0 },
  { id: 'D6', text: 'Build export dashboard', status: 'proposed', basedOn: ['D5'], x: 170, y: 170 }
];

const SCENARIOS = [
  { sup: 'D1', prompt: 'The EU rule has changed. What else must we reopen?', answer: ['D2', 'D3'],
    why: 'D2 rests on D1, and D3 rests on D2. Both are accepted, so both need review.' },
  { sup: 'D4', prompt: 'Reports will no longer run on a replica. What else must we reopen?', answer: ['D5'],
    why: 'D5 rests on D4. D6 depends on it too, but D6 is only proposed, so there is no accepted decision to reopen.' },
  { sup: 'D2', prompt: 'Vendor B can now keep data in the EU, so D2 is superseded. What else must we reopen?', answer: ['D3'],
    why: 'D3 rests on D2. D1 is upstream of D2, so it is unaffected.' }
];

const STATUS_STYLE = {
  accepted: { bg: '#e6e6fa', bd: '#6a5acd', dash: false },
  proposed: { bg: '#ffffff', bd: '#8a8a8a', dash: [6, 4] },
  superseded: { bg: '#e8e8e8', bd: '#777777', dash: false }
};

let si = 0;
let selected = new Set();
let focus = null;
let attempts = 0;
let resolved = false;
let results = [];
let feedback = null;
let done = false;

function statusOf(id) { return !done && SCENARIOS[si].sup === id ? 'superseded' : DECISIONS.find(d => d.id === id).status; }

function labelOf(d) { return d.id + ' · ' + statusOf(d.id) + '\n' + d.text; }

const nodes = new vis.DataSet(DECISIONS.map(d => ({ id: d.id, label: labelOf(d), x: d.x, y: d.y })));
const edgeList = [];
DECISIONS.forEach(d => d.basedOn.forEach(b => edgeList.push({ id: d.id + '-' + b, from: d.id, to: b })));
const edges = new vis.DataSet(edgeList.map(e => ({ id: e.id, from: e.from, to: e.to, label: 'based_on' })));

const network = new vis.Network(document.getElementById('graph'), { nodes, edges }, {
  physics: false,
  nodes: { shape: 'box', margin: 9, borderWidth: 1.5, widthConstraint: { maximum: 190 },
    font: { size: 15, face: 'system-ui, Helvetica, Arial, sans-serif', color: '#1b1b1b' } },
  edges: { arrows: { to: { enabled: true, scaleFactor: 0.6 } }, smooth: false, width: 1.5,
    font: { size: 12, color: '#555', strokeWidth: 3, strokeColor: '#ffffff', align: 'middle' } },
  interaction: { zoomView: false, dragView: false, dragNodes: false, hover: true, navigationButtons: true, selectConnectedEdges: false }
});

let portrait = null;
function applyLayout() {
  const p = document.getElementById('graph').clientWidth < 520;
  if (p === portrait) return;
  portrait = p;
  nodes.update(DECISIONS.map(d => ({ id: d.id, x: p ? d.x * 0.72 : d.x, y: d.y, font: { size: p ? 17 : 15 } })));
}
function fitWithRoom() {
  applyLayout();
  network.fit({ animation: false });
  const sc = network.getScale() * (portrait ? 0.78 : 0.86);
  const pos = network.getViewPosition();
  network.moveTo({ position: { x: pos.x, y: pos.y + (portrait ? 44 : 28) / sc }, scale: sc, animation: false });
}
network.once('afterDrawing', fitWithRoom);
new ResizeObserver(() => { network.redraw(); fitWithRoom(); }).observe(document.getElementById('graph'));

network.on('click', params => {
  network.unselectAll();
  if (!params.nodes.length) return;
  const id = params.nodes[0];
  focus = id;
  if (!resolved && !done) { if (selected.has(id)) selected.delete(id); else selected.add(id); }
  render();
});

// decisions that reach `sup` through one or more based_on links
function dependents(sup) {
  const out = new Set();
  let grew = true;
  while (grew) {
    grew = false;
    DECISIONS.forEach(d => {
      if (out.has(d.id)) return;
      if (d.basedOn.some(b => b === sup || out.has(b))) { out.add(d.id); grew = true; }
    });
  }
  return out;
}

function paint() {
  const S = SCENARIOS[si];
  const deps = resolved && !done ? dependents(S.sup) : new Set();
  const ans = new Set(resolved && !done ? S.answer : []);
  nodes.update(DECISIONS.map(d => {
    const st = STATUS_STYLE[statusOf(d.id)];
    let bg = st.bg, bd = st.bd, bw = 1.5;
    if (selected.has(d.id)) { bg = '#e0ffff'; bd = '#4682b4'; bw = 3; }
    if (ans.has(d.id)) { bg = '#ffe9c7'; bd = '#d2691e'; bw = 3; }
    if (resolved && selected.has(d.id) && !ans.has(d.id)) { bg = '#ffe4e1'; bd = '#b22222'; bw = 3; }
    return { id: d.id, label: labelOf(d), borderWidth: d.id === focus ? Math.max(bw, 3) : bw, shapeProperties: { borderDashes: st.dash },
      font: { color: statusOf(d.id) === 'superseded' ? '#666' : '#1b1b1b' },
      color: { background: bg, border: bd, highlight: { background: bg, border: bd }, hover: { background: bg, border: '#483d8b' } } };
  }));
  edges.update(edgeList.map(e => {
    const hot = resolved && !done && deps.has(e.from) && (e.to === S.sup || deps.has(e.to));
    const c = hot ? '#d2691e' : '#8a8aa8';
    return { id: e.id, width: hot ? 4 : 1.5, color: { color: c, highlight: c, hover: c } };
  }));
}

function check() {
  if (resolved || done) return;
  if (!selected.size) { feedback = { kind: 'hint', lead: 'Click at least one decision first.', body: '' }; render(); return; }
  const S = SCENARIOS[si];
  const ans = new Set(S.answer);
  const ok = selected.size === ans.size && [...selected].every(x => ans.has(x));
  attempts++;
  if (ok) {
    results[si] = true;
    resolved = true;
    feedback = { kind: 'good', lead: 'Correct: review ' + S.answer.join(' and ') + '.', body: S.why };
  } else if (attempts < 2) {
    feedback = { kind: 'hint', lead: 'Not yet. Follow based_on more than one step, and check status.', body: 'One attempt left.' };
  } else {
    results[si] = false;
    resolved = true;
    feedback = { kind: 'bad', lead: 'Review ' + S.answer.join(' and ') + '.', body: S.why };
  }
  render();
}

function next() {
  if (si < SCENARIOS.length - 1) { si++; selected = new Set(); attempts = 0; resolved = false; feedback = null; focus = null; }
  else {
    done = true; selected = new Set(); focus = null;
    const n = results.filter(r => r).length;
    feedback = { kind: n === 3 ? 'good' : 'bad', lead: 'Score: ' + n + ' of 3.',
      body: n === 3 ? 'You traced every chain and skipped decisions that were never accepted.' : 'Mastery is 3 of 3. Press Reset to try again.' };
  }
  render();
}

function resetAll() {
  si = 0; selected = new Set(); focus = null; attempts = 0; resolved = false; results = []; feedback = null; done = false;
  render();
}

function recordHtml(id) {
  const d = DECISIONS.find(x => x.id === id);
  return '<h2>' + d.id + ': ' + d.text + '</h2><p><b>Status:</b> ' + statusOf(id) +
    '<br><b>Based on:</b> ' + (d.basedOn.length ? d.basedOn.join(', ') : 'none') +
    '<br><b>Basis for:</b> ' + (DECISIONS.filter(x => x.basedOn.includes(id)).map(x => x.id).join(', ') || 'none') + '</p>';
}

function render() {
  paint();
  const side = document.getElementById('side');
  let left = '', right = '';
  if (!done) {
    const S = SCENARIOS[si];
    left += '<div class="box"><h2>Scenario ' + (si + 1) + ' of 3: ' + S.sup + ' is superseded</h2><p><b>' + S.prompt + '</b></p>' +
      '<p class="chips">' + (selected.size ? [...selected].sort().map(s => '<span>' + s + '</span>').join('') : '<i class="muted">Click the decisions that need review.</i>') + '</p>' +
      (resolved ? '' : '<p class="muted">Attempts left: ' + (2 - attempts) + '.</p>') +
      '<div class="row">' + (resolved ? '<button id="next">' + (si < 2 ? 'Next scenario' : 'See my score') + '</button>' : '<button id="check">Check my selection</button>') + '</div></div>';
  } else {
    left += '<div class="box"><h2>History after all three scenarios</h2><p>Superseding a decision keeps its record and changes its status. ' +
      'Nothing is deleted, so the history still explains why later decisions were made.</p></div>';
  }
  left += '<div class="row"><button id="reset">Reset</button>' + (results.length ? '<span class="muted">Correct so far: ' + results.filter(r => r).length + ' of ' + results.length + '</span>' : '') + '</div>';
  if (feedback) right += '<div class="box ' + feedback.kind + '"><p class="lead">' + feedback.lead + '</p>' + (feedback.body ? '<p>' + feedback.body + '</p>' : '') + '</div>';
  if (focus) right += '<div class="box">' + recordHtml(focus) + '</div>';
  else if (!feedback) right += '<div class="box quiet"><p>Arrows point from a decision to the decision it is based on. Click a decision to read its record.</p></div>';
  side.innerHTML = '<div class="col">' + left + '</div><div class="col">' + right + '</div>';
  const bind = (id, fn) => { const el = document.getElementById(id); if (el) el.addEventListener('click', fn); };
  bind('check', check);
  bind('next', next);
  bind('reset', resetAll);
}

document.documentElement.style.setProperty('--sim-h', '780px');
render();
