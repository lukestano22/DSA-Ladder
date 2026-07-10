import { create } from 'zustand';

interface SessionState {
  activeLessonId: string | null;
  currentQuestionIndex: number;
  isPlacementMode: boolean;
  setActiveLesson: (lessonId: string | null) => void;
  setCurrentQuestionIndex: (index: number) => void;
  setPlacementMode: (isPlacement: boolean) => void;
  resetSession: () => void;
}

export const useSessionStore = create<SessionState>((set) => ({
  activeLessonId: null,
  currentQuestionIndex: 0,
  isPlacementMode: false,
  setActiveLesson: (lessonId) => set({ activeLessonId: lessonId }),
  setCurrentQuestionIndex: (index) => set({ currentQuestionIndex: index }),
  setPlacementMode: (isPlacement) => set({ isPlacementMode: isPlacement }),
  resetSession: () => set({ activeLessonId: null, currentQuestionIndex: 0, isPlacementMode: false }),
}));
