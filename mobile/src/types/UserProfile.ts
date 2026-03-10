import { z } from 'zod';

export const ProfileVisibilitySchema = z.union([z.literal('public'), z.literal('private')]);
export type ProfileVisibility = z.infer<typeof ProfileVisibilitySchema>;

export const UserAgeGateSchema = z.object({
  dateOfBirth: z.string().min(1),
  isMinor: z.boolean(),
});
export type UserAgeGate = z.infer<typeof UserAgeGateSchema>;

export const UserSettingsSchema = z.object({
  profileVisibility: ProfileVisibilitySchema,
});
export type UserSettings = z.infer<typeof UserSettingsSchema>;

