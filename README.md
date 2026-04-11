# T-Toons Designer

AI-Powered Webtoon Studio — create Korean manhwa with AI panel generation.

## Project Overview
- **Name**: T-Toons Designer
- **Goal**: Enable creators to build Korean manhwa/webtoon series with AI-generated panels, speech bubbles, and story generation
- **Stack**: Hono + TypeScript on Cloudflare Pages/Workers | Vanilla JS frontend | OpenRouter API for AI image generation
- **Platform**: Cloudflare Pages (edge deployment)

## Live URLs
- **Production**: https://ttoons-designer.pages.dev ✅ Live on Cloudflare Pages
- **GitHub**: https://github.com/adamkhumanyxai/ttoons-designer

## Key Features
- **AI Panel Generation** — real OpenRouter API calls (Flux.2 Pro, Flux.2 Flex, Gemini Flash)
- **Prompt Enhancement** — LLM rewrites user prompts with composition/mood/style guidance
- **Cover Art Generator** — dedicated series cover generation endpoint
- **Story Mode** — break a synopsis into N panels and generate all sequentially
- **Variations Generator** — subtle/moderate/dramatic variations of any panel
- **Image Editing Modals** — inpainting, upscale, adjustments, outpaint, quick sketch
- **Image-to-Image** — style reference, character reference upload
- **Speech Bubbles** — drag-drop placement, multiple types (speech/thought/shout)
- **Scene Manager** — save and reuse scene environments
- **Panel Grid View** — duplicate, delete, import panels
- **Quick Share** — IG/TikTok/X platform presets
- **Export** — PNG/Webtoon strip/PDF with quality selector
- **PWA** — manifest + service worker for install-to-home-screen

## API Endpoints
| Method | Path | Description |
|--------|------|-------------|
| `POST` | `/api/generate` | Generate single panel image |
| `POST` | `/api/enhance-prompt` | AI enhance a user prompt |
| `POST` | `/api/generate-variations` | Generate N panel variations |
| `POST` | `/api/generate-cover` | Generate series cover art |
| `POST` | `/api/story-generate` | Full episode from synopsis |
| `GET`  | `/api/models` | Available AI models list |
| `GET`  | `/api/health` | Status + API key configured check |
| `GET`  | `/share/:token` | Public episode reader view |

## AI Models (via OpenRouter)
| Frontend ID | Model ID | Best For |
|-------------|----------|----------|
| `flux2-pro` | `black-forest-labs/flux.2-pro` | Highest quality, slowest |
| `flux2-flex` | `black-forest-labs/flux.2-flex` | Great quality, faster |
| `gemini-flash` | `google/gemini-2.5-flash-image` | Fastest, Google model |

## Aspect Ratios
- `9:16` → Portrait (standard webtoon/phone)
- `1:1` → Square
- `16:9` → Wide/cinematic

## Setup (Local Dev)

### 1. Install
```bash
npm install
```

### 2. Add OpenRouter API Key
Create `.dev.vars` (gitignored):
```
OPENROUTER_API_KEY=sk-or-v1-your-key-here
OPENROUTER_APP_NAME=T-Toons Designer
OPENROUTER_APP_URL=https://ttoons.pages.dev
```
Get your key at: https://openrouter.ai/keys

### 3. Build & Run
```bash
npm run build
pm2 start ecosystem.config.cjs
# or: npm run dev:sandbox
```

### 4. Test API
```bash
curl http://localhost:3000/api/health
# → {"status":"ok","apiKeyConfigured":true}
```

## Deployment (Cloudflare Pages)
- **Status**: ✅ Live at https://ttoons-designer.pages.dev
- **Platform**: Cloudflare Pages (edge, global CDN)
- **Secrets configured**: `OPENROUTER_API_KEY`, `OPENROUTER_APP_NAME`, `OPENROUTER_APP_URL`

### Redeploy
```bash
npm run build && npx wrangler pages deploy dist --project-name ttoons-designer
```

### Update a secret
```bash
echo "new-value" | npx wrangler pages secret put SECRET_NAME --project-name ttoons-designer
```

## Data Architecture

### Storage (current state — frontend-only)
- All data is in-memory (JavaScript arrays in app.js)
- No persistence between sessions
- Real image generation returns base64 data URLs (not persisted)

### Planned backend storage (Phase 3)
- **Cloudflare D1** — user series, episodes, panel metadata
- **Cloudflare KV** — user sessions/auth tokens
- **Cloudflare R2** — generated image storage (convert base64 → R2 URLs)

### Data Models
```typescript
Series { id, title, genre, cover, episodes, lastEdited }
Episode { id, number, title, status, panelCount, lastEdited }
Panel { id, image, prompt, bubbles[] }
Bubble { id, text, x, y, type: 'speech'|'thought'|'shout' }
Character { id, name, desc, color }
```

## Completed Features ✅
1. Image editing modals (variations, inpainting, upscale, adjustments, sketch, outpaint)
2. Image-to-Image / style reference / character reference upload
3. Scene Manager full UI
4. Model selector UI + generation overlay
5. "Enhance My Prompt" button + prompt history modal
6. Panel grid filmstrip, duplicate, import panel (real file picker + drag-drop)
7. Export — real canvas-based PNG download per-panel + webtoon strip at 1K/2K/4K quality
8. Quick Share — canvas composite at full platform resolution (1080×1920 IG/TikTok, 1280×720 Twitter, 1080×1080 square) + Web Share API
9. PWA manifest + service worker
10. CSS polish + new component styles
11. Real OpenRouter API integration (generate, enhance, cover, story, variations)
12. AI-generated placeholder images (14 manhwa-style images)
13. `.dev.vars` setup + graceful fallback when key not configured
14. Edit Character modal — fully wired with pre-fill and save
15. Delete Character — instant with toast feedback
16. Use Character in Editor — injects into next generation
17. Edit Profile — inline bottom sheet with name/email save
18. Rename Series — inline modal, persists to series data
19. Series Settings sheet — rename / export / share / delete all wired
20. Templates screen — 6 story templates with one-tap load to Story Mode
21. Shared Links screen — shows all shared episodes, copy link, revoke, open in reader
22. goBack() — handles all screens (templates, shared, settings, characters, series-detail, editor)

## Pending / Phase 3
- [ ] Backend D1 database schema + auth API (JWT)
- [ ] User accounts + CRUD for series/episodes/panels
- [ ] R2 storage — persist generated images as URLs
- [ ] Cloudflare Pages production deployment + CI/CD
- [ ] Real auth — login/register currently bypassed to dashboard (MVP design intent)

## Recommended Next Steps
1. **Add your OpenRouter API key** to `.dev.vars` and test real generation
2. **Test the full generation flow** — open editor, type a prompt, hit Generate
3. **Design the D1 schema** for user data persistence
4. **Deploy to Cloudflare Pages** once frontend is approved
5. **Set OpenRouter key as Wrangler secret** for production

## Notes for Developer
- The app currently uses `claude/add-claude-md-KiMIz` branch — merge to `main` when ready
- All generation falls back gracefully to local placeholder images if API key is missing
- `simulateGenerate()` is now truly async — calls `/api/generate` and updates panel with real base64 image URL
- Story generation calls LLM to break synopsis into panel prompts, then generates each panel sequentially
