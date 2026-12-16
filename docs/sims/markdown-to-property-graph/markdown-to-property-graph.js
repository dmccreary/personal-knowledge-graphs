// Markdown to Property Graph MicroSim (p5.js)
// CANVAS_HEIGHT: 936
// Two synthetic Markdown notes and a five-rule mapping. Before conversion the learner predicts the number of
// vertices (4) and edges (3) and ticks what the mapping loses (only body prose). Two attempts with hints
// ("Count the unresolved links." / "Check the code span and each property."). After the prediction is
// resolved, Next rule builds the graph one rule at a time and highlights the parts of each note the rule uses.
// Mastery: all three parts correct within two attempts. The MicroSim opens static and waits for the learner.

// Canvas dimensions
let canvasWidth = 400;
let drawHeight = 760;
let controlHeight = 176;
let canvasHeight = drawHeight + controlHeight;
let margin = 12;
let containerWidth;

// note tokens: [text, tag]; tags: file, key, prop, linkprop, bodylink, codelink, body
const NOTES = [
  [
    [['Order API.md', 'file']],
    [['---', 'fence']],
    [['type:', 'key'], [' System', 'prop']],
    [['tier:', 'key'], [' 1', 'prop']],
    [['reads:', 'key'], [' "[[Orders table]]"', 'linkprop']],
    [['---', 'fence']],
    [['Owned by', 'body'], [' [[Sam Rivera]]', 'bodylink'], ['. Locks noted in', 'body'], [' [[Incident 9 June]]', 'bodylink'], ['.', 'body']]
  ],
  [
    [['Orders table.md', 'file']],
    [['---', 'fence']],
    [['type:', 'key'], [' Data store', 'prop']],
    [['aliases:', 'key'], [' orders', 'prop']],
    [['---', 'fence']],
    [['Primary order data. See', 'body'], [' `[[not a link]]`', 'codelink'], [' in code.', 'body']]
  ]
];

const RULES = [
  'One vertex per file.',
  'Each link-valued property becomes an edge typed by the property name.',
  'Each body wiki link becomes a LINKS_TO edge.',
  'Links inside code are ignored.',
  'Each unresolved link creates one placeholder vertex.'
];

const STEPS = [
  { title: 'Rule 1: one vertex per file', tags: ['file'], text: 'Two files, so two vertices. Plain properties stay on the vertex: aliases becomes a list and tier a number.' },
  { title: 'Rule 2: link-valued property becomes an edge', tags: ['linkprop'], text: 'reads: "[[Orders table]]" becomes a READS edge from Order API to Orders table.' },
  { title: 'Rules 3 and 5: body links and placeholders', tags: ['bodylink'], text: 'Each body link becomes LINKS_TO. Sam Rivera and Incident 9 June have no file, so each gets a placeholder vertex.' },
  { title: 'Rule 4: links inside code are ignored', tags: ['codelink'], text: 'The link inside the code span is text, not a link, so it makes no edge and no vertex.' },
  { title: 'Result: 4 vertices, 3 edges', tags: ['body'], text: 'Lost: the order and wording of the body text. The mapping has no place for prose unless it is stored as a property.' }
];

const LOSSES = ['body prose', 'aliases', 'tier value', 'note titles'];

let vInput, eInput, lossBoxes = [];
let checkButton, nextButton, resetButton;
let attempts = 0;
let resolved = false;
let solved = false;
let step = -1; // -1 before building
let feedback = null;
let L = {};

function setup() {
  updateCanvasSize();
  const canvas = createCanvas(canvasWidth, canvasHeight);
  canvas.parent(document.querySelector('main'));
  vInput = createInput('', 'number');
  vInput.attribute('aria-label', 'Predicted number of vertices');
  vInput.attribute('min', '0');
  eInput = createInput('', 'number');
  eInput.attribute('aria-label', 'Predicted number of edges');
  eInput.attribute('min', '0');
  LOSSES.forEach(t => {
    const cb = createCheckbox(' ' + t, false);
    cb.style('font-size', '15px');
    lossBoxes.push(cb);
  });
  checkButton = createButton('Check prediction');
  checkButton.elt.addEventListener('click', checkPrediction);
  nextButton = createButton('Next rule');
  nextButton.elt.addEventListener('click', nextRule);
  resetButton = createButton('Reset');
  resetButton.elt.addEventListener('click', resetSim);
  positionControls();
  describe('Two Markdown notes, Order API and Orders table, and a five-rule mapping to a property graph. Predict the number of ' +
    'vertices and edges and what is lost, then build the graph one rule at a time.');
  noLoop();
}

function positionControls() {
  const y0 = drawHeight + 10;
  vInput.position(margin + 78, y0);
  vInput.size(56, 26);
  eInput.position(margin + 78 + 56 + 76, y0);
  eInput.size(56, 26);
  const narrow = canvasWidth < 560;
  const lx = margin + 50;
  const colW = narrow ? Math.floor((canvasWidth - lx - margin) / 2) : Math.floor((canvasWidth - lx - margin) / 4);
  lossBoxes.forEach((cb, i) => {
    const col = narrow ? i % 2 : i;
    const row = narrow ? Math.floor(i / 2) : 0;
    cb.position(lx + col * colW, y0 + 44 + row * 28);
  });
  const by = drawHeight + controlHeight - 52;
  const bw = Math.floor((canvasWidth - 4 * margin) / 3);
  [checkButton, nextButton, resetButton].forEach((b, i) => {
    b.position(margin + i * (bw + margin), by);
    b.size(bw, 40);
  });
  checkButton.html(canvasWidth < 480 ? 'Check' : 'Check prediction');
  checkButton.elt.disabled = resolved;
  nextButton.elt.disabled = !resolved || step >= STEPS.length - 1;
  nextButton.html(step < 0 ? 'Build: rule 1' : 'Next rule');
  [vInput, eInput].forEach(inp => { inp.elt.disabled = resolved; });
  lossBoxes.forEach(cb => { cb.elt.querySelector('input').disabled = resolved; });
}

function checkPrediction() {
  if (resolved) return;
  const v = parseInt(vInput.value(), 10);
  const e = parseInt(eInput.value(), 10);
  if (isNaN(v) || isNaN(e)) {
    feedback = { kind: 'hint', lead: 'Enter both counts first.', body: 'Type a whole number of vertices and of edges, then check.' };
    redraw();
    return;
  }
  attempts++;
  const vOk = v === 4;
  const eOk = e === 3;
  const picks = lossBoxes.map(cb => cb.checked());
  const lOk = picks[0] && !picks[1] && !picks[2] && !picks[3];
  if (vOk && eOk && lOk) {
    solved = true;
    resolved = true;
    feedback = { kind: 'good', lead: 'Correct: 4 vertices, 3 edges, and only the body prose is lost.', body: 'Press Build to watch the mapping produce that graph, one rule at a time.' };
  } else {
    const hints = [];
    if (!vOk) hints.push('Count the unresolved links.');
    if (!eOk) hints.push('Check the code span and each property.');
    if (!lOk) hints.push('Aliases, tier and titles each have a place in the graph; which part has none?');
    if (attempts < 2) {
      feedback = { kind: 'hint', lead: 'Not yet. ' + hints.join(' '), body: 'Parts right: ' + [vOk ? 'vertices' : null, eOk ? 'edges' : null, lOk ? 'losses' : null].filter(x => x).join(', ').replace(/^$/, 'none') + '. One attempt left.' };
    } else {
      resolved = true;
      feedback = { kind: 'bad', lead: 'The answer: 4 vertices, 3 edges, only body prose lost.', body: 'Two files plus placeholders for Sam Rivera and Incident 9 June; one READS and two LINKS_TO edges, the link in code is ignored. Press Build to see why.' };
    }
  }
  positionControls();
  redraw();
}

function nextRule() {
  if (!resolved || step >= STEPS.length - 1) return;
  step++;
  feedback = { kind: 'step', lead: STEPS[step].title, body: STEPS[step].text };
  if (step === STEPS.length - 1) {
    feedback.body += solved ? ' Your prediction matched.' : '';
  }
  positionControls();
  redraw();
}

function resetSim() {
  attempts = 0;
  resolved = false;
  solved = false;
  step = -1;
  feedback = null;
  vInput.value('');
  eInput.value('');
  lossBoxes.forEach(cb => cb.checked(false));
  positionControls();
  redraw();
}

// ---------- drawing ----------
function draw() {
  updateCanvasSize();
  fill('aliceblue');
  stroke('silver');
  strokeWeight(1);
  rect(0, 0, canvasWidth, drawHeight);
  fill('white');
  rect(0, drawHeight, canvasWidth, controlHeight);
  noStroke();
  fill('black');
  textAlign(CENTER, TOP);
  textStyle(BOLD);
  textSize(canvasWidth < 500 ? 19 : 22);
  text('Markdown to Property Graph', canvasWidth / 2, 8);
  textStyle(NORMAL);
  textAlign(LEFT, TOP);

  const wide = canvasWidth >= 640;
  const top = 40;
  const fbH = 92;
  const fbY = drawHeight - fbH - 8;
  if (wide) {
    const colW = Math.floor((canvasWidth - 3 * margin) * 0.44);
    let y = top;
    y = drawNote(0, margin, y, colW) + 8;
    y = drawNote(1, margin, y, colW) + 8;
    const rx = 2 * margin + colW;
    const rw = canvasWidth - rx - margin;
    const mapBottom = drawMapping(rx, top, rw);
    drawGraph(rx, mapBottom + 8, rw, fbY - 8 - mapBottom - 8);
  } else {
    const w = canvasWidth - 2 * margin;
    let y = top;
    y = drawNote(0, margin, y, w) + 6;
    y = drawNote(1, margin, y, w) + 6;
    // narrow: one panel shows the mapping before building and the graph afterward
    if (step < 0) drawMapping(margin, y, w, fbY - 8 - y);
    else drawGraph(margin, y, w, fbY - 8 - y);
  }
  drawFeedback(margin, fbY, canvasWidth - 2 * margin, fbH);
  drawControlLabels();
}

function drawControlLabels() {
  noStroke();
  fill('black');
  textSize(15);
  textAlign(LEFT, CENTER);
  const y0 = drawHeight + 10 + 13;
  text('Vertices', margin, y0);
  text('Edges', margin + 78 + 56 + 16, y0);
  textStyle(BOLD);
  text('Lost:', margin, drawHeight + 10 + 44 + 11);
  textStyle(NORMAL);
  textAlign(LEFT, TOP);
}

function activeTags() { return step >= 0 ? STEPS[step].tags : []; }

const TAG_COLOR = { file: 'black', fence: 'gray', key: 'purple', prop: 'black', linkprop: 'mediumblue', bodylink: 'mediumblue', codelink: 'dimgray', body: 'black' };

// Draws a note card; returns its bottom y
function drawNote(i, x, y, w) {
  textSize(14);
  const lh = 18;
  const lines = NOTES[i];
  // measure
  let h = 10;
  lines.forEach((ln, k) => { h += (k === 0 ? 4 : 0) + richHeight(ln, w - 20, lh); });
  h += 8;
  fill('white');
  stroke('silver');
  strokeWeight(1);
  rect(x, y, w, h, 8);
  noStroke();
  let ty = y + 8;
  lines.forEach((ln, k) => {
    ty = drawRich(ln, x + 10, ty, w - 20, lh, k === 0);
    if (k === 0) ty += 4;
  });
  return y + h;
}

// Splits tokens into words. p5 trims spaces when measuring and drawing, so each word carries a flag for
// whether a space comes before it, and spaces are added as a measured gap.
function richWords(tokens) {
  const words = [];
  let pendingSpace = false;
  tokens.forEach(([t, tag]) => {
    const parts = t.split(' ');
    parts.forEach((p, k) => {
      if (k > 0) pendingSpace = true;
      if (p === '') return;
      words.push({ s: p, tag: tag, space: pendingSpace && words.length > 0 });
      pendingSpace = false;
    });
  });
  return words;
}

function spaceWidth() { return textWidth('a a') - textWidth('aa'); }

function richHeight(tokens, maxW, lh) {
  let lines = 1;
  let cx = 0;
  const sp = spaceWidth();
  richWords(tokens).forEach(wd => {
    const pw = textWidth(wd.s);
    const gap = wd.space ? sp : 0;
    if (cx > 0 && cx + gap + pw > maxW) { lines++; cx = pw; } else cx += gap + pw;
  });
  return lines * lh;
}

function drawRich(tokens, x, y, maxW, lh, bold) {
  const act = activeTags();
  textStyle(bold ? BOLD : NORMAL);
  const sp = spaceWidth();
  // first pass: place words; second: highlights; third: text, so a highlight never covers a glyph
  const placed = [];
  let cx = 0;
  let cy = y;
  richWords(tokens).forEach(wd => {
    const pw = textWidth(wd.s);
    let gap = wd.space ? sp : 0;
    if (cx > 0 && cx + gap + pw > maxW) { cy += lh; cx = 0; gap = 0; }
    placed.push({ wd: wd, x: x + cx + gap, y: cy, w: pw, gap: gap });
    cx += gap + pw;
  });
  placed.forEach((p, i) => {
    const tag = p.wd.tag;
    const hl = act.includes(tag) || (tag === 'prop' && act.includes('file'));
    if (!hl && tag !== 'codelink') return;
    fill(hl ? (tag === 'codelink' ? 'mistyrose' : 'khaki') : 'whitesmoke');
    const prev = placed[i - 1];
    const joinGap = prev && prev.wd.tag === tag && prev.y === p.y ? p.gap : 0;
    rect(p.x - joinGap - 1, p.y - 1, p.w + joinGap + 2, lh, 3);
  });
  placed.forEach(p => {
    fill(TAG_COLOR[p.wd.tag] || 'black');
    text(p.wd.s, p.x, p.y);
  });
  textStyle(NORMAL);
  return cy + lh;
}

// Draws the mapping panel; returns its bottom y. h optional (fills the space when given).
function drawMapping(x, y, w, h) {
  textSize(14);
  const lh = 18;
  let need = 34;
  RULES.forEach((r, i) => { need += wrapLines((i + 1) + '. ' + r, w - 30).length * lh + 2; });
  need += wrapLines('Other properties stay on the vertex: aliases as a list, tier as a number.', w - 20).length * lh + 12;
  const ph = h ? Math.max(h, need) : need;
  fill('white');
  stroke('silver');
  strokeWeight(1);
  rect(x, y, w, ph, 10);
  noStroke();
  fill('black');
  textStyle(BOLD);
  textSize(15);
  text('The mapping', x + 10, y + 8);
  textStyle(NORMAL);
  textSize(14);
  let ty = y + 32;
  const cur = step >= 0 ? [[0], [1], [2, 4], [3], []][step] : [];
  RULES.forEach((r, i) => {
    const lines = wrapLines((i + 1) + '. ' + r, w - 30);
    if (cur.includes(i)) {
      fill('khaki');
      rect(x + 6, ty - 2, w - 12, lines.length * lh + 3, 4);
    }
    fill('black');
    lines.forEach((l, k) => text(l, x + 10 + (k ? 16 : 0), ty + k * lh));
    ty += lines.length * lh + 2;
  });
  fill('dimgray');
  drawWrapped('Other properties stay on the vertex: aliases as a list, tier as a number.', x + 10, ty + 4, w - 20, lh);
  return y + ph;
}

function drawGraph(x, y, w, h) {
  fill('white');
  stroke('silver');
  strokeWeight(1);
  rect(x, y, w, h, 10);
  noStroke();
  fill('black');
  textStyle(BOLD);
  textSize(15);
  text('The property graph', x + 10, y + 8);
  textStyle(NORMAL);
  if (step < 0) {
    fill('dimgray');
    textSize(14);
    drawWrapped(resolved ? 'Press Build to apply rule 1.' : 'The graph is built after you check your prediction.', x + 10, y + 32, w - 20, 18);
    return;
  }
  const gx = x + 8, gy = y + 30, gw = w - 16, gh = h - 38;
  const narrowG = gw < 420;
  const P = {
    api: { x: gx + gw * 0.21, y: gy + gh * 0.24 },
    tbl: { x: gx + gw * 0.79, y: gy + gh * 0.24 + 6 },
    sam: { x: gx + gw * 0.22, y: gy + gh * (narrowG ? 0.62 : 0.76) },
    inc: { x: gx + gw * 0.66, y: gy + gh * (narrowG ? 0.62 : 0.76) + 6 }
  };
  const boxW = Math.min(140, gw * 0.4);
  // edges
  if (step >= 1) drawGraphEdge(P.api, P.tbl, 'READS', boxW);
  if (step >= 2) {
    drawGraphEdge(P.api, P.sam, 'LINKS_TO', boxW);
    drawGraphEdge(P.api, P.inc, 'LINKS_TO', boxW);
  }
  // vertices
  drawBox(P.api, boxW, 'Order API', narrowG ? ['System', 'tier: 1'] : ['type: System', 'tier: 1'], false, step === 0);
  drawBox(P.tbl, boxW, 'Orders table', narrowG ? ['Data store', 'aliases: [orders]'] : ['type: Data store', 'aliases: [orders]'], false, step === 0);
  if (step >= 2) {
    drawBox(P.sam, boxW, 'Sam Rivera', ['placeholder'], true, step === 2);
    drawBox(P.inc, boxW, 'Incident 9 June', ['placeholder'], true, step === 2);
  }
  if (step >= 3) {
    // ignored code link, shown crossed out near Orders table
    textSize(13);
    const label = '[[not a link]]';
    const lw = textWidth(label);
    const cx = narrowG ? x + 18 + lw / 2 : P.tbl.x;
    const cy = narrowG ? y + h - (step >= 4 ? 58 : 36) : P.tbl.y + 66;
    fill(step === 3 ? 'mistyrose' : 'whitesmoke');
    stroke('firebrick');
    strokeWeight(1);
    drawingContext.setLineDash([4, 3]);
    rect(cx - lw / 2 - 8, cy, lw + 16, 22, 4);
    drawingContext.setLineDash([]);
    noStroke();
    fill('dimgray');
    textAlign(CENTER, TOP);
    text(label, cx, cy + 4);
    stroke('firebrick');
    strokeWeight(2);
    line(cx - lw / 2 - 4, cy + 11, cx + lw / 2 + 4, cy + 11);
    noStroke();
    fill('firebrick');
    if (narrowG) {
      textAlign(LEFT, TOP);
      text('ignored: in code', cx + lw / 2 + 16, cy + 4);
    } else text('ignored: in code', cx, cy + 26);
    textAlign(LEFT, TOP);
  }
  // counts
  const nv = step < 2 ? 2 : 4;
  const ne = step < 1 ? 0 : step < 2 ? 1 : 3;
  fill('black');
  textSize(14);
  textAlign(RIGHT, TOP);
  text(nv + ' vertices · ' + ne + (ne === 1 ? ' edge' : ' edges'), x + w - 10, y + 9);
  textAlign(LEFT, TOP);
  if (step >= 4) {
    fill('firebrick');
    textStyle(BOLD);
    drawWrapped('Not stored: body prose', x + 10, y + h - 26, w - 20, 18);
    textStyle(NORMAL);
  }
}

function drawGraphEdge(a, b, label, boxW) {
  stroke('mediumblue');
  strokeWeight(2);
  const ang = atan2(b.y - a.y, b.x - a.x);
  // shorten to box edges (approximate with an ellipse around the box)
  const rx = boxW / 2 + 4, ry = 26;
  const t = 1 / Math.sqrt(sq(cos(ang) / rx) + sq(sin(ang) / ry));
  const x1 = a.x + cos(ang) * t, y1 = a.y + sin(ang) * t;
  const x2 = b.x - cos(ang) * t, y2 = b.y - sin(ang) * t;
  line(x1, y1, x2, y2);
  noStroke();
  fill('mediumblue');
  push();
  translate(x2, y2);
  rotate(ang);
  triangle(0, 0, -10, -5, -10, 5);
  pop();
  textSize(12);
  textStyle(BOLD);
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2 - (Math.abs(sin(ang)) < 0.3 ? 14 : 0);
  const tw = textWidth(label) + 8;
  fill('white');
  rect(mx - tw / 2, my - 9, tw, 18, 3);
  fill('mediumblue');
  textAlign(CENTER, CENTER);
  text(label, mx, my);
  textAlign(LEFT, TOP);
  textStyle(NORMAL);
}

function drawBox(p, w, title, props, placeholder, highlight) {
  const h = 22 + props.length * 16;
  fill(highlight ? 'lightyellow' : placeholder ? 'whitesmoke' : 'lavender');
  stroke(placeholder ? 'gray' : 'slateblue');
  strokeWeight(highlight ? 3 : 1.5);
  if (placeholder) drawingContext.setLineDash([5, 4]);
  rect(p.x - w / 2, p.y - h / 2, w, h, 8);
  drawingContext.setLineDash([]);
  noStroke();
  fill(placeholder ? 'dimgray' : 'black');
  textAlign(CENTER, TOP);
  textStyle(BOLD);
  textSize(13);
  text(title, p.x, p.y - h / 2 + 4);
  textStyle(placeholder ? ITALIC : NORMAL);
  textSize(12);
  fill('dimgray');
  props.forEach((pr, i) => text(pr, p.x, p.y - h / 2 + 21 + i * 16));
  textStyle(NORMAL);
  textAlign(LEFT, TOP);
}

function drawFeedback(x, y, w, h) {
  const kind = feedback ? feedback.kind : 'none';
  const bg = { good: 'honeydew', bad: 'mistyrose', hint: 'lemonchiffon', step: 'white', none: 'white' }[kind];
  const bd = { good: 'seagreen', bad: 'firebrick', hint: 'darkgoldenrod', step: 'slateblue', none: 'silver' }[kind];
  fill(bg);
  stroke(bd);
  strokeWeight(kind === 'none' ? 1 : 2);
  rect(x, y, w, h, 10);
  noStroke();
  textSize(15);
  if (!feedback) {
    fill('black');
    textStyle(BOLD);
    const ty = drawWrapped('How many vertices will this make?', x + 10, y + 8, w - 20, 19);
    textStyle(NORMAL);
    fill('dimgray');
    drawWrapped('Apply the mapping by hand: enter both counts, tick what is lost, then check. Two attempts.', x + 10, ty, w - 20, 19);
    return;
  }
  textStyle(BOLD);
  fill({ good: 'darkgreen', bad: 'firebrick', hint: 'saddlebrown', step: 'midnightblue' }[kind]);
  const ty = drawWrapped(feedback.lead, x + 10, y + 8, w - 20, 19);
  textStyle(NORMAL);
  fill('black');
  drawWrapped(feedback.body, x + 10, ty, w - 20, 19);
}

function wrapLines(str, maxW) {
  const out = [];
  let line = '';
  for (const word of str.split(' ')) {
    const test = line ? line + ' ' + word : word;
    if (line && textWidth(test) > maxW) { out.push(line); line = word; } else line = test;
  }
  if (line) out.push(line);
  return out;
}

function drawWrapped(str, x, y, maxW, lineH) {
  const lines = wrapLines(str, maxW);
  lines.forEach((l, i) => text(l, x, y + i * lineH));
  return y + lines.length * lineH;
}

function windowResized() {
  updateCanvasSize();
  resizeCanvas(canvasWidth, canvasHeight);
  positionControls();
  redraw();
}

function updateCanvasSize() {
  const container = document.querySelector('main').getBoundingClientRect();
  containerWidth = Math.floor(container.width);
  canvasWidth = containerWidth;
}

