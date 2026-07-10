import { addDays, toLocalDateString } from './date';

describe('toLocalDateString', () => {
  it('zero-pads single-digit months and days', () => {
    expect(toLocalDateString(new Date(2026, 0, 5))).toBe('2026-01-05');
  });
});

describe('addDays', () => {
  it('adds days within the same month', () => {
    expect(addDays('2026-07-10', 1)).toBe('2026-07-11');
  });

  it('subtracts across a year boundary', () => {
    expect(addDays('2026-01-01', -1)).toBe('2025-12-31');
  });

  it('subtracts across a month boundary in a non-leap year', () => {
    expect(addDays('2026-03-01', -1)).toBe('2026-02-28');
  });
});
