// Note Anatomy Infographic MicroSim (plain HTML and JavaScript)
// CANVAS_HEIGHT: 500
// A sample note with four parts: title, body, source and connections. The learner can click any part to
// read what it does. Then the parts are removed one at a time, in table order, and for each removal the
// learner picks the consequence from the same four choices (one attempt each). Feedback: "Right: " plus the
// reason, or the correct consequence plus the reason. Final count "Correct: n of 4". Mastery: 3 of 4.
// The note is the illustrative example from Chapter 1. Nothing changes until the learner acts.

const PARTS = [
  { key: 'title', tag: 'Title', val: 'Reporting queries lock the orders table',
    does: 'The title is what you scan. In a list of search results or links, it lets you recognize the note without opening it.' },
  { key: 'body', tag: 'Body', val: 'Nightly report takes a table lock at 02:00; order API times out.',
    does: 'The body carries the content: what happens, when, and with what effect.' },
  { key: 'source', tag: 'Source', val: 'Incident review, 9 June',
    does: 'The source lets you go back to the evidence and check the claim.' },
  { key: 'links', tag: 'Connections', val: '<span>Order API</span>; <span>Reporting job</span>',
    does: 'Links are a route back to the note. Looking at a connected note, such as Order API, leads you here.' }
];

// The same four consequences for every removal; CONSEQ[i] is the correct one for PARTS[i]
const CONSEQ = [
  'You cannot recognize the note in a list of results',
  'You know a problem exists but not what happens',
  'You cannot check the claim',
  'Looking at the Order API will not lead you here'
];
const WHY = [
  'The title is what you scan.',
  'The body carries the content.',
  'The source lets you go back to the evidence.',
  'Links are a route back to the note.'
];

let phase = 'explore'; // explore, ask, answered, done
let current = -1;      // part being removed
let selected = -1;     // part selected in explore mode
let results = [];      // true or false per removal

const noteEl = document.getElementById('note');
const infoEl = document.getElementById('info');
const choicesEl = document.getElementById('choices');
const scoreEl = document.getElementById('score');
const actionBtn = document.getElementById('action');
const resetBtn = document.getElementById('reset');

function renderNote() {
  noteEl.innerHTML = '';
  PARTS.forEach((p, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'part ' + p.key;
    const removed = (phase === 'ask' || phase === 'answered') && i === current;
    if (removed) b.classList.add('removed');
    if (phase === 'explore' && i === selected) b.classList.add('selected');
    b.innerHTML = '<span class="tag">' + p.tag + '</span><span class="val">' + (removed ? 'removed' : p.val) + '</span>';
    b.setAttribute('aria-label', p.tag + (removed ? ': removed' : ': ' + b.querySelector('.val').textContent));
    b.disabled = removed;
    b.addEventListener('click', () => {
      if (phase !== 'explore' && phase !== 'done') return;
      selected = i;
      if (phase === 'done') phase = 'explore';
      render();
    });
    noteEl.appendChild(b);
  });
}

function renderInfo() {
  infoEl.className = 'box';
  if (phase === 'explore') {
    if (selected < 0) {
      infoEl.innerHTML = '<h2>Which part would you miss most?</h2><p>A useful note usually has a title, a body, a source and connections. ' +
        'Click any part of the note to read what it does.</p><p>When you are ready, start the removals: each part is taken away in turn, ' +
        'and you predict what you lose.</p>';
    } else {
      infoEl.innerHTML = '<h2>' + PARTS[selected].tag + '</h2><p>' + PARTS[selected].does + '</p>';
    }
  } else if (phase === 'ask') {
    infoEl.innerHTML = '<h2>Removal ' + (current + 1) + ' of 4: no ' + PARTS[current].tag.toLowerCase() + '</h2>' +
      '<p>The ' + PARTS[current].tag.toLowerCase() + ' is gone. A month from now, what can you no longer do? Pick one; the note is restored before the next removal.</p>';
  } else if (phase === 'answered') {
    const ok = results[current];
    infoEl.className = 'box ' + (ok ? 'good' : 'bad');
    infoEl.innerHTML = ok
      ? '<p class="lead">Right: ' + WHY[current] + '</p><p>' + CONSEQ[current] + '.</p>'
      : '<p class="lead">Not quite. The loss: ' + CONSEQ[current].charAt(0).toLowerCase() + CONSEQ[current].slice(1) + '.</p><p>' + WHY[current] + '</p>';
  } else if (phase === 'done') {
    const n = results.filter(r => r).length;
    infoEl.className = 'box ' + (n >= 3 ? 'good' : 'bad');
    infoEl.innerHTML = '<p class="lead">Correct: ' + n + ' of 4</p><p>' +
      (n >= 3 ? 'Each part does a different job: you scan the title, read the body, check the source and arrive by the connections.'
        : 'Each part does a different job. Click the parts to read what they do, then press Reset to try again.') + '</p>';
  }
}

function renderChoices() {
  choicesEl.innerHTML = '';
  if (phase !== 'ask' && phase !== 'answered') return;
  CONSEQ.forEach((c, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = c;
    if (phase === 'answered') {
      b.disabled = true;
      if (i === current) b.classList.add('right');
      else if (i === lastPick) b.classList.add('wrong');
    }
    b.addEventListener('click', () => pick(i));
    choicesEl.appendChild(b);
  });
}

let lastPick = -1;
function pick(i) {
  if (phase !== 'ask') return;
  lastPick = i;
  results[current] = i === current;
  phase = 'answered';
  render();
}

function render() {
  renderNote();
  renderInfo();
  renderChoices();
  scoreEl.textContent = results.length ? 'Correct so far: ' + results.filter(r => r).length + ' of ' + results.length : '';
  if (phase === 'explore') { actionBtn.textContent = 'Start the removals'; actionBtn.disabled = results.length === 4; }
  else if (phase === 'ask') { actionBtn.textContent = 'Next removal'; actionBtn.disabled = true; }
  else if (phase === 'answered') { actionBtn.textContent = current < 3 ? 'Next removal' : 'See my score'; actionBtn.disabled = false; }
  else { actionBtn.textContent = 'Start the removals'; actionBtn.disabled = true; }
}

actionBtn.addEventListener('click', () => {
  if (phase === 'explore' && results.length < 4) {
    phase = 'ask';
    current = 0;
    selected = -1;
  } else if (phase === 'answered') {
    if (current < 3) { current++; phase = 'ask'; }
    else { current = -1; phase = 'done'; }
  }
  render();
});

resetBtn.addEventListener('click', () => {
  phase = 'explore';
  current = -1;
  selected = -1;
  results = [];
  lastPick = -1;
  render();
});

render();
