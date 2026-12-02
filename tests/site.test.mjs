import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { scenarios, challenges } from '../site/data.js';

const root = fileURLToPath(new URL('../', import.meta.url));

test('each visual state has a source file and a complete explanation', async () => {
  for (const scenario of Object.values(scenarios)) {
    await access(new URL(`../${scenario.file}`, import.meta.url));
    assert.ok(scenario.code.trim());
    assert.ok(scenario.steps.length >= 2);
    for (const step of scenario.steps) {
      assert.ok(step.name && step.description && step.note);
    }
  }
});

test('challenges have valid answers and increasing levels', async () => {
  assert.deepEqual(challenges.map(challenge => challenge.level), ['01', '02', '03']);
  assert.deepEqual(challenges.map(challenge => challenge.type), ['PREDICT', 'EXECUTE', 'DEBUG']);
  for (const challenge of challenges) {
    assert.ok(challenge.code && challenge.explanation);
    if (challenge.source) {
      assert.ok(challenge.source.startsWith('challenges/'));
      await access(new URL(`../${challenge.source}`, import.meta.url));
    }
    if (challenge.options) assert.ok(Number.isInteger(challenge.answer) && challenge.answer >= 0 && challenge.answer < challenge.options.length);
    else assert.ok(challenge.output);
  }
});

test('the site loads the interactive module', async () => {
  const html = await readFile(new URL('../site/index.html', import.meta.url), 'utf8');
  assert.match(html, /src="\.\/app\.js"/);
  assert.match(html, /id="memory-visual"/);
  assert.match(html, /id="challenge-list"/);
});
