/**
 * Quantifies annual, 10-year, and 30-day reclaimed waking time from cutting daily
 * passive scrolling minutes. Pure deterministic math, zero dependencies.
 */
export function calculateReclaimedTime({ dailyMinutes, targetMinutes = 15, wakingHoursPerDay = 16 }) {
  const daily = Math.max(0, Number(dailyMinutes) || 0);
  const target = Math.max(0, Math.min(daily, Number(targetMinutes) || 0));
  const savedMinutesPerDay = Math.max(0, daily - target);

  const savedHoursPerMonth30 = round1((savedMinutesPerDay * 30) / 60);
  const savedHoursPerYear = round1((savedMinutesPerDay * 365) / 60);
  const savedWakingDaysPerYear = round1(savedHoursPerYear / wakingHoursPerDay);
  const savedHoursTenYears = round1(savedHoursPerYear * 10);
  const savedWakingWeeksTenYears = round1((savedHoursTenYears / wakingHoursPerDay) / 7);

  // Conservative, realistic tangible equivalents
  const booksPerYear = Math.floor(savedHoursPerYear / 6.5); // ~6.5 hrs per 250-page book
  const workoutsPerYear = Math.floor(savedHoursPerYear / 0.75); // 45-min sessions

  return {
    daily_minutes: daily,
    target_minutes: target,
    saved_minutes_per_day: savedMinutesPerDay,
    saved_hours_30d: savedHoursPerMonth30,
    saved_hours_year: savedHoursPerYear,
    saved_waking_days_year: savedWakingDaysPerYear,
    saved_hours_10y: savedHoursTenYears,
    saved_waking_weeks_10y: savedWakingWeeksTenYears,
    equivalent_books_year: booksPerYear,
    equivalent_45m_workouts_year: workoutsPerYear,
  };
}

export function buildBenchmarkTable(minutesList = [30, 60, 90, 120, 150, 180, 240, 300], targetMinutes = 15) {
  return minutesList.map((m) => calculateReclaimedTime({ dailyMinutes: m, targetMinutes }));
}

function round1(n) {
  return Math.round(n * 10) / 10;
}
