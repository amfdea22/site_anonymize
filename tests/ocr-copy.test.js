import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { renderHero } from '../scripts/sections.js';
import { renderMultiformatAndSuite } from '../scripts/areas.js';

const read = (file) => readFileSync(new URL(`../scripts/${file}`, import.meta.url), 'utf8');

test('nenhum modulo visivel mantem "OCR Neural"', () => {
  for (const file of ['sections.js', 'data.js', 'areas.js', 'modals.js', 'i18n.js']) {
    assert.doesNotMatch(read(file), /OCR\s+[Nn]eural/, `${file} ainda contem "OCR Neural"`);
  }
});

test('hero e suite exibem OCR sem Neural', () => {
  const hero = renderHero({ mode: 'anonymize', categories: {}, extractTested: false });
  assert.ok(hero.includes('OCR + '), 'badge do simulador sem "OCR +"');
  assert.ok(!hero.includes('Neural'), 'hero ainda exibe Neural');
  const suite = renderMultiformatAndSuite();
  assert.ok(suite.includes('com OCR à'), 'subtitulo da suite nao atualizado');
  assert.ok(!/OCR\s+[Nn]eural/.test(suite), 'suite ainda exibe OCR Neural');
});
