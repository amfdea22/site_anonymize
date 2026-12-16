import { test } from 'node:test';
import assert from 'node:assert/strict';
import { renderHero, renderPlans } from '../scripts/sections.js';
import { renderMultiformatAndSuite } from '../scripts/areas.js';
import { PRODUCT_SUITE } from '../scripts/data.js';

const simState = { mode: 'anonymize', categories: {}, extractTested: false };

test('hero nao tem CTA de teste gratuito nem selo Engenharia & API', () => {
  const html = renderHero(simState);
  assert.ok(!html.includes('Testar a IA Gratuitamente'), 'CTA de teste ainda no hero');
  assert.ok(!html.includes('Engenharia &amp; API'), 'selo Engenharia & API ainda no hero');
  assert.ok(html.includes('Agendar Demonstração'), 'CTA de demonstração sumiu do hero');
});

test('plano Profissional nao expoe CTA de teste gratuito', () => {
  const html = renderPlans(false);
  assert.ok(!html.includes('Testar IA Gratuitamente'), 'CTA de teste ainda no plano');
  assert.ok(html.includes('Criar conta grátis'), 'CTA do plano Starter sumiu');
  assert.ok(html.includes('Agendar Demonstração'), 'CTA do plano Enterprise sumiu');
});

test('suite tem 2 modulos sem Reconhecimento Optico (OCR) e Estruturador de Dados por IA', () => {
  assert.equal(PRODUCT_SUITE.length, 2, 'suite deveria ter 2 modulos');
  assert.ok(PRODUCT_SUITE.every((m) => m.title !== 'Reconhecimento Óptico (OCR)'), 'card OCR ainda presente');
  assert.ok(PRODUCT_SUITE.every((m) => m.title !== 'Estruturador de Dados por IA'), 'card Estruturador ainda presente');
  const section = renderMultiformatAndSuite();
  assert.ok(section.includes('2 módulos integrados'), 'titulo da suite nao foi atualizado');
  assert.ok(!section.includes('4 módulos integrados'), 'titulo antigo de 4 modulos permanece');
});
