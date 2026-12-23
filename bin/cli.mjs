#!/usr/bin/env node
import { calculateReclaimedTime } from '../src/calc.mjs';

const args = process.argv.slice(2);
const getArg = (flag, fallback) => {
  const idx = args.indexOf(flag);
  return idx !== -1 && args[idx + 1] !== undefined ? Number(args[idx + 1]) : fallback;
};

const daily = getArg('--daily', 120);
const target = getArg('--target', 15);
const asJson = args.includes('--json');

const out = calculateReclaimedTime({ dailyMinutes: daily, targetMinutes: target });

if (asJson) {
  console.log(JSON.stringify(out, null, 2));
} else {
  console.log(`Cutting passive scrolling from ${out.daily_minutes}m/day -> ${out.target_minutes}m/day saves:`);
  console.log(`- 30-day reset: ${out.saved_hours_30d} hours`);
  console.log(`- Per year:     ${out.saved_hours_year} hours (${out.saved_waking_days_year} full 16h waking days)`);
  console.log(`- Over 10 yrs:  ${out.saved_hours_10y} hours (${out.saved_waking_weeks_10y} waking weeks)`);
  console.log(`- Equivalent:   ~${out.equivalent_books_year} books/year or ~${out.equivalent_45m_workouts_year} 45-min workouts/year`);
  console.log('Interactive web calculator & 30-day reset builder: https://locksquad.app');
}
