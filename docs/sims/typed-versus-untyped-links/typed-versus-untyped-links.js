// Typed versus Untyped Links MicroSim (vis-network)
// CANVAS_HEIGHT: 770
// One small vendor-assessment graph shown two ways: untyped (every edge reads "links to") and typed
// (meets, fails, assessed, recommended). For each of six questions the learner predicts "Untyped is enough"
// or "Needs types" (one prediction each), then sees the answer the current view can give, with the edges it
// uses highlighted, and may switch views. Correct answers: untyped for 1, 3, 5; types for 2, 4, 6.
// Score "n of 6"; mastery 5 of 6. The graph is synthetic. Opens in the untyped view on question 1.

const VERTICES = [
  { id: 'Sam', type: 'Person', x: -280, y: 10 },
  { id: 'Vendor A', type: 'Vendor', x: 0, y: -140 },
  { id: 'Vendor B', type: 'Vendor', x: 10, y: 0 },
  { id: 'Vendor C', type: 'Vendor', x: 0, y: 140 },
  { id: 'EU residency', type: 'Requirement', x: 290, y: -60 },
  { id: 'Single sign-on', type: 'Requirement', x: 290, y: 120 }
];
const TYPE_STYLE = {
  Vendor: { bg: '#e6e6fa', bd: '#6a5acd' },
  Requirement: { bg: '#fff1d6', bd: '#c27c0e' },
  Person: { bg: '#dff3e4', bd: '#2e8b57' }
};
const EDGES = [
  { id: 'aEU', from: 'Vendor A', to: 'EU residency', type: 'meets' },
  { id: 'bEU', from: 'Vendor B', to: 'EU residency', type: 'fails' },
  { id: 'cEU', from: 'Vendor C', to: 'EU residency', type: 'meets' },
  { id: 'cSSO', from: 'Vendor C', to: 'Single sign-on', type: 'fails' },
  { id: 'samB', from: 'Sam', to: 'Vendor B', type: 'assessed' },
  { id: 'samA', from: 'Sam', to: 'Vendor A', type: 'recommended' }
];
const TYPE_COLOR = { meets: '#2e8b57', fails: '#b22222', assessed: '#555555', recommended: '#1f4fd1' };

// need: 'untyped' or 'types'; each view: [answer text, edges used]
const QUESTIONS = [
  { q: 'Which vendors are connected to EU residency?', need: 'untyped', why: 'Any connection counts.',
    untyped: ['Vendor A, Vendor B and Vendor C.', ['aEU', 'bEU', 'cEU']],
    typed: ['Vendor A, Vendor B and Vendor C.', ['aEU', 'bEU', 'cEU']] },
  { q: 'Which vendors fail EU residency?', need: 'types', why: 'Meets and fails look identical untyped.',
    untyped: ['Cannot tell. All three vendors link to EU residency, and the three lines look the same.', ['aEU', 'bEU', 'cEU']],
    typed: ['Vendor B. Only its edge to EU residency is typed fails.', ['bEU']] },
  { q: 'What is connected to Sam?', need: 'untyped', why: 'No kind of connection is asked for.',
    untyped: ['Vendor A and Vendor B.', ['samA', 'samB']],
    typed: ['Vendor A and Vendor B.', ['samA', 'samB']] },
  { q: 'Which vendor did Sam recommend?', need: 'types', why: 'Assessed and recommended differ only by type.',
    untyped: ['Cannot tell. Sam links to Vendor A and to Vendor B, and nothing says which link is the recommendation.', ['samA', 'samB']],
    typed: ['Vendor A. The edge from Sam is typed recommended.', ['samA']] },
  { q: 'Is Vendor C connected to single sign-on?', need: 'untyped', why: 'Existence of a link answers it.',
    untyped: ['Yes. There is a line from Vendor C to Single sign-on.', ['cSSO']],
    typed: ['Yes. There is a line from Vendor C to Single sign-on.', ['cSSO']] },
  { q: 'Which vendors meet every listed requirement they have been checked against?', need: 'types', why: 'The outcome of each check is in the edge type.',
    untyped: ['Cannot tell. The lines show which requirements each vendor was checked against, but not the outcome.', ['aEU', 'bEU', 'cEU', 'cSSO']],
    typed: ['Vendor A. It meets EU residency, its only check. Vendor B fails EU residency and Vendor C fails single sign-on.', ['aEU']] }
];
const NEED_LABEL = { untyped: 'Untyped is enough', types: 'Needs types' };

let view = 'untyped';
let qi = 0;
let predicted = null; // 'untyped' or 'types' once the learner predicts this question
let results = [];
let done = false;

const nodes = new vis.DataSet(VERTICES.map(v => ({
  id: v.id, label: v.id + '\n' + v.type, x: v.x, y: v.y,
  color: { background: TYPE_STYLE[v.type].bg, border: TYPE_STYLE[v.type].bd, highlight: { background: TYPE_STYLE[v.type].bg, border: TYPE_STYLE[v.type].bd }, hover: { background: TYPE_STYLE[v.type].bg, border: TYPE_STYLE[v.type].bd } }
})));
const edges = new vis.DataSet(EDGES.map(e => ({ id: e.id, from: e.from, to: e.to })));

const network = new vis.Network(document.getElementById('graph'), { nodes, edges }, {
  physics: false,
  nodes: { shape: 'box', margin: 8, borderWidth: 1.5, font: { size: 15, face: 'system-ui, Helvetica, Arial, sans-serif', multi: false, color: '#1b1b1b' } },
  edges: { arrows: { to: { enabled: true, scaleFactor: 0.6 } }, smooth: false, font: { size: 13, strokeWidth: 3, strokeColor: '#ffffff', align: 'middle' } },
  interaction: { zoomView: false, dragView: false, dragNodes: false, hover: false, selectable: false, navigationButtons: true }
});

let portrait = null;
function applyLayout() {
  const p = document.getElementById('graph').clientWidth < 520;
  if (p === portrait) return;
  portrait = p;
  nodes.update(VERTICES.map(v => ({ id: v.id, x: p ? v.x * 0.55 : v.x, y: p ? v.y * 1.2 : v.y, font: { size: p ? 18 : 15 } })));
}
function fitWithRoom() {
  applyLayout();
  network.fit({ animation: false });
  const sc = network.getScale() * 0.86;
  const pos = network.getViewPosition();
  network.moveTo({ position: { x: pos.x, y: pos.y + (portrait ? 36 : 26) / sc }, scale: sc, animation: false });
}
network.once('afterDrawing', fitWithRoom);
new ResizeObserver(() => { network.redraw(); fitWithRoom(); }).observe(document.getElementById('graph'));

function paintEdges() {
  const used = predicted ? QUESTIONS[qi][view][1] : [];
  edges.update(EDGES.map(e => {
    const typed = view === 'typed';
    const hot = used.includes(e.id);
    const base = typed ? TYPE_COLOR[e.type] : '#777777';
    return {
      id: e.id,
      label: typed ? e.type : 'links to',
      width: hot ? 4 : 1.5,
      dashes: typed && e.type === 'fails' ? [6, 4] : false,
      color: { color: hot ? (typed ? base : '#1f4fd1') : (typed ? base : '#999999'), opacity: predicted && !hot ? 0.45 : 1 },
      font: { color: typed ? base : '#666666', size: 13, strokeWidth: 3, strokeColor: '#ffffff', align: 'middle', bold: hot }
    };
  }));
}

function predict(choice) {
  if (predicted || done) return;
  predicted = choice;
  results[qi] = choice === QUESTIONS[qi].need;
  render();
}

function next() {
  if (qi < QUESTIONS.length - 1) {
    qi++;
    predicted = null;
    view = 'untyped';
  } else {
    done = true;
  }
  render();
}

function resetAll() {
  qi = 0;
  predicted = null;
  results = [];
  done = false;
  view = 'untyped';
  render();
}

function render() {
  paintEdges();
  const Q = QUESTIONS[qi];
  const side = document.getElementById('side');
  let left = '', right = '';
  const n = results.filter(r => r).length;
  if (!done) {
    left += '<div class="box"><h2>Question ' + (qi + 1) + ' of 6</h2><p><b>' + Q.q + '</b></p>' +
      (predicted ? '' : '<p>Can you answer this from lines alone?</p>') +
      '<div class="row">' +
      ['untyped', 'types'].map(k => {
        let cls = 'choice';
        if (predicted) cls += k === Q.need ? ' right' : (k === predicted ? ' wrong' : '');
        return '<button class="' + cls + '" data-k="' + k + '"' + (predicted ? ' disabled' : '') + '>' + NEED_LABEL[k] + '</button>';
      }).join('') + '</div>' +
      (predicted ? '<div class="row" style="margin-top:8px"><button id="next">' + (qi < 5 ? 'Next question' : 'See my score') + '</button></div>' : '') +
      '</div>';
  } else {
    left += '<div class="box ' + (n >= 5 ? 'good' : 'bad') + '"><p class="lead">Score: ' + n + ' of 6</p><p>' +
      (n >= 5 ? 'An untyped link records only that two notes are connected. Whenever a question asks what kind of connection, you need types.'
        : 'Mastery is 5 of 6. Ask of each question: does it care what kind of connection it is? Press Reset to try again.') + '</p></div>';
  }
  left += '<div class="row"><button id="view"' + (!predicted && !done ? ' disabled' : '') + '>Show the ' + (view === 'typed' ? 'untyped' : 'typed') + ' view</button>' +
    '<button id="reset">Reset</button></div>';
  if (predicted && !done) {
    const ok = results[qi];
    right += '<div class="box ' + (ok ? 'good' : 'bad') + '"><p class="lead">' + (ok ? 'Yes: ' + Q.why : NEED_LABEL[Q.need] + '. ' + Q.why) + '</p></div>';
    right += '<div class="box"><h2>Answer from the ' + view + ' view</h2><p>' + Q[view][0] + '</p><p class="muted">Highlighted lines are the ones this answer uses.</p></div>';
  } else if (!done) {
    right += '<div class="box quiet"><p>You are looking at the <b>' + view + '</b> view: every line reads “links to”. ' +
      'Predict first; then the graph is queried and you can switch views.</p></div>';
  } else {
    right += '<div class="box"><h2>Your predictions</h2><p>' + QUESTIONS.map((q, i) =>
      (results[i] ? '✓ ' : '✗ ') + (i + 1) + '. ' + NEED_LABEL[q.need]).join('<br>') + '</p></div>';
  }
  right += '<p class="muted">' + (results.length ? 'Correct so far: ' + n + ' of ' + results.length : 'Vertex colors show entity types: Vendor, Requirement, Person.') + '</p>';
  side.innerHTML = '<div class="col">' + left + '</div><div class="col">' + right + '</div>';
  side.querySelectorAll('button[data-k]').forEach(b => b.addEventListener('click', () => predict(b.dataset.k)));
  const bind = (id, fn) => { const el = document.getElementById(id); if (el) el.addEventListener('click', fn); };
  bind('next', next);
  bind('reset', resetAll);
  bind('view', () => { view = view === 'typed' ? 'untyped' : 'typed'; render(); });
}

document.documentElement.style.setProperty('--sim-h', '770px');
render();
