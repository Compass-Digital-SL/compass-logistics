import assert from 'node:assert/strict';
import { test } from 'node:test';
import { looksAutomated, sendQuote, validateQuote } from '../src/lib/quote.ts';
import { lookUp } from '../src/lib/tracking.ts';

const quote = {
  name: 'Test Person',
  company: 'Test Company',
  email: 'test@example.com',
  phone: '+00 (0) 555 010 000',
  service: 'Sea freight',
  origin: 'Colombo',
  destination: 'Rotterdam',
  cargo: 'Packaged tea',
};
const today = '2026-01-10';
const reply = (status: number, body: unknown = {}) => async () => new Response(JSON.stringify(body), { status });
const broken = async () => {
  throw new Error('offline');
};

test('a complete enquiry has no errors', () => {
  assert.deepEqual(validateQuote(quote, today), {});
});

test('every required field is reported when empty', () => {
  assert.equal(Object.keys(validateQuote({}, today)).length, 8);
  assert.ok(validateQuote({ ...quote, name: '   ' }, today).name);
});

test('checks email, phone and date', () => {
  assert.ok(validateQuote({ ...quote, email: 'test@example' }, today).email);
  assert.ok(validateQuote({ ...quote, phone: '12345' }, today).phone);
  assert.ok(validateQuote({ ...quote, phone: 'call me 5550100' }, today).phone);
  assert.ok(validateQuote({ ...quote, date: '2026-01-09' }, today).date);
  assert.ok(!validateQuote({ ...quote, date: today }, today).date);
});

test('spots automated submissions', () => {
  assert.ok(looksAutomated('http://spam.example', 60000));
  assert.ok(looksAutomated('', 500));
  assert.ok(!looksAutomated('', 60000));
});

test('an enquiry is only "sent" when the server confirms it', async () => {
  assert.equal(await sendQuote(quote, undefined), 'not-connected');
  assert.equal(await sendQuote(quote, 'https://api.example/quote', reply(200)), 'sent');
  assert.equal(await sendQuote(quote, 'https://api.example/quote', reply(500)), 'failed');
  assert.equal(await sendQuote(quote, 'https://api.example/quote', broken), 'failed');
});

test('tracking never invents a shipment', async () => {
  const shipment = { status: 'In transit', events: [{ time: '2026-01-10', place: 'Port', description: 'Loaded' }] };
  const url = 'https://api.example/track';
  assert.deepEqual(await lookUp('ABC123', undefined), { state: 'not-connected' });
  assert.deepEqual(await lookUp('ABC123', url, reply(200, shipment)), { state: 'found', shipment });
  assert.deepEqual(await lookUp('ABC123', url, reply(404)), { state: 'not-found' });
  assert.deepEqual(await lookUp('ABC123', url, reply(200, { nonsense: true })), { state: 'failed' });
  assert.deepEqual(await lookUp('ABC123', url, broken), { state: 'failed' });
});
