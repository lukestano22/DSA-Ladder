import { computeNextReview } from './spacedRepetition';

describe('computeNextReview', () => {
  it('resurfaces missed questions tomorrow regardless of prior interval', () => {
    expect(computeNextReview(false, 0)).toBe(1);
    expect(computeNextReview(false, 7)).toBe(1);
    expect(computeNextReview(false, 30)).toBe(1);
  });

  it('steps a first-time correct answer to 1 day', () => {
    expect(computeNextReview(true, 0)).toBe(1);
  });

  it('steps a correct answer from 1 day to 3 days', () => {
    expect(computeNextReview(true, 1)).toBe(3);
  });

  it('steps a correct answer from 3 days to 7 days', () => {
    expect(computeNextReview(true, 3)).toBe(7);
  });

  it('doubles the interval beyond the fixed early steps', () => {
    expect(computeNextReview(true, 7)).toBe(14);
    expect(computeNextReview(true, 14)).toBe(28);
  });

  it('caps growth at 30 days', () => {
    expect(computeNextReview(true, 20)).toBe(30);
    expect(computeNextReview(true, 30)).toBe(30);
  });
});
