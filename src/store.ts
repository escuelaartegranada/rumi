import { create } from 'zustand';

interface AppState {
  currentView: 'menu' | 'lesson';
  currentLesson: string | null;
  audioEnabled: boolean;
  score: number;
  
  setAudioEnabled: (enabled: boolean) => void;
  openLesson: (lessonId: string) => void;
  returnToMenu: () => void;
  addScore: (points: number) => void;
}

export const useStore = create<AppState>((set) => ({
  currentView: 'menu',
  currentLesson: null,
  audioEnabled: true,
  score: 0,
  
  setAudioEnabled: (enabled) => set({ audioEnabled: enabled }),
  openLesson: (lessonId) => set({ currentView: 'lesson', currentLesson: lessonId }),
  returnToMenu: () => set({ currentView: 'menu', currentLesson: null }),
  addScore: (points) => set((state) => ({ score: state.score + points })),
}));
