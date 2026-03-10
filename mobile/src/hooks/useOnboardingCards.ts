import { useMemo } from 'react';

import { SWIPE_ITEMS } from '@/src/constants/lanes';
import type { SwipeItem } from '@/src/types/onboarding';

function shuffle<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function interleave(groups: SwipeItem[][]): SwipeItem[] {
  const result: SwipeItem[] = [];
  const maxLen = Math.max(...groups.map((g) => g.length));

  for (let i = 0; i < maxLen; i++) {
    for (const group of groups) {
      if (i < group.length) {
        result.push(group[i]);
      }
    }
  }

  return result;
}

export function useOnboardingCards(selectedLaneIds: string[]): SwipeItem[] {
  return useMemo(() => {
    const groups = selectedLaneIds
      .map((laneId) => SWIPE_ITEMS[laneId] ?? [])
      .map((items) => shuffle(items));

    return interleave(groups);
  }, [selectedLaneIds]);
}
