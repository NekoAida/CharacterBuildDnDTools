import { create } from 'zustand';

export const useUIStore = create((set) => ({
  // Active tab in builder: 'details' | 'inventory' | 'features' | 'spells'
  activeBuilderTab: 'details',
  setActiveBuilderTab: (tab) => set({ activeBuilderTab: tab }),

  // Quick Build Wizard state
  qbScreen: 1, // 1: Main landing, 2: Selection List, 3: Detail view
  qbCategory: 'class', // 'class' | 'species' | 'background'
  qbDetailId: null,

  setQbScreen: (screen) => set({ qbScreen: screen }),
  openQbCategory: (category) => set({ qbScreen: 2, qbCategory: category }),
  openQbDetail: (category, id) => set({ qbScreen: 3, qbCategory: category, qbDetailId: id }),
  backFromQbDetail: () => set((state) => ({ qbScreen: 2 })),
  backToQbMain: () => set({ qbScreen: 1, qbDetailId: null }),

  // Modal control
  activeModal: null, // null | 'import' | 'reset'
  openModal: (modal) => set({ activeModal: modal }),
  closeModal: () => set({ activeModal: null })
}));
