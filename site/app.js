import { scenarios, challenges } from './data.js';

const tabs = [...document.querySelectorAll('.scenario-tab')];
const panel = document.querySelector('#lab-content');
const visual = document.querySelector('#memory-visual');
let currentScenario = 'alias';
let step = 0;

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function cell(type, name, value, classes = '') {
  const node = element('div', `memory-cell ${classes}`);
  node.append(element('div', 'cell-type', type), element('div', 'cell-name', name), element('div', 'cell-value', value));
  return node;
}

function renderLab() {
  const scenario = scenarios[currentScenario];
  const state = scenario.steps[step];
  document.querySelector('#source-file').textContent = scenario.file;
  document.querySelector('#scenario-code').textContent = scenario.code;
  document.querySelector('#step-count').textContent = `STEP ${step + 1} OF ${scenario.steps.length}`;
  document.querySelector('#step-name').textContent = state.name;
  document.querySelector('#step-description').textContent = state.description;
  document.querySelector('#next-step').disabled = step === scenario.steps.length - 1;
  visual.replaceChildren(element('div', 'memory-title', currentScenario === 'alias' ? 'STACK OBJECT & ALIASES' : 'AUTOMATIC OBJECTS'));
  const grid = element('div', 'memory-grid');
  if (currentScenario === 'alias') {
    grid.append(
      cell('int object', 'value', state.value, state.active === 'value' ? 'active' : ''),
      cell('int* variable', 'ptr', state.pointer, `pointer ${state.active === 'ptr' ? 'active' : ''}`),
      cell('int& binding', 'alias', state.alias, state.active === 'alias' ? 'active' : '')
    );
    visual.append(grid, element('div', 'memory-links', state.pointer === 'nullptr' ? 'alias → value · ptr → null' : 'ptr → value · alias → value'));
  } else {
    grid.append(
      cell('outer scope', 'outer', state.outer, state.outer === 'destroyed' ? 'dead' : 'active'),
      cell('inner scope', 'inner', state.inner, state.inner === 'destroyed' ? 'dead' : state.inner === 'alive' ? 'active' : '')
    );
    visual.append(grid);
    const events = element('div', 'event-list');
    scenario.steps.slice(0, step + 1).forEach(s => events.append(element('div', 'event-line', `> ${s.event}`)));
    visual.append(events);
  }
  visual.append(element('div', 'memory-note', state.note));
}

function chooseScenario(id) {
  currentScenario = id;
  step = 0;
  tabs.forEach(tab => {
    const selected = tab.dataset.scenario === id;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
  });
  panel.setAttribute('aria-labelledby', `tab-${id}`);
  renderLab();
}

tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => chooseScenario(tab.dataset.scenario));
  tab.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    const offset = event.key === 'ArrowRight' ? 1 : -1;
    const next = tabs[(index + offset + tabs.length) % tabs.length];
    chooseScenario(next.dataset.scenario);
    next.focus();
  });
});
document.querySelector('#next-step').addEventListener('click', () => { if (step < scenarios[currentScenario].steps.length - 1) { step++; renderLab(); } });
document.querySelector('#reset-step').addEventListener('click', () => { step = 0; renderLab(); });
renderLab();

function readProgress() {
  try {
    const value = JSON.parse(localStorage.getItem('cpp-lab-progress') || '[]');
    return Array.isArray(value) ? value.filter(id => challenges.some(item => item.id === id)) : [];
  } catch { return []; }
}
const progress = new Set(readProgress());
function complete(id, status) {
  progress.add(id);
  try { localStorage.setItem('cpp-lab-progress', JSON.stringify([...progress])); } catch { /* Private browsing may disable storage. */ }
  status.textContent = 'COMPLETED';
}

function renderChallenges() {
  const list = document.querySelector('#challenge-list');
  challenges.forEach(challenge => {
    const card = element('article', 'challenge-card');
    const top = element('div', 'challenge-top');
    top.append(element('span', 'challenge-level', `LEVEL ${challenge.level}`), element('span', '', challenge.type));
    const status = element('span', 'challenge-complete', progress.has(challenge.id) ? 'COMPLETED' : '');
    const heading = element('h3', '', challenge.title);
    const prompt = element('p', '', challenge.prompt);
    const code = element('pre', 'challenge-code');
    code.append(element('code', '', challenge.code));
    const source = challenge.source ? element('a', 'challenge-source', 'Inspect the broken source on GitHub') : null;
    if (source) source.href = `https://github.com/Hajjy22/cpp-lab/blob/main/${challenge.source}`;
    const form = element('div', 'challenge-form');
    const feedback = element('div', 'challenge-feedback');
    feedback.hidden = true;
    if (challenge.options) {
      challenge.options.forEach((option, index) => {
        const label = element('label', 'choice');
        const input = document.createElement('input');
        input.type = 'radio';
        input.name = challenge.id;
        input.value = String(index);
        label.append(input, element('span', '', option));
        form.append(label);
      });
      const check = element('button', 'button button-small button-primary challenge-action', 'Check answer');
      check.type = 'button';
      check.addEventListener('click', () => {
        const selected = form.querySelector('input:checked');
        feedback.hidden = false;
        if (!selected) {
          feedback.classList.add('error');
          feedback.textContent = 'Choose an answer first.';
        } else if (Number(selected.value) === challenge.answer) {
          feedback.classList.remove('error');
          feedback.textContent = `Correct. ${challenge.explanation}`;
          complete(challenge.id, status);
        } else {
          feedback.classList.add('error');
          feedback.textContent = 'Not yet. Recheck what object is alive and which name reaches it.';
        }
      });
      form.append(check);
    } else {
      const reveal = element('button', 'button button-small button-primary challenge-action', 'Reveal checked output');
      reveal.type = 'button';
      reveal.addEventListener('click', () => {
        feedback.hidden = false;
        feedback.classList.remove('error');
        feedback.replaceChildren(element('strong', '', 'Expected final line:'), element('code', 'challenge-output', challenge.output), element('span', '', challenge.explanation));
        complete(challenge.id, status);
      });
      form.append(reveal);
    }
    form.append(feedback);
    card.append(top, heading, prompt, code);
    if (source) card.append(source);
    card.append(form, status);
    list.append(card);
  });
}
renderChallenges();
