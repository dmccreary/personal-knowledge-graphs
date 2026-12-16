// Linked Notes Graph Explorer MicroSim (vis-network)
// CANVAS_HEIGHT: 756
// A synthetic project vault of 12 notes and 12 directed links. The learner clicks notes to read their links,
// then answers four questions from the edges, not the layout: the hub (Project Atlas, degree 6), the orphan
// (Recipe: dal, degree 0), the number of connected components (3) and the notes exactly two links from Sam,
// ignoring direction (Ana, Reporting job, Read replica, Vendor B, Orders table). Two attempts per question.
// The layout is deliberately misleading: Recipe: dal sits next to Project Atlas. After the questions the
// learner can remove Project Atlas and watch the components split. Mastery: 4 of 4 within two attempts each.

const NOTES = [
  { id: 'Project Atlas', x: 0, y: 0 },
  { id: 'Recipe: dal', x: 120, y: -80 },
  { id: 'Sam', x: -300, y: -140 },
  { id: 'Ana', x: -300, y: 70 },
  { id: 'Order API', x: -80, y: -210 },
  { id: 'Orders table', x: 260, y: -200 },
  { id: 'Reporting job', x: 320, y: 40 },
  { id: 'Read replica', x: 160, y: 200 },
  { id: 'Vendor B', x: -40, y: 200 },
  { id: 'EU residency', x: -260, y: 250 },
  { id: 'Book list', x: 330, y: 150 },
  { id: 'Reading notes', x: 300, y: 250 }
];

const EDGES = [
  ['Sam', 'Order API', 'owns'],
  ['Sam', 'Project Atlas', 'works on'],
  ['Ana', 'Project Atlas', 'works on'],
  ['Project Atlas', 'Order API', 'includes'],
  ['Project Atlas', 'Reporting job', 'includes'],
  ['Project Atlas', 'Read replica', 'includes'],
  ['Project Atlas', 'Vendor B', 'rejected'],
  ['Order API', 'Orders table', 'reads'],
  ['Reporting job', 'Orders table', 'reads'],
  ['Read replica', 'Orders table', 'copies'],
  ['Vendor B', 'EU residency', 'fails'],
  ['Book list', 'Reading notes', 'lists']
];

const QUESTIONS = [
  { q: 'Which note is the hub?', kind: 'one', answer: ['Project Atlas'],
    why: 'Project Atlas has degree 6, the highest. Degree counts links in both directions.',
    help: 'Click one note, then submit.' },
  { q: 'Which note is an orphan?', kind: 'one', answer: ['Recipe: dal'],
    why: 'Recipe: dal has degree 0. It sits next to Project Atlas, but no line connects them.',
    help: 'Click one note, then submit.' },
  { q: 'How many connected components are there?', kind: 'number', answer: 3,
    why: 'Three: the project group, Book list with Reading notes, and the recipe. Direction does not matter for components.',
    help: 'Enter a number, then submit.' },
  { q: 'Which notes are exactly two links from Sam, ignoring direction?', kind: 'many',
    answer: ['Ana', 'Reporting job', 'Read replica', 'Vendor B', 'Orders table'],
    why: 'Ana, Reporting job, Read replica and Vendor B are reached through Project Atlas, and Orders table through Order API. Each needs two edges, not one.',
    help: 'Click every note that qualifies (click again to remove), then submit.' }
];

const COMP_COLORS = ['#cfe3ff', '#ffe0b3', '#d6f5d6', '#f3d1f4', '#fff3a8', '#d9d9d9'];

let phase = 'explore'; // explore, question, resolved, done
let qi = 0;
let attempts = 0;
let results = [];
let selected = new Set();
let focus = null;
let numberValue = '';
let feedback = null;
let atlasRemoved = false;

const nodes = new vis.DataSet(NOTES.map(n => ({ id: n.id, label: n.id, x: n.x, y: n.y })));
const edges = new vis.DataSet(EDGES.map((e, i) => ({ id: i, from: e[0], to: e[1], label: e[2] })));

const network = new vis.Network(document.getElementById('graph'), { nodes, edges }, {
  physics: false,
  nodes: {
    shape: 'box', margin: 8, borderWidth: 1.5,
    font: { size: 15, face: 'system-ui, Helvetica, Arial, sans-serif', color: '#1b1b1b' },
    color: { background: '#e6e6fa', border: '#6a5acd', highlight: { background: '#e6e6fa', border: '#6a5acd' }, hover: { background: '#f0f0ff', border: '#483d8b' } }
  },
  edges: {
    arrows: { to: { enabled: true, scaleFactor: 0.6 } },
    color: { color: '#8a8aa8', highlight: '#8a8aa8', hover: '#8a8aa8' },
    width: 1.5,
    font: { size: 12, color: '#444', strokeWidth: 3, strokeColor: '#ffffff', align: 'middle' },
    smooth: false
  },
  interaction: { zoomView: false, dragView: false, dragNodes: false, hover: true, navigationButtons: true, selectConnectedEdges: false },
  layout: { randomSeed: 1 }
});
// fit, then zoom out a little and shift the drawing up so the navigation buttons do not cover notes
// On a narrow screen the same layout is squeezed sideways and stretched down, so labels stay readable.
let portrait = null;
function applyLayout() {
  const p = document.getElementById('graph').clientWidth < 520;
  if (p === portrait) return;
  portrait = p;
  nodes.update(NOTES.map(n => ({ id: n.id, x: p ? n.x * 0.56 : n.x, y: p ? n.y * 1.25 : n.y, font: { size: p ? 19 : 15 } })));
}
function fitWithRoom() {
  applyLayout();
  network.fit({ animation: false });
  const sc = network.getScale() * 0.86;
  const pos = network.getViewPosition();
  network.moveTo({ position: { x: pos.x, y: pos.y + (portrait ? 40 : 28) / sc }, scale: sc, animation: false });
}
network.once('afterDrawing', fitWithRoom);
new ResizeObserver(() => { network.redraw(); fitWithRoom(); }).observe(document.getElementById('graph'));
window.addEventListener('resize', fitWithRoom);
document.documentElement.style.setProperty('--sim-h', '756px');

network.on('click', params => {
  if (!params.nodes.length) return;
  const id = params.nodes[0];
  network.unselectAll();
  focus = id;
  if (phase === 'question') {
    const kind = QUESTIONS[qi].kind;
    if (kind === 'one') selected = new Set([id]);
    else if (kind === 'many') { if (selected.has(id)) selected.delete(id); else selected.add(id); }
  }
  render();
});

function neighbors(id, skip) {
  const out = new Set();
  EDGES.forEach(([a, b]) => {
    if (skip && (a === skip || b === skip)) return;
    if (a === id) out.add(b);
    if (b === id) out.add(a);
  });
  return out;
}

function components(skip) {
  const seen = new Set();
  const comps = [];
  NOTES.forEach(n => {
    if (n.id === skip || seen.has(n.id)) return;
    const comp = [];
    const stack = [n.id];
    seen.add(n.id);
    while (stack.length) {
      const v = stack.pop();
      comp.push(v);
      neighbors(v, skip).forEach(w => { if (!seen.has(w)) { seen.add(w); stack.push(w); } });
    }
    comps.push(comp);
  });
  return comps;
}

function noteInfo(id) {
  const outs = EDGES.filter(e => e[0] === id).map(e => e[2] + ' → ' + e[1]);
  const ins = EDGES.filter(e => e[1] === id).map(e => e[0] + ' → ' + e[2]);
  return '<h2>' + id + ' <span class="muted">degree ' + (outs.length + ins.length) + '</span></h2>' +
    '<p><b>Links out:</b> ' + (outs.length ? outs.join('; ') : 'none') + '</p>' +
    '<p><b>Links in:</b> ' + (ins.length ? ins.map(s => s.replace(' → ', ' (') + ')').join('; ') : 'none') + '</p>';
}

function submit() {
  const Q = QUESTIONS[qi];
  let ok;
  let extra = '';
  if (Q.kind === 'number') {
    const v = parseInt(numberValue, 10);
    if (isNaN(v)) { feedback = { kind: 'hint', lead: 'Enter a number first.', body: '' }; render(); return; }
    ok = v === Q.answer;
    if (!ok) extra = 'Follow the lines, not the gaps: a component is a group you can walk through in any direction.';
  } else {
    if (!selected.size) { feedback = { kind: 'hint', lead: 'Click a note first.', body: '' }; render(); return; }
    const ans = new Set(Q.answer);
    ok = selected.size === ans.size && [...selected].every(s => ans.has(s));
    if (!ok && Q.kind === 'many') {
      const one = [...selected].filter(s => neighbors('Sam').has(s));
      const missing = Q.answer.filter(a => !selected.has(a)).length;
      const wrongOther = [...selected].filter(s => !ans.has(s) && !neighbors('Sam').has(s));
      const parts = [];
      if (one.length) parts.push(one.join(' and ') + (one.length > 1 ? ' are' : ' is') + ' only one link from Sam.');
      if (wrongOther.length) parts.push(wrongOther.join(', ') + (wrongOther.length > 1 ? ' are' : ' is') + ' more than two links away.');
      if (missing) parts.push(missing + (missing > 1 ? ' notes are' : ' note is') + ' missing.');
      extra = parts.join(' ');
    } else if (!ok && qi === 0) extra = 'Count each note’s lines, in and out. Click a note to see its degree.';
    else if (!ok && qi === 1) extra = 'An orphan has no lines at all, wherever it sits.';
  }
  attempts++;
  if (ok) {
    results[qi] = true;
    phase = 'resolved';
    feedback = { kind: 'good', lead: 'Correct.', body: Q.why };
  } else if (attempts < 2) {
    feedback = { kind: 'hint', lead: 'Not yet. One attempt left.', body: extra };
  } else {
    results[qi] = false;
    phase = 'resolved';
    const ansText = Q.kind === 'number' ? String(Q.answer) : Q.answer.join(', ');
    feedback = { kind: 'bad', lead: 'The answer: ' + ansText + '.', body: Q.why };
    if (Q.kind !== 'number') selected = new Set(Q.answer);
  }
  render();
}

function next() {
  if (qi < QUESTIONS.length - 1) {
    qi++;
    phase = 'question';
    attempts = 0;
    selected = new Set();
    numberValue = '';
    feedback = null;
  } else {
    phase = 'done';
    selected = new Set();
    const n = results.filter(r => r).length;
    feedback = { kind: n === 4 ? 'good' : 'bad', lead: 'Score: ' + n + ' of 4.',
      body: n === 4 ? 'You read the structure from the edges, not the layout.' : 'Mastery is 4 of 4. Press Reset to try again.' };
  }
  render();
}

function resetAll() {
  phase = 'explore';
  qi = 0;
  attempts = 0;
  results = [];
  selected = new Set();
  focus = null;
  numberValue = '';
  feedback = null;
  atlasRemoved = false;
  render();
}

function paintGraph() {
  const comps = atlasRemoved ? components('Project Atlas') : null;
  const compOf = {};
  if (comps) comps.forEach((c, i) => c.forEach(v => { compOf[v] = i; }));
  nodes.update(NOTES.map(n => {
    const sel = selected.has(n.id);
    let bg = '#e6e6fa', bd = '#6a5acd';
    if (comps) { bg = COMP_COLORS[compOf[n.id] % COMP_COLORS.length]; bd = '#555'; }
    if (sel) { bg = '#e0ffff'; bd = '#4682b4'; }
    return {
      id: n.id, hidden: atlasRemoved && n.id === 'Project Atlas',
      borderWidth: sel || n.id === focus ? 3 : 1.5,
      color: { background: bg, border: bd, highlight: { background: bg, border: bd }, hover: { background: bg, border: '#483d8b' } }
    };
  }));
  edges.update(EDGES.map((e, i) => {
    const on = focus && (e[0] === focus || e[1] === focus);
    const c = on ? '#1f4fd1' : '#8a8aa8';
    return { id: i, hidden: atlasRemoved && (e[0] === 'Project Atlas' || e[1] === 'Project Atlas'),
      width: on ? 3 : 1.5, color: { color: c, highlight: c, hover: c } };
  }));
}

function render() {
  paintGraph();
  const side = document.getElementById('side');
  let left = '', right = '';
  if (phase === 'explore') {
    left += '<div class="box"><h2>Which note would you read first to understand this project?</h2>' +
      '<p>Click any note to list its links. Notes drawn close together are not necessarily related: only the lines count.</p>' +
      '<div class="row"><button id="start">Start the questions</button></div></div>';
  } else if (phase === 'question' || phase === 'resolved') {
    const Q = QUESTIONS[qi];
    left += '<div class="box"><h2>Question ' + (qi + 1) + ' of 4</h2><p>' + Q.q + '</p>';
    if (Q.kind === 'number') {
      left += '<div class="row"><label for="num">Components:</label><input id="num" type="number" min="0" max="12" value="' + numberValue + '"' + (phase === 'resolved' ? ' disabled' : '') + '></div>';
    } else {
      left += '<p class="chips">' + (selected.size ? [...selected].map(s => '<span>' + s + '</span>').join('') : '<i class="muted">No note selected.</i>') + '</p>';
    }
    if (phase === 'question') left += '<p class="muted">' + Q.help + ' Attempts left: ' + (2 - attempts) + '.</p>';
    left += '<div class="row">' + (phase === 'question' ? '<button id="submit">Submit answer</button>' : '<button id="next">' + (qi < 3 ? 'Next question' : 'See my score') + '</button>') + '</div></div>';
  } else {
    const comps = components(atlasRemoved ? 'Project Atlas' : null);
    left += '<div class="box"><h2>What holds this vault together?</h2>' +
      '<p>Remove Project Atlas and count the components again.</p><div class="row"><button id="remove">' +
      (atlasRemoved ? 'Restore Project Atlas' : 'Remove Project Atlas') + '</button><b>' + comps.length + ' components</b></div></div>';
  }
  left += '<div class="row"><button id="reset">Reset</button>' +
    (results.length ? '<span class="muted">Correct so far: ' + results.filter(r => r).length + ' of ' + results.length + '</span>' : '') + '</div>';
  if (feedback) {
    right += '<div class="box ' + feedback.kind + '"><p class="lead">' + feedback.lead + '</p>' + (feedback.body ? '<p>' + feedback.body + '</p>' : '') + '</div>';
  }
  if (focus) right += '<div class="box">' + noteInfo(focus) + '</div>';
  else if (!feedback) right += '<div class="box quiet"><p>Click a note to see its links and degree.</p></div>';
  side.innerHTML = '<div class="col">' + left + '</div><div class="col">' + right + '</div>';
  const bind = (id, fn) => { const el = document.getElementById(id); if (el) el.addEventListener('click', fn); };
  bind('start', () => { phase = 'question'; qi = 0; attempts = 0; feedback = null; render(); });
  bind('submit', submit);
  bind('next', next);
  bind('reset', resetAll);
  bind('remove', () => { atlasRemoved = !atlasRemoved; focus = null; render(); });
  const num = document.getElementById('num');
  if (num) num.addEventListener('input', () => { numberValue = num.value; });
  requestAnimationFrame(fitWithRoom);
}

render();
