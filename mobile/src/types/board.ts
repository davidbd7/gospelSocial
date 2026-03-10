import { z } from 'zod';

export const CardTypeSchema = z.union([
  z.literal('passage'),
  z.literal('devotional'),
  z.literal('prayer'),
  z.literal('song'),
]);
export type CardType = z.infer<typeof CardTypeSchema>;

export const PassagePayloadSchema = z.object({
  reference: z.string(),
  verseText: z.string(),
  themeLine: z.string(),
  bookName: z.string(),
  chapter: z.number(),
});
export type PassagePayload = z.infer<typeof PassagePayloadSchema>;

export const DevotionalPayloadSchema = z.object({
  title: z.string(),
  body: z.string(),
  reflectionQuestions: z.array(z.string()),
  prayerPoints: z.array(z.string()),
  passageReference: z.string(),
});
export type DevotionalPayload = z.infer<typeof DevotionalPayloadSchema>;

export const PrayerPayloadSchema = z.object({
  prompt: z.string(),
  theme: z.string(),
});
export type PrayerPayload = z.infer<typeof PrayerPayloadSchema>;

export const SongPayloadSchema = z.object({
  title: z.string(),
  artist: z.string(),
  album: z.string().optional(),
  providerUrl: z.string().url().optional(),
  providerName: z.string().optional(),
});
export type SongPayload = z.infer<typeof SongPayloadSchema>;

export const BoardCardSchema = z.object({
  id: z.string(),
  type: CardTypeSchema,
  payload: z.union([
    PassagePayloadSchema,
    DevotionalPayloadSchema,
    PrayerPayloadSchema,
    SongPayloadSchema,
  ]),
  whyLabel: z.string(),
  laneId: z.string().optional(),
  createdAt: z.string(),
});
export type BoardCard = z.infer<typeof BoardCardSchema>;

export type FeedbackAction = 'relevant' | 'not_relevant' | 'curious' | 'more' | 'less';
