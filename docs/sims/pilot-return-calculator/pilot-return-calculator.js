// Pilot Return Calculator MicroSim (p5.js)
// CANVAS_HEIGHT: 720
// A knowledge-management pilot's return on investment, from five assumptions (all illustrative):
//   benefit = people x (minutes saved per person per week / 60) x working weeks x cost per hour
//   ROI = (benefit - annual cost) / annual cost
// Defaults: 50 people, 30 minutes, 46 weeks, 70 per hour, 60,000 cost -> benefit 80,500, ROI about 34%.
// Question 1 (two attempts): the smallest whole number of minutes per week at which benefit >= cost with
// the other defaults. One minute is worth 2,683.33, so 22 minutes gives 59,033 and 23 gives 61,717: the answer is 23.
// Question 2 (one attempt): which assumption to measure first. Answer: time saved per week.
// Sliders are exploration. Nothing moves until the learner acts.

// Canvas dimensions
let canvasWidth = 400;
let drawHeight = 450;
let controlHeight = 270;
let canvasHeight = drawHeight + controlHeight;
let margin = 12;
let containerWidth;

const Q = [
  { key: 'people', label: 'People', min: 10, max: 200, step: 10, def: 50, unit: 'people' },
  { key: 'minutes', label: 'Minutes saved per person per week', short: 'Minutes per week', min: 0, max: 60, step: 1, def: 30, unit: 'min' },
  { key: 'weeks', label: 'Working weeks', min: 40, max: 50, step: 1, def: 46, unit: 'weeks' },
  { key: 'rate', label: 'Cost per hour', min: 30, max: 150, step: 5, def: 70, unit: '' },
  { key: 'cost', label: 'Annual cost of the pilot', short: 'Annual cost', min: 10000, max: 200000, step: 5000, def: 60000, unit: '' }
];
const MEASURE = ['Time saved per week', 'Number of people', 'Working weeks'];
const BREAK_EVEN = 23;

let sliders = [];
let resetButton, minutesInput, checkButton;
let measureButtons = [];
let q1Tries = 0, q1Done = false, q1Right = false;
let q2Done = false, q2Right = false, q2Pick = -1;
let message = null; // { lead, body, kind: 'good' | 'bad' | 'hint' }

function fmt(v) { return Math.round(v).toLocaleString('en-US'); }
function benefitOf(p) { return p.people * (p.minutes / 60) * p.weeks * p.rate; }
function values() {
  const p = {};
  Q.forEach((q, i) => { p[q.key] = Number(sliders[i].value()); });
  return p;
}
function defaults() { const p = {}; Q.forEach(q => { p[q.key] = q.def; }); return p; }

function setup() {
  updateCanvasSize();
  const canvas = createCanvas(canvasWidth, canvasHeight);
  canvas.parent(document.querySelector('main'));

  for (const q of Q) {
    const s = createSlider(q.min, q.max, q.def, q.step);
    s.attribute('aria-label', q.label);
    s.elt.addEventListener('input', () => redraw());
    sliders.push(s);
  }
  resetButton = createButton('Reset to defaults');
  resetButton.elt.addEventListener('click', () => { sliders.forEach((s, i) => s.value(Q[i].def)); redraw(); });

  minutesInput = createInput('', 'number');
  minutesInput.attribute('min', '0');
  minutesInput.attribute('max', '60');
  minutesInput.attribute('aria-label', 'Break-even minutes per person per week');
  minutesInput.attribute('placeholder', 'minutes');
  minutesInput.elt.addEventListener('keydown', e => { if (e.key === 'Enter') checkBreakEven(); });
  checkButton = createButton('Check break-even');
  checkButton.elt.addEventListener('click', checkBreakEven);

  MEASURE.forEach((m, i) => {
    const b = createButton(m);
    b.elt.addEventListener('click', () => chooseMeasure(i));
    measureButtons.push(b);
  });

  positionControls();
  refresh();
  describe('Calculator for a knowledge management pilot. Five sliders set the assumptions; the panel shows the yearly benefit, ' +
    'the cost and the return on investment. Enter the break-even minutes saved per week, then choose what to measure first.');
  noLoop();
}

function sliderLabelW() { return Math.min(300, Math.floor(canvasWidth * 0.46)); }

function positionControls() {
  const lw = sliderLabelW();
  let y = drawHeight + 10;
  sliders.forEach(s => {
    s.position(margin + lw, y + 4);
    s.size(canvasWidth - 2 * margin - lw - 4, 20);
    y += 32;
  });
  y += 4;
  const w3 = Math.floor((canvasWidth - 4 * margin) / 3);
  resetButton.position(margin, y);
  resetButton.size(w3, 36);
  minutesInput.position(2 * margin + w3, y);
  minutesInput.size(w3, 32);
  checkButton.position(3 * margin + 2 * w3, y);
  checkButton.size(w3, 36);
  y += 46;
  measureButtons.forEach((b, i) => {
    b.position(margin + i * (w3 + margin), y);
    b.size(w3, 40);
  });
}

function refresh() {
  checkButton.elt.disabled = q1Done;
  minutesInput.elt.disabled = q1Done;
  measureButtons.forEach((b, i) => {
    b.elt.disabled = !q1Done || q2Done;
    b.style('font-weight', q2Done && (i === 0 || i === q2Pick) ? 'bold' : 'normal');
    b.style('color', q2Done && i === 0 ? 'darkgreen' : q2Done && i === q2Pick ? 'firebrick' : '');
  });
  redraw();
}

function checkBreakEven() {
  if (q1Done) return;
  const raw = String(minutesInput.value()).trim();
  if (!/^\d+$/.test(raw)) {
    message = { lead: 'Enter a whole number of minutes.', body: '', kind: 'hint' };
    redraw();
    return;
  }
  const v = parseInt(raw, 10);
  q1Tries++;
  const calc = 'With the defaults, one minute a week is worth 50 × 1/60 × 46 × 70 = 2,683.33 a year. ' +
    '22 minutes gives 59,033, below the 60,000 cost; 23 minutes gives 61,717.';
  if (v === BREAK_EVEN) {
    q1Done = true; q1Right = true;
    message = { lead: 'Yes: 23 minutes.', body: calc + ' The 30-minute guess can be wrong by only 7 minutes before the pilot loses money. Now choose what to measure first.', kind: 'good' };
  } else if (q1Tries < 2) {
    message = { lead: 'Not yet. ' + (v < BREAK_EVEN ? 'At ' + v + ' minutes the benefit is below the cost.' : 'A smaller number still breaks even.'),
                body: 'Press Reset to defaults, then move only the minutes slider and watch the return. Find the smallest whole number where it is not negative.', kind: 'hint' };
  } else {
    q1Done = true;
    message = { lead: 'The break-even is 23 minutes.', body: calc + ' Now choose what to measure first.', kind: 'bad' };
  }
  refresh();
}

function chooseMeasure(i) {
  if (!q1Done || q2Done) return;
  q2Done = true; q2Pick = i; q2Right = i === 0;
  const why = 'Time saved is the least known estimate and it decides the result: a few minutes either way flips the return. ' +
    'Headcount and working weeks come from records the organization already has.';
  const score = (q1Right ? 1 : 0) + (q2Right ? 1 : 0);
  message = { lead: (q2Right ? 'Yes: measure the time saved first. ' : 'Not quite: measure the time saved first. ') + 'Score: ' + score + ' of 2.', body: why, kind: q2Right ? 'good' : 'bad' };
  refresh();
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
  text('How Wrong Can the Time Saving Be?', canvasWidth / 2, 8);
  textStyle(NORMAL);

  const p = values();
  const benefit = benefitOf(p);
  const roi = (benefit - p.cost) / p.cost;
  const isDefault = Q.every(q => p[q.key] === q.def);

  // results panel: figures on the left and bars on the right, or bars below the figures when narrow
  const x = margin, w = canvasWidth - 2 * margin;
  const narrow = canvasWidth < 560;
  let y = 40;
  textSize(13);
  const formula = 'Benefit = people \u00d7 minutes/60 \u00d7 weeks \u00d7 cost per hour. Return = (benefit \u2212 cost) \u00f7 cost.';
  const formulaLines = wrapCount(formula, w - 24);
  const panelH = (narrow ? 182 : 112) + formulaLines * 17 + 8;
  fill('white');
  stroke('silver');
  strokeWeight(1);
  rect(x, y, w, panelH, 10);
  noStroke();
  textAlign(LEFT, TOP);
  textSize(15);
  fill('black');
  text('Yearly benefit: ' + fmt(benefit), x + 12, y + 10);
  text('Yearly cost: ' + fmt(p.cost), x + 12, y + 32);
  textStyle(BOLD);
  textSize(24);
  fill(roi >= 0 ? 'darkgreen' : 'firebrick');
  text('Return: ' + (roi >= 0 ? '+' : '') + Math.round(roi * 100) + '%', x + 12, y + 56);
  textStyle(NORMAL);
  textSize(13);
  fill('dimgray');
  text(isDefault ? 'Default assumptions (illustrative)' : 'Your assumptions (illustrative)', x + 12, y + 88);

  // benefit and cost bars on a shared scale
  const bx = narrow ? x + 12 : x + Math.min(250, Math.floor(w * 0.42));
  const bw = x + w - 12 - bx;
  const by0 = narrow ? y + 110 : y + 10;
  const maxV = Math.max(benefit, p.cost, 1);
  const bar = (label, v, by, col) => {
    fill('black');
    textSize(13);
    text(label, bx, by);
    fill('gainsboro');
    rect(bx, by + 16, bw, 12, 3);
    fill(col);
    rect(bx, by + 16, bw * v / maxV, 12, 3);
  };
  bar('Benefit', benefit, by0, roi >= 0 ? 'seagreen' : 'darkorange');
  bar('Cost', p.cost, by0 + 32, 'slategray');
  textSize(13);
  fill('black');
  drawWrapped(formula, x + 12, y + panelH - formulaLines * 17 - 8, w - 24, 17);

  // question and feedback panel
  y = 40 + panelH + 10;
  const h = drawHeight - y - 10;
  const kind = message ? message.kind : 'none';
  fill(kind === 'good' ? 'honeydew' : kind === 'bad' ? 'mistyrose' : kind === 'hint' ? 'lemonchiffon' : 'white');
  stroke(kind === 'good' ? 'seagreen' : kind === 'bad' ? 'firebrick' : kind === 'hint' ? 'darkgoldenrod' : 'silver');
  strokeWeight(kind === 'none' ? 1 : 2);
  rect(x, y, w, h, 10);
  noStroke();
  textAlign(LEFT, TOP);
  textSize(15);
  let ty = y + 10;
  textStyle(BOLD);
  fill('black');
  const q = !q1Done ? 'Question 1: With the other values at their defaults, what is the smallest whole number of minutes saved per week at which the return is not negative?'
                    : !q2Done ? 'Question 2: Which assumption should the organization measure first?' : 'Done. Keep exploring with the sliders.';
  ty = drawWrapped(q, x + 12, ty, w - 24, 19) + 4;
  if (message) {
    fill(kind === 'good' ? 'darkgreen' : kind === 'bad' ? 'firebrick' : 'saddlebrown');
    ty = drawWrapped(message.lead, x + 12, ty, w - 24, 19);
    textStyle(NORMAL);
    fill('black');
    drawWrapped(message.body, x + 12, ty, w - 24, 19);
  } else {
    textStyle(NORMAL);
    fill('dimgray');
    drawWrapped('Explore with the sliders first. Then enter your answer in the minutes box and press Check break-even. Two tries.', x + 12, ty, w - 24, 19);
  }
  textStyle(NORMAL);

  // slider labels with current values
  const lw = sliderLabelW();
  let sy = drawHeight + 10;
  textSize(14);
  fill('black');
  Q.forEach((qq, i) => {
    const label = (canvasWidth < 560 && qq.short ? qq.short : qq.label) + ': ' + fmt(p[qq.key]) + (qq.unit && canvasWidth >= 560 ? ' ' + qq.unit : '');
    textAlign(LEFT, CENTER);
    text(label, margin, sy + 14);
    sy += 32;
  });
}

function wrapCount(str, maxW) {
  let n = 0, line = '';
  for (const word of str.split(' ')) {
    const test = line ? line + ' ' + word : word;
    if (line && textWidth(test) > maxW) { n++; line = word; } else line = test;
  }
  return n + (line ? 1 : 0);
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

