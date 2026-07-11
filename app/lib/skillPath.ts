import type { SkillPathContentRow } from './db';
import type { NodeState, SkillPathNode } from '../types';

// Mirrors what the (now-retired) view_skill_path_with_progress SQL view
// computed via a window function — done client-side instead so Home can
// render from cached content + a lightweight completed-lessons set,
// without needing a live join for every render.
export function computeSkillPathNodes(
  rows: SkillPathContentRow[],
  completedLessonIds: Set<string>
): SkillPathNode[] {
  let allPreviousCompleted = true;
  const nodes: SkillPathNode[] = [];

  for (const row of rows) {
    const isCompleted = completedLessonIds.has(row.lessonId);
    const state: NodeState = isCompleted ? 'completed' : allPreviousCompleted ? 'active' : 'locked';

    nodes.push({
      lesson: { id: row.lessonId, unitId: row.unitId, orderIndex: row.lessonOrderIndex, title: row.lessonTitle },
      unit: { id: row.unitId, patternId: row.patternId, name: row.unitName, orderIndex: row.unitOrderIndex },
      pattern: {
        id: row.patternId,
        slug: row.patternSlug,
        name: row.patternName,
        orderIndex: row.patternOrderIndex,
        description: null,
      },
      state,
    });

    allPreviousCompleted = allPreviousCompleted && isCompleted;
  }

  return nodes;
}
