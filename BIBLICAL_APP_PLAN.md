# Biblical App: Personalized Scripture + Christian Music (MVP Plan)

## 1) Product summary
Build an iOS-first, teen/young-adult friendly Christian app that:
- Personalizes a user’s “spiritual feed” via an onboarding swipe quiz + ongoing feedback.
- Connects **Scripture passages (KJV)** and **AI-generated devotionals/prayer prompts** to **Christian music** (provider-agnostic).
- Supports **Save** and **system share sheet** (no in-app social for MVP; social deferred to v2).

The core loop is: **onboard → personalized board → feedback (relevant/not/curious) → better board → save/share**.

## 2) Target audience and positioning
- **Primary audience**: teens / young adults (13+), but usable by anyone.
- **Theological posture**: broadly Christian, **non-denominational** tone, **gospel-centered** and **Protestant-friendly**; “clean/safe environment” for biblical discussion.
- **Differentiator**: a “Tinder-like” swipe onboarding + fluid card-based board that continuously adapts and connects Scripture + devotionals + songs around what the user is currently facing.

### Age gate and minor privacy (MVP)
- **Age gate at signup**: collect date of birth (or age) and enforce **13+**.
- **Privacy defaults**: profiles are **private-by-default for users under 18**.
- **Social (v2)**: when social ships, **restrict minors** (e.g., limited discoverability, stricter defaults, and safety controls).

## 3) Key UX / screens (MVP)

### Onboarding
- **Lane selection**: user selects 3–5 lanes (topics).
- **Swipe deck**: statements/questions within chosen lanes.
  - Swipe actions: **Relates / Not me / Curious**
  - If Relates or Curious: **Intensity** = Low / Medium / High
- **Custom prompt** (freeform): “What do you want help/clarity with right now?”
- Output: a starter “profile” used to generate the initial board.

### Home tab (personalized board / feed)
A “Pinterest-like” mixed-media board of cards; infinite feed-style refresh.

**Daily “Today’s board”**
- A fixed set of **5 hand-picked cards** that refreshes at **local midnight** to encourage daily return.
- Displayed at the top of Home (separate from the infinite personalized board).

**Card types (v1)**
- **Passage card**: 1–5 KJV verses + short theme line + button **Read full chapter (in-app)**.
- **Devotional card (AI)**: 1 paragraph + **2–4 reflection questions** + **3 prayer points**.
- **Prayer prompt card**: short guided prayer prompt.
- **Song card**: track details + **Open in provider** (Spotify/Apple) + **YouTube fallback** when no provider link is available.

**Card actions (v1)**
- **Relevant / Not relevant / Curious**
- **Save**
- **Share** (system share sheet)
- **More like this / Less like this** (recommended for stronger personalization signal)
- **Why you’re seeing this** (required label on every card)
  - Example reasons: “You selected Anxiety & Peace (High)”, “Based on your prompt”, “From Today’s board”, “Because you saved similar passages.”

**Offline support (MVP)**
- Pre-cache the **next 10–15 cards** (content payload + referenced Bible text) **on WiFi** to support offline/low-connectivity usage.
  - Songs still require network to open in provider; show an offline message when unavailable.

### Profile tab
- Public/private toggle (default depends on age; **under 18 private-by-default**).
- Saved items (passages/devotionals/songs).
- Account settings (age gate information, content preferences).

## 4) Topic lanes (initial proposal)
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

## 5) Content and integrations

### Scripture
- **Translation**: KJV (public domain).
- **Reading model**: app shows AI-selected passages; “Read full chapter” opens an in-app chapter reader.

### Music
- **Provider-agnostic (v1)**: support **Spotify + Apple Music** in parallel, with **YouTube** as fallback.
- **Do not depend on Spotify preview URLs** (assume previews may be unavailable/deprecated).
- **Playback**: v1 can be deep-link out only; if previews exist from any provider, treat them as an enhancement, not a requirement.
- **Playlist management**: v1 does **not** add tracks to playlists inside the app; user can add within their provider.

### Devotionals and prompts
- Use **AI-generated** devotionals/prayer prompts; do not ingest third-party devotional text (avoid licensing).
- “Medium length” output: 1 paragraph + reflection questions + prayer points.
- Add a **theological guardrail layer**:
  - Explicitly evangelical Protestant framing
  - No prosperity gospel framing
  - No “personal prophetic revelation” / “God told me…” claims
  - Keep language pastoral, biblical, and age-appropriate
- Add **human review workflow**: sample ~**5%** of generated devotionals **weekly** for review and prompt/guardrail tuning.
- Add **Report this devotional** action on devotional cards (separate from any future social reporting).

## 6) Personalization + AI system design (MVP)

### Goal
Match the user’s current needs (from onboarding + feedback + prompt) to:
1) relevant Scripture passages
2) relevant songs
3) generated devotional/prayer content grounded in the selected passage

### Core approach: retrieval + generation (not pure freeform)
1) **Signals**
   - Onboarding swipes (Relates/Not/Curious) + intensity
   - Ongoing card feedback (relevant/not/curious, save, more/less)
   - Freeform prompt text

2) **User profile representation**
   - Lane weight vector (12 lanes) updated over time
   - Optional user embedding derived from prompt + recent positive feedback

3) **Scripture retrieval**
   - Store KJV as chapters and smaller chunks (e.g., 3–10 verses / paragraph-like segments).
   - Precompute embeddings for chunks; store in a vector index.
   - Retrieve top \(N\) chunks by similarity to (user prompt embedding + top lane descriptors).
   - Rerank with heuristics:
     - diversity across books/topics
     - avoid repetition / “already shown recently”

4) **Song retrieval**
   - Use provider-agnostic search/lookup (Spotify + Apple) with curated constraints (Christian/worship artists/playlists) to reduce irrelevant results.
   - Rank by similarity to lane descriptors + passage theme summary (from model), and maintain multiple provider links when available.
   - Add behavior signals later (collaborative filtering).

5) **Devotional generation**
   - Inputs: selected passage text, brief theme summary, user lanes, tone guide.
   - Output format: paragraph + 2–4 questions + 3 prayer points.
   - Guardrails: evangelical Protestant framing; avoid “God told you…” claims; avoid prosperity gospel framing; keep tone encouraging and biblical; avoid political content.

### “Scoring index” (concept)
Maintain a per-user scoring model that updates:
- lane weights (from swipes + feedback)
- preferences (card types, books, themes)
- exploration vs exploitation (occasionally show new lanes)

Explainability (optional UI): “Recommended because you chose \(lane\) at High intensity.”

### Cold-start strategy (MVP)
To avoid relying purely on AI retrieval before enough feedback signal exists:
- Create **3–5 hand-curated starter boards** for common lane combinations (e.g., Anxiety + Identity).
- Use these boards to seed the user’s first session and provide high-quality initial recommendations.

### Crisis resource link (MVP)
Even without “crisis handling” flows, add a small resource link:
- On **Anxiety**, **Grief**, **Loneliness**, and **Anger** lane-related cards, show:
  - “Need more support?” → **Crisis Text Line** resource link.

## 7) MVP scope explicitly excludes in-app social
MVP does **not** include:
- follow/unfollow, user search/discovery
- in-app feed, comments, reactions
- social moderation workflows for user-generated posts/comments

MVP includes:
- Save (bookmarks)
- System share sheet (share a card externally)
- “Report this devotional” (content quality/safety feedback on AI devotionals)

## 8) v2 scope (deferred): social layer
Planned v2 features (deferred):
- Follow model, in-app feed, comments/reactions, user search
- Moderation/reporting for posts/comments
- **Minor protections**: under-18 private-by-default + restricted discoverability and safer defaults

## 9) Tech stack proposal (chosen for speed + scalability)

### Client
- **React Native (Expo) + TypeScript**
  - Fast iteration, modern UI, easier future Android support, solid audio + feed patterns.

### Backend
- **Supabase** (Postgres + Auth + Storage + Edge Functions)
  - Fits social graph + feed + moderation + server-side AI calls without heavy ops.
  - Use **pgvector** for embeddings + retrieval.

### AI layer
- “Provider interface” so we can start with lower-cost / open source inference later and switch to paid APIs if needed.
- Server-side embedding + generation calls (not from client).

## 9) Minimal data model (MVP)

### Users
- `users` (profile fields, created_at)
- `user_settings` (public/private, preferences)
- `user_age_gate` (user_id, date_of_birth or age_verified, is_minor boolean)

### Onboarding + personalization
- `lanes` (id, name, description)
- `swipe_items` (id, lane_id, text, version)
- `onboarding_swipes` (user_id, swipe_item_id, action, intensity, created_at)
- `user_profiles` (user_id, lane_weights_json, user_embedding_vector?, updated_at)

### Scripture
- `bible_books` / `bible_chapters` / `bible_verses`
- `bible_chunks` (id, book, chapter, verse_start, verse_end, text, embedding_vector)

### Recommendations + feedback
- `cards` (id, type, payload_json, created_at) OR generate cards dynamically and log impressions
- `card_impressions` (user_id, card_id or content_key, created_at)
- `card_feedback` (user_id, card_id/content_key, action, intensity?, created_at)
- `saved_items` (user_id, item_type, item_key, created_at)
- `starter_boards` (id, lane_combo_key, title, description)
- `starter_board_items` (starter_board_id, item_type, item_key, rank)
- `daily_board` (date, locale/segment?, items_json)

### Music
- `tracks` (provider, provider_id, title, artist, album, external_url, preview_url?, cached_at)
- `track_links` (content_key, provider, provider_id) for mapping recommendations to multiple providers

### Devotional review + reporting
- `generated_devotionals` (id, passage_chunk_id, inputs_hash, text_json, created_at, provider_meta)
- `devotional_reports` (id, user_id, devotional_id, reason, details?, created_at, status)
- `devotional_review_queue` (devotional_id, sampled_at, reviewed_at?, reviewer_id?, outcome, notes?)

## 10) Implementation milestones (MVP)

### Milestone 1: App skeleton + auth + age gate
- Expo app with tabs: Home, Profile (no in-app social feed)
- Supabase Auth (email + optionally Apple later)
- Age gate at signup; under-18 private-by-default settings

### Milestone 2: Onboarding
- Lane select UI + swipe deck + intensity UI + prompt
- Persist onboarding events + compute initial user profile (lane weights)

### Milestone 3: Scripture ingestion + starter boards + Today’s board
- KJV import into Postgres
- Chapter reader screen (book → chapter)
- “Read full chapter” from passage cards opens reader
- Create 3–5 curated starter boards for common lane combos
- Add “Today’s board” (5 hand-picked cards, refresh at midnight)

### Milestone 4: Personalization (retrieval) + board + feedback + offline pre-cache
- Embeddings for Bible chunks + lanes + user prompt
- Retrieve + render passage cards
- Feedback actions update user profile and rerank next batch
- Pre-cache next 10–15 cards on WiFi

### Milestone 5: Devotional/prayer generation + theological guardrails + review workflow
- Server-side generation endpoint
- Cache generated devotionals per (user profile snapshot, passage chunk) to control costs
- Guardrail prompt + output validation
- Weekly sampling workflow (~5%) + review queue
- “Report this devotional” action + backend queue

### Milestone 6: Provider-agnostic music integration
- Provider interface + data model (Spotify + Apple Music)
- YouTube fallback link/embed
- Do not require preview URLs; treat previews as optional enhancement

### Milestone 7 (v2 deferred): social layer
- Follow/search/feed/comments/reactions + moderation
- Minor restrictions and safety controls

## 11) Risks, assumptions, and open questions for reviewer LLM

### AI quality and safety
- How to evaluate devotional/prayer quality (metrics + human review loop)?
- Guardrails needed to keep outputs biblical and non-harmful.

### Music provider limitations
- Preview URLs may be unavailable or deprecated; do not rely on them.
- Ensure compliance with Spotify/Apple/YouTube terms (branding, playback/embedding restrictions, auth scopes if used).

### Scripture ingestion
- Best KJV source format (public domain) and chunking strategy for retrieval.

### Social moderation scaling (v2)
- Auto-hide policies can be abused (brigading). Consider trust scores, reporter rate limits, and appeal flows.

### Privacy + minors
- 13+ implies careful handling of user data. Private-by-default under 18 and restricted social features in v2.
- Resource links for difficult lanes (Anxiety/Grief/Loneliness/Anger) should be reviewed for locale applicability.

### Monetization (not decided)
- Future options: premium personalization, creator features, donations, subscription, etc.

