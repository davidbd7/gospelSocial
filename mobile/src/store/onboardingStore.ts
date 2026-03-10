import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

import type { Intensity, PendingSwipe, SwipeDirection, SwipeItem, SwipeResult } from '@/src/types/onboarding';

interface OnboardingState {
  selectedLaneIds: string[];
  cards: SwipeItem[];
  currentIndex: number;
  swipeResults: SwipeResult[];
  pendingSwipe: PendingSwipe | null;
  freeformPrompt: string;
  hasCompletedOnboarding: boolean;

  toggleLane: (laneId: string) => void;
  hydrateCards: (cards: SwipeItem[]) => void;
  recordSwipe: (direction: SwipeDirection) => void;
  recordIntensity: (intensity: Intensity) => void;
  skipIntensity: () => void;
  setFreeformPrompt: (text: string) => void;
  completeOnboarding: () => void;
  resetOnboarding: () => void;
}

const MAX_LANES = 5;

export const useOnboardingStore = create<OnboardingState>()(
  persist(
    (set, get) => ({
      selectedLaneIds: [],
      cards: [],
      currentIndex: 0,
      swipeResults: [],
      pendingSwipe: null,
      freeformPrompt: '',
      hasCompletedOnboarding: false,

      toggleLane: (laneId: string): void => {
        const current = get().selectedLaneIds;
        if (current.includes(laneId)) {
          set({ selectedLaneIds: current.filter((id) => id !== laneId) });
        } else if (current.length < MAX_LANES) {
          set({ selectedLaneIds: [...current, laneId] });
        }
      },

      hydrateCards: (cards: SwipeItem[]): void => {
        set({ cards, currentIndex: 0, swipeResults: [], pendingSwipe: null });
      },

      recordSwipe: (direction: SwipeDirection): void => {
        const { cards, currentIndex } = get();
        const card = cards[currentIndex];
        if (!card) return;

        if (direction === 'left') {
          set((state) => ({
            swipeResults: [
              ...state.swipeResults,
              { cardId: card.id, laneId: card.laneId, direction, intensity: null },
            ],
            currentIndex: state.currentIndex + 1,
            pendingSwipe: null,
          }));
        } else {
          set({ pendingSwipe: { cardId: card.id, direction } });
        }
      },

      recordIntensity: (intensity: Intensity): void => {
        const { cards, currentIndex, pendingSwipe } = get();
        const card = cards[currentIndex];
        if (!card || !pendingSwipe) return;

        set((state) => ({
          swipeResults: [
            ...state.swipeResults,
            { cardId: card.id, laneId: card.laneId, direction: pendingSwipe.direction, intensity },
          ],
          currentIndex: state.currentIndex + 1,
          pendingSwipe: null,
        }));
      },

      skipIntensity: (): void => {
        const { cards, currentIndex, pendingSwipe } = get();
        const card = cards[currentIndex];
        if (!card || !pendingSwipe) return;

        set((state) => ({
          swipeResults: [
            ...state.swipeResults,
            { cardId: card.id, laneId: card.laneId, direction: pendingSwipe.direction, intensity: 'medium' },
          ],
          currentIndex: state.currentIndex + 1,
          pendingSwipe: null,
        }));
      },

      setFreeformPrompt: (text: string): void => {
        set({ freeformPrompt: text });
      },

      completeOnboarding: (): void => {
        set({ hasCompletedOnboarding: true });
      },

      resetOnboarding: (): void => {
        set({
          selectedLaneIds: [],
          cards: [],
          currentIndex: 0,
          swipeResults: [],
          pendingSwipe: null,
          freeformPrompt: '',
          hasCompletedOnboarding: false,
        });
      },
    }),
    {
      name: 'gospel-social-onboarding',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        hasCompletedOnboarding: state.hasCompletedOnboarding,
        selectedLaneIds: state.selectedLaneIds,
        swipeResults: state.swipeResults,
        freeformPrompt: state.freeformPrompt,
      }),
    }
  )
);
