import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';

const html = readFileSync(new URL('./pgh-corridor-notices.html', import.meta.url), 'utf8');
const scripts = ['corridor-data', 'corridor-engine'].map(id =>
  html.split('<script id="' + id + '">')[1].split('</script>')[0]);
const { evaluateTrip } = runInNewContext(scripts.join('\n') + '\n;({ evaluateTrip })');
const trip = { scenario: 'partial', mode: 'walk', direction: 'park', date: '2026-10-06', time: '10:00' };
const run = change => evaluateTrip({ ...trip, ...change });
const segment = (result, id) => result.segments.find(row => row.id === id);

test('partial restriction affects only the Schenley Park approach', () => {
  const result = run({});
  assert.equal(result.state, 'affected');
  assert.deepEqual(Array.from(result.segments, row => row.impact), ['unknown', 'unknown', 'restricted']);
  assert.match(result.detour, /Includes stairs/);
  assert.equal(result.detourSource, undefined);
});
test('reverse travel reorders segments and leaves the eastbound restriction unmatched', () => {
  const result = run({ direction: 'oakland' });
  assert.equal(result.state, 'unknown');
  assert.deepEqual(Array.from(result.segments, row => row.id), ['park', 'span', 'oakland']);
});
test('walking restriction does not transfer to bike or vehicle modes', () => {
  assert.equal(run({ mode: 'bike' }).state, 'unknown');
  assert.equal(run({ mode: 'drive' }).state, 'unknown');
});
test('timed restriction starts at 09:00 and excludes 15:00', () => {
  assert.equal(run({ time: '08:59' }).state, 'unknown');
  assert.equal(run({ time: '09:00' }).state, 'affected');
  assert.equal(run({ time: '14:59' }).state, 'affected');
  assert.equal(run({ time: '15:00' }).state, 'unknown');
  assert.equal(run({ date: '2026-10-07' }).state, 'unknown');
});
test('fixture stairs prevent a step-free detour recommendation', () => {
  const result = run({ mode: 'stepfree' });
  assert.equal(result.state, 'affected');
  assert.match(result.detour, /has stairs. No step-free detour is verified/);
  assert.doesNotMatch(result.detour, /Fixture Steps/);
});
test('overlapping conflicting notices keep both sources and suppress detours', () => {
  const result = run({ scenario: 'conflict', mode: 'bike' });
  assert.equal(result.state, 'conflict');
  assert.equal(segment(result, 'span').notices.length, 2);
  assert.equal(result.detourSource, undefined);
  assert.equal(run({ scenario: 'conflict', mode: 'walk' }).state, 'unknown');
});
test('historical walking closure preserves the issuing City detour source', () => {
  const result = run({ scenario: 'city', date: '2025-01-20' });
  assert.equal(segment(result, 'span').impact, 'closed');
  assert.match(result.detour, /Dawson Street, South Bouquet Street/);
  assert.match(result.detourSource, /november-2024-project-update$/);
});
test('historical City walking detour leaves step-free condition unknown', () => {
  const result = run({ scenario: 'city', mode: 'stepfree', date: '2025-01-20' });
  assert.match(result.detour, /Step-free access is unverified/);
  assert.match(result.detourSource, /november-2024-project-update$/);
});
test('historical closure start differs for vehicle and active modes', () => {
  const input = { scenario: 'city', date: '2024-07-01' };
  assert.equal(run(input).state, 'unknown');
  const result = run({ ...input, mode: 'drive' });
  assert.equal(result.state, 'affected');
  assert.equal(result.detourSource, undefined);
  assert.equal(run({ scenario: 'city', mode: 'bike', date: '2025-01-20' }).detourSource, undefined);
});
test('stale City estimate cannot confirm current access or recommend a detour', () => {
  for (const date of ['2026-07-23', '2026-12-04', '2028-05-01']) {
    const result = run({ scenario: 'city', date });
    assert.equal(result.state, 'unknown');
    assert.match(result.summary, /Stale.*November 2026 target was superseded/);
    assert.equal(segment(result, 'span').notices.length, 1);
    assert.equal(result.detourSource, undefined);
  }
});
test('invalid date and invalid direction require trip details', () => {
  assert.equal(run({ date: '2026-09-31' }).title, 'Trip details needed');
  assert.equal(run({ direction: 'none' }).title, 'Trip details needed');
});
