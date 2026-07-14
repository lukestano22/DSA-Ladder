import { resolveNextLesson } from './topics';
import type { TopicLesson } from './topics';

function makeLesson(overrides: Partial<TopicLesson> & { id: string }): TopicLesson {
  return {
    kind: 'quiz',
    orderIndex: 1,
    isCompleted: false,
    ...overrides,
  };
}

describe('resolveNextLesson', () => {
  it('returns null for a topic with no lessons', () => {
    expect(resolveNextLesson([])).toBeNull();
  });

  it('returns the concept lesson first when nothing is completed', () => {
    const lessons = [
      makeLesson({ id: 'concept', kind: 'concept', orderIndex: 1 }),
      makeLesson({ id: 'quiz1', kind: 'quiz', orderIndex: 2 }),
      makeLesson({ id: 'quiz2', kind: 'quiz', orderIndex: 3 }),
    ];
    expect(resolveNextLesson(lessons)).toEqual({ id: 'concept', kind: 'concept' });
  });

  it('returns the first incomplete quiz lesson once the concept lesson is done', () => {
    const lessons = [
      makeLesson({ id: 'concept', kind: 'concept', orderIndex: 1, isCompleted: true }),
      makeLesson({ id: 'quiz1', kind: 'quiz', orderIndex: 2 }),
      makeLesson({ id: 'quiz2', kind: 'quiz', orderIndex: 3 }),
    ];
    expect(resolveNextLesson(lessons)).toEqual({ id: 'quiz1', kind: 'quiz' });
  });

  it('is order-independent in the input array, sorting by orderIndex itself', () => {
    const lessons = [
      makeLesson({ id: 'quiz2', kind: 'quiz', orderIndex: 3 }),
      makeLesson({ id: 'concept', kind: 'concept', orderIndex: 1, isCompleted: true }),
      makeLesson({ id: 'quiz1', kind: 'quiz', orderIndex: 2 }),
    ];
    expect(resolveNextLesson(lessons)).toEqual({ id: 'quiz1', kind: 'quiz' });
  });

  it('replays the last lesson once every lesson in the topic is completed', () => {
    const lessons = [
      makeLesson({ id: 'concept', kind: 'concept', orderIndex: 1, isCompleted: true }),
      makeLesson({ id: 'quiz1', kind: 'quiz', orderIndex: 2, isCompleted: true }),
      makeLesson({ id: 'quiz2', kind: 'quiz', orderIndex: 3, isCompleted: true }),
    ];
    expect(resolveNextLesson(lessons)).toEqual({ id: 'quiz2', kind: 'quiz' });
  });
});
