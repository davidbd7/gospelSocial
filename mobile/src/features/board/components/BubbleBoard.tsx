import React, { useState, useCallback, useEffect } from 'react';
import { View, ScrollView } from 'react-native';
import { useSharedValue } from 'react-native-reanimated';

import type { BoardCard } from '@/src/types/board';
import { STARTER_BOARD_CARDS, TODAYS_BOARD_CARDS } from '@/src/constants/starterCards';
import { useBoardStore } from '@/src/store/boardStore';

import { TodaysBoard } from './TodaysBoard';
import { BubbleCanvas } from './BubbleCanvas';
import { BubbleExpanded } from './BubbleExpanded';

export function BubbleBoard() {
  const storeBoardCards = useBoardStore((s) => s.boardCards);
  const storeTodaysCards = useBoardStore((s) => s.todaysCards);
  const setBoardCards = useBoardStore((s) => s.setBoardCards);
  const setTodaysCards = useBoardStore((s) => s.setTodaysCards);

  // Seed store with starter cards on mount if empty
  useEffect(() => {
    if (storeBoardCards.length === 0) {
      setBoardCards(STARTER_BOARD_CARDS);
    }
    if (storeTodaysCards.length === 0) {
      setTodaysCards(TODAYS_BOARD_CARDS);
    }
  }, [storeBoardCards.length, storeTodaysCards.length, setBoardCards, setTodaysCards]);

  const boardCards = storeBoardCards.length > 0 ? storeBoardCards : STARTER_BOARD_CARDS;
  const todaysCards = storeTodaysCards.length > 0 ? storeTodaysCards : TODAYS_BOARD_CARDS;

  // SharedValue owns expanded state for worklet access
  const expandedId = useSharedValue<string | null>(null);

  // JS-side mirror for rendering the modal
  const [expandedCard, setExpandedCard] = useState<BoardCard | null>(null);

  const handleExpandCard = useCallback((card: BoardCard) => {
    expandedId.value = card.id;
    setExpandedCard(card);
  }, []);

  const handleCloseExpanded = useCallback(() => {
    expandedId.value = null;
    setExpandedCard(null);
  }, []);

  return (
    <View className="flex-1 bg-[#FEFBF6]">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
        scrollEventThrottle={16}
      >
        {/* Today's board strip */}
        <View className="pt-4">
          <TodaysBoard cards={todaysCards} onExpandCard={handleExpandCard} />
        </View>

        {/* Divider */}
        <View className="mx-4 mb-4 h-px bg-gray-100" />

        {/* Bubble canvas */}
        <BubbleCanvas
          cards={boardCards}
          expandedId={expandedId}
          onExpandCard={handleExpandCard}
        />
      </ScrollView>

      {/* Expanded modal overlay */}
      {expandedCard !== null && (
        <BubbleExpanded card={expandedCard} onClose={handleCloseExpanded} />
      )}
    </View>
  );
}
