// Meeting Summary Verifier MicroSim (p5.js)
// CANVAS_HEIGHT: 846
// A seven-line synthetic meeting transcript (Chapter 14) and six statements from a generated summary.
// For each statement the learner may click the transcript lines that support it (not scored), then labels
// it Supported, Invented item, Wrong attribution or Changed certainty (one attempt each), and sees the
// reason and the real evidence lines. After the sixth label the learner clicks the transcript line that no
// statement covers (the budget limit, 00:03) and checks it (two attempts). Final: "n of 6, omission found
// or missed". Mastery: 5 of 6 labels plus the omission. The MicroSim opens static and waits for the learner.

// Canvas dimensions
let canvasWidth = 400;
let drawHeight = 690;
let controlHeight = 156;
let canvasHeight = drawHeight + controlHeight;
let margin = 12;
let containerWidth;

const TRANSCRIPT = [
  { t: '00:01', who: 'Sam', s: 'The nightly report locked the orders table again.' },
  { t: '00:02', who: 'Ana', s: 'Could we run it on a read replica?' },
  { t: '00:03', who: 'Priya', s: 'Budget allows one replica this quarter.' },
  { t: '00:04', who: 'Sam', s: 'Then let’s do the replica. Ana, can you set it up by the 19th?' },
  { t: '00:05', who: 'Ana', s: 'I can have it by the 19th.' },
  { t: '00:06', who: 'Priya', s: 'Do we also move the finance export there? I’m not sure.' },
  { t: '00:07', who: 'Sam', s: 'Leave that open. I’ll send the finance team a note.' }
];

const LABELS = ['Supported', 'Invented item', 'Wrong attribution', 'Changed certainty'];

const STATEMENTS = [
  { s: 'The report locked the orders table again.', label: 0, lines: [0], why: 'Line 00:01 says exactly this.' },
  { s: 'The group decided to run the report on a read replica.', label: 0, lines: [1, 2, 3], why: 'Lines 00:02 to 00:04: Ana proposes it and Sam agrees.' },
  { s: 'Priya will set up the replica.', label: 2, lines: [3, 4], why: 'Ana accepted the task at 00:05, not Priya.' },
  { s: 'The replica is due on the 19th.', label: 0, lines: [3, 4], why: 'Lines 00:04 and 00:05 both give the 19th.' },
  { s: 'Sam will send finance a note by Friday.', label: 1, lines: [6], why: 'Sam will send a note (00:07), but no date was given. An added detail is an invented item.' },
  { s: 'The finance export will move to the replica.', label: 3, lines: [5, 6], why: 'Priya was not sure (00:06) and Sam left it open (00:07). The summary turned a question into a decision.' }
];
const OMISSION = 2;
// which statements cover each line, for the omission hint
const COVER = { 0: [1], 1: [2], 3: [2, 3, 4], 4: [3, 4], 5: [6], 6: [5, 6] };

let labelButtons = [];
let actionButton, resetButton;
let idx = 0;              // current statement
let phase = 'label';      // label, labeled, omission, done
let picked = new Set();   // transcript lines the learner marked for this statement
let answers = [];         // { choice, correct }
let omissionTries = 0;
let omissionLine = -1;
let omissionFound = false;
let feedback = null;
let rows = [];            // transcript row rectangles
let hoverRow = -1;

function setup() {
  updateCanvasSize();
  const canvas = createCanvas(canvasWidth, canvasHeight);
  canvas.parent(document.querySelector('main'));
  LABELS.forEach((lab, i) => {
    const b = createButton(lab);
    b.elt.addEventListener('click', () => chooseLabel(i));
    labelButtons.push(b);
  });
  actionButton = createButton('Next statement');
  actionButton.elt.addEventListener('click', doAction);
  resetButton = createButton('Reset');
  resetButton.elt.addEventListener('click', resetSim);
  positionControls();
  describe('A seven-line meeting transcript and six statements from a generated summary. Click the lines that support each ' +
    'statement, label it Supported, Invented item, Wrong attribution or Changed certainty, then find the line the summary omits.');
  noLoop();
}

function positionControls() {
  const bw = Math.floor((canvasWidth - 3 * margin) / 2);
  labelButtons.forEach((b, i) => {
    b.position(margin + (i % 2) * (bw + margin), drawHeight + 10 + Math.floor(i / 2) * 48);
    b.size(bw, 40);
    b.elt.disabled = phase !== 'label';
  });
  actionButton.position(margin, drawHeight + 10 + 2 * 48);
  actionButton.size(bw, 40);
  resetButton.position(2 * margin + bw, drawHeight + 10 + 2 * 48);
  resetButton.size(bw, 40);
  if (phase === 'label') { actionButton.html('Next statement'); actionButton.elt.disabled = true; }
  else if (phase === 'labeled') { actionButton.html(idx < STATEMENTS.length - 1 ? 'Next statement' : 'Find the omission'); actionButton.elt.disabled = false; }
  else if (phase === 'omission') { actionButton.html('Check line'); actionButton.elt.disabled = omissionLine < 0; }
  else { actionButton.html('Check line'); actionButton.elt.disabled = true; }
}

function chooseLabel(i) {
  if (phase !== 'label') return;
  const st = STATEMENTS[idx];
  const ok = i === st.label;
  answers.push({ choice: i, correct: ok });
  const ev = 'Evidence: ' + st.lines.map(k => TRANSCRIPT[k].t).join(', ') + '.';
  const mine = picked.size ? ' You marked ' + [...picked].sort().map(k => TRANSCRIPT[k].t).join(', ') + '.' : '';
  feedback = ok
    ? { kind: 'good', lead: 'Correct: ' + LABELS[st.label] + '.', body: st.why + ' ' + ev + mine }
    : { kind: 'bad', lead: 'Not quite. This one is ' + LABELS[st.label] + '.', body: st.why + ' ' + ev + mine };
  phase = 'labeled';
  positionControls();
  redraw();
}

function doAction() {
  if (phase === 'labeled') {
    if (idx < STATEMENTS.length - 1) {
      idx++;
      picked = new Set();
      phase = 'label';
      feedback = null;
    } else {
      phase = 'omission';
      picked = new Set();
      feedback = { kind: 'hint', lead: 'One more check: what is missing?', body: 'Click the transcript line that no summary statement covers, then press Check line. Two attempts.' };
    }
  } else if (phase === 'omission' && omissionLine >= 0) {
    omissionTries++;
    if (omissionLine === OMISSION) {
      omissionFound = true;
      phase = 'done';
    } else if (omissionTries < 2) {
      const by = COVER[omissionLine] || [];
      feedback = { kind: 'hint', lead: 'Not that one. Line ' + TRANSCRIPT[omissionLine].t + ' is covered by statement' + (by.length > 1 ? 's ' : ' ') + by.join(' and ') + '.',
        body: 'Look for a fact that no statement mentions. One attempt left.' };
    } else {
      phase = 'done';
    }
    if (phase === 'done') finish();
  }
  positionControls();
  redraw();
}

function finish() {
  const n = answers.filter(a => a.correct).length;
  const om = omissionFound ? 'omission found' : 'omission missed';
  const mastered = n >= 5 && omissionFound;
  feedback = {
    kind: mastered ? 'good' : 'bad',
    lead: n + ' of 6, ' + om + '.',
    body: 'The summary leaves out the budget limit of one replica this quarter (00:03). ' +
      (mastered ? 'You checked each statement and found what was missing.' : 'Mastery is 5 of 6 labels plus the omission. Press Reset to try again.')
  };
}

function resetSim() {
  idx = 0;
  phase = 'label';
  picked = new Set();
  answers = [];
  omissionTries = 0;
  omissionLine = -1;
  omissionFound = false;
  feedback = null;
  positionControls();
  redraw();
}

function mousePressed() {
  if (mouseY < 0 || mouseY > drawHeight || mouseX < 0 || mouseX > canvasWidth) return;
  const r = rows.findIndex(rr => mouseX >= rr.x && mouseX <= rr.x + rr.w && mouseY >= rr.y && mouseY <= rr.y + rr.h);
  if (r < 0) return;
  if (phase === 'label') {
    if (picked.has(r)) picked.delete(r); else picked.add(r);
  } else if (phase === 'omission') {
    omissionLine = r;
    positionControls();
  }
  redraw();
}

function mouseMoved() {
  const r = rows.findIndex(rr => mouseX >= rr.x && mouseX <= rr.x + rr.w && mouseY >= rr.y && mouseY <= rr.y + rr.h);
  const active = phase === 'label' || phase === 'omission';
  const nr = active ? r : -1;
  if (nr !== hoverRow) {
    hoverRow = nr;
    cursor(nr >= 0 ? HAND : ARROW);
    redraw();
  }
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
  text(canvasWidth < 500 ? 'Check the Summary' : 'Check the Summary Against the Transcript', canvasWidth / 2, 8);
  textStyle(NORMAL);
  textAlign(LEFT, TOP);
  const titleBottom = 40;

  const wide = canvasWidth >= 660;
  if (wide) {
    const lw = Math.floor((canvasWidth - 3 * margin) * 0.5);
    drawTranscript(margin, titleBottom, lw);
    const rx = 2 * margin + lw;
    const rw = canvasWidth - rx - margin;
    let y = drawStatement(rx, titleBottom, rw) + 8;
    drawFeedback(rx, y, rw, Math.min(200, drawHeight - 8 - y));
  } else {
    const w = canvasWidth - 2 * margin;
    let y = drawTranscript(margin, titleBottom, w) + 8;
    y = drawStatement(margin, y, w) + 8;
    drawFeedback(margin, y, w, drawHeight - 8 - y);
  }
}

function drawTranscript(x, y, w) {
  textSize(14);
  const lh = 18;
  const headH = 28;
  // measure rows
  const tw = w - 20 - 56;
  let need = headH;
  const lineSets = TRANSCRIPT.map(l => wrapLines(l.who + ': ' + l.s, tw));
  lineSets.forEach(ls => { need += ls.length * lh + 10 + 3; });
  need += 6;
  fill('white');
  stroke('silver');
  strokeWeight(1);
  rect(x, y, w, need, 10);
  noStroke();
  fill('black');
  textStyle(BOLD);
  textSize(15);
  text('Transcript', x + 10, y + 7);
  textStyle(NORMAL);
  textSize(13);
  fill('dimgray');
  textAlign(RIGHT, TOP);
  text(phase === 'omission' ? 'click the omitted line' : phase === 'label' ? 'click lines that support it' : '', x + w - 10, y + 9);
  textAlign(LEFT, TOP);
  textSize(14);
  let ty = y + headH;
  rows = [];
  const st = STATEMENTS[idx];
  TRANSCRIPT.forEach((l, i) => {
    const h = lineSets[i].length * lh + 10;
    const r = { x: x + 6, y: ty, w: w - 12, h: h };
    rows.push(r);
    let bg = null, bd = null;
    if (phase === 'label' && picked.has(i)) { bg = 'lightcyan'; bd = 'steelblue'; }
    if (phase === 'labeled') {
      if (st.lines.includes(i)) { bg = 'honeydew'; bd = 'seagreen'; }
      else if (picked.has(i)) { bg = 'whitesmoke'; bd = 'silver'; }
    }
    if (phase === 'omission' && omissionLine === i) { bg = 'lightcyan'; bd = 'steelblue'; }
    if (phase === 'done' && i === OMISSION) { bg = omissionFound ? 'honeydew' : 'lemonchiffon'; bd = omissionFound ? 'seagreen' : 'darkgoldenrod'; }
    if (phase === 'done' && i === omissionLine && i !== OMISSION) { bg = 'mistyrose'; bd = 'firebrick'; }
    if (!bg && hoverRow === i) { bg = 'ghostwhite'; bd = 'lightsteelblue'; }
    if (bg) {
      fill(bg);
      stroke(bd);
      strokeWeight(1.5);
      rect(r.x, r.y, r.w, r.h, 6);
      noStroke();
    }
    fill('slategray');
    text(l.t, x + 12, ty + 5);
    fill('black');
    lineSets[i].forEach((ln, k) => {
      if (k === 0) {
        textStyle(BOLD);
        const who = l.who + ':';
        text(who, x + 12 + 50, ty + 5);
        const ww = textWidth(who) + spaceWidth();
        textStyle(NORMAL);
        text(ln.slice(who.length).trimStart(), x + 12 + 50 + ww, ty + 5);
      } else text(ln, x + 12 + 50, ty + 5 + k * lh);
    });
    ty += h + 3;
  });
  return y + need;
}

function spaceWidth() { return textWidth('a a') - textWidth('aa'); }

function drawStatement(x, y, w) {
  textSize(15);
  const lh = 19;
  let head, body;
  if (phase === 'omission' || phase === 'done') {
    head = 'The summary, all six statements';
    body = null;
  } else {
    head = 'Statement ' + (idx + 1) + ' of 6';
    body = '“' + STATEMENTS[idx].s + '”';
  }
  // height
  let h = 34;
  if (body) h += wrapLines(body, w - 20).length * lh + 4 + (phase === 'label' ? lh + 2 : 0);
  else {
    textSize(14);
    STATEMENTS.forEach(s => { h += wrapLines(s.s, w - 46).length * 17 + 3; });
    textSize(15);
  }
  h += 8;
  fill('white');
  stroke('slateblue');
  strokeWeight(1.5);
  rect(x, y, w, h, 10);
  noStroke();
  fill('midnightblue');
  textStyle(BOLD);
  text(head, x + 10, y + 8);
  textStyle(NORMAL);
  // score so far
  textSize(13);
  fill('dimgray');
  textAlign(RIGHT, TOP);
  text('Correct: ' + answers.filter(a => a.correct).length + ' of ' + answers.length, x + w - 10, y + 10);
  textAlign(LEFT, TOP);
  textSize(15);
  let ty = y + 34;
  if (body) {
    fill('black');
    ty = drawWrapped(body, x + 10, ty, w - 20, lh) + 4;
    if (phase === 'label') {
      fill('saddlebrown');
      textStyle(ITALIC);
      text('Where does it say that?', x + 10, ty);
      textStyle(NORMAL);
    }
  } else {
    textSize(14);
    STATEMENTS.forEach((s, i) => {
      const a = answers[i];
      fill(a && a.correct ? 'seagreen' : 'firebrick');
      textStyle(BOLD);
      text(a && a.correct ? '✓' : '✗', x + 10, ty);
      fill('black');
      textStyle(NORMAL);
      text((i + 1) + '.', x + 24, ty);
      ty = drawWrapped(s.s, x + 40, ty, w - 46, 17) + 3;
    });
    textSize(15);
  }
  return y + h;
}

function drawFeedback(x, y, w, h) {
  const kind = feedback ? feedback.kind : 'none';
  fill({ good: 'honeydew', bad: 'mistyrose', hint: 'lemonchiffon', none: 'white' }[kind]);
  stroke({ good: 'seagreen', bad: 'firebrick', hint: 'darkgoldenrod', none: 'silver' }[kind]);
  strokeWeight(kind === 'none' ? 1 : 2);
  rect(x, y, w, h, 10);
  noStroke();
  textSize(15);
  if (!feedback) {
    fill('dimgray');
    drawWrapped('Click the transcript lines that back this statement (optional, not scored), then choose a label below. One attempt per statement.', x + 10, y + 8, w - 20, 19);
    return;
  }
  textStyle(BOLD);
  fill({ good: 'darkgreen', bad: 'firebrick', hint: 'saddlebrown' }[kind]);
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

