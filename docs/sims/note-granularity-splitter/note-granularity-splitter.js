// Note Granularity Splitter MicroSim (p5.js)
// CANVAS_HEIGHT: 760
// A mixed meeting note of seven sentences. The learner applies the one-idea-per-note rule by putting each
// sentence in a numbered note (up to seven notes), then submits. Group names do not matter, only which
// sentences share a note. Reference: A (vendor decision) = 1, 2, 7; B (slow build) = 3, 4, 5;
// C (Ana's birthday) = 6. Two submissions: the first marks sentences grouped wrongly and gives a hint
// (too few notes, too many notes, or right count with wrong members); then the reference grouping is
// shown with a suggested title for each note. Mastery: a fully correct grouping within two submissions.
// The note is synthetic. The MicroSim opens with all seven sentences in Note 1 and waits for the learner.

// Canvas dimensions
let canvasWidth = 400;
let drawHeight = 690;
let controlHeight = 70;
let canvasHeight = drawHeight + controlHeight;
let margin = 12;
let containerWidth;

const SENTENCES = [
  { t: 'We will not use vendor B.', g: 'A' },
  { t: 'Vendor B cannot keep data in the EU.', g: 'A' },
  { t: 'The build takes 40 minutes.', g: 'B' },
  { t: 'Most of that time is rebuilding unchanged packages.', g: 'B' },
  { t: 'Caching packages is worth a one-week trial.', g: 'B' },
  { t: 'Ana’s birthday is 3 May.', g: 'C' },
  { t: 'Legal confirmed the EU requirement applies to backups too.', g: 'A' }
];
const TITLES = { A: 'Vendor B rejected', B: 'Slow build', C: 'Ana birthday' };

let selects = [];
let submitButton, resetButton;
let submissions = 0;
let done = false;
let solved = false;
let wrongRows = null; // per sentence: true when grouped wrongly, after a submission
let message = null;
let rowLayout = [];
let listTop = 92;
const INTRO = 'How many ideas are here? Put each sentence of this meeting note into a numbered note so that each note holds one idea.';

function setup() {
  updateCanvasSize();
  const canvas = createCanvas(canvasWidth, canvasHeight);
  canvas.parent(document.querySelector('main'));
  SENTENCES.forEach((s, i) => {
    const sel = createSelect();
    for (let k = 1; k <= 7; k++) sel.option('Note ' + k, String(k));
    sel.selected('1');
    sel.attribute('aria-label', 'Note for sentence ' + (i + 1) + ': ' + s.t);
    sel.changed(() => { wrongRows = null; if (!done) message = null; redraw(); });
    selects.push(sel);
  });
  submitButton = createButton('Submit grouping');
  submitButton.elt.addEventListener('click', submit);
  resetButton = createButton('Reset');
  resetButton.elt.addEventListener('click', resetSim);
  layoutRows();
  positionControls();
  describe('Seven sentences from one meeting note, each with a menu that puts it in a numbered note. Group the sentences so each ' +
    'note holds one idea, then submit. The reference grouping has three notes.');
  noLoop();
}

function groups() { return selects.map(s => Number(s.value())); }

// rows: where each sentence sits, and its wrapped lines
function layoutRows() {
  textSize(15);
  const selW = 86;
  const wide = canvasWidth >= 640;
  const listW = wide ? Math.floor((canvasWidth - 3 * margin) * 0.62) : canvasWidth - 2 * margin;
  const textW = listW - selW - 46;
  listTop = 40 + wrapLines(INTRO, canvasWidth - 2 * margin).length * 19 + 8;
  let y = listTop;
  rowLayout = SENTENCES.map((s, i) => {
    const lines = wrapLines((i + 1) + '. ' + s.t, textW);
    const h = Math.max(36, lines.length * 19 + 14);
    const r = { x: margin, y: y, w: listW, h: h, lines: lines, selX: margin + 6, textX: margin + selW + 16 };
    y += h + 4;
    return r;
  });
}

function positionControls() {
  rowLayout.forEach((r, i) => {
    selects[i].position(r.selX, r.y + (r.h - 28) / 2);
    selects[i].size(86, 28);
  });
  const bw = Math.floor((canvasWidth - 3 * margin) / 2);
  submitButton.position(margin, drawHeight + 15);
  submitButton.size(bw, 40);
  resetButton.position(2 * margin + bw, drawHeight + 15);
  resetButton.size(bw, 40);
  submitButton.elt.disabled = done;
  selects.forEach(s => { s.elt.disabled = done; });
}

function wrongMask(g) {
  return SENTENCES.map((s, i) => SENTENCES.some((t, j) => j !== i && ((g[i] === g[j]) !== (s.g === t.g))));
}

function submit() {
  if (done) return;
  submissions++;
  const g = groups();
  const mask = wrongMask(g);
  const count = new Set(g).size;
  if (!mask.some(x => x)) {
    solved = true;
    done = true;
    wrongRows = mask;
    message = { lead: 'Three notes, one idea each.', body: 'Suggested titles: “Vendor B rejected”, “Slow build” and “Ana birthday”.', kind: 'good' };
  } else {
    let hint;
    if (count < 3) hint = 'One of your notes needs “and” in its title.';
    else if (count > 3) hint = 'These sentences explain each other; keep them together.';
    else hint = 'Three notes is the right number, but some sentences sit in the wrong note.';
    if (submissions < 2) {
      wrongRows = mask;
      message = { lead: 'Not yet. ' + hint, body: 'Sentences marked ✗ are grouped wrongly. Revise and submit once more.', kind: 'hint' };
    } else {
      done = true;
      wrongRows = mask;
      message = { lead: 'Here is the reference grouping.', body: hint + ' Compare your notes with the three reference notes.', kind: 'bad' };
    }
  }
  positionControls();
  redraw();
}

function resetSim() {
  selects.forEach(s => { s.selected('1'); });
  submissions = 0;
  done = false;
  solved = false;
  wrongRows = null;
  message = null;
  positionControls();
  redraw();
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
  text('One Idea per Note', canvasWidth / 2, 8);
  textStyle(NORMAL);
  textAlign(LEFT, TOP);
  textSize(15);
  fill('black');
  drawWrapped(INTRO, margin, 40, canvasWidth - 2 * margin, 19);

  // sentence rows
  rowLayout.forEach((r, i) => {
    const bad = wrongRows && wrongRows[i];
    const good = wrongRows && !wrongRows[i];
    fill(bad ? 'mistyrose' : good ? 'honeydew' : 'white');
    stroke(bad ? 'firebrick' : good ? 'seagreen' : 'gainsboro');
    strokeWeight(bad || good ? 2 : 1);
    rect(r.x, r.y, r.w, r.h, 6);
    noStroke();
    fill('black');
    textSize(15);
    r.lines.forEach((l, k) => text(l, r.textX, r.y + (r.h - r.lines.length * 19) / 2 + k * 19));
    if (bad || good) {
      fill(bad ? 'firebrick' : 'seagreen');
      textStyle(BOLD);
      text(bad ? '✗' : '✓', r.x + r.w - 18, r.y + r.h / 2 - 9);
      textStyle(NORMAL);
    }
  });

  // notes preview or reference
  const wide = canvasWidth >= 640;
  const last = rowLayout[rowLayout.length - 1];
  const px = wide ? last.x + last.w + margin : margin;
  const py = wide ? listTop : last.y + last.h + 8;
  const pw = wide ? canvasWidth - px - margin : canvasWidth - 2 * margin;
  const fbH = 88;
  const ph = (wide ? drawHeight - fbH - 18 : drawHeight - fbH - 18) - py;
  drawPreview(px, py, pw, ph);
  drawFeedback(margin, drawHeight - fbH - 8, canvasWidth - 2 * margin, fbH);
}

function drawPreview(x, y, w, h) {
  fill('white');
  stroke('silver');
  strokeWeight(1);
  rect(x, y, w, h, 10);
  noStroke();
  fill('black');
  textStyle(BOLD);
  textSize(15);
  textAlign(LEFT, TOP);
  const showRef = done;
  text(showRef ? 'Reference: three notes' : 'Your notes', x + 10, y + 8);
  textStyle(NORMAL);
  textSize(14);
  let ty = y + 30;
  if (showRef) {
    for (const key of ['A', 'B', 'C']) {
      const nums = SENTENCES.map((s, i) => s.g === key ? i + 1 : null).filter(v => v);
      fill('navy');
      textStyle(BOLD);
      const label = '\u201c' + TITLES[key] + '\u201d: ';
      text(label, x + 10, ty);
      const lw = textWidth(label) + 4;
      textStyle(NORMAL);
      fill('black');
      ty = drawWrapped((nums.length > 1 ? 'sentences ' : 'sentence ') + nums.join(', '), x + 10 + lw, ty, w - 20 - lw, 18) + 2;
    }
    return;
  }
  const g = groups();
  const used = [...new Set(g)].sort((a, b) => a - b);
  const parts = used.map(k => 'Note ' + k + ': ' + g.map((v, i) => v === k ? i + 1 : null).filter(v => v).join(', '));
  fill('black');
  ty = drawWrapped(parts.join('   \u00b7   '), x + 10, ty, w - 20, 18) + 4;
  fill('dimgray');
  drawWrapped(used.length + (used.length === 1 ? ' note so far.' : ' notes so far.') + ' Submissions left: ' + (2 - submissions) + '.', x + 10, ty, w - 20, 18);
}

function drawFeedback(x, y, w, h) {
  const kind = message ? message.kind : 'none';
  fill(kind === 'good' ? 'honeydew' : kind === 'bad' ? 'mistyrose' : kind === 'hint' ? 'lemonchiffon' : 'white');
  stroke(kind === 'good' ? 'seagreen' : kind === 'bad' ? 'firebrick' : kind === 'hint' ? 'darkgoldenrod' : 'silver');
  strokeWeight(kind === 'none' ? 1 : 2);
  rect(x, y, w, h, 10);
  noStroke();
  textAlign(LEFT, TOP);
  textSize(15);
  if (!message) {
    fill('dimgray');
    drawWrapped('Atomic means one idea, not one sentence. If a note’s title would need “and”, it probably holds two ideas. Two submissions.', x + 10, y + 8, w - 20, 19);
    return;
  }
  textStyle(BOLD);
  fill(kind === 'good' ? 'darkgreen' : kind === 'bad' ? 'firebrick' : 'saddlebrown');
  const ty = drawWrapped(message.lead, x + 10, y + 8, w - 20, 19);
  textStyle(NORMAL);
  fill('black');
  drawWrapped(message.body, x + 10, ty, w - 20, 19);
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
  layoutRows();
  positionControls();
  redraw();
}

function updateCanvasSize() {
  const container = document.querySelector('main').getBoundingClientRect();
  containerWidth = Math.floor(container.width);
  canvasWidth = containerWidth;
}

