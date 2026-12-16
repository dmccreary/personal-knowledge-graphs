// Graph Pattern Matcher MicroSim (vis-network)
// CANVAS_HEIGHT: 812
// The seven-note vault from Chapter 5 with seven directed LINKS_TO edges. For each of five Cypher queries
// (queries 3 and 4 also in GQL form) the learner clicks the notes the query will return, then runs it.
// The sim highlights each matched path and the returned notes, and compares the sets: "Exact match" or the
// missing and extra notes, plus the reason. One attempt per query. Score "n of 5"; mastery 4 of 5.
// The data are illustrative. The MicroSim opens on query 1 and waits for the learner.

const NOTES = [
  { id: 'Incident 9 June', x: -270, y: -120 },
  { id: 'Reporting job', x: 0, y: -190 },
  { id: 'Order API', x: 10, y: -30 },
  { id: 'Orders table', x: 280, y: -90 },
  { id: 'Read replica', x: 20, y: 130 },
  { id: 'Design review', x: -270, y: 90 },
  { id: 'Recipe: dal', x: 280, y: 150 }
];
const EDGES = [
  ['Incident 9 June', 'Reporting job'],
  ['Incident 9 June', 'Order API'],
  ['Reporting job', 'Orders table'],
  ['Order API', 'Orders table'],
  ['Read replica', 'Orders table'],
  ['Design review', 'Read replica'],
  ['Design review', 'Order API']
];

const QUERIES = [
  { cypher: "MATCH (:Note {title: 'Design review'})-[:LINKS_TO]->(m)\nRETURN m.title",
    result: ['Read replica', 'Order API'],
    paths: [['Design review', 'Read replica'], ['Design review', 'Order API']],
    why: 'Design review has one outgoing link to each of them.' },
  { cypher: "MATCH (m)-[:LINKS_TO]->(:Note {title: 'Order API'})\nRETURN m.title",
    result: ['Incident 9 June', 'Design review'],
    paths: [['Incident 9 June', 'Order API'], ['Design review', 'Order API']],
    why: 'The arrow points at Order API, so these are its backlinks. Orders table is linked from Order API, the other way.' },
  { cypher: "MATCH (:Note {title: 'Design review'})-[:LINKS_TO*2]->(m)\nRETURN DISTINCT m.title",
    gql: "MATCH (:Note {title: 'Design review'})-[:LINKS_TO]->{2}(m)\nRETURN DISTINCT m.title",
    result: ['Orders table'],
    paths: [['Design review', 'Read replica', 'Orders table'], ['Design review', 'Order API', 'Orders table']],
    why: 'Two paths of exactly two links reach Orders table; DISTINCT reports it once. Notes one link away are not returned.' },
  { cypher: "MATCH (:Note {title: 'Design review'})-[:LINKS_TO*1..2]->(m)\nRETURN DISTINCT m.title",
    gql: "MATCH (:Note {title: 'Design review'})-[:LINKS_TO]->{1,2}(m)\nRETURN DISTINCT m.title",
    result: ['Read replica', 'Order API', 'Orders table'],
    paths: [['Design review', 'Read replica'], ['Design review', 'Order API'], ['Design review', 'Read replica', 'Orders table'], ['Design review', 'Order API', 'Orders table']],
    why: 'Paths of length one and two are both included, and DISTINCT lists Orders table once.' },
  { cypher: "MATCH (n:Note)\nWHERE NOT EXISTS { (n)-[]-() }\nRETURN n.title",
    result: ['Recipe: dal'],
    paths: [],
    why: 'The pattern (n)-[]-() has no arrow, so it matches an edge in either direction. Only Recipe: dal has none.' }
];

let qi = 0;
let selected = new Set();
let ran = false;
let results = [];
let done = false;

const nodes = new vis.DataSet(NOTES.map(n => ({ id: n.id, label: n.id, x: n.x, y: n.y })));
const edges = new vis.DataSet(EDGES.map((e, i) => ({ id: i, from: e[0], to: e[1], label: 'LINKS_TO' })));

const network = new vis.Network(document.getElementById('graph'), { nodes, edges }, {
  physics: false,
  nodes: { shape: 'box', margin: 8, borderWidth: 1.5, font: { size: 15, face: 'system-ui, Helvetica, Arial, sans-serif', color: '#1b1b1b' } },
  edges: { arrows: { to: { enabled: true, scaleFactor: 0.6 } }, smooth: false, width: 1.5,
    font: { size: 11, color: '#777', strokeWidth: 3, strokeColor: '#ffffff', align: 'middle' } },
  interaction: { zoomView: false, dragView: false, dragNodes: false, hover: true, navigationButtons: true, selectConnectedEdges: false }
});

let portrait = null;
function applyLayout() {
  const p = document.getElementById('graph').clientWidth < 520;
  if (p === portrait) return;
  portrait = p;
  nodes.update(NOTES.map(n => ({ id: n.id, x: p ? n.x * 0.55 : n.x, y: p ? n.y * 1.25 : n.y, font: { size: p ? 18 : 15 } })));
}
function fitWithRoom() {
  applyLayout();
  network.fit({ animation: false });
  const sc = network.getScale() * (portrait ? 0.8 : 0.86);
  const pos = network.getViewPosition();
  network.moveTo({ position: { x: pos.x, y: pos.y + (portrait ? 30 : 26) / sc }, scale: sc, animation: false });
}
network.once('afterDrawing', fitWithRoom);
new ResizeObserver(() => { network.redraw(); fitWithRoom(); }).observe(document.getElementById('graph'));

network.on('click', params => {
  network.unselectAll();
  if (!params.nodes.length || ran || done) return;
  const id = params.nodes[0];
  if (selected.has(id)) selected.delete(id); else selected.add(id);
  render();
});

function edgeId(a, b) { return EDGES.findIndex(e => e[0] === a && e[1] === b); }

function paint() {
  const Q = QUERIES[qi];
  const hotEdges = new Set();
  if (ran) Q.paths.forEach(p => { for (let i = 0; i < p.length - 1; i++) hotEdges.add(edgeId(p[i], p[i + 1])); });
  const res = new Set(ran ? Q.result : []);
  nodes.update(NOTES.map(n => {
    let bg = '#e6e6fa', bd = '#6a5acd', bw = 1.5;
    if (selected.has(n.id)) { bg = '#e0ffff'; bd = '#4682b4'; bw = 3; }
    if (ran && res.has(n.id)) { bg = '#dff3e4'; bd = '#2e8b57'; bw = 3; }
    if (ran && selected.has(n.id) && !res.has(n.id)) { bg = '#ffe4e1'; bd = '#b22222'; bw = 3; }
    return { id: n.id, borderWidth: bw, color: { background: bg, border: bd, highlight: { background: bg, border: bd }, hover: { background: bg, border: '#483d8b' } } };
  }));
  edges.update(EDGES.map((e, i) => {
    const hot = hotEdges.has(i);
    const c = hot ? '#2e8b57' : '#8a8aa8';
    return { id: i, width: hot ? 4 : 1.5, color: { color: c, highlight: c, hover: c } };
  }));
}

function run() {
  if (ran || done) return;
  if (!selected.size && qi < 5) { /* an empty prediction is allowed but unusual */ }
  const Q = QUERIES[qi];
  const res = new Set(Q.result);
  const missing = Q.result.filter(r => !selected.has(r));
  const extra = [...selected].filter(s => !res.has(s));
  results[qi] = { ok: !missing.length && !extra.length, missing, extra };
  ran = true;
  render();
}

function next() {
  if (qi < QUERIES.length - 1) { qi++; selected = new Set(); ran = false; }
  else { done = true; selected = new Set(); ran = false; }
  render();
}

function resetAll() {
  qi = 0;
  selected = new Set();
  ran = false;
  results = [];
  done = false;
  render();
}

function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

function render() {
  paint();
  const side = document.getElementById('side');
  const n = results.filter(r => r && r.ok).length;
  let left = '', right = '';
  if (!done) {
    const Q = QUERIES[qi];
    left += '<div class="box"><h2>Query ' + (qi + 1) + ' of 5' + (Q.gql ? ' <span class="muted">Cypher and GQL</span>' : '') + '</h2>' +
      '<pre class="query">' + esc(Q.cypher) + '</pre>' + (Q.gql ? '<pre class="query">' + esc(Q.gql) + '</pre>' : '') +
      '<p><b>Which notes come back?</b> ' + (ran ? '' : 'Click them in the graph, then run the query.') + '</p>' +
      '<p class="chips">' + (selected.size ? [...selected].map(s => '<span>' + s + '</span>').join('') : '<i class="muted">No notes selected.</i>') + '</p>' +
      '<div class="row">' + (ran ? '<button id="next">' + (qi < 4 ? 'Next query' : 'See my score') + '</button>' : '<button id="run">Run the query</button>') + '</div></div>';
  } else {
    left += '<div class="box ' + (n >= 4 ? 'good' : 'bad') + '"><p class="lead">Score: ' + n + ' of 5</p><p>' +
      (n >= 4 ? 'You executed each pattern in your head: direction, path length and DISTINCT all matter.'
        : 'Mastery is 4 of 5. Watch the arrow direction and the path length. Press Reset to try again.') + '</p></div>';
  }
  left += '<div class="row"><button id="reset">Reset</button>' + (results.length ? '<span class="muted">Correct so far: ' + n + ' of ' + results.length + '</span>' : '') + '</div>';
  if (ran) {
    const Q = QUERIES[qi];
    const r = results[qi];
    right += '<div class="box ' + (r.ok ? 'good' : 'bad') + '"><p class="lead">' + (r.ok ? 'Exact match.' : 'Not an exact match.') + '</p>' +
      (r.ok ? '' : (r.missing.length ? '<p><b>Missing:</b> ' + r.missing.join(', ') + '</p>' : '') + (r.extra.length ? '<p><b>Extra:</b> ' + r.extra.join(', ') + '</p>' : '')) +
      '<p>' + Q.why + '</p></div>';
    right += '<div class="box"><h2>Result: ' + Q.result.join(', ') + '</h2>' +
      (Q.paths.length ? '<div class="paths"><p class="muted">Matched paths (green):</p><p>' + Q.paths.map(p => p.join(' → ')).join('<br>') + '</p></div>'
        : '<p class="muted">No path: the result is the note with no edge at all.</p>') + '</div>';
  } else if (!done) {
    right += '<div class="box quiet"><p>Every edge is a LINKS_TO relationship, and every edge has a direction. ' +
      'A pattern with an arrow follows only that direction; a pattern without one matches either.</p></div>';
  } else {
    right += '<div class="box"><h2>Your results</h2><p>' + QUERIES.map((q, i) => (results[i] && results[i].ok ? '✓ ' : '✗ ') +
      'Query ' + (i + 1) + ': ' + q.result.join(', ')).join('<br>') + '</p></div>';
  }
  side.innerHTML = '<div class="col">' + left + '</div><div class="col">' + right + '</div>';
  const bind = (id, fn) => { const el = document.getElementById(id); if (el) el.addEventListener('click', fn); };
  bind('run', run);
  bind('next', next);
  bind('reset', resetAll);
}

const style = document.createElement('style');
style.textContent = 'pre.query { font-family: ui-monospace, Menlo, Consolas, monospace; font-size: 13px; background: #f6f8fa; border: 1px solid gainsboro; ' +
  'border-radius: 6px; padding: 6px 8px; margin: 4px 0 6px; white-space: pre-wrap; word-break: break-word; } ' +
  '@media (max-width: 640px) { .paths { display: none; } pre.query { font-size: 12px; padding: 4px 6px; } }';
document.head.appendChild(style);
document.documentElement.style.setProperty('--sim-h', '812px');
render();
