import { isBlankCorrect, isOptionCorrect, lessonAccuracy } from './validation';
import type { Blank, Option } from '../types';

const options: Option[] = [
  { id: 'a', label: 'Two Pointers', correct: true, explanation: 'Right.' },
  { id: 'b', label: 'Sliding Window', correct: false, explanation: 'Wrong.' },
];

describe('isOptionCorrect', () => {
  it('returns true when the selected option is marked correct', () => {
    expect(isOptionCorrect(options, 'a')).toBe(true);
  });

  it('returns false when the selected option is marked incorrect', () => {
    expect(isOptionCorrect(options, 'b')).toBe(false);
  });

  it('returns false for an id that does not exist in the options', () => {
    expect(isOptionCorrect(options, 'nonexistent')).toBe(false);
  });
});

describe('isBlankCorrect', () => {
  const blank: Blank = { id: 'blank_1', correctToken: 'left += 1', distractors: ['right += 1'] };

  it('returns true when the selected token matches the correct token exactly', () => {
    expect(isBlankCorrect(blank, 'left += 1')).toBe(true);
  });

  it('returns false when the selected token does not match', () => {
    expect(isBlankCorrect(blank, 'right += 1')).toBe(false);
  });
});

describe('lessonAccuracy', () => {
  it('returns 0 for an empty attempt list', () => {
    expect(lessonAccuracy([])).toBe(0);
  });

  it('returns 1 when every attempt was correct', () => {
    expect(lessonAccuracy([{ correct: true }, { correct: true }])).toBe(1);
  });

  it('computes the correct ratio for mixed attempts', () => {
    expect(lessonAccuracy([{ correct: true }, { correct: false }, { correct: true }, { correct: false }])).toBe(0.5);
  });
});
