# T-Toons - Product Requirements Document

**Version:** 1.0
**Date:** April 2026
**Author:** Adam Kratiuk
**Status:** MVP Definition

---

## 1. Product Overview

**T-Toons** is an AI-powered webtoon creation platform that enables solo creators to produce Korean manhwa-style webtoon episodes without requiring illustration skills. The platform combines AI image generation with an intuitive panel editor to take users from story concept to shareable webtoon in minutes.

**Target User:** Independent webtoon creators, storytellers, and content creators who have stories to tell but lack traditional illustration ability.

**Core Value Proposition:** Write your story, describe your scenes, and let AI handle the art - while you retain full creative control over composition, mood, dialogue, and layout.

---

## 2. User Personas

**Primary - The Storyteller Creator**
Solo creator with strong narrative ideas but limited drawing skills. Wants to publish webtoon-format stories on social platforms and webtoon readers. Values speed of creation and consistent visual style.

**Secondary - The Content Marketer**
Uses webtoon-format visual storytelling for brand content, social media teasers, or educational material. Needs fast turnaround and platform-optimized export formats.

---

## 3. Core Features

### 3.1 Authentication
- Email/password registration and login
- Single-user tool for MVP; multi-user and public access planned for future

### 3.2 Series & Episode Management
- Create, view, and manage multiple webtoon series
- Each series contains episodes; each episode contains up to 28 panels
- AI-assisted cover art generation during series creation
- Genre tagging (Fantasy, Romance, Action, Sci-Fi, Drama, Horror, Comedy, Thriller, Slice of Life)
- Episode status tracking (draft, editing, published)

### 3.3 AI Panel Generation
- Text-to-image generation via OpenRouter API
- User describes a scene in natural language; AI generates the panel artwork
- **Enhanced prompt system** that auto-injects:
  - Saved character descriptions for consistency
  - Composition instructions (close-up, wide shot, action shot, etc.)
  - Mood modifiers (dramatic, tender, intense, etc.)
  - Scene environment context
  - Panel type framing (dialog, action, reveal, flashback, etc.)
- **Enforced style rules** applied to every generation:
  - Korean manhwa aesthetic (non-negotiable)
  - Naturally proportioned eyes - explicitly blocks large anime-style eyes
  - Semi-realistic linework with soft cel-shading
- Transparent prompt-building animation so users can see exactly how their input is enhanced before generation

### 3.4 Story Mode - AI Storyboard Generator
- User writes a 2-3 paragraph episode synopsis
- AI analyzes the synopsis and auto-generates a full storyboard:
  - Panel-by-panel breakdown with suggested compositions, moods, and scene types
  - Auto-generated image prompts for each panel
  - Suggested dialogue lines
- Each generated panel card is fully editable before generation
- One-click "Generate All" to produce the entire episode sequentially
- Quick-start story templates for common narrative structures

### 3.5 Hybrid Editor
- **Canvas Mode:** Panel-by-panel layout view for individual panel work
- **Flow Mode:** Vertical scrolling view showing the full episode as a continuous webtoon strip
- Panel selection, reordering, and management within both modes

### 3.6 Panel Remix - Variation & Iteration
- For any existing panel, generate multiple alternative variations
- Lock controls to preserve specific elements (character, scene, mood) while changing others
- Adjustable "difference" control from subtle tweaks to dramatic reinterpretation
- Side-by-side comparison grid of variations
- One-tap swap to replace the original with a selected variation

### 3.7 Speech Bubble Editor
- Place speech bubbles anywhere on a panel by tapping
- Three bubble types: speech, thought, shout
- Inline text editing
- Drag-to-reposition on touch and mouse
- Delete and style-switch controls per bubble

### 3.8 Character Manager
- Save character profiles with physical descriptions and visual traits
- Characters are injected into AI prompts automatically when selected
- Reusable across all series and episodes for visual consistency

### 3.9 Sharing & Export
- **Public reader view:** Shareable link to a vertical-scroll reading experience with progress tracking and panel reveal animations
- **Export formats:** Individual panel PNGs, single vertical webtoon strip image, PDF document
- **Quick Share:** One-tap social-media-optimized teaser generation
  - Platform presets: Instagram Story, TikTok, X/Twitter, Square Post
  - Select 1-4 panels for the teaser strip
  - Auto-applies branding, title overlay, and call-to-action
  - Download or share directly

---

## 4. Technical Architecture

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Frontend | HTML/CSS/JS, Tailwind CSS | Responsive mobile-first SPA |
| Backend | Hono framework | API routes, auth, server-side logic |
| Runtime | Cloudflare Workers/Pages | Edge deployment, global low-latency |
| Database | Cloudflare D1 (SQLite) | Series, episodes, panels, users, characters |
| File Storage | Cloudflare R2 | Generated images, covers, exports |
| AI Generation | OpenRouter API | Image generation (server-side calls only) |
| Auth | JWT + D1 | Email/password, token-based sessions |

**Key constraint:** All AI API calls are made server-side. API keys are never exposed to the frontend.

---

## 5. Data Model (Simplified)

- **Users** - id, email, password_hash, name, created_at
- **Series** - id, user_id, title, genre, cover_image_url, created_at
- **Episodes** - id, series_id, number, title, status, created_at
- **Panels** - id, episode_id, position (1-28), image_url, prompt_used, created_at
- **Speech Bubbles** - id, panel_id, text, x_position, y_position, bubble_type
- **Characters** - id, user_id, name, description, used_in_count
- **Share Links** - id, episode_id, token, view_count, created_at

---

## 6. MVP Scope & Phasing

### Phase 1 - Foundation (MVP)
- Authentication (email/password)
- Series and episode CRUD
- AI panel generation with enhanced prompts
- Canvas and Flow editor modes
- Speech bubble placement and editing
- Basic sharing (public reader link)
- Character profiles

### Phase 2 - Power Features
- Story Mode (synopsis to storyboard)
- Panel Remix (variation generation)
- Quick Share (social media export)
- Export as PNG/strip/PDF

### Phase 3 - Growth
- Public gallery / discovery
- Multi-user access and collaboration
- Custom style training / style presets
- Analytics (views, shares, engagement)
- Monetisation hooks (premium features, marketplace)

---

## 7. Success Metrics

| Metric | Target (MVP) |
|--------|-------------|
| Time from signup to first published episode | Under 15 minutes |
| Panels generated per session | 8+ average |
| Episodes completed per user per month | 2+ |
| Share link click-through rate | 10%+ |
| User retention (week 1) | 40%+ |

---

## 8. Open Questions & Future Considerations

1. **Character consistency across panels** - Current AI generation doesn't guarantee the same character looks identical panel-to-panel. Investigate fine-tuning, IP-adapter, or reference-image approaches.
2. **Collaboration** - When moving to multi-user, define roles (writer, editor, reviewer) and real-time vs async workflows.
3. **Monetisation model** - Freemium with generation credits? Subscription tiers? Marketplace for templates/styles?
4. **Mobile native app** - Evaluate wrapping in a PWA or building native (React Native) if mobile engagement justifies it.
5. **Content moderation** - Required before public gallery launch. Automated screening of generated content.
6. **Offline support** - Caching of generated panels for offline editing and later sync.

---

*This document defines the product scope for customer validation and MVP development. Feature priorities should be re-evaluated after initial user testing.*
