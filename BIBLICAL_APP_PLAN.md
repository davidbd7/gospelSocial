# gospelSocial: Personalized Scripture Board + Social Feed (MVP Plan)

## 1) Product summary
Build an iOS-first, teen/young-adult friendly Christian app that:
- Personalizes a user's **private board** via an onboarding swipe quiz + ongoing feedback.
- Connects **Scripture passages (KJV)** and **AI-generated devotionals/prayer prompts** to **Christian music** (provider-agnostic).
- Lets users **share cards from their board** to a **social feed** with an attached reflection/thought — creating a faith-centered social experience powered by AI personalization.
- Supports **save, reactions, comments, and reposts** on shared cards.

The core loop is: **onboard -> personalized board -> share what resonates -> engage with community -> better board**.

The unique hook: **AI curates content for you privately -> you choose what to share outward**. The board is your personal space with God; the feed is how you express what resonates.

## 2) Target audience and positioning
- **Primary audience**: teens / young adults (13+), but usable by anyone.
- **Theological posture**: broadly Christian, **non-denominational** tone, **gospel-centered** and **Protestant-friendly**; "clean/safe environment" for biblical discussion.
- **Differentiator**: the only app where AI-personalized devotional content becomes the engine for social sharing. Not a Twitter clone, not a generic devotional app — a personal board that feeds a community.

### Age gate and minor privacy (MVP)
- **Age gate at signup**: collect date of birth and enforce **13+**.
- **Privacy defaults**: profiles are **private-by-default for users under 18**. Minors must approve all follow requests.
- **Social restrictions for minors**: limited discoverability, stricter defaults, private profiles cannot be changed to public until 18.

## 3) Key UX / screens (MVP)

### Navigation (4 tabs)
| Tab | Purpose |
|-----|---------|
| **Home** | Personal board — AI-curated cards, "Today's board" at top, infinite personalized feed below |
| **Feed** | Social feed — cards shared by people you follow, with their reflections |
| **Explore** | Discovery — trending cards, suggested users, search (placeholder in MVP, full build post-MVP) |
| **Profile** | Your shared cards, saved items, follower/following counts, settings |

### Onboarding
- **Lane selection**: user selects 3-5 lanes (topics).
- **Swipe deck**: statements/questions within chosen lanes.
  - Swipe actions: **Relates / Not me / Curious**
  - If Relates or Curious: **Intensity** = Low / Medium / High
- **Custom prompt** (freeform): "What do you want help/clarity with right now?"
- Output: a starter "profile" used to generate the initial board.

### Home tab (personal board)
A "Pinterest-like" mixed-media board of cards; infinite feed-style refresh. This is your **private** space.

**Daily "Today's board"**
- A fixed set of **5 hand-picked cards** that refreshes at **local midnight** to encourage daily return.
- Displayed at the top of Home (separate from the infinite personalized board).

**Card types (v1)**
- **Passage card**: 1-5 KJV verses + short theme line + button **Read full chapter (in-app)**.
- **Devotional card (AI)**: 1 paragraph + **2-4 reflection questions** + **3 prayer points**.
- **Prayer prompt card**: short guided prayer prompt.
- **Song card**: track details + **Open in provider** (Spotify/Apple) + **YouTube fallback** when no provider link is available.

**Card actions on the board**
- **Relevant / Not relevant / Curious** (personalization signal)
- **Save** (bookmark)
- **Share to feed** (opens share modal — add reflection/thought, then post to your followers)
- **Share externally** (system share sheet)
- **More like this / Less like this** (stronger personalization signal)
- **Why you're seeing this** (required label on every card)
  - Example reasons: "You selected Anxiety & Peace (High)", "Based on your prompt", "From Today's board", "Because you saved similar passages."

**Offline support (MVP)**
- Pre-cache the **next 10-15 cards** (content payload + referenced Bible text) **on WiFi** to support offline/low-connectivity usage.
  - Songs still require network to open in provider; show an offline message when unavailable.

### Feed tab (social feed)
A chronological/algorithmic feed of cards shared by people you follow.

**What appears in the feed**
- Cards shared from users' personal boards, each with the sharer's **reflection/thought** attached.
- The original card content (passage, devotional, song, prayer) is displayed with the user's commentary.
- No freeform text-only posts in MVP — all feed content originates from a board card.

**Feed interactions**
- **Reactions**: emoji reactions (pray, heart, fire, amen, etc.)
- **Comments**: threaded comments on shared cards
- **Repost**: share someone else's shared card to your followers (with or without your own reflection)
- **Save**: bookmark any shared card to your saved items

### Explore tab (MVP placeholder, full build post-MVP)
- MVP: simple placeholder screen with "Coming soon" or basic trending cards
- Post-MVP: trending shared cards, suggested users based on shared lanes/interests, user search, contact sync for finding friends

### Profile tab
- **Your shared cards**: grid/list of cards you've shared to the feed
- **Saved items**: bookmarked passages/devotionals/songs (from board or feed)
- **Follower / Following counts** with tap-to-view lists
- **Edit profile**: display name, bio, avatar
- **Public/private toggle** (under 18 locked to private)
- **Account settings**: age gate info, content preferences, notification preferences

### Other screens
- **Card detail**: full scripture passage, devotional with reflection questions, song links
- **Chapter reader**: in-app KJV reader (book -> chapter)
- **Share card modal**: select card from board -> write reflection -> post to feed
- **User profile** (other user): their shared cards, follow/request button, bio
- **Comments thread**: threaded comments on a shared card
- **Followers/Following lists**
- **Settings**: privacy, notifications, content preferences

## 4) Social system design

### Follow model (Instagram-style)
- **Request-based follows**: when you tap "Follow", the other user receives a request they must approve.
- **Private profiles**: only approved followers see your shared cards in the feed.
- **Public profiles**: anyone can follow without approval (adults can opt into this; minors cannot).
- Default: **private for all users under 18**, public option for adults.

### Sharing flow
1. User sees a card on their personal board that resonates.
2. User taps "Share to feed" -> share modal opens.
3. User writes a reflection/thought (optional but encouraged, max ~280 chars).
4. User taps "Post" -> card + reflection appears in their followers' feeds.

### Repost flow
1. User sees a shared card in their feed.
2. User taps "Repost" -> can add their own reflection or repost as-is.
3. Repost appears in their followers' feeds with attribution to the original sharer.

### Content moderation (MVP)
- **Report** action on any shared card, comment, or user profile.
- Report reasons: inappropriate content, harassment, spam, theological concern, other.
- **Auto-hide**: content with N+ reports is auto-hidden pending review.
- **Block**: users can block other users (hides all content, prevents follows).
- **Mute**: users can mute other users (hides from feed without unfollowing).
- Moderation queue for reported content (admin review).

## 5) Topic lanes (initial proposal)
Initial lane list (v1 suggestion):
- Anxiety & Peace
- Identity & Worth
- Purpose & Calling
- Relationships & Dating
- Friendship & Belonging
- Temptation & Self-control
- Forgiveness & Healing
- Doubt & Faith
- Loneliness & Hope
- Anger & Patience
- Grief & Comfort
- Prayer & Hearing God

## 6) Content and integrations

### Scripture
- **Translation**: KJV (public domain).
- **Reading model**: app shows AI-selected passages; "Read full chapter" opens an in-app chapter reader.

### Music
- **Provider-agnostic (v1)**: support **Spotify + Apple Music** in parallel, with **YouTube** as fallback.
- **Do not depend on Spotify preview URLs** (assume previews may be unavailable/deprecated).
- **Playback**: v1 can be deep-link out only; if previews exist from any provider, treat them as an enhancement, not a requirement.
- **Playlist management**: v1 does **not** add tracks to playlists inside the app; user can add within their provider.

### Devotionals and prompts
- Use **AI-generated** devotionals/prayer prompts; do not ingest third-party devotional text (avoid licensing).
- "Medium length" output: 1 paragraph + reflection questions + prayer points.
- Add a **theological guardrail layer**:
  - Explicitly evangelical Protestant framing
  - No prosperity gospel framing
  - No "personal prophetic revelation" / "God told me..." claims
  - Keep language pastoral, biblical, and age-appropriate
- Add **human review workflow**: sample ~**5%** of generated devotionals **weekly** for review and prompt/guardrail tuning.
- Add **Report this devotional** action on devotional cards (separate from social reporting).

## 7) Personalization + AI system design (MVP)

### Goal
Match the user's current needs (from onboarding + feedback + prompt) to:
1) relevant Scripture passages
2) relevant songs
3) generated devotional/prayer content grounded in the selected passage

### Core approach: retrieval + generation (not pure freeform)
1) **Signals**
   - Onboarding swipes (Relates/Not/Curious) + intensity
   - Ongoing card feedback (relevant/not/curious, save, more/less)
   - Freeform prompt text
   - Social signals: what cards the user shares, what they react to/save from feed

2) **User profile representation**
   - Lane weight vector (12 lanes) updated over time
   - Optional user embedding derived from prompt + recent positive feedback

3) **Scripture retrieval**
   - Store KJV as chapters and smaller chunks (e.g., 3-10 verses / paragraph-like segments).
   - Precompute embeddings for chunks; store in a vector index.
   - Retrieve top N chunks by similarity to (user prompt embedding + top lane descriptors).
   - Rerank with heuristics:
     - diversity across books/topics
     - avoid repetition / "already shown recently"

4) **Song retrieval**
   - Use provider-agnostic search/lookup (Spotify + Apple) with curated constraints (Christian/worship artists/playlists) to reduce irrelevant results.
   - Rank by similarity to lane descriptors + passage theme summary (from model), and maintain multiple provider links when available.
   - Add behavior signals later (collaborative filtering).

5) **Devotional generation**
   - Inputs: selected passage text, brief theme summary, user lanes, tone guide.
   - Output format: paragraph + 2-4 questions + 3 prayer points.
   - Guardrails: evangelical Protestant framing; avoid "God told you..." claims; avoid prosperity gospel framing; keep tone encouraging and biblical; avoid political content.

### "Scoring index" (concept)
Maintain a per-user scoring model that updates:
- lane weights (from swipes + feedback)
- preferences (card types, books, themes)
- exploration vs exploitation (occasionally show new lanes)

Explainability (optional UI): "Recommended because you chose (lane) at High intensity."

### Cold-start strategy (MVP)
To avoid relying purely on AI retrieval before enough feedback signal exists:
- Create **3-5 hand-curated starter boards** for common lane combinations (e.g., Anxiety + Identity).
- Use these boards to seed the user's first session and provide high-quality initial recommendations.

### Crisis resource link (MVP)
Even without "crisis handling" flows, add a small resource link:
- On **Anxiety**, **Grief**, **Loneliness**, and **Anger** lane-related cards, show:
  - "Need more support?" -> **Crisis Text Line** resource link.

## 8) MVP social scope

MVP **includes**:
- Instagram-style follow model (request-based)
- Share cards from board to feed with reflection/thought
- Social feed (cards from followed users)
- Reactions (emoji set: pray, heart, fire, amen, etc.)
- Comments (threaded)
- Repost / quote-share
- Save (bookmarks from board and feed)
- Report + block + mute
- System share sheet (share externally)
- "Report this devotional" (AI content quality feedback)
- Basic user profile (display name, bio, avatar, shared cards)

MVP does **not** include:
- Freeform text-only posts (all feed content must originate from a board card)
- Full Explore tab with algorithmic recommendations (placeholder only)
- Contact sync / friend suggestions
- Direct messaging
- Notifications beyond basic (follow requests, comments on your shared cards)
- Advanced moderation (trust scores, appeal flows)

## 9) Tech stack (chosen for speed + scalability)

### Client
- **React Native (Expo) + TypeScript**
  - Fast iteration, modern UI, easier future Android support, solid audio + feed patterns.

### Backend
- **Supabase** (Postgres + Auth + Storage + Edge Functions)
  - Fits social graph + feed + moderation + server-side AI calls without heavy ops.
  - Use **pgvector** for embeddings + retrieval.

### AI layer
- "Provider interface" so we can start with lower-cost / open source inference later and switch to paid APIs if needed.
- Server-side embedding + generation calls (not from client).

## 10) Data model (MVP)

### Users
- `users` (profile fields: display_name, bio, avatar_url, created_at)
- `user_settings` (public/private, notification_preferences, content_preferences)
- `user_age_gate` (user_id, date_of_birth, is_minor boolean)

### Onboarding + personalization
- `lanes` (id, name, description)
- `swipe_items` (id, lane_id, text, version)
- `onboarding_swipes` (user_id, swipe_item_id, action, intensity, created_at)
- `user_profiles` (user_id, lane_weights_json, user_embedding_vector?, updated_at)

### Scripture
- `bible_books` / `bible_chapters` / `bible_verses`
- `bible_chunks` (id, book, chapter, verse_start, verse_end, text, embedding_vector)

### Cards + board
- `cards` (id, type, payload_json, created_at) — the canonical card content
- `card_impressions` (user_id, card_id, created_at)
- `card_feedback` (user_id, card_id, action, intensity?, created_at)
- `saved_items` (user_id, item_type, item_ref_id, created_at)
- `starter_boards` (id, lane_combo_key, title, description)
- `starter_board_items` (starter_board_id, item_type, item_key, rank)
- `daily_board` (date, locale_segment?, items_json)

### Social graph
- `follows` (follower_id, following_id, status: 'pending' | 'accepted' | 'rejected', created_at, updated_at)
- `blocks` (blocker_id, blocked_id, created_at)
- `mutes` (muter_id, muted_id, created_at)

### Feed
- `shared_cards` (id, user_id, card_id, reflection_text, created_at, updated_at, is_repost, original_share_id?)
- `feed_reactions` (id, user_id, shared_card_id, reaction_type, created_at)
- `feed_comments` (id, user_id, shared_card_id, parent_comment_id?, body, created_at, updated_at)
- `reposts` (id, user_id, original_shared_card_id, reflection_text?, created_at)

### Moderation
- `reports` (id, reporter_id, target_type: 'shared_card' | 'comment' | 'user', target_id, reason, details?, status: 'pending' | 'reviewed' | 'actioned', created_at)
- `moderation_actions` (id, report_id?, target_type, target_id, action: 'hide' | 'warn' | 'ban', admin_id?, notes?, created_at)

### Music
- `tracks` (provider, provider_id, title, artist, album, external_url, preview_url?, cached_at)
- `track_links` (content_key, provider, provider_id) for mapping recommendations to multiple providers

### Devotional review + reporting
- `generated_devotionals` (id, passage_chunk_id, inputs_hash, text_json, created_at, provider_meta)
- `devotional_reports` (id, user_id, devotional_id, reason, details?, created_at, status)
- `devotional_review_queue` (devotional_id, sampled_at, reviewed_at?, reviewer_id?, outcome, notes?)

## 11) Implementation milestones (MVP)

### Milestone 1: App skeleton + auth + age gate + Supabase setup
- Expo app with 4 tabs: Home, Feed, Explore (placeholder), Profile
- Supabase project setup (schema, RLS policies, Edge Functions scaffold)
- Supabase Auth (email + optionally Apple later)
- Age gate at signup; under-18 private-by-default settings
- Clean up folder structure to match AGENTS.md conventions
- Install dependencies and verify app runs

### Milestone 2: Onboarding + personal board foundation
- Lane select UI + swipe deck + intensity UI + freeform prompt
- Persist onboarding events + compute initial user profile (lane weights)
- Card component system (PassageCard, DevotionalCard, SongCard, PrayerCard)
- Board rendering with placeholder/starter content
- "Why you're seeing this" label on all cards

### Milestone 3: Social graph + feed + sharing
- Follow model: request/accept/reject flow
- User profile screen (display name, bio, avatar, shared cards grid)
- Share card modal: select card from board -> write reflection -> post
- Feed tab: chronological feed of shared cards from followed users
- Reactions (emoji set)
- Comments (threaded)
- Repost / quote-share
- Block + mute + report

### Milestone 4: Scripture ingestion + starter boards + Today's board
- KJV import into Postgres
- Chapter reader screen (book -> chapter)
- "Read full chapter" from passage cards opens reader
- Create 3-5 curated starter boards for common lane combos
- Add "Today's board" (5 hand-picked cards, refresh at midnight)

### Milestone 5: Personalization engine + feedback loop + offline
- Embeddings for Bible chunks + lanes + user prompt
- Retrieve + render passage cards from personalization engine
- Feedback actions update user profile and rerank next batch
- Social signals feed back into personalization (shares, reactions)
- Pre-cache next 10-15 cards on WiFi

### Milestone 6: Devotional/prayer generation + theological guardrails
- Server-side generation endpoint
- Cache generated devotionals per (user profile snapshot, passage chunk) to control costs
- Guardrail prompt + output validation
- Weekly sampling workflow (~5%) + review queue
- "Report this devotional" action + backend queue

### Milestone 7: Music integration
- Provider interface + data model (Spotify + Apple Music)
- YouTube fallback link/embed
- Do not require preview URLs; treat previews as optional enhancement

### Milestone 8 (post-MVP): Explore + discovery + advanced social
- Full Explore tab with trending cards, suggested users
- Contact sync for finding friends
- Advanced moderation (trust scores, appeal flows)
- Notification system expansion
- Direct messaging (future consideration)

## 12) Risks, assumptions, and open questions

### AI quality and safety
- How to evaluate devotional/prayer quality (metrics + human review loop)?
- Guardrails needed to keep outputs biblical and non-harmful.

### Music provider limitations
- Preview URLs may be unavailable or deprecated; do not rely on them.
- Ensure compliance with Spotify/Apple/YouTube terms (branding, playback/embedding restrictions, auth scopes if used).

### Scripture ingestion
- Best KJV source format (public domain) and chunking strategy for retrieval.

### Social moderation
- Auto-hide policies can be abused (brigading). Consider trust scores, reporter rate limits, and appeal flows for post-MVP.
- MVP moderation is manual review of reported content.

### Privacy + minors
- 13+ implies careful handling of user data. Private-by-default under 18 and restricted social features.
- Minors cannot set profiles to public. Follow requests always required for minors.
- Resource links for difficult lanes (Anxiety/Grief/Loneliness/Anger) should be reviewed for locale applicability.
- Follow COPPA guidelines for under-13 handling (age gate blocks signup).

### Monetization (not decided)
- Future options: premium personalization, creator features, donations, subscription, etc.
