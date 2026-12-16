// Private to Shared Merge MicroSim (vis-network)
// CANVAS_HEIGHT: 830
// A private note, "Fix for report timeouts", links to five notes. Before it is published to the team's
// shared graph, the learner chooses an action for each link: Link to shared entity, Publish the target too,
// Replace with a short definition, or Remove the link (one attempt each). The learner's own choice is applied
// to a shared-graph preview, which marks duplicates, broken links and disclosures; publishing a target also
// brings its links along. Feedback gives the right action and the reason; the end shows a Publish preview of
// what will leave and the score "n of 5". Mastery: 4 of 5. The notes are synthetic.

const NOTE = 'Fix for report timeouts';
const ACTIONS = ['Link to shared entity', 'Publish the target too', 'Replace with a short definition', 'Remove the link'];
const SHORT = ['Link to shared', 'Publish target', 'Short definition', 'Remove link'];

const LINKS = [
  { id: 'rr', target: 'Read replica', facts: 'A canonical shared entry for Read replica already exists.', answer: 0, why: 'No need to copy: link to the canonical entry.' },
  { id: 'sam', target: 'Sam', facts: 'The directory has three Sams: Sam Rivera, Sam Okafor and Sam Lee. This one is Sam Rivera.', answer: 0, why: 'Resolve the name to the right identifier, Sam Rivera.' },
  { id: 'mc', target: 'month close', facts: 'A private note. A two-line neutral definition would do. It links to six other private notes.', answer: 2, why: 'A short definition keeps the meaning without dragging its six private links along.' },
  { id: 'rb', target: 'Timeout runbook', facts: 'A private note written for the team. It has no private links.', answer: 1, why: 'Readers need it, and it is safe to share.' },
  { id: 'dv', target: 'my doubts about vendor tooling', facts: 'A private opinion.', answer: 3, why: 'The title alone discloses the opinion, so the link has to go.' }
];

// outcome of each action for each link: [kind, text]; kinds: ok, dup, broken, leak, lost, inline
const OUTCOME = {
  rr: [['ok', 'links to the canonical Read replica'], ['dup', 'a second, private copy of Read replica appears'], ['lost', 'the meaning stays, but the link to the shared entry is gone'], ['lost', 'readers lose the connection to Read replica']],
  sam: [['ok', 'links to Sam Rivera in the directory'], ['dup', 'your private note “Sam” appears: which of the three Sams?'], ['lost', 'a definition cannot say which person is meant'], ['lost', 'readers lose who did the work']],
  mc: [['broken', 'broken link: there is no shared month close entry'], ['leak', 'month close and its six private links are published'], ['inline', 'a two-line definition replaces the link'], ['lost', 'readers lose what month close means']],
  rb: [['broken', 'broken link: there is no shared Timeout runbook'], ['ok', 'the runbook is published with the fix'], ['lost', 'a definition is no substitute for the procedure'], ['lost', 'readers lose the runbook they need']],
  dv: [['leak', 'broken link, and its title discloses your opinion'], ['leak', 'your private opinion is published'], ['leak', 'the definition still discloses the opinion'], ['ok', 'nothing about it leaves']]
};
const KIND_STYLE = {
  ok: { bg: '#dff3e4', bd: '#2e8b57', dash: false, word: 'fine' },
  inline: { bg: '#dff3e4', bd: '#2e8b57', dash: [4, 3], word: 'fine' },
  dup: { bg: '#ffe9c7', bd: '#d2691e', dash: false, word: 'duplicate' },
  broken: { bg: '#ffffff', bd: '#b22222', dash: [6, 4], word: 'broken link' },
  leak: { bg: '#ffe4e1', bd: '#b22222', dash: false, word: 'disclosure' },
  lost: { bg: '#f0f0f0', bd: '#888888', dash: [2, 3], word: 'meaning lost' }
};

let li = 0;
let choices = [];      // action index per link
let view = 'private';  // private or shared
let done = false;

const nodes = new vis.DataSet();
const edges = new vis.DataSet();
const network = new vis.Network(document.getElementById('graph'), { nodes, edges }, {
  physics: false,
  nodes: { shape: 'box', margin: 8, borderWidth: 1.5, widthConstraint: { maximum: 165 },
    font: { size: 14, face: 'system-ui, Helvetica, Arial, sans-serif', color: '#1b1b1b' } },
  edges: { arrows: { to: { enabled: true, scaleFactor: 0.55 } }, smooth: false, width: 1.5,
    font: { size: 11, color: '#555', strokeWidth: 3, strokeColor: '#ffffff', align: 'middle' } },
  interaction: { zoomView: false, dragView: false, dragNodes: false, hover: false, selectable: false, navigationButtons: true }
});

let portrait = false;
function fitWithRoom() {
  portrait = document.getElementById('graph').clientWidth < 520;
  network.fit({ animation: false });
  const sc = network.getScale() * (portrait ? 0.82 : 0.88);
  const pos = network.getViewPosition();
  network.moveTo({ position: { x: pos.x, y: pos.y + (portrait ? 36 : 26) / sc }, scale: sc, animation: false });
}
new ResizeObserver(() => { network.redraw(); buildGraph(); }).observe(document.getElementById('graph'));

function boxColor(bg, bd) { return { background: bg, border: bd, highlight: { background: bg, border: bd }, hover: { background: bg, border: bd } }; }

// Three columns: the note, its five link targets, and what lies beyond them (shared entries or private notes)
function buildGraph() {
  portrait = document.getElementById('graph').clientWidth < 520;
  const N = [], E = [];
  const sx = portrait ? 0.5 : 1;
  const X0 = -260 * sx, X1 = 40 * sx, X2 = 330 * sx;
  const gap = portrait ? 100 : 88;
  const ys = LINKS.map((l, i) => (i - 2) * gap);
  const f = portrait ? 16 : 14;
  const small = portrait ? 14 : 12;
  network.setOptions({ nodes: { widthConstraint: { maximum: portrait ? 118 : 165 } } });
  const privGroup = (danger) => {
    N.push({ id: 'mcp', label: '6 private notes', x: X2, y: ys[2], font: { size: small, color: danger ? '#b22222' : '#7a6a3a' },
      color: boxColor(danger ? '#ffe4e1' : '#fffdf0', danger ? '#b22222' : '#c8b070'), shapeProperties: { borderDashes: danger ? false : [4, 3] } });
    E.push({ from: 'mc', to: 'mcp', color: { color: danger ? '#b22222' : '#c8b070' }, width: danger ? 2 : 1 });
  };
  if (view === 'private') {
    N.push({ id: 'note', label: NOTE + '\n(private)', x: X0, y: 0, color: boxColor('#fff8dc', '#b8860b'), font: { bold: true, size: f } });
    LINKS.forEach((l, i) => {
      const cur = !done && i === li;
      N.push({ id: l.id, label: l.target, x: X1, y: ys[i], borderWidth: cur ? 3.5 : 1.5, font: { size: f },
        color: cur ? boxColor('#e0ffff', '#4682b4') : boxColor('#fff8dc', '#b8860b') });
      E.push({ from: 'note', to: l.id, color: { color: cur ? '#4682b4' : '#b8a060' }, width: cur ? 3 : 1.5 });
    });
    privGroup(false);
  } else {
    N.push({ id: 'note', label: NOTE + '\n(published)', x: X0, y: 0, color: boxColor('#e6e6fa', '#6a5acd'), font: { bold: true, size: f } });
    N.push({ id: 'S_rr', label: 'Read replica\n(shared)', x: X2, y: ys[0], font: { size: small }, color: boxColor('#eef3ff', '#5a6fb5') });
    ['Sam Rivera', 'Sam Okafor', 'Sam Lee'].forEach((nm, k) => N.push({ id: 'S_sam' + k, label: nm, x: X2, y: ys[1] + (k - 1) * (portrait ? 30 : 26),
      font: { size: small - 1 }, margin: 4, color: boxColor('#eef3ff', '#5a6fb5') }));
    LINKS.forEach((l, i) => {
      const c = choices[i];
      if (c === undefined) {
        N.push({ id: l.id, label: l.target + '\n(not decided)', x: X1, y: ys[i], color: boxColor('#ffffff', '#bbbbbb'), shapeProperties: { borderDashes: [3, 3] }, font: { color: '#999', size: small } });
        E.push({ from: 'note', to: l.id, dashes: [3, 3], color: { color: '#cccccc' } });
        return;
      }
      const kind = OUTCOME[l.id][c][0];
      const st = KIND_STYLE[kind];
      if (l.id === 'rr' && c === 0) { E.push({ from: 'note', to: 'S_rr', color: { color: '#2e8b57' }, width: 3 }); return; }
      if (l.id === 'sam' && c === 0) { E.push({ from: 'note', to: 'S_sam0', color: { color: '#2e8b57' }, width: 3 }); return; }
      if (c === 3) {
        N.push({ id: l.id, label: l.target + '\n(link removed)', x: X1, y: ys[i], color: boxColor(st.bg, st.bd), shapeProperties: { borderDashes: st.dash }, font: { color: kind === 'ok' ? '#2e6b47' : '#666', size: small } });
        return;
      }
      const label = c === 2 ? l.target + ': definition' : l.target;
      N.push({ id: l.id, label: label + '\n' + st.word, x: X1, y: ys[i], borderWidth: 2, font: { size: f }, color: boxColor(st.bg, st.bd), shapeProperties: { borderDashes: st.dash } });
      E.push({ from: 'note', to: l.id, color: { color: st.bd }, width: 2, dashes: kind === 'broken' });
      if (l.id === 'mc' && c === 1) privGroup(true);
      if (l.id === 'sam' && c === 1) E.push({ from: l.id, to: 'S_sam1', dashes: [2, 4], label: 'which?', color: { color: '#d2691e' }, arrows: { to: { enabled: false } } });
      if (l.id === 'rr' && c === 1) E.push({ from: l.id, to: 'S_rr', dashes: [2, 4], label: 'same?', color: { color: '#d2691e' }, arrows: { to: { enabled: false } } });
    });
  }
  nodes.clear();
  edges.clear();
  nodes.add(N);
  edges.add(E);
  requestAnimationFrame(fitWithRoom);
}

function endDot(t) { return /[.?!]$/.test(t) ? t : t + '.'; }

function choose(a) {
  if (done || choices[li] !== undefined) return;
  choices[li] = a;
  view = 'shared';
  render();
}

function next() {
  if (li < LINKS.length - 1) { li++; view = 'private'; }
  else { done = true; view = 'shared'; }
  render();
}

function resetAll() { li = 0; choices = []; view = 'private'; done = false; render(); }

function render() {
  buildGraph();
  const side = document.getElementById('side');
  const n = choices.filter((c, i) => c === LINKS[i].answer).length;
  let left = '', right = '';
  if (!done) {
    const L = LINKS[li];
    const c = choices[li];
    left += '<div class="box"><h2>Link ' + (li + 1) + ' of 5: ' + L.target + '</h2><p>' + L.facts + '</p>' +
      '<div class="actions">' + ACTIONS.map((a, k) => {
        let cls = 'choice';
        if (c !== undefined) cls += k === L.answer ? ' right' : (k === c ? ' wrong' : '');
        return '<button class="' + cls + '" data-a="' + k + '"' + (c !== undefined ? ' disabled' : '') + '>' + a + '</button>';
      }).join('') + '</div>' +
      (c !== undefined ? '<div class="row" style="margin-top:8px"><button id="next">' + (li < 4 ? 'Next link' : 'Publish preview') + '</button></div>' : '') + '</div>';
  } else {
    left += '<div class="box ' + (n >= 4 ? 'good' : 'bad') + '"><p class="lead">Score: ' + n + ' of 5</p><p>' +
      (n >= 4 ? 'Each link got the action its target needed: no copies, no broken links, nothing private.'
        : 'Mastery is 4 of 5. Copying text alone breaks links; copying everything drags in private material. Press Reset to try again.') + '</p></div>';
  }
  left += '<div class="row"><button id="view">Show the ' + (view === 'private' ? 'shared preview' : 'private graph') + '</button><button id="reset">Reset</button></div>';
  if (!done && choices[li] !== undefined) {
    const L = LINKS[li];
    const c = choices[li];
    const ok = c === L.answer;
    const [kind, txt] = OUTCOME[L.id][c];
    right += '<div class="box ' + (ok ? 'good' : 'bad') + '"><p class="lead">' + (ok ? 'Right: ' + ACTIONS[L.answer] + '.' : 'Better: ' + ACTIONS[L.answer] + '.') + '</p><p>' + L.why + '</p></div>';
    right += '<div class="box"><h2>In the shared graph</h2><p>Your choice: ' + endDot(txt) + '</p></div>';
  } else if (!done) {
    right += '<div class="box quiet"><p><b>What will your team see when you press publish?</b> ' +
      'Read the facts about this link, then choose what happens to it.</p></div>';
  } else {
    right += '<div class="box"><h2>Publish preview</h2><p>' + LINKS.map((l, i) => {
      const [kind, txt] = OUTCOME[l.id][choices[i]];
      const okk = kind === 'ok' || kind === 'inline';
      return (okk ? '✓ ' : '⚠ ') + '<b>' + l.target + '</b>: ' + endDot(txt);
    }).join('<br>') + '</p></div>';
  }
  right += '<p class="muted">' + (view === 'private' ? 'Private graph: your note and what it links to.' : 'Shared preview: green is fine, orange a duplicate, red a broken link or disclosure, gray lost meaning.') + '</p>';
  side.innerHTML = '<div class="col">' + left + '</div><div class="col">' + right + '</div>';
  side.querySelectorAll('button[data-a]').forEach(b => b.addEventListener('click', () => choose(Number(b.dataset.a))));
  const bind = (id, fn) => { const el = document.getElementById(id); if (el) el.addEventListener('click', fn); };
  bind('next', next);
  bind('reset', resetAll);
  bind('view', () => { view = view === 'private' ? 'shared' : 'private'; render(); });
}

const style = document.createElement('style');
style.textContent = '.actions { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; } .actions button { font-size: 14px; padding: 6px 8px; }';
document.head.appendChild(style);
document.documentElement.style.setProperty('--sim-h', '830px');
render();
