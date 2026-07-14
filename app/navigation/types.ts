import type { NavigatorScreenParams } from '@react-navigation/native';

export type TabParamList = {
  Home: undefined;
  Review: undefined;
  Profile: undefined;
};

export type RootStackParamList = {
  Onboarding: undefined;
  Main: NavigatorScreenParams<TabParamList>;
  Question: { lessonId?: string; questionIndex?: number; isPlacement?: boolean; isReview?: boolean };
  FillBlank: { lessonId?: string; questionIndex?: number; isReview?: boolean };
  Concept: { lessonId: string; nextLessonId: string };
  StreakCelebration: { currentStreak: number; accuracy: number; lessonsCompleted: number };
};

declare global {
  namespace ReactNavigation {
    // eslint-disable-next-line @typescript-eslint/no-empty-object-type -- required by React Navigation's global typing pattern
    interface RootParamList extends RootStackParamList {}
  }
}
