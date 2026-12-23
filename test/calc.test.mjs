import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateReclaimedTime, buildBenchmarkTable } from '../src/calc.mjs';

test('calculates reclaimed time for 135m -> 15m daily cap', () => {
  const r = calculateReclaimedTime({ dailyMinutes: 135, targetMinutes: 15 });
  assert.equal(r.saved_minutes_per_day, 120);
  assert.equal(r.saved_hours_30d, 60);
  assert.equal(r.saved_hours_year, 730);
  assert.equal(r.saved_waking_days_year, 45.6);
  assert.ok(r.equivalent_books_year >= 110);
});

test('handles target higher than current daily minutes safely', () => {
  const r = calculateReclaimedTime({ dailyMinutes: 10, targetMinutes: 30 });
  assert.equal(r.saved_minutes_per_day, 0);
  assert.equal(r.saved_hours_year, 0);
});

test('generates 8-row benchmark table', () => {
  const rows = buildBenchmarkTable();
  assert.equal(rows.length, 8);
  assert.ok(rows[rows.length - 1].saved_hours_year > rows[0].saved_hours_year);
});
