import { create } from 'zustand';

interface UIState {
  isStreakCelebrationVisible: boolean;
  showStreakCelebration: () => void;
  hideStreakCelebration: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  isStreakCelebrationVisible: false,
  showStreakCelebration: () => set({ isStreakCelebrationVisible: true }),
  hideStreakCelebration: () => set({ isStreakCelebrationVisible: false }),
}));
