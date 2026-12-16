// LLM Wiki Operations MicroSim (Mermaid)
// CANVAS_HEIGHT: 700
// The LLM wiki pattern has three layers (raw sources; wiki pages with the index and log; the schema file)
// and three operations (ingest, query, lint). For each operation the learner predicts which layers it reads
// and which it writes, then the diagram shows the actual path: dashed arrows for reads, a solid arrow for
// writes. One attempt each, with the explanation. Score "n of 3"; mastery 3 of 3. Clicking a layer shows
// what it holds. No operation writes to raw sources or to the schema. Opens static on the layers.

const LAYERS = [
  { id: 'Raw', name: 'Raw sources', holds: 'Original documents, such as articles, papers or transcripts. The agent may read them and never changes them, so every claim in the wiki can be checked against what arrived.' },
  { id: 'Wiki', name: 'Wiki pages, index and log', holds: 'The pages the model maintains: summaries, concept pages and links. index.md catalogues the pages; log.md records in date order what was ingested and changed.' },
  { id: 'Schema', name: 'Schema file', holds: 'The file, such as CLAUDE.md or AGENTS.md, that tells the model how the wiki is organized and what rules to follow. People edit it; the operations only read it.' }
];

const OPS = [
  { id: 'Ingest', reads: ['Raw', 'Wiki', 'Schema'], writes: ['Wiki'],
    readText: 'the schema, the new raw source and the affected wiki pages', writeText: 'wiki pages, the index and the log',
    why: 'The source is read and never changed.' },
  { id: 'Query', reads: ['Wiki', 'Schema'], writes: ['Wiki'],
    readText: 'the schema, the index and the relevant wiki pages', writeText: 'optionally a new wiki page',
    why: 'A useful answer can be saved back to the wiki as a new page.' },
  { id: 'Lint', reads: ['Wiki', 'Schema'], writes: ['Wiki'],
    readText: 'the schema and the wiki pages', writeText: 'fixes or a report on wiki pages, and the log',
    why: 'It looks for contradictions, stale claims, orphan pages and missing links.' }
];

let phase = 'intro'; // intro, predict, shown, done
let oi = 0;
let pred = { reads: new Set(), writes: new Set() };
let results = [];
let focus = null;
let renderCount = 0;

mermaid.initialize({ startOnLoad: false, theme: 'base', securityLevel: 'loose',
  flowchart: { useMaxWidth: true, htmlLabels: true, curve: 'basis', nodeSpacing: 30, rankSpacing: 60, padding: 10 },
  themeVariables: { fontFamily: 'system-ui, Helvetica, Arial, sans-serif', fontSize: '16px' } });

function diagramSource() {
  const L = ['flowchart TD'];
  L.push('  Raw["Raw sources"]');
  L.push('  Schema["Schema file"]');
  L.push('  Wiki["Wiki pages<br/><small>index.md · log.md</small>"]');
  const op = OPS[oi];
  const showOp = phase !== 'intro' && phase !== 'done';
  if (showOp) L.push('  Op(["' + op.id + '"])');
  const styles = [];
  let e = 0;
  if (phase === 'shown') {
    op.reads.forEach(r => { L.push('  ' + r + ' -. reads .-> Op'); styles.push('  linkStyle ' + (e++) + ' stroke:#1f4fd1,stroke-width:2px'); });
    op.writes.forEach(w => { L.push('  Op == writes ==> ' + w); styles.push('  linkStyle ' + (e++) + ' stroke:#d2691e,stroke-width:3px'); });
  } else if (showOp) {
    L.push('  Raw ~~~ Op');
    L.push('  Schema ~~~ Op');
    L.push('  Op ~~~ Wiki');
  } else {
    L.push('  Raw ~~~ Wiki');
    L.push('  Schema ~~~ Wiki');
  }
  L.push('  classDef layer fill:#e6e6fa,stroke:#6a5acd,stroke-width:2px,color:#1b1b1b,font-size:16px');
  L.push('  classDef locked fill:#f2f2f2,stroke:#777,stroke-width:2px,color:#1b1b1b,font-size:16px');
  L.push('  classDef focus fill:#e0ffff,stroke:#4682b4,stroke-width:3px,color:#1b1b1b,font-size:16px');
  L.push('  classDef op fill:#fff1d6,stroke:#c27c0e,stroke-width:2px,color:#1b1b1b,font-size:17px');
  L.push('  class Wiki layer');
  L.push('  class Raw,Schema ' + (phase === 'done' ? 'locked' : 'layer'));
  if (focus) L.push('  class ' + focus + ' focus');
  if (showOp) L.push('  class Op op');
  return L.concat(styles).join('\n');
}

async function drawDiagram() {
  const el = document.getElementById('graph');
  try {
    const { svg } = await mermaid.render('wiki' + (renderCount++), diagramSource());
    el.innerHTML = svg;
  } catch (err) { el.textContent = 'Diagram error: ' + err.message; return; }
  const s = el.querySelector('svg');
  s.style.maxWidth = '100%';
  s.style.maxHeight = (el.clientHeight - 16) + 'px';
  s.setAttribute('role', 'img');
  s.setAttribute('aria-label', 'Three layers of an LLM wiki: raw sources, wiki pages with index and log, and the schema file.');
  LAYERS.forEach(ly => {
    const node = el.querySelector('g.node[id*="-' + ly.id + '-"]');
    if (!node) return;
    node.style.cursor = 'pointer';
    node.setAttribute('tabindex', '0');
    node.setAttribute('role', 'button');
    node.setAttribute('aria-label', ly.name);
    const go = () => { focus = ly.id; render(); };
    node.addEventListener('click', go);
    node.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); go(); } });
  });
}

function sameSet(a, b) { return a.size === b.length && b.every(x => a.has(x)); }

function check() {
  const op = OPS[oi];
  const ok = sameSet(pred.reads, op.reads) && sameSet(pred.writes, op.writes);
  results[oi] = ok;
  phase = 'shown';
  render();
}

function diffText(op) {
  const out = [];
  LAYERS.forEach(ly => {
    const r = op.reads.includes(ly.id), w = op.writes.includes(ly.id);
    if (r && !pred.reads.has(ly.id)) out.push('it does read ' + ly.name.toLowerCase());
    if (!r && pred.reads.has(ly.id)) out.push('it does not read ' + ly.name.toLowerCase());
    if (w && !pred.writes.has(ly.id)) out.push('it does write ' + ly.name.toLowerCase());
    if (!w && pred.writes.has(ly.id)) out.push('it never writes ' + ly.name.toLowerCase());
  });
  return out.length ? 'Not quite: ' + out.join('; ') + '.' : '';
}

function render() {
  drawDiagram();
  const side = document.getElementById('side');
  let html = '';
  const n = results.filter(r => r).length;
  if (phase === 'intro') {
    html += '<div class="box"><h2>Which of these may the model never change?</h2><p>An LLM wiki has three layers. Click each layer to read what it holds, ' +
      'then predict what each operation reads and writes.</p><div class="row"><button id="start">Start with ingest</button></div></div>';
  } else if (phase === 'predict' || phase === 'shown') {
    const op = OPS[oi];
    const dis = phase === 'shown' ? ' disabled' : '';
    html += '<div class="box"><h2>Operation ' + (oi + 1) + ' of 3: ' + op.id + '</h2>' +
      (phase === 'predict' ? '<p>Tick what ' + op.id.toLowerCase() + ' reads and what it writes.</p>' : '') +
      '<table class="pred"><tr><th></th><th>Reads</th><th>Writes</th></tr>' +
      LAYERS.map(ly => {
        const mark = (kind) => {
          if (phase !== 'shown') return '';
          const truth = op[kind].includes(ly.id);
          const mine = pred[kind].has(ly.id);
          return truth === mine ? ' class="ok"' : ' class="no"';
        };
        return '<tr><td>' + ly.name + '</td>' +
          '<td' + mark('reads') + '><input type="checkbox" data-k="reads" data-l="' + ly.id + '"' + (pred.reads.has(ly.id) ? ' checked' : '') + dis + ' aria-label="' + op.id + ' reads ' + ly.name + '"></td>' +
          '<td' + mark('writes') + '><input type="checkbox" data-k="writes" data-l="' + ly.id + '"' + (pred.writes.has(ly.id) ? ' checked' : '') + dis + ' aria-label="' + op.id + ' writes ' + ly.name + '"></td></tr>';
      }).join('') + '</table>' +
      '<div class="row" style="margin-top:6px">' + (phase === 'predict' ? '<button id="check">Show the path</button>' : '<button id="next">' + (oi < 2 ? 'Next operation' : 'See my score') + '</button>') + '</div></div>';
    if (phase === 'shown') {
      const ok = results[oi];
      html += '<div class="box ' + (ok ? 'good' : 'bad') + '"><p class="lead">' + (ok ? 'Correct.' : diffText(op)) + '</p>' +
        '<p>' + op.id + ' reads ' + op.readText + ' and writes ' + op.writeText + '. ' + op.why + '</p></div>';
    }
  } else {
    html += '<div class="box ' + (n === 3 ? 'good' : 'bad') + '"><p class="lead">Score: ' + n + ' of 3</p><p>No operation writes to raw sources or to the schema: those are the layers the model may never change (gray). ' +
      (n === 3 ? 'You know the role of each layer.' : 'Mastery is 3 of 3. Press Reset to try again.') + '</p></div>';
  }
  html += '<div class="row"><button id="reset">Reset</button>' + (results.length ? '<span class="muted">Correct so far: ' + n + ' of ' + results.length + '</span>' : '') + '</div>';
  if (focus && phase !== 'shown') {
    const ly = LAYERS.find(l => l.id === focus);
    html += '<div class="box"><h2>' + ly.name + '</h2><p>' + ly.holds + '</p></div>';
  } else if (phase === 'intro') {
    html += '<div class="box quiet"><p>Dashed arrows will show reads and a solid arrow writes.</p></div>';
  }
  side.innerHTML = html;
  side.querySelectorAll('input[type=checkbox]').forEach(cb => cb.addEventListener('change', () => {
    const set = pred[cb.dataset.k];
    if (cb.checked) set.add(cb.dataset.l); else set.delete(cb.dataset.l);
  }));
  const bind = (id, fn) => { const el = document.getElementById(id); if (el) el.addEventListener('click', fn); };
  bind('start', () => { phase = 'predict'; oi = 0; pred = { reads: new Set(), writes: new Set() }; render(); });
  bind('check', check);
  bind('next', () => {
    if (oi < 2) { oi++; phase = 'predict'; pred = { reads: new Set(), writes: new Set() }; }
    else phase = 'done';
    render();
  });
  bind('reset', () => { phase = 'intro'; oi = 0; pred = { reads: new Set(), writes: new Set() }; results = []; focus = null; render(); });
}

const style = document.createElement('style');
style.textContent = '#graph { display: flex; align-items: center; justify-content: center; padding: 8px; overflow: hidden; } ' +
  '#graph small { font-size: 13px; color: #333; } #graph .node:focus { outline: 2px solid #483d8b; } ' +
  'table.pred { border-collapse: collapse; width: 100%; font-size: 14px; } table.pred th, table.pred td { padding: 3px 6px; border-bottom: 1px solid #e3e3e3; } ' +
  'table.pred th { text-align: center; font-weight: 600; } table.pred td + td { text-align: center; width: 64px; } ' +
  'table.pred input { width: 18px; height: 18px; } table.pred td.ok { background: #dff3e4; } table.pred td.no { background: #ffe4e1; }';
document.head.appendChild(style);
document.documentElement.style.setProperty('--sim-h', '700px');
document.documentElement.style.setProperty('--graph-h', '600px');
document.documentElement.style.setProperty('--graph-h-narrow', '246px');
let lastW = 0;
new ResizeObserver(() => { const w = document.getElementById('graph').clientWidth; if (Math.abs(w - lastW) > 30) { lastW = w; drawDiagram(); } }).observe(document.getElementById('graph'));
render();
