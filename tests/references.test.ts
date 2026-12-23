import assert from 'node:assert/strict';
import { test } from 'node:test';
import { containerCheckDigit, readReference } from '../src/lib/references.ts';

test('computes the ISO 6346 check digit from the published example', () => {
  assert.equal(containerCheckDigit('CSQU305438'), 3);
});

test('accepts a valid container number however it is typed', () => {
  for (const input of ['CSQU3054383', 'csqu 305438 3', 'CSQU-305438-3']) {
    const result = readReference(input);
    assert.ok(result.ok);
    assert.equal(result.kind, 'container');
    assert.equal(result.value, 'CSQU3054383');
  }
});

test('catches a mistyped container number', () => {
  const result = readReference('CSQU3054384');
  assert.ok(!result.ok);
  assert.match(result.error, /container number/);
});

test('checks the air waybill digit', () => {
  const good = readReference('000-1234 5675');
  assert.ok(good.ok && good.kind === 'awb');
  assert.ok(!readReference('000-1234 5676').ok);
});

test('accepts a general booking reference', () => {
  const result = readReference('BK-2048-A7');
  assert.ok(result.ok && result.kind === 'reference');
});

test('rejects empty, short, long, wordy and odd input', () => {
  for (const input of ['', '   ', 'A1', 'A1'.repeat(11), 'SHIPMENT', '<b>123456</b>']) {
    assert.ok(!readReference(input).ok, input);
  }
});
