import { Platform } from 'react-native';
import * as SQLite from 'expo-sqlite';

import type { Difficulty, Question, QuestionType, Solutions } from '../types';

// expo-sqlite's web backend needs SharedArrayBuffer (cross-origin
// isolation headers a plain dev server doesn't send), so it hard-crashes
// on web without extra server config. Since the real target platforms
// (iOS/Android) use native SQLite and never hit this, web falls back to
// an in-memory store below instead — same read/write API, just not
// persisted across a page reload.
const db = Platform.OS === 'web' ? null : SQLite.openDatabaseSync('dsaladder.db');

if (db) {
  db.execSync(`
    create table if not exists patterns (
      id text primary key,
      slug text not null,
      name text not null,
      order_index integer not null,
      description text
    );
    create table if not exists units (
      id text primary key,
      pattern_id text not null,
      name text not null,
      order_index integer not null
    );
    create table if not exists lessons (
      id text primary key,
      unit_id text not null,
      order_index integer not null,
      title text not null
    );
    create table if not exists questions (
      id text primary key,
      lesson_id text not null,
      type text not null,
      order_index integer not null,
      prompt text not null,
      difficulty text not null,
      leetcode_ref text,
      explanation text not null,
      options text,
      solutions text
    );
    create table if not exists pending_attempts (
      id text primary key,
      user_id text not null,
      question_id text not null,
      correct integer not null,
      next_review_at text not null,
      created_at text not null
    );
  `);
}

interface PatternRow {
  id: string;
  slug: string;
  name: string;
  order_index: number;
  description: string | null;
}
interface UnitRow {
  id: string;
  pattern_id: string;
  name: string;
  order_index: number;
}
interface LessonRow {
  id: string;
  unit_id: string;
  order_index: number;
  title: string;
}
interface QuestionRow {
  id: string;
  lesson_id: string;
  type: string;
  order_index: number;
  prompt: string;
  difficulty: string;
  leetcode_ref: string | null;
  explanation: string;
  options: unknown;
  solutions: unknown;
}
interface PendingAttemptRow {
  id: string;
  user_id: string;
  question_id: string;
  correct: number;
  next_review_at: string;
  created_at: string;
}

interface ContentPayload {
  patterns: PatternRow[];
  units: UnitRow[];
  lessons: LessonRow[];
  questions: QuestionRow[];
}

const memory: {
  patterns: PatternRow[];
  units: UnitRow[];
  lessons: LessonRow[];
  questions: QuestionRow[];
  pendingAttempts: PendingAttemptRow[];
} = { patterns: [], units: [], lessons: [], questions: [], pendingAttempts: [] };

// Content is small and changes infrequently (Section 8) — a full
// replace on every sync is simpler and safer than diffing/upserting.
export function replaceCachedContent(content: ContentPayload) {
  if (!db) {
    memory.patterns = content.patterns;
    memory.units = content.units;
    memory.lessons = content.lessons;
    memory.questions = content.questions;
    return;
  }

  db.withTransactionSync(() => {
    db.runSync('delete from patterns');
    db.runSync('delete from units');
    db.runSync('delete from lessons');
    db.runSync('delete from questions');

    for (const p of content.patterns) {
      db.runSync(
        'insert into patterns (id, slug, name, order_index, description) values (?, ?, ?, ?, ?)',
        p.id,
        p.slug,
        p.name,
        p.order_index,
        p.description
      );
    }
    for (const u of content.units) {
      db.runSync(
        'insert into units (id, pattern_id, name, order_index) values (?, ?, ?, ?)',
        u.id,
        u.pattern_id,
        u.name,
        u.order_index
      );
    }
    for (const l of content.lessons) {
      db.runSync(
        'insert into lessons (id, unit_id, order_index, title) values (?, ?, ?, ?)',
        l.id,
        l.unit_id,
        l.order_index,
        l.title
      );
    }
    for (const q of content.questions) {
      db.runSync(
        `insert into questions
          (id, lesson_id, type, order_index, prompt, difficulty, leetcode_ref, explanation, options, solutions)
          values (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        q.id,
        q.lesson_id,
        q.type,
        q.order_index,
        q.prompt,
        q.difficulty,
        q.leetcode_ref,
        q.explanation,
        q.options ? JSON.stringify(q.options) : null,
        q.solutions ? JSON.stringify(q.solutions) : null
      );
    }
  });
}

export function hasCachedContent(): boolean {
  if (!db) return memory.patterns.length > 0;
  const row = db.getAllSync<{ count: number }>('select count(*) as count from patterns');
  return (row[0]?.count ?? 0) > 0;
}

function toQuestion(row: QuestionRow): Question {
  const options = typeof row.options === 'string' ? JSON.parse(row.options) : row.options;
  const solutions = typeof row.solutions === 'string' ? JSON.parse(row.solutions) : row.solutions;
  return {
    id: row.id,
    lessonId: row.lesson_id,
    type: row.type as QuestionType,
    orderIndex: row.order_index,
    prompt: row.prompt,
    difficulty: row.difficulty as Difficulty,
    leetcodeRef: row.leetcode_ref,
    explanation: row.explanation,
    options: (options ?? null) as Question['options'],
    solutions: (solutions ?? null) as Solutions | null,
  };
}

export function getCachedQuestionsByLesson(lessonId: string): Question[] {
  if (!db) {
    return memory.questions
      .filter((q) => q.lesson_id === lessonId)
      .sort((a, b) => a.order_index - b.order_index)
      .map(toQuestion);
  }
  const rows = db.getAllSync<QuestionRow>(
    'select * from questions where lesson_id = ? order by order_index asc',
    lessonId
  );
  return rows.map(toQuestion);
}

export function getCachedQuestionsByIds(ids: string[]): Question[] {
  if (ids.length === 0) return [];
  if (!db) {
    const idSet = new Set(ids);
    return memory.questions.filter((q) => idSet.has(q.id)).map(toQuestion);
  }
  const placeholders = ids.map(() => '?').join(', ');
  const rows = db.getAllSync<QuestionRow>(`select * from questions where id in (${placeholders})`, ...ids);
  return rows.map(toQuestion);
}

export function getCachedNonFillBlankQuestions(): Question[] {
  if (!db) {
    return memory.questions.filter((q) => q.type !== 'fill_blank').map(toQuestion);
  }
  const rows = db.getAllSync<QuestionRow>("select * from questions where type != 'fill_blank'");
  return rows.map(toQuestion);
}

export interface SkillPathContentRow {
  lessonId: string;
  lessonTitle: string;
  lessonOrderIndex: number;
  unitId: string;
  unitName: string;
  unitOrderIndex: number;
  patternId: string;
  patternName: string;
  patternSlug: string;
  patternOrderIndex: number;
}

export function getCachedSkillPathContent(): SkillPathContentRow[] {
  if (!db) {
    const unitById = new Map(memory.units.map((u) => [u.id, u]));
    const patternById = new Map(memory.patterns.map((p) => [p.id, p]));

    return memory.lessons
      .map((l): SkillPathContentRow | null => {
        const unit = unitById.get(l.unit_id);
        const pattern = unit ? patternById.get(unit.pattern_id) : undefined;
        if (!unit || !pattern) return null;
        return {
          lessonId: l.id,
          lessonTitle: l.title,
          lessonOrderIndex: l.order_index,
          unitId: unit.id,
          unitName: unit.name,
          unitOrderIndex: unit.order_index,
          patternId: pattern.id,
          patternName: pattern.name,
          patternSlug: pattern.slug,
          patternOrderIndex: pattern.order_index,
        };
      })
      .filter((row): row is SkillPathContentRow => !!row)
      .sort(
        (a, b) =>
          a.patternOrderIndex - b.patternOrderIndex ||
          a.unitOrderIndex - b.unitOrderIndex ||
          a.lessonOrderIndex - b.lessonOrderIndex
      );
  }

  return db.getAllSync<SkillPathContentRow>(`
    select
      l.id as lessonId,
      l.title as lessonTitle,
      l.order_index as lessonOrderIndex,
      u.id as unitId,
      u.name as unitName,
      u.order_index as unitOrderIndex,
      p.id as patternId,
      p.name as patternName,
      p.slug as patternSlug,
      p.order_index as patternOrderIndex
    from lessons l
    join units u on u.id = l.unit_id
    join patterns p on p.id = u.pattern_id
    order by p.order_index, u.order_index, l.order_index
  `);
}

export interface PendingAttempt {
  id: string;
  userId: string;
  questionId: string;
  correct: boolean;
  nextReviewAt: string;
  createdAt: string;
}

export function queuePendingAttempt(attempt: Omit<PendingAttempt, 'createdAt'>) {
  const createdAt = new Date().toISOString();

  if (!db) {
    memory.pendingAttempts.push({
      id: attempt.id,
      user_id: attempt.userId,
      question_id: attempt.questionId,
      correct: attempt.correct ? 1 : 0,
      next_review_at: attempt.nextReviewAt,
      created_at: createdAt,
    });
    return;
  }

  db.runSync(
    'insert into pending_attempts (id, user_id, question_id, correct, next_review_at, created_at) values (?, ?, ?, ?, ?, ?)',
    attempt.id,
    attempt.userId,
    attempt.questionId,
    attempt.correct ? 1 : 0,
    attempt.nextReviewAt,
    createdAt
  );
}

function toPendingAttempt(row: PendingAttemptRow): PendingAttempt {
  return {
    id: row.id,
    userId: row.user_id,
    questionId: row.question_id,
    correct: !!row.correct,
    nextReviewAt: row.next_review_at,
    createdAt: row.created_at,
  };
}

export function getPendingAttempts(): PendingAttempt[] {
  if (!db) {
    return [...memory.pendingAttempts]
      .sort((a, b) => a.created_at.localeCompare(b.created_at))
      .map(toPendingAttempt);
  }
  const rows = db.getAllSync<PendingAttemptRow>('select * from pending_attempts order by created_at asc');
  return rows.map(toPendingAttempt);
}

export function removePendingAttempt(id: string) {
  if (!db) {
    memory.pendingAttempts = memory.pendingAttempts.filter((attempt) => attempt.id !== id);
    return;
  }
  db.runSync('delete from pending_attempts where id = ?', id);
}
