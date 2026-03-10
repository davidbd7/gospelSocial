# agents.md — Coding Practices & Agent Guidelines

This file defines the coding standards, architecture rules, and agent behavior expectations for this project. All AI coding agents and human contributors must follow these guidelines. **Always read this file in full before writing any code.**

---

## 1. Project Overview

- **App type**: iOS-first React Native (Expo) mobile app
- **Language**: TypeScript (strict mode, no `any`)
- **Backend**: Supabase (Postgres + Auth + Storage + Edge Functions + pgvector)
- **State management**: Zustand
- **Navigation**: Expo Router (file-based)
- **Styling**: NativeWind (Tailwind for React Native)
- **Testing**: Jest + React Native Testing Library + Detox (E2E)
- **CI/CD**: Fastlane + EAS Build (Expo Application Services)

---

## 2. 🚨 CRITICAL: Parallel Execution Rule

**MANDATORY**: For all mobile development tasks, ALL related file operations MUST be executed concurrently/in parallel — never sequentially when files are independent.

```
// ✅ CORRECT — create screen, styles, and tests in parallel
[BatchTool]:
  - Write("src/screens/HomeScreen.tsx", homeScreen)
  - Write("src/screens/HomeScreen.styles.ts", homeStyles)
  - Write("__tests__/screens/HomeScreen.test.tsx", homeTests)
  - Write("src/navigation/HomeNavigator.tsx", homeNav)
  - Write("src/services/HomeService.ts", homeService)
  - Write("__tests__/services/HomeService.test.ts", homeServiceTests)

// ❌ WRONG — writing files one by one
Write HomeScreen.tsx → then write styles → then write tests
```

**Mobile-specific parallel patterns:**
- Create screen component + styles + tests + navigation in one batch
- Run iOS and Android tasks simultaneously where applicable
- Generate unit, integration, and E2E tests in parallel
- Handle asset processing and service creation concurrently

---

## 3. Folder Structure

```
/app                        # Expo Router screens (file-based routing)
  /(tabs)                   # Bottom tab screens (Home, Feed, Explore, Profile)
  /(auth)                   # Auth screens (sign-in, sign-up)
  /onboarding               # Onboarding flow screens
  /reader                   # Bible chapter reader
  /user/[id]                # Other user's profile screen
  /card/[id]                # Card detail / comments thread
/src
  /screens                  # Screen components (parallel development)
  /components               # Shared UI components
    /cards                  # PassageCard, DevotionalCard, SongCard, PrayerCard
    /feed                   # SharedCardItem, ReactionBar, CommentThread, RepostButton
    /social                 # FollowButton, UserAvatar, UserListItem, ShareModal
    /common                 # Shared cross-screen components
    /forms                  # Form input components
    /ui                     # Buttons, inputs, modals, skeletons
  /services                 # API and business logic (parallel)
  /store                    # Zustand stores (authStore, feedStore, boardStore, socialStore)
  /hooks                    # Custom React hooks
  /lib
    /supabase.ts            # Supabase client singleton
    /api                    # Typed wrappers around Supabase + edge function calls
      /auth.ts              # Sign in, sign up, sign out
      /social.ts            # Follows, blocks, mutes
      /feed.ts              # Shared cards, reactions, comments, reposts
      /board.ts             # Card impressions, feedback, saved items
      /passages.ts          # Bible chunk queries
    /ai                     # Devotional generation, embedding utilities
    /music                  # Spotify + Apple Music provider abstraction
  /utils                    # Utility functions
  /types                    # Shared TypeScript types and interfaces
  /constants                # Lane definitions, card type enums, reaction types, theme tokens
  /styles                   # Platform-specific style overrides
  /assets                   # Images, fonts, icons
/__tests__
  /unit                     # Unit tests (components, services, hooks, utils)
  /integration              # API and storage integration tests
  /e2e                      # Detox E2E tests (ios/ and android/)
  /performance              # App launch, memory, battery tests
  /accessibility            # A11y tests
```

---

## 4. TypeScript Standards

- Enable `strict: true` in `tsconfig.json`. No exceptions.
- Never use `any`. Use `unknown` and narrow it, or define a proper type/interface.
- All function parameters and return types must be explicitly typed.
- Use `interface` for object shapes that describe data models; use `type` for unions, intersections, and utility types.
- Use `zod` for runtime validation of all external data (API responses, Supabase results, user input).

```ts
// ✅ Good
interface UserProfile {
  id: string;
  laneWeights: Record<string, number>;
  isMinor: boolean;
  createdAt: string;
}

// ❌ Bad
const profile: any = await fetchProfile();
```

---

## 5. Component Rules

- **One component per file.** File name must match component name exactly.
- **No inline styles.** Use NativeWind utility classes. Extract complex or reused styles to a `.styles.ts` file.
- **Props must be typed** with an interface named `[ComponentName]Props`.
- **Default export** for screen components; **named export** for shared components.
- **Keep components pure.** Side effects belong in hooks, not in the render body.
- **Skeleton loaders are required** for every component that fetches remote data. Never show a blank screen while loading.
- **Platform-specific rendering**: use `Platform.select()` for platform-divergent behavior, never inline `if (Platform.OS === ...)` chains in JSX.

```tsx
// ✅ Good
interface PassageCardProps {
  verseText: string;
  reference: string;
  reason: string; // "Why you're seeing this" — required, never optional
  onFeedback: (action: FeedbackAction) => void;
}

export function PassageCard({ verseText, reference, reason, onFeedback }: PassageCardProps) { ... }
```

---

## 6. Platform Adaptation

Use the shared `PlatformUtils` helper for all platform-conditional logic:

```ts
// src/utils/PlatformUtils.ts
import { Platform } from 'react-native';

export const PlatformUtils = {
  isIOS: Platform.OS === 'ios',
  isAndroid: Platform.OS === 'android',
  select: <T>(options: { ios?: T; android?: T; default: T }): T =>
    Platform.select({ ios: options.ios, android: options.android, default: options.default }) ?? options.default,
  getNavigationBarHeight: (): number =>
    Platform.select({ ios: 44, android: 56, default: 50 }),
};
```

Platform-specific styles go in dedicated files:
- `src/styles/ios.styles.ts` — shadows, iOS navigation styles
- `src/styles/android.styles.ts` — elevation, ripple, material styles

---

## 7. Hooks Rules

- Custom hooks must start with `use` and live in `/src/hooks`.
- A hook should do one thing. If it exceeds ~80 lines, split it.
- All data-fetching hooks must return `{ data, isLoading, error }` at minimum.
- Use `useCallback` and `useMemo` only when there is a measurable performance reason.
- Never fetch data directly inside a component body. Always use a hook.

---

## 8. Supabase & Data Access

- Never call Supabase directly from a component. All calls go through typed wrappers in `/src/lib/api`.
- All queries must handle errors explicitly — never assume a query succeeds.
- Use **Row-Level Security (RLS)** on every table. No table is readable/writable without a policy.
- Never expose the Supabase service role key on the client. Server/edge-function only.
- Use **Supabase Edge Functions** for all AI calls, embedding generation, and secret-requiring operations.
- All vector similarity searches use `pgvector` via the `match_*` RPC pattern.

```ts
// ✅ Good — /src/lib/api/passages.ts
export async function fetchPassageChunk(chunkId: string): Promise<BibleChunk> {
  const { data, error } = await supabase
    .from('bible_chunks')
    .select('*')
    .eq('id', chunkId)
    .single();
  if (error) throw new Error(`fetchPassageChunk failed: ${error.message}`);
  return BibleChunkSchema.parse(data);
}
```

---

## 9. AI & Devotional Generation

- All AI calls are made **server-side** via Supabase Edge Functions. Never call AI APIs from the client.
- Every devotional generation call must use the prompt template defined in `/src/lib/ai/devotionalPrompt.ts`. Do not construct prompts ad hoc.
- The **theological guardrail block** is mandatory in every devotional prompt:

```
You are a broadly evangelical Protestant devotional writer.
Do not imply personal prophetic revelation ("God is telling you...").
Do not reference health/wealth/prosperity gospel themes.
Do not present any single denomination as normative.
Keep tone warm, biblically grounded, and encouraging.
Avoid political content entirely.
```

- Cache generated devotionals in the `cards` table keyed by `(user_profile_snapshot_hash, bible_chunk_id)`.
- All AI-generated content must be loggable and auditable. Store raw model output alongside rendered card payload.
- A **"Report this devotional"** action is required on all devotional cards (separate from social reporting).
- A **human review workflow** must sample ~5% of generated devotionals weekly. This is non-negotiable.

---

## 10. Music Integration

- The music layer is **provider-agnostic**. All music functionality routes through the interface in `/src/lib/music/MusicProvider.ts`.
- Supported providers in v1: **Spotify**, **Apple Music**, **YouTube** (fallback).
- Never reference `spotify_`-prefixed fields outside `/src/lib/music/spotify.ts`.
- Always check `preview_url !== null` before rendering a playback button. Show an "Open in [Provider]" deep-link fallback when unavailable.
- Follow Spotify's display rules: show track name, artist, and album art wherever a Spotify track appears.

---

## 11. Personalization & Feedback

- User lane weights and embeddings are **server-side state**. The client stores only a lightweight snapshot.
- Every card impression must be logged to `card_impressions`. Do not silently discard views.
- Feedback actions must be debounced and batched to avoid excessive write load.
- The **"Why you're seeing this"** label is **required** on every card — it is a safety and trust feature, not optional UI. Pull from the card's `reason` field returned by the recommendation endpoint.

---

## 12. Social & Feed Rules

### Follow model
- **Instagram-style**: all follows require approval (request -> accept/reject).
- **Public profiles** (adults only, opt-in): anyone can follow without approval.
- **Private profiles** (default for all minors, option for adults): follow requests must be approved.
- Minors (under 18) **cannot** set their profile to public. This is enforced server-side via RLS.

### Feed content
- MVP feed content is **card shares only** — a user shares a card from their personal board with an optional reflection/thought (max ~280 chars).
- **No freeform text-only posts** in MVP. All feed content must originate from a board card.
- This constraint keeps the feed high-quality and grounded in AI-curated content.

### Card sharing flow
- Cards are shared via a **share modal** accessible from any card on the user's board.
- The share modal allows the user to write a reflection/thought before posting.
- Shared cards appear in the feeds of the user's followers.

### Interactions
- **Reactions**: fixed emoji set (pray, heart, fire, amen, etc.). One reaction per user per card.
- **Comments**: threaded (one level of nesting). Comments are text-only, no media attachments in MVP.
- **Repost**: share another user's shared card to your followers, optionally with your own reflection.
- All interactions are stored server-side and protected by RLS.

### Moderation
- **Report**: available on all shared cards, comments, and user profiles.
- **Block**: hides all content from blocked user and prevents follows in both directions.
- **Mute**: hides a user's content from your feed without unfollowing.
- Content with N+ reports is **auto-hidden** pending manual review.
- All moderation actions are **logged and auditable**.

### API wrappers
- All social API calls go through `/src/lib/api/social.ts` (follows, blocks, mutes) and `/src/lib/api/feed.ts` (shared cards, reactions, comments, reposts).
- Never call Supabase social/feed tables directly from a component.

---

## 13. Privacy & Age Safety *(Non-negotiable)*

- Collect `date_of_birth` at signup (not raw age). Store in `users` table.
- Any user under 18 must have `profile_visibility = private` and cannot change it until they turn 18.
- Minors cannot set their profile to public. This is **enforced server-side** (not just client-side).
- Do not expose under-18 users in public search results, Explore tab, or suggested users.
- Minors' shared cards are **only visible to their approved followers** — never in public/trending feeds.
- The **crisis resource link** ("Need more support?") must appear on all cards tagged with lanes: `anxiety_peace`, `grief_comfort`, `loneliness_hope`, `anger_patience`. This is a **safety requirement**, not optional UI.
- No PII is logged to console or included in error reports sent to external services.
- Follow **COPPA** guidelines for under-13 handling; include an age gate that blocks signup for users under 13.

---

## 14. Security Patterns

```ts
mobile_security: {
  data_protection: {
    encryption: "AES-256 for local data, TLS 1.3 for network",
    secure_storage: "expo-secure-store for tokens/secrets — never AsyncStorage for sensitive data",
    biometric_auth: "expo-local-authentication for Face ID / Touch ID / Android Biometric"
  },
  network_security: {
    certificate_pinning: "SSL pinning for all Supabase + AI API calls in production",
    api_security: "JWT tokens with refresh rotation via Supabase Auth"
  },
  compliance: {
    data_privacy: "GDPR + CCPA consent management at first launch",
    children_privacy: "COPPA — no tracking, no ads, no third-party data sharing for under-13",
    app_store_guidelines: "Follow Apple App Store guidelines (4.0 Design + 5.1 Privacy)"
  }
}
```

---

## 15. Performance Optimization

```ts
mobile_performance: {
  rendering: {
    list_optimization: "FlashList (not FlatList) with keyExtractor",
    image_optimization: "expo-image with caching and lazy loading",
    animation: "react-native-reanimated for all animations — never the legacy Animated API"
  },
  memory_management: {
    component_cleanup: "Always clean up subscriptions/listeners in useEffect return",
    image_caching: "Cap image cache size explicitly"
  },
  network_optimization: {
    api_caching: "TanStack Query with persistent cache adapter",
    offline_support: "Pre-fetch next 15 cards on WiFi; graceful degradation with no network"
  },
  battery_efficiency: {
    background_tasks: "Minimize background processing",
    network_calls: "Batch network requests to reduce radio wake cycles"
  }
}
```

---

## 16. Offline Support

- Use `@tanstack/react-query` with a persistent cache adapter for offline-first card data.
- Pre-fetch and cache the next 15 cards when the device is on WiFi and the app is foregrounded.
- All screens must degrade gracefully with no connection — show cached content, never a blank screen or unhandled error.
- The Bible chapter reader must work **fully offline** once a chapter has been viewed once.

---

## 17. Error Handling

- Never swallow errors silently. Every `catch` block must re-throw, log, or surface feedback to the user.
- User-facing error messages must be human-readable and actionable. Never show raw error objects or stack traces.
- Use a global error boundary at the root of the app to catch unhandled render errors.
- Integrate **Sentry** (`@sentry/react-native`) from day one. Tag errors with hashed `userId` and `screenName`.

---

## 18. Testing Strategy

Run all test types in parallel:

```bash
[BatchTool - Testing]:
  - Bash("npm run test:unit")
  - Bash("npm run test:integration")
  - Bash("npx detox test --configuration ios.sim.debug")
  - Bash("npx detox test --configuration android.emu.debug")
  - Bash("npm run lint && tsc --noEmit")
```

**Coverage requirements:**
- Minimum **70% coverage** across `/src/lib` and `/src/hooks` before each milestone is complete.
- All utility functions in `/src/lib` must have a corresponding test file.
- Every Supabase wrapper must be tested against a local Supabase instance (`supabase start`).
- Test user-facing behavior, not implementation details.
- No PR merges without passing tests and zero TypeScript errors.

---

## 19. Monitoring & Analytics

```ts
mobile_monitoring: {
  crash_reporting: "Sentry (@sentry/react-native) — enabled from Milestone 1",
  performance: "Firebase Performance for screen load and API call tracking",
  user_analytics: "Firebase Analytics with custom event tracking",
  app_store_metrics: {
    ios: "App Store Connect analytics",
    android: "Google Play Console"
  }
}
```

---

## 20. CI/CD & Build Pipeline

```yaml
# Run build stages in parallel
build_stages:
  ios_build:
    - eas build --platform ios --profile preview
    - fastlane ios beta        # TestFlight distribution
  android_build:
    - eas build --platform android --profile preview
    - fastlane android beta    # Play Console internal testing
  quality_checks:
    - npm run lint
    - tsc --noEmit
    - npm run test:ci
    - npx detox test --configuration ios.sim.release

environments:
  development:  EXPO_PUBLIC_SUPABASE_URL=<dev>
  staging:      EXPO_PUBLIC_SUPABASE_URL=<staging>
  production:   EXPO_PUBLIC_SUPABASE_URL=<prod>
```

- Never commit `.env` files. Use EAS Secrets for production credentials.
- No direct commits to `main`. All changes go through a PR with at least one review.

---

## 21. Git & PR Workflow

- Branch naming: `feature/`, `fix/`, `chore/`, `milestone-N/` prefixes.
- Commit messages follow Conventional Commits: `feat:`, `fix:`, `chore:`, `docs:`, `refactor:`.
- Every PR must include: description of changes, how to test it, and any migration steps (e.g., new Supabase columns or RLS policies).
- Run `expo lint` and `tsc --noEmit` locally before opening a PR.

---

## 22. Agent-Specific Instructions

When an AI coding agent is working on this codebase:

- **Always read this file first** before writing any code.
- **Always create related files in parallel** — screen + styles + tests + navigation in one batch, never one file at a time.
- **Do not invent new patterns.** Follow the folder structure and conventions defined here.
- **Do not add new dependencies** without noting them explicitly in your response for human review.
- **Never generate placeholder or lorem ipsum content** in production code paths.
- **Always include error handling** — do not write happy-path-only code.
- **Ask before refactoring.** If existing code needs significant restructuring, flag it rather than silently rewriting it.
- **Theological content is sensitive.** If generating or modifying any devotional prompt template, flag it for human review before merging.
- **Privacy rules are non-negotiable.** Never write code that bypasses the age gate, exposes minor profiles publicly, or omits crisis resource links on relevant cards.
- **Social safety is enforced server-side.** Never rely on client-side checks alone for follow permissions, profile visibility, or minor restrictions. RLS policies are the source of truth.
- **Feed content must originate from a board card.** Do not build freeform text posting in MVP.
- **When in doubt about scope, do less and ask.**