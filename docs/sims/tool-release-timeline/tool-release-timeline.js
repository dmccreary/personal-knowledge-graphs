// Tool Release Timeline MicroSim (vis-timeline)
// CANVAS_HEIGHT: 816
// Eight dated releases of Obsidian, Notion and Roam from July to December 2026, as in the Chapter 8 tables.
// Clicking an event reveals its detail: release status and source. For three prompts in order ("Which are
// early access?", "Which rest on a secondary source?", "Which opened a path for agents?") the learner
// selects every matching event and checks. Two attempts each; then missed and wrong picks are marked and the
// correct set is shown with "Check the status and source on each event." Score "n of 3"; mastery 3 of 3.

const EVENTS = [
  { id: 1, date: '2026-07-28', tool: 'Roam', short: 'Agent connection', title: 'Roam announces agent connection (MCP)',
    detail: 'An official connection for AI agents to read and write the graph, reported as announced on July 28.',
    status: 'Announced', source: 'Roam ’n’ Around newsletter by William Njau', grade: 'secondary', ea: false, sec: true, agent: true },
  { id: 2, date: '2026-09-15', tool: 'Notion', short: '3.7', title: 'Notion 3.7: skills library and agent SDK beta',
    detail: 'A skills library for agents with export to coding assistants; agents that call other agents; an agent SDK in public beta.',
    status: 'Public release', source: 'Notion release notes', grade: 'primary', ea: false, sec: false, agent: true },
  { id: 3, date: '2026-10-05', tool: 'Obsidian', short: '1.14', title: 'Obsidian 1.14: kanban view for Bases',
    detail: 'Open Markdown files from outside a vault; kanban view for Bases; highlight colors.',
    status: 'Public release', source: 'Obsidian changelog', grade: 'primary', ea: false, sec: false, agent: false },
  { id: 4, date: '2026-10-13', tool: 'Notion', short: '3.8', title: 'Notion 3.8: outside connections and column permissions',
    detail: 'Connections to more than 150 outside tools with admin revocation; column-level permissions in databases; version history for databases.',
    status: 'Public release', source: 'Notion release notes', grade: 'primary', ea: false, sec: false, agent: true },
  { id: 5, date: '2026-11-02', tool: 'Obsidian', short: '1.15', title: 'Obsidian 1.15: commands to add text under a heading',
    detail: 'New Mermaid drawing library; reorderable filters in Bases; URI and command-line commands to add text under a heading.',
    status: 'Public release', source: 'Obsidian changelog', grade: 'primary', ea: false, sec: false, agent: true },
  { id: 6, date: '2026-12-01', tool: 'Notion', short: 'Notetaker', title: 'Notion Notetaker',
    detail: 'Meeting transcripts, summaries and action items.',
    status: 'Public release', source: 'Notion release notes', grade: 'primary', ea: false, sec: false, agent: false },
  { id: 7, date: '2026-12-02', tool: 'Obsidian', short: '1.16.0', title: 'Obsidian 1.16.0: default template and tag renaming',
    detail: 'Date and time picker; default template for new notes; tag renaming; faster startup.',
    status: 'Early access', source: 'Obsidian changelog', grade: 'primary', ea: true, sec: false, agent: false },
  { id: 8, date: '2026-12-09', tool: 'Obsidian', short: '1.16.1', title: 'Obsidian 1.16.1: reorganized menus',
    detail: 'Reorganized file and link menus; searchable file menus.',
    status: 'Early access', source: 'Obsidian changelog', grade: 'primary', ea: true, sec: false, agent: false }
];

const PROMPTS = [
  { q: 'Which are early access?', key: 'ea', why: 'Only Obsidian 1.16.0 and 1.16.1 are early access builds, labeled as such in the changelog.' },
  { q: 'Which rest on a secondary source?', key: 'sec', why: 'Only the Roam event: it comes from a third-party newsletter, not from Roam itself.' },
  { q: 'Which opened a path for agents?', key: 'agent', why: 'The Roam agent connection, the Notion 3.7 agent SDK, Notion 3.8 outside connections and the Obsidian 1.15 commands each let software outside the tool reach the notes.' }
];

let pi = 0;
let selected = new Set();
let focus = null;
let attempts = 0;
let resolved = false;
let results = [];
let feedback = null;
let done = false;

function fmtDate(d) {
  const [y, m, day] = d.split('-').map(Number);
  return ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][m - 1] + ' ' + day + ', ' + y;
}

const groups = new vis.DataSet([
  { id: 'Obsidian', content: 'Obsidian' },
  { id: 'Notion', content: 'Notion' },
  { id: 'Roam', content: 'Roam' }
]);
const items = new vis.DataSet(EVENTS.map(e => ({ id: e.id, group: e.tool, start: e.date, content: e.short, title: e.title })));

const timeline = new vis.Timeline(document.getElementById('graph'), items, groups, {
  start: '2026-07-01', end: '2027-01-01', min: '2026-06-15', max: '2027-01-15',
  zoomable: false, moveable: false, selectable: false, stack: true, showCurrentTime: false, align: 'left',
  height: '100%', margin: { item: { horizontal: 4, vertical: 8 } }, orientation: 'top',
  format: { minorLabels: { month: 'MMM', day: 'D' }, majorLabels: { month: 'YYYY' } }, timeAxis: { scale: 'month', step: 1 }
});
timeline.on('click', props => {
  if (props.item == null) return;
  const id = props.item;
  focus = id;
  if (!resolved && !done) { if (selected.has(id)) selected.delete(id); else selected.add(id); }
  render();
});
new ResizeObserver(() => timeline.redraw()).observe(document.getElementById('graph'));

function paint() {
  const P = PROMPTS[pi];
  items.update(EVENTS.map(e => {
    let cls = '';
    if (resolved && !done) {
      const should = e[P.key];
      if (should && selected.has(e.id)) cls = 'hit';
      else if (should) cls = 'missed';
      else if (selected.has(e.id)) cls = 'wrong';
    } else if (selected.has(e.id)) cls = 'picked';
    if (e.id === focus) cls += ' focus';
    return { id: e.id, className: cls.trim() };
  }));
}

function check() {
  if (resolved || done) return;
  const P = PROMPTS[pi];
  const answer = new Set(EVENTS.filter(e => e[P.key]).map(e => e.id));
  const ok = selected.size === answer.size && [...selected].every(x => answer.has(x));
  attempts++;
  if (ok) {
    results[pi] = true; resolved = true;
    feedback = { kind: 'good', lead: 'Correct.', body: P.why };
  } else if (attempts < 2) {
    const missing = [...answer].filter(x => !selected.has(x)).length;
    const extra = [...selected].filter(x => !answer.has(x)).length;
    feedback = { kind: 'hint', lead: 'Not yet. One attempt left.',
      body: (missing ? missing + (missing > 1 ? ' matching events are' : ' matching event is') + ' missing. ' : '') +
        (extra ? extra + (extra > 1 ? ' selected events do' : ' selected event does') + ' not match. ' : '') + 'Click each event to read its detail.' };
  } else {
    results[pi] = false; resolved = true;
    feedback = { kind: 'bad', lead: 'Check the status and source on each event.',
      body: 'Green: matched. Orange: missed. Red: should not be selected. ' + P.why };
  }
  render();
}

function next() {
  if (pi < PROMPTS.length - 1) { pi++; selected = new Set(); attempts = 0; resolved = false; feedback = null; }
  else {
    done = true; selected = new Set();
    const n = results.filter(r => r).length;
    feedback = { kind: n === 3 ? 'good' : 'bad', lead: 'Score: ' + n + ' of 3.',
      body: n === 3 ? 'A changelog mixes public releases, early access builds and reports from other people. You told them apart.'
        : 'Mastery is 3 of 3. Not every item on a changelog is equally available or equally well sourced. Press Reset to try again.' };
  }
  render();
}

function resetAll() { pi = 0; selected = new Set(); focus = null; attempts = 0; resolved = false; results = []; feedback = null; done = false; render(); }

function detailHtml(id, brief) {
  const e = EVENTS.find(x => x.id === id);
  return '<h2>' + e.title + '</h2><p class="muted">' + fmtDate(e.date) + '</p>' + (brief ? '' : '<p>' + e.detail + '</p>') +
    '<p><b>Status:</b> ' + e.status + '<br><b>Source:</b> ' + e.source + ' (' + e.grade + ')</p>';
}

function render() {
  paint();
  const side = document.getElementById('side');
  let left = '', right = '';
  if (!done) {
    const P = PROMPTS[pi];
    left += '<div class="box"><h2>Prompt ' + (pi + 1) + ' of 3</h2><p><b>' + P.q + '</b> Select every matching event on the timeline.</p>' +
      '<p class="chips">' + (selected.size ? [...selected].sort((a, b) => a - b).map(id => '<span>' + EVENTS.find(e => e.id === id).title.split(':')[0] + '</span>').join('') : '<i class="muted">No events selected.</i>') + '</p>' +
      (resolved ? '' : '<p class="muted">Attempts left: ' + (2 - attempts) + '.</p>') +
      '<div class="row">' + (resolved ? '<button id="next">' + (pi < 2 ? 'Next prompt' : 'See my score') + '</button>' : '<button id="check">Check my selection</button>') + '</div></div>';
  } else {
    left += '<div class="box"><h2>All three prompts done</h2><p>Click any event to read its detail again.</p></div>';
  }
  left += '<div class="row"><button id="reset">Reset</button>' + (results.length ? '<span class="muted">Correct so far: ' + results.filter(r => r).length + ' of ' + results.length + '</span>' : '') + '</div>';
  if (feedback) right += '<div class="box ' + feedback.kind + '"><p class="lead">' + feedback.lead + '</p>' + (feedback.body ? '<p>' + feedback.body + '</p>' : '') + '</div>';
  const narrow = window.innerWidth < 640;
  if (focus) right += '<div class="box">' + detailHtml(focus, narrow && feedback && feedback.kind !== 'good') + '</div>';
  else if (!feedback) right += '<div class="box quiet"><p>Click an event to reveal its detail and to select it. Click it again to remove it from your selection.</p></div>';
  side.innerHTML = '<div class="col">' + left + '</div><div class="col">' + right + '</div>';
  const bind = (id, fn) => { const el = document.getElementById(id); if (el) el.addEventListener('click', fn); };
  bind('check', check);
  bind('next', next);
  bind('reset', resetAll);
}

const style = document.createElement('style');
style.textContent = [
  '#graph { padding: 0; overflow: hidden; }',
  '.vis-timeline { border: none; font-family: system-ui, Helvetica, Arial, sans-serif; }',
  '.vis-item { background: #e6e6fa; border-color: #6a5acd; color: #1b1b1b; font-size: 14px; cursor: pointer; border-radius: 6px; }',
  '.vis-item.picked { background: #e0ffff; border-color: #4682b4; border-width: 2px; }',
  '.vis-item.hit { background: #dff3e4; border-color: #2e8b57; border-width: 2px; }',
  '.vis-item.missed { background: #ffe9c7; border-color: #d2691e; border-width: 2px; }',
  '.vis-item.wrong { background: #ffe4e1; border-color: #b22222; border-width: 2px; }',
  '.vis-item.focus { box-shadow: 0 0 0 2px #483d8b; }',
  '.vis-item .vis-item-content { padding: 3px 6px; }',
  '.vis-labelset .vis-label .vis-inner { font-weight: 600; padding: 6px 8px; }',
  '.vis-time-axis .vis-text { font-size: 13px; }',
  '@media (max-width: 640px) { .vis-item { font-size: 12px; } .vis-item .vis-item-content { padding: 2px 4px; } .vis-labelset .vis-label .vis-inner { padding: 4px 4px; font-size: 13px; } .vis-time-axis .vis-text { font-size: 11px; } }'
].join('\n');
document.head.appendChild(style);
document.documentElement.style.setProperty('--sim-h', '816px');
document.documentElement.style.setProperty('--graph-min', '220px');
render();
