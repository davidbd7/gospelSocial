import { z } from 'zod';

export const SwipeDirectionSchema = z.union([
  z.literal('right'),
  z.literal('left'),
  z.literal('up'),
]);
export type SwipeDirection = z.infer<typeof SwipeDirectionSchema>;

export const IntensitySchema = z.union([
  z.literal('low'),
  z.literal('medium'),
  z.literal('high'),
]);
export type Intensity = z.infer<typeof IntensitySchema>;

export const SwipeItemSchema = z.object({
  id: z.string(),
  laneId: z.string(),
  text: z.string(),
});
export type SwipeItem = z.infer<typeof SwipeItemSchema>;

export interface PendingSwipe {
  cardId: string;
  direction: Exclude<SwipeDirection, 'left'>;
}

export interface SwipeResult {
  cardId: string;
  laneId: string;
  direction: SwipeDirection;
  intensity: Intensity | null;
}

export const LaneSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  emoji: z.string(),
});
export type Lane = z.infer<typeof LaneSchema>;
