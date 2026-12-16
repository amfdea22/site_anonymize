import { test } from 'node:test';
import assert from 'node:assert/strict';
import { renderHero } from '../scripts/sections.js';

const simState = { mode: 'anonymize', categories: {}, extractTested: false };

test('hero usa "Documentos" e "OCR integrado" na copy', () => {
  const html = renderHero(simState);
  assert.ok(html.includes('tarjamento de Documentos até 99% mais rápido'), 'copy antiga de PDFs permaneceu no hero');
  assert.ok(html.includes('<strong>OCR integrado</strong>'), 'strong de OCR integrado ausente');
  assert.ok(!html.includes('PDFs até 99%'), 'ainda há "PDFs até 99%" no hero');
  assert.ok(!html.includes('OCR neural integrado'), 'ainda há "OCR neural integrado" no hero');
});
