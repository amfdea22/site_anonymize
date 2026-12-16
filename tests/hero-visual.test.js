import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { renderHero } from '../scripts/sections.js';

const simState = { mode: 'anonymize', categories: {}, extractTested: false };
const css = readFileSync(new URL('../styles/design-system.css', import.meta.url), 'utf8');
const block = (selector) => css.match(new RegExp(selector + '\\s*\\{([^}]*)\\}'));

test('botao do hero usa a variante primaria azul', () => {
  const html = renderHero(simState);
  const row = html.split('class="hero-cta-row"')[1].split('</div>')[0];
  assert.ok(row.includes('btn btn-primary btn-lg'), 'botao do hero nao usa btn-primary');
  assert.ok(!row.includes('btn-outline-dark'), 'botao do hero ainda esta outline');
  assert.ok(row.includes('Agendar Demonstração'), 'texto do botao do hero mudou');
});

test('hero justifica apenas o paragrafo de apoio', () => {
  const title = block('\\.hero-title');
  const lead = block('\\.hero-lead');
  assert.ok(title, 'bloco .hero-title nao encontrado no CSS');
  assert.ok(lead, 'bloco .hero-lead nao encontrado no CSS');
  assert.doesNotMatch(title[1], /text-align:\s*justify/, '.hero-title nao deve ser justificado');
  assert.match(lead[1], /text-align:\s*justify/, '.hero-lead deve continuar justificado');
});
