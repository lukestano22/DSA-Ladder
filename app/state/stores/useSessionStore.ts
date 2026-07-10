import { create } from 'zustand';

interface SessionAttempt {
  correct: boolean;
}

interface SessionState {
  activeLessonId: string | null;
  isPlacementMode: boolean;
  sessionAttempts: SessionAttempt[];
  startLesson: (lessonId: string) => void;
  addSessionAttempt: (correct: boolean) => void;
  setPlacementMode: (isPlacement: boolean) => void;
  resetSession: () => void;
}

export const useSessionStore = create<SessionState>((set, get) => ({
  activeLessonId: null,
  isPlacementMode: false,
  sessionAttempts: [],
  startLesson: (lessonId) => {
    // Question <-> FillBlank screens both call this on mount; only reset
    // the attempt log when the lesson actually changes, not on every
    // question-type handoff within the same lesson.
    if (get().activeLessonId === lessonId) return;
    set({ activeLessonId: lessonId, sessionAttempts: [] });
  },
  addSessionAttempt: (correct) =>
    set((state) => ({ sessionAttempts: [...state.sessionAttempts, { correct }] })),
  setPlacementMode: (isPlacement) => set({ isPlacementMode: isPlacement }),
  resetSession: () => set({ activeLessonId: null, sessionAttempts: [], isPlacementMode: false }),
}));
