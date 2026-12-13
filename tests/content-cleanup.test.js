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

test('suite tem 4 modulos sem Leitor Seguro de Autos', () => {
  assert.equal(PRODUCT_SUITE.length, 4, 'suite deveria ter 4 modulos');
  assert.ok(PRODUCT_SUITE.every((m) => m.title !== 'Leitor Seguro de Autos'), 'card removido ainda presente');
  const section = renderMultiformatAndSuite();
  assert.ok(section.includes('4 módulos integrados'), 'titulo da suite nao foi atualizado');
  assert.ok(!section.includes('5 módulos integrados'), 'titulo antigo de 5 modulos permanece');
});

test('card de OCR nao usa mais Neural', () => {
  const ocr = PRODUCT_SUITE.find((m) => m.title.includes('OCR'));
  assert.ok(ocr, 'card de OCR nao encontrado');
  assert.equal(ocr.title, 'Reconhecimento Óptico (OCR)');
  assert.ok(!ocr.title.includes('Neural'));
});
