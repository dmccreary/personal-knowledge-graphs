// Edge Property Versus Reification MicroSim (p5.js)
// CANVAS_HEIGHT: 680
// One link, "D12 supersedes D7", and three facts about it added one at a time:
// recordedOn 2026-09-01, meeting "Architecture review", confidence 0.9.
// Before each fact is added, the learner predicts how many RDF triples (with reification) and how many
// property-graph edges are needed in total. Rules: triples = 1 original + 4 describing the statement +
// one per fact (when there is at least one fact); edges = 1 for any number of facts. Creating the
// vertices is not counted in either model. Each prediction is checked once; mastery is 5 of 6.
// Step-through, no animation: the MicroSim opens on the bare link and changes only when the learner acts.
// The decision data are illustrative.

// Canvas dimensions
let canvasWidth = 400;
let drawHeight = 580;
let controlHeight = 100;
let canvasHeight = drawHeight + controlHeight;
let margin = 12;
let defaultTextSize = 16;
let containerWidth;

const FACTS = [
  { p: 'recordedOn', v: '"2026-09-01"', label: 'recordedOn: 2026-09-01' },
  { p: 'meeting', v: '"Architecture review"', label: 'meeting: "Architecture review"' },
  { p: 'confidence', v: '0.9', label: 'confidence: 0.9' }
];
const WHY = [
  'One original triple, four to describe it as a statement, and one for the fact. The edge just gains a property.',
  'Each further fact adds one triple in RDF, and one property on the same edge in the property graph.',
  'The edge gains a third property and is still one edge. RDF needs eight triples.'
];

function triplesFor(n) { return n === 0 ? 1 : 1 + 4 + n; }
function edgesFor(n) { return 1; }

let facts = 0; // facts recorded and shown
let stage = 'predict'; // 'predict' (about to add fact facts+1) | 'shown' (prediction checked) | 'done'
let score = 0; // correct predictions
let message = null; // { lead, body, good }
let tripleSel, edgeSel, checkButton, nextButton, resetButton;

function setup() {
  updateCanvasSize();
  const canvas = createCanvas(canvasWidth, canvasHeight);
  canvas.parent(document.querySelector('main'));
  textSize(defaultTextSize);

  tripleSel = createSelect();
  tripleSel.option('Triples?', '');
  for (let k = 1; k <= 12; k++) tripleSel.option(k + (k === 1 ? ' triple' : ' triples'), String(k));
  tripleSel.attribute('aria-label', 'Predicted number of RDF triples in total');
  edgeSel = createSelect();
  edgeSel.option('Edges?', '');
  for (let k = 0; k <= 4; k++) edgeSel.option(k + (k === 1 ? ' edge' : ' edges'), String(k));
  edgeSel.attribute('aria-label', 'Predicted number of property graph edges in total');
  tripleSel.changed(updateButtons);
  edgeSel.changed(updateButtons);

  checkButton = createButton('Add the fact and check');
  checkButton.elt.addEventListener('click', checkPrediction);
  nextButton = createButton('Next fact');
  nextButton.elt.addEventListener('click', nextFact);
  resetButton = createButton('Reset');
  resetButton.elt.addEventListener('click', resetSim);

  positionControls();
  updateButtons();
  describe('Two panels: on the left the RDF triples needed to record facts about one link with reification, on the right the ' +
    'same link as a property graph edge with properties. Predict both counts before each fact is added.');
  noLoop();
}

function positionControls() {
  const y1 = drawHeight + 10;
  const w = Math.floor((canvasWidth - 3 * margin) / 2);
  tripleSel.position(margin, y1);
  tripleSel.size(w, 36);
  edgeSel.position(2 * margin + w, y1);
  edgeSel.size(w, 36);
  const y2 = y1 + 46;
  const bw = Math.floor((canvasWidth - 3 * margin) / 2);
  checkButton.position(margin, y2);
  checkButton.size(bw, 36);
  nextButton.position(2 * margin + bw, y2);
  nextButton.size(Math.floor(bw * 0.6), 36);
  resetButton.position(2 * margin + bw + Math.floor(bw * 0.6) + 8, y2);
  resetButton.size(bw - Math.floor(bw * 0.6) - 8, 36);
}

function updateButtons() {
  const ready = stage === 'predict' && tripleSel.value() !== '' && edgeSel.value() !== '';
  checkButton.elt.disabled = !ready;
  nextButton.elt.disabled = stage !== 'shown';
  tripleSel.elt.disabled = stage !== 'predict';
  edgeSel.elt.disabled = stage !== 'predict';
  nextButton.html(facts >= 3 ? 'Done' : 'Next fact');
  redraw();
}

function checkPrediction() {
  if (stage !== 'predict') return;
  const n = facts + 1;
  const t = Number(tripleSel.value()), e = Number(edgeSel.value());
  const tOk = t === triplesFor(n), eOk = e === edgesFor(n);
  score += (tOk ? 1 : 0) + (eOk ? 1 : 0);
  facts = n;
  const parts = [];
  parts.push(tOk ? 'Triples: yes, ' + triplesFor(n) + '.' : 'Triples: ' + triplesFor(n) + ', not ' + t + '.');
  parts.push(eOk ? 'Edges: yes, 1.' : 'Edges: 1, not ' + e + '.');
  message = { lead: parts.join(' '), body: WHY[n - 1], good: tOk && eOk };
  stage = facts >= 3 ? 'shown' : 'shown';
  updateButtons();
}

function nextFact() {
  if (stage !== 'shown') return;
  if (facts >= 3) {
    stage = 'done';
    message = { lead: 'You got ' + score + ' of 6 predictions right.', body: score >= 5 ? 'Mastery reached. Reification grows by a triple per fact plus a fixed four; the edge stays one edge.' : 'Mastery is 5 of 6. Press Reset to try again.', good: score >= 5 };
  } else {
    stage = 'predict';
    message = null;
    tripleSel.selected('');
    edgeSel.selected('');
  }
  updateButtons();
}

function resetSim() {
  facts = 0;
  stage = 'predict';
  score = 0;
  message = null;
  tripleSel.selected('');
  edgeSel.selected('');
  updateButtons();
}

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
  text('One Link, Two Ways to Describe It', canvasWidth / 2, 8);
  textStyle(NORMAL);

  // prompt line
  textAlign(LEFT, TOP);
  textSize(15);
  fill('black');
  let y = 40;
  let prompt;
  if (stage === 'predict' && facts === 0) prompt = 'The link: D12 supersedes D7. Now record when this happened. How much do you have to write? Predict the totals, then press Add the fact and check.';
  else if (stage === 'predict') prompt = 'Next fact to add: ' + FACTS[facts].label + '. Predict the new totals.';
  else if (stage === 'done') prompt = 'All three facts are recorded.';
  else prompt = 'Fact ' + facts + ' added: ' + FACTS[facts - 1].label + '. Score so far: ' + score + ' of ' + (facts * 2) + '.';
  y = drawWrapped(prompt, margin, y, canvasWidth - 2 * margin, 19) + 6;
  textSize(13);
  fill('dimgray');
  text('Facts recorded: ' + facts + ' of 3. Illustrative decision data.', margin, y);
  y += 20;

  const panelTop = y;
  const feedbackH = canvasWidth >= 620 ? 82 : 104;
  const panelBottom = drawHeight - feedbackH - 12;
  const wide = canvasWidth >= 620;
  if (wide) {
    const w = Math.floor((canvasWidth - 3 * margin) / 2);
    drawRdf(margin, panelTop, w, panelBottom - panelTop);
    drawLpg(2 * margin + w, panelTop, w, panelBottom - panelTop);
  } else {
    const h1 = Math.floor((panelBottom - panelTop) * 0.55);
    drawRdf(margin, panelTop, canvasWidth - 2 * margin, h1 - 4);
    drawLpg(margin, panelTop + h1 + 4, canvasWidth - 2 * margin, panelBottom - panelTop - h1 - 4);
  }
  drawFeedback(margin, drawHeight - feedbackH - 6, canvasWidth - 2 * margin, feedbackH);

  // control labels
  noStroke();
}

function drawRdf(x, y, w, h) {
  panel(x, y, w, h, 'RDF with reification: ' + triplesFor(facts) + (triplesFor(facts) === 1 ? ' triple' : ' triples'));
  const rows = [[':D12', ':supersedes', ':D7', 'orig']];
  if (facts > 0) {
    rows.push(['_:s', 'rdf:type', 'rdf:Statement', 'desc'], ['_:s', 'rdf:subject', ':D12', 'desc'],
              ['_:s', 'rdf:predicate', ':supersedes', 'desc'], ['_:s', 'rdf:object', ':D7', 'desc']);
    for (let k = 0; k < facts; k++) rows.push(['_:s', ':' + FACTS[k].p, FACTS[k].v, 'fact']);
  }
  const lh = constrain(Math.floor((h - 34) / 8), 16, 19);
  textSize(Math.min(14, lh - 3));
  let ty = y + 30;
  rows.forEach((r, k) => {
    const isNew = stage !== 'predict' && r[3] === 'fact' && k === rows.length - 1;
    fill(r[3] === 'orig' ? 'black' : r[3] === 'desc' ? 'darkorange' : 'seagreen');
    textStyle(isNew ? BOLD : NORMAL);
    const line = (k + 1) + '. ' + r[0] + ' ' + r[1] + ' ' + r[2] + ' .';
    text(fitText(line, w - 20), x + 10, ty);
    ty += lh;
  });
  textStyle(NORMAL);
  if (facts === 0) {
    fill('dimgray');
    textSize(13);
    drawWrapped('To say anything about this triple, RDF must first turn it into a statement node, _:s.', x + 10, ty + 4, w - 20, 16);
  }
}

function drawLpg(x, y, w, h) {
  panel(x, y, w, h, 'Property graph: 1 edge');
  const cy = y + 30 + Math.min(40, (h - 30) / 3);
  const bw = 64;
  const ax = x + 16, bx = x + w - 16 - bw;
  // vertices
  for (const [vx, name] of [[ax, 'D12'], [bx, 'D7']]) {
    fill('aliceblue');
    stroke('royalblue');
    strokeWeight(2);
    rect(vx, cy - 18, bw, 36, 8);
    noStroke();
    fill('black');
    textAlign(CENTER, CENTER);
    textStyle(BOLD);
    textSize(15);
    text(name, vx + bw / 2, cy);
  }
  // the one edge
  stroke('black');
  strokeWeight(2);
  line(ax + bw, cy, bx - 8, cy);
  noStroke();
  fill('black');
  triangle(bx, cy, bx - 10, cy - 6, bx - 10, cy + 6);
  textSize(13);
  textAlign(CENTER, BOTTOM);
  text('SUPERSEDES', (ax + bw + bx) / 2, cy - 4);
  textStyle(NORMAL);
  // its properties
  textAlign(LEFT, TOP);
  let ty = cy + 26;
  if (facts === 0) {
    fill('dimgray');
    drawWrapped('The edge can hold properties directly.', x + 10, ty, w - 20, 16);
  }
  for (let k = 0; k < facts; k++) {
    fill('seagreen');
    textStyle(stage !== 'predict' && k === facts - 1 ? BOLD : NORMAL);
    text(fitText('{ ' + FACTS[k].label + ' }', w - 20), x + 10, ty);
    ty += 17;
  }
  textStyle(NORMAL);
}

function panel(x, y, w, h, title) {
  fill('white');
  stroke('silver');
  strokeWeight(1);
  rect(x, y, w, h, 10);
  noStroke();
  fill('black');
  textAlign(LEFT, TOP);
  textStyle(BOLD);
  textSize(15);
  text(fitText(title, w - 20), x + 10, y + 8);
  textStyle(NORMAL);
}

function drawFeedback(x, y, w, h) {
  const kind = message ? (message.good ? 'good' : 'bad') : 'none';
  fill(kind === 'good' ? 'honeydew' : kind === 'bad' ? 'mistyrose' : 'white');
  stroke(kind === 'good' ? 'seagreen' : kind === 'bad' ? 'firebrick' : 'silver');
  strokeWeight(kind === 'none' ? 1 : 2);
  rect(x, y, w, h, 10);
  noStroke();
  textAlign(LEFT, TOP);
  textSize(15);
  if (!message) {
    fill('dimgray');
    drawWrapped('Choose a triple count and an edge count below. Each prediction is checked once.', x + 10, y + 8, w - 20, 19);
    return;
  }
  textStyle(BOLD);
  fill(kind === 'good' ? 'darkgreen' : 'firebrick');
  let ty = drawWrapped(message.lead, x + 10, y + 8, w - 20, 19);
  textStyle(NORMAL);
  fill('black');
  drawWrapped(message.body, x + 10, ty, w - 20, 19);
}

// Shortens a line with an ellipsis when it does not fit in w
function fitText(s, w) {
  if (textWidth(s) <= w) return s;
  while (s.length > 1 && textWidth(s + '…') > w) s = s.slice(0, -1);
  return s + '…';
}

function drawWrapped(str, x, y, maxW, lineH) {
  const words = str.split(' ');
  let line = '';
  for (const word of words) {
    const test = line ? line + ' ' + word : word;
    if (line && textWidth(test) > maxW) {
      text(line, x, y);
      y += lineH;
      line = word;
    } else line = test;
  }
  if (line) { text(line, x, y); y += lineH; }
  return y;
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

