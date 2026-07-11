import { computeSkillPathNodes } from './skillPath';
import type { SkillPathContentRow } from './db';

function makeRow(overrides: Partial<SkillPathContentRow> & { lessonId: string }): SkillPathContentRow {
  return {
    lessonTitle: `Lesson ${overrides.lessonId}`,
    lessonOrderIndex: 1,
    unitId: 'unit-1',
    unitName: 'Unit 1',
    unitOrderIndex: 1,
    patternId: 'pattern-1',
    patternName: 'Pattern 1',
    patternSlug: 'pattern-1',
    patternOrderIndex: 1,
    ...overrides,
  };
}

describe('computeSkillPathNodes', () => {
  it('returns an empty array for no content', () => {
    expect(computeSkillPathNodes([], new Set())).toEqual([]);
  });

  it('marks the first lesson active when nothing is completed', () => {
    const rows = [makeRow({ lessonId: 'l1' }), makeRow({ lessonId: 'l2' })];
    const nodes = computeSkillPathNodes(rows, new Set());
    expect(nodes[0].state).toBe('active');
    expect(nodes[1].state).toBe('locked');
  });

  it('marks completed lessons as completed and unlocks the next one', () => {
    const rows = [makeRow({ lessonId: 'l1' }), makeRow({ lessonId: 'l2' }), makeRow({ lessonId: 'l3' })];
    const nodes = computeSkillPathNodes(rows, new Set(['l1']));
    expect(nodes[0].state).toBe('completed');
    expect(nodes[1].state).toBe('active');
    expect(nodes[2].state).toBe('locked');
  });

  it('shows a lesson as completed even out of order (e.g. pre-completed via placement), but keeps the gap before it active/locked correctly', () => {
    const rows = [makeRow({ lessonId: 'l1' }), makeRow({ lessonId: 'l2' }), makeRow({ lessonId: 'l3' })];
    const nodes = computeSkillPathNodes(rows, new Set(['l2']));
    expect(nodes[0].state).toBe('active');
    expect(nodes[1].state).toBe('completed');
    expect(nodes[2].state).toBe('locked');
  });

  it('marks every lesson completed when all are done', () => {
    const rows = [makeRow({ lessonId: 'l1' }), makeRow({ lessonId: 'l2' })];
    const nodes = computeSkillPathNodes(rows, new Set(['l1', 'l2']));
    expect(nodes.every((node) => node.state === 'completed')).toBe(true);
  });
});
