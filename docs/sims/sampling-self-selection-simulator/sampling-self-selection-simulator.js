// Sampling and Self Selection Simulator MicroSim (p5.js)
// CANVAS_HEIGHT: 710
// A synthetic population of 10,000 tool users; 3,000 say linking helps them (true value 30%).
// Random sampling: each respondent is a random member of the population.
// Self-selected sampling: a person who says linking helps is three times as likely to answer, so each
// respondent says "helps" with probability 9000 / 16000 = 56.25%.
// The learner predicts, for each mode, what happens as n rises from 25 to 400 ("gets closer to the true
// value", "stays about as far" or "moves farther"), then draws 100 samples at each size. Each draw shows the
// 100 estimates as dots, their average and their spread. Random seed 17. Mastery: both predictions right.
// Step-through, no animation: the MicroSim opens paused and changes only when the learner acts.

// Canvas dimensions
let canvasWidth = 400;
let drawHeight = 540;
let controlHeight = 170;
let canvasHeight = drawHeight + controlHeight;
let margin = 12;
let containerWidth;

const TRUE_P = 0.30;
const SELF_P = 9000 / 16000; // 0.5625
const CHOICES = ['Gets closer to the true value', 'Stays about as far', 'Moves farther'];
const QUESTIONS = [
  { mode: 'Random', text: 'Random sampling: as n rises from 25 to 400, how does the typical estimate compare with the true 30%?',
    answer: 0, why: 'Chance error shrinks as n grows, so the estimates crowd in around 30%.' },
  { mode: 'Self-selected', text: 'Self-selected sampling: as n rises from 25 to 400, how does the typical estimate compare with the true 30%?',
    answer: 1, why: 'The estimates cluster more tightly, but around the wrong value, about 56%. More volunteers do not remove the bias.' }
];

let rng; // seeded random number generator
let step = 0; // 0 = random question, 1 = self-selected question, 2 = free exploration
let answered = [false, false];
let correct = [false, false];
let strips = []; // { mode, n, est: [100 estimates], mean, sd }
let message = null;
let choiceButtons = [];
let modeSel, nSlider, drawButton, nextButton, resetButton;

function mulberry32(a) {
  return function () {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

function setup() {
  updateCanvasSize();
  const canvas = createCanvas(canvasWidth, canvasHeight);
  canvas.parent(document.querySelector('main'));
  rng = mulberry32(17);

  CHOICES.forEach((c, i) => {
    const b = createButton(c);
    b.elt.addEventListener('click', () => predict(i));
    choiceButtons.push(b);
  });
  modeSel = createSelect();
  modeSel.option('Random');
  modeSel.option('Self-selected');
  modeSel.attribute('aria-label', 'Sampling mode');
  modeSel.changed(() => redraw());
  nSlider = createSlider(25, 400, 25, 25);
  nSlider.attribute('aria-label', 'Sample size n, 25 to 400');
  nSlider.elt.addEventListener('input', () => redraw());
  drawButton = createButton('Draw 100 samples');
  drawButton.elt.addEventListener('click', drawSamples);
  nextButton = createButton('Next question');
  nextButton.elt.addEventListener('click', nextStep);
  resetButton = createButton('Reset');
  resetButton.elt.addEventListener('click', resetSim);

  positionControls();
  refresh();
  describe('Sampling simulator. A population of 10,000 with a true value of 30 percent. Predict how estimates change as the ' +
    'sample grows, for random and for self-selected samples, then draw 100 samples and see the estimates as dots.');
  noLoop();
}

function positionControls() {
  const w3 = Math.floor((canvasWidth - 4 * margin) / 3);
  let y = drawHeight + 10;
  choiceButtons.forEach((b, i) => { b.position(margin + i * (w3 + margin), y); b.size(w3, 48); });
  y += 58;
  const selW = Math.min(150, w3);
  modeSel.position(margin, y);
  modeSel.size(selW, 34);
  const sx = margin + selW + 110;
  nSlider.position(sx, y + 8);
  nSlider.size(Math.max(60, canvasWidth - sx - margin), 20);
  y += 46;
  drawButton.position(margin, y);
  drawButton.size(w3, 36);
  nextButton.position(2 * margin + w3, y);
  nextButton.size(w3, 36);
  resetButton.position(3 * margin + 2 * w3, y);
  resetButton.size(w3, 36);
}

function refresh() {
  const asking = step < 2 && !answered[step];
  choiceButtons.forEach((b, i) => {
    b.elt.disabled = !asking;
    const q = step < 2 ? QUESTIONS[step] : null;
    const show = q && answered[step];
    b.style('font-weight', show && (i === q.answer) ? 'bold' : 'normal');
    b.style('color', show && i === q.answer ? 'darkgreen' : '');
  });
  if (step < 2) modeSel.selected(QUESTIONS[step].mode);
  modeSel.elt.disabled = step < 2;
  drawButton.elt.disabled = asking;
  nSlider.elt.disabled = asking;
  nextButton.elt.disabled = !(step < 2 && answered[step]);
  nextButton.html(step === 0 ? 'Next question' : 'Explore freely');
  redraw();
}

function predict(i) {
  if (step > 1 || answered[step]) return;
  const q = QUESTIONS[step];
  answered[step] = true;
  correct[step] = i === q.answer;
  message = { lead: (correct[step] ? 'Yes: ' : 'Not quite. The answer is “' + CHOICES[q.answer] + '.” ') , body: q.why +
    ' Now draw 100 samples at n = 25, then move n to 400 and draw again.', good: correct[step] };
  nSlider.value(25);
  refresh();
}

function drawSamples() {
  const n = Number(nSlider.value());
  const mode = modeSel.value();
  const p = mode === 'Random' ? TRUE_P : SELF_P;
  const est = [];
  for (let s = 0; s < 100; s++) {
    let yes = 0;
    for (let k = 0; k < n; k++) if (rng() < p) yes++;
    est.push(yes / n);
  }
  const mean = est.reduce((a, b) => a + b, 0) / est.length;
  const sd = Math.sqrt(est.reduce((a, b) => a + (b - mean) * (b - mean), 0) / est.length);
  strips.push({ mode: mode, n: n, est: est, mean: mean, sd: sd, jitter: est.map(() => rng()) });
  if (strips.length > 4) strips.shift();
  redraw();
}

function nextStep() {
  if (step > 1 || !answered[step]) return;
  step++;
  if (step === 2) {
    const score = correct.filter(x => x).length;
    message = { lead: 'Both predictions done: ' + score + ' of 2 right.', body: 'Explore freely. Choose a mode and any n, then draw. A larger biased sample looks more precise but stays biased.', good: score === 2 };
  } else {
    message = null;
  }
  nSlider.value(25);
  refresh();
}

function resetSim() {
  rng = mulberry32(17);
  step = 0;
  answered = [false, false];
  correct = [false, false];
  strips = [];
  message = null;
  nSlider.value(25);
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
  textSize(canvasWidth < 500 ? 18 : 22);
  text('Will More Volunteers Get You Closer?', canvasWidth / 2, 8);
  textStyle(NORMAL);

  // population: 100 squares, each 100 people; 30 say linking helps
  const x = margin, w = canvasWidth - 2 * margin;
  let y = 40;
  const narrow = canvasWidth < 560;
  const cell = narrow ? Math.min(11, Math.floor((w - 48) / 25)) : 12;
  for (let i = 0; i < 100; i++) {
    fill(i < 30 ? 'seagreen' : 'gainsboro');
    rect(x + (i % 25) * (cell + 2), y + Math.floor(i / 25) * (cell + 2), cell, cell, 2);
  }
  fill('black');
  textAlign(LEFT, TOP);
  textSize(13);
  const popText = 'Synthetic population: 10,000 tool users. 3,000 (green) say linking helps: the true value is 30%. Each square is 100 people.';
  if (narrow) {
    y = drawWrapped(popText, x, y + 4 * (cell + 2) + 4, w, 16) + 6;
  } else {
    const gx = x + 25 * (cell + 2) + 10;
    drawWrapped(popText, gx, y - 2, x + w - gx, 16);
    y += 4 * (cell + 2) + 12;
  }

  // question or feedback panel
  textSize(14);
  const qText0 = step < 2 ? QUESTIONS[step].text : 'Free exploration';
  const fullQ = (step === 0 && !answered[0]) ? 'If you ask more volunteers, will you get closer to 30 percent? First, ' + qText0.charAt(0).toLowerCase() + qText0.slice(1) : qText0;
  textStyle(BOLD);
  let need = countLines(fullQ, w - 20);
  textStyle(NORMAL);
  need += countLines(message ? message.lead + message.body : 'Choose one of the three answers below before you draw any samples.', w - 20);
  const qh = Math.max(84, 16 + need * 18 + 4);
  const kind = message ? (message.good ? 'good' : 'bad') : 'none';
  fill(kind === 'good' ? 'honeydew' : kind === 'bad' ? 'mistyrose' : 'white');
  stroke(kind === 'good' ? 'seagreen' : kind === 'bad' ? 'firebrick' : 'silver');
  strokeWeight(kind === 'none' ? 1 : 2);
  rect(x, y, w, qh, 10);
  noStroke();
  textSize(14);
  let ty = y + 8;
  textStyle(BOLD);
  fill('black');
  const qText = step < 2 ? QUESTIONS[step].text : 'Free exploration';
  if (step === 0 && !answered[0]) ty = drawWrapped('If you ask more volunteers, will you get closer to 30 percent? First, ' + qText.charAt(0).toLowerCase() + qText.slice(1), x + 10, ty, w - 20, 18);
  else ty = drawWrapped(qText, x + 10, ty, w - 20, 18);
  if (message) {
    fill(kind === 'good' ? 'darkgreen' : 'firebrick');
    textStyle(BOLD);
    const lead = message.lead;
    textStyle(NORMAL);
    fill('black');
    drawWrapped((kind === 'good' ? '' : '') + lead + message.body, x + 10, ty + 2, w - 20, 18);
  } else {
    textStyle(NORMAL);
    fill('dimgray');
    drawWrapped('Choose one of the three answers below before you draw any samples.', x + 10, ty + 2, w - 20, 18);
  }
  y += qh + 8;

  // chart of the 100 estimates per draw
  drawChart(x, y, w, drawHeight - y - 10);

  // control labels
  fill('black');
  textSize(14);
  textAlign(LEFT, CENTER);
  const selW = Math.min(150, Math.floor((canvasWidth - 4 * margin) / 3));
  text('n = ' + nSlider.value(), margin + selW + 14, drawHeight + 10 + 58 + 17);
}

function drawChart(x, y, w, h) {
  fill('white');
  stroke('silver');
  strokeWeight(1);
  rect(x, y, w, h, 10);
  noStroke();
  const left = x + 12, right = x + w - 12;
  const axisY = y + h - 26;
  const sx = v => left + (right - left) * v; // 0..1 -> pixels
  // axis
  stroke('gray');
  strokeWeight(1);
  line(left, axisY, right, axisY);
  noStroke();
  fill('dimgray');
  textSize(12);
  textAlign(CENTER, TOP);
  const stepV = w < 560 ? 0.2 : 0.1;
  for (let v = 0; v <= 1.0001; v += stepV) {
    stroke('gray');
    line(sx(v), axisY, sx(v), axisY + 4);
    noStroke();
    text(Math.round(v * 100) + '%', sx(v), axisY + 6);
  }
  // true value and the self-selected expectation
  stroke('seagreen');
  strokeWeight(2);
  drawingContext.setLineDash([5, 4]);
  line(sx(TRUE_P), y + 8, sx(TRUE_P), axisY);
  if (answered[1]) {
    stroke('darkorange');
    line(sx(SELF_P), y + 8, sx(SELF_P), axisY);
  }
  drawingContext.setLineDash([]);
  noStroke();
  textSize(12);
  textAlign(LEFT, TOP);
  fill('seagreen');
  text('true 30%', sx(TRUE_P) + 4, y + 6);
  if (answered[1]) { fill('darkorange'); text('56.25%', sx(SELF_P) + 4, y + 6); }

  if (strips.length === 0) {
    fill('dimgray');
    textAlign(CENTER, CENTER);
    textSize(14);
    text('No samples drawn yet.', (left + right) / 2, (y + axisY) / 2);
    return;
  }
  const top = y + 24;
  const rowH = Math.floor((axisY - top - 4) / 4);
  strips.forEach((s, k) => {
    const ry = top + k * rowH;
    const col = s.mode === 'Random' ? 'royalblue' : 'darkorange';
    fill(col);
    for (let i = 0; i < s.est.length; i++) {
      circle(sx(s.est[i]), ry + 18 + s.jitter[i] * (rowH - 26), 5);
    }
    // the average of the 100 estimates
    stroke('black');
    strokeWeight(3);
    line(sx(s.mean), ry + 14, sx(s.mean), ry + rowH - 4);
    noStroke();
    fill('black');
    textAlign(LEFT, TOP);
    textSize(12);
    textStyle(BOLD);
    const label = w < 560
      ? s.mode + ', n = ' + s.n + ': avg ' + (s.mean * 100).toFixed(1) + '%, ±' + (s.sd * 100).toFixed(1)
      : s.mode + ', n = ' + s.n + ': average ' + (s.mean * 100).toFixed(1) + '%, spread ±' + (s.sd * 100).toFixed(1) + ' points';
    text(label, left, ry);
    textStyle(NORMAL);
  });
}

function countLines(str, maxW) {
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
  textAlign(LEFT, TOP);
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

