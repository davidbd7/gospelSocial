import { z } from 'zod';

import { supabase } from '@/src/lib/supabase';

const SignInInputSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});
export type SignInInput = z.infer<typeof SignInInputSchema>;

const SignUpInputSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  dateOfBirth: z.string().min(1),
  isMinor: z.boolean(),
  profileVisibility: z.union([z.literal('public'), z.literal('private')]),
});
export type SignUpInput = z.infer<typeof SignUpInputSchema>;

export async function signIn(input: SignInInput): Promise<void> {
  const parsed = SignInInputSchema.parse(input);
  const { error } = await supabase.auth.signInWithPassword({
    email: parsed.email,
    password: parsed.password,
  });
  if (error) throw new Error(`signIn failed: ${error.message}`);
}

export async function signUp(input: SignUpInput): Promise<void> {
  const parsed = SignUpInputSchema.parse(input);
  const { error } = await supabase.auth.signUp({
    email: parsed.email,
    password: parsed.password,
    options: {
      data: {
        date_of_birth: parsed.dateOfBirth,
        is_minor: parsed.isMinor,
        profile_visibility: parsed.profileVisibility,
      },
    },
  });
  if (error) throw new Error(`signUp failed: ${error.message}`);
}

export async function signOut(): Promise<void> {
  const { error } = await supabase.auth.signOut();
  if (error) throw new Error(`signOut failed: ${error.message}`);
}

