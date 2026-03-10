import { create } from 'zustand';

import type { BoardCard } from '@/src/types/board';

interface BoardState {
  todaysCards: BoardCard[];
  boardCards: BoardCard[];
  expandedCardId: string | null;

  setTodaysCards: (cards: BoardCard[]) => void;
  setBoardCards: (cards: BoardCard[]) => void;
  setExpandedCardId: (id: string | null) => void;
}

export const useBoardStore = create<BoardState>((set) => ({
  todaysCards: [],
  boardCards: [],
  expandedCardId: null,

  setTodaysCards: (cards: BoardCard[]): void => set({ todaysCards: cards }),
  setBoardCards: (cards: BoardCard[]): void => set({ boardCards: cards }),
  setExpandedCardId: (id: string | null): void => set({ expandedCardId: id }),
}));
