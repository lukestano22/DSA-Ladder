export type Difficulty = 'easy' | 'medium' | 'hard';

export type QuestionType = 'pattern_recognition' | 'complexity' | 'fill_blank';

export interface Pattern {
  id: string;
  slug: string;
  name: string;
  orderIndex: number;
  description: string | null;
}

export interface Unit {
  id: string;
  patternId: string;
  name: string;
  orderIndex: number;
}

export interface Lesson {
  id: string;
  unitId: string;
  orderIndex: number;
  title: string;
}

export interface Option {
  id: string;
  label: string;
  correct: boolean;
  explanation: string;
}

export interface Blank {
  id: string;
  correctToken: string;
  distractors: string[];
}

export interface LanguageSolution {
  code: string;
  blanks: Blank[];
}

export interface Solutions {
  python: LanguageSolution;
  java?: LanguageSolution;
  [language: string]: LanguageSolution | undefined;
}

export interface Question {
  id: string;
  lessonId: string;
  type: QuestionType;
  orderIndex: number;
  prompt: string;
  difficulty: Difficulty;
  leetcodeRef: string | null;
  explanation: string;
  options: Option[] | null;
  solutions: Solutions | null;
}

export interface UserProgress {
  id: string;
  userId: string;
  lessonId: string;
  completedAt: string | null;
  accuracy: number | null;
}

export interface UserQuestionAttempt {
  id: string;
  userId: string;
  questionId: string;
  correct: boolean;
  attemptedAt: string;
  nextReviewAt: string | null;
}

export interface UserStats {
  userId: string;
  currentStreak: number;
  longestStreak: number;
  lastActiveDate: string | null;
  totalXp: number;
  dailyGoalMinutes: number;
}

export type NodeState = 'completed' | 'active' | 'locked';

export interface SkillPathNode {
  lesson: Lesson;
  unit: Unit;
  pattern: Pattern;
  state: NodeState;
}
