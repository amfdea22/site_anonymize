import { test } from 'node:test';
import assert from 'node:assert/strict';
import { renderImplementationGuide } from '../scripts/sections.js';
import { DOCUMENT_IMPLEMENTATION_STEPS } from '../scripts/data.js';

test('passo 05 do guia de documentos e a Trilha de Auditoria sem API', () => {
  const step = DOCUMENT_IMPLEMENTATION_STEPS.find((s) => s.step === '05');
  assert.ok(step, 'passo 05 nao encontrado');
  assert.equal(step.title, 'Trilha de Auditoria');
  assert.ok(!step.title.includes('API'), 'titulo do passo 05 ainda cita API');
  assert.equal(step.technicalNote, undefined, 'passo 05 ainda tem nota tecnica');
  assert.equal(
    step.summary,
    'Processar centenas ou milhares de páginas simultaneamente com registro imutável de quem revisou, quais regras foram aplicadas, timestamp e hash SHA-256 do arquivo final.',
  );
});

test('card 05 renderiza sem caixa de nota tecnica e sem undefined', () => {
  const html = renderImplementationGuide('documentos');
  assert.ok(html.includes('Trilha de Auditoria'), 'titulo novo nao renderizado');
  assert.ok(!html.includes('Lote, API e Trilha de Auditoria'), 'titulo antigo ainda renderizado');
  assert.ok(!html.includes('Integração nativa via API REST'), 'nota tecnica ainda renderizada');
  assert.ok(!html.includes('undefined'), 'card renderiza undefined');
  assert.equal((html.match(/impl-card/g) || []).length, 5, 'guia deveria manter 5 cards');
});

test('os demais passos mantem a nota tecnica', () => {
  const html = renderImplementationGuide('documentos');
  const comNota = DOCUMENT_IMPLEMENTATION_STEPS.filter((s) => s.technicalNote).length;
  assert.equal(comNota, 4, 'esperado 4 notas tecnicas restantes');
  assert.ok(
    html.includes('Qualquer resquício textual bloqueia automaticamente a publicação do arquivo.'),
    'nota do passo 04 sumiu',
  );
});
