import { create } from 'zustand';

const usePlayerStore = create((set) => ({
  currentTrack: null,
  isPlaying: false,
  position: 0,
  duration: 0,
  setTrack: (track) => set({ currentTrack: track, position: 0, duration: 0 }),
  setPlaying: (val) => set({ isPlaying: val }),
  setPosition: (pos) => set({ position: pos }),
  setDuration: (dur) => set({ duration: dur }),
  stop: () =>
    set({
      isPlaying: false,
      currentTrack: null,
      position: 0,
      duration: 0,
    }),
}));

export default usePlayerStore;
