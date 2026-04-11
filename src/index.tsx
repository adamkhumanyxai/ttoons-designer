import { Hono } from 'hono'
import { cors } from 'hono/cors'

type Bindings = {
  OPENROUTER_API_KEY: string
  OPENROUTER_APP_NAME?: string
  OPENROUTER_APP_URL?: string
}

const app = new Hono<{ Bindings: Bindings }>()

// Enable CORS for all API routes
app.use('/api/*', cors())

// ─────────────────────────────────────────────
// OpenRouter model ID mapping
// ─────────────────────────────────────────────
const MODEL_MAP: Record<string, string> = {
  'flux2-pro':   'black-forest-labs/flux.2-pro',
  'flux2-flex':  'black-forest-labs/flux.2-flex',
  'gemini-flash': 'google/gemini-3.1-flash-image-preview',
}

// Aspect ratio mapping (T-Toons UI value → OpenRouter image_config value)
const RATIO_MAP: Record<string, string> = {
  '9:16': '9:16',
  '1:1':  '1:1',
  '16:9': '16:9',
}

// ─────────────────────────────────────────────
// Build the full enhanced prompt from parts
// ─────────────────────────────────────────────
function buildPrompt(params: {
  userPrompt: string
  style: string
  characters?: string[]
  composition?: string
  mood?: string
  scene?: string
  panelType?: string
  negativePrompt?: string
}): string {
  const parts: string[] = [params.userPrompt]

  // Style prefix
  const styleMap: Record<string, string> = {
    'semi-realistic': 'Korean manhwa webtoon art style, naturally proportioned eyes (NOT large anime eyes), semi-realistic, clean cel-shaded linework, soft shading',
    'realistic':      'Korean manhwa webtoon art, photorealistic proportions, realistic skin texture, semi-realistic eyes, detailed illustration',
    'cartoon':        'Korean webtoon cartoon style, clean bold linework, expressive but proportional features, stylized but not chibi',
  }
  parts.push(styleMap[params.style] || styleMap['semi-realistic'])

  // Characters
  if (params.characters?.length) {
    parts.push(`Characters: ${params.characters.join('; ')}`)
  }

  // Composition
  const compMap: Record<string, string> = {
    'Close-up':    'extreme close-up shot, face filling frame, detailed expression',
    'Medium Shot': 'medium shot from waist up, balanced composition',
    'Wide Shot':   'wide establishing shot, full environment visible',
    'Action Shot': 'dynamic action pose, motion lines, dramatic perspective',
    'Over Shoulder': 'over-the-shoulder perspective, depth of field',
    "Bird's Eye":  "top-down bird's eye view, looking down at scene",
    'Low Angle':   'low angle looking up, dramatic and imposing',
    'Split Panel': 'split composition, two contrasting scenes',
    'Silhouette':  'silhouette against bright background, dramatic contrast',
  }
  if (params.composition && compMap[params.composition]) {
    parts.push(compMap[params.composition])
  }

  // Mood
  const moodMap: Record<string, string> = {
    'Dramatic':    'dramatic lighting, high contrast, intense shadows, cinematic atmosphere',
    'Tender':      'soft warm lighting, gentle tones, intimate atmosphere',
    'Intense':     'harsh lighting, speed lines, impact effects, high energy',
    'Comedic':     'bright even lighting, exaggerated expression, light-hearted feel',
    'Mysterious':  'foggy atmosphere, muted colors, obscured details, eerie mood',
    'Epic':        'grand scale, sweeping vista, dramatic sky, awe-inspiring',
    'Melancholy':  'muted desaturated colors, rain or overcast, isolated feeling',
    'Romantic':    'warm golden hour lighting, soft focus, cherry blossoms',
  }
  if (params.mood && moodMap[params.mood]) {
    parts.push(moodMap[params.mood])
  }

  // Scene
  if (params.scene) {
    parts.push(`${params.scene} environment, detailed background`)
  }

  // Panel type
  const typeMap: Record<string, string> = {
    'Dialog':     'conversational pose, speech bubble space reserved in upper area',
    'Action':     'dynamic movement, motion blur, impact effects',
    'Reveal':     'dramatic wide shot, sense of scale and wonder',
    'Emotional':  'close-up on face, detailed expression, emotional impact',
    'Transition': 'establishing shot, scene change indicator',
    'Flashback':  'desaturated sepia tones, soft vignette, memory aesthetic',
    'Cliffhanger':'dramatic angle, partial reveal, tension building',
  }
  if (params.panelType && typeMap[params.panelType]) {
    parts.push(typeMap[params.panelType])
  }

  // Always enforce high quality
  parts.push('high quality webtoon illustration, sharp linework, professional comic art, no text, no watermarks, no borders')

  return parts.join('. ')
}

// ─────────────────────────────────────────────
// POST /api/generate  — image generation
// ─────────────────────────────────────────────
app.post('/api/generate', async (c) => {
  const apiKey = c.env?.OPENROUTER_API_KEY
  if (!apiKey || apiKey === 'your_openrouter_api_key_here') {
    return c.json({ error: 'OpenRouter API key not configured. Add it to .dev.vars (local) or as a Wrangler secret (production).' }, 503)
  }

  let body: any
  try {
    body = await c.req.json()
  } catch {
    return c.json({ error: 'Invalid JSON body' }, 400)
  }

  const {
    prompt,
    model = 'flux2-pro',
    style = 'semi-realistic',
    aspectRatio = '9:16',
    characters = [],
    composition,
    mood,
    scene,
    panelType,
    negativePrompt,
    imageSize = '1K',
  } = body

  if (!prompt?.trim()) {
    return c.json({ error: 'prompt is required' }, 400)
  }

  const orModel = MODEL_MAP[model] || MODEL_MAP['flux2-pro']
  const orRatio = RATIO_MAP[aspectRatio] || '9:16'

  // Determine modalities - Gemini supports text+image, Flux is image-only
  const isGemini = orModel.startsWith('google/')
  const modalities = isGemini ? ['image', 'text'] : ['image']

  const enhancedPrompt = buildPrompt({
    userPrompt: prompt.trim(),
    style,
    characters,
    composition,
    mood,
    scene,
    panelType,
    negativePrompt,
  })

  // Build request to OpenRouter
  const orPayload: any = {
    model: orModel,
    messages: [
      {
        role: 'user',
        content: negativePrompt
          ? `${enhancedPrompt}\n\nNegative: ${negativePrompt}`
          : enhancedPrompt,
      },
    ],
    modalities,
    stream: false,
    image_config: {
      aspect_ratio: orRatio,
      image_size: imageSize,
    },
  }

  try {
    const orRes = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': c.env?.OPENROUTER_APP_URL || 'https://ttoons.pages.dev',
        'X-Title': c.env?.OPENROUTER_APP_NAME || 'T-Toons Designer',
      },
      body: JSON.stringify(orPayload),
    })

    if (!orRes.ok) {
      const errText = await orRes.text()
      console.error('OpenRouter error:', orRes.status, errText)
      return c.json({ error: `OpenRouter API error: ${orRes.status}`, detail: errText }, orRes.status as any)
    }

    const orData: any = await orRes.json()

    // Extract image from response
    const message = orData?.choices?.[0]?.message
    const imageData = message?.images?.[0]?.image_url?.url

    if (!imageData) {
      console.error('No image in response:', JSON.stringify(orData).substring(0, 500))
      return c.json({ error: 'No image returned from model', detail: orData }, 500)
    }

    return c.json({
      success: true,
      imageUrl: imageData,   // base64 data URL: "data:image/png;base64,..." (named imageUrl for frontend compat)
      enhancedPrompt,
      model: orModel,
      aspectRatio: orRatio,
    })
  } catch (err: any) {
    console.error('Generate fetch error:', err)
    return c.json({ error: 'Failed to reach OpenRouter API', detail: err?.message }, 500)
  }
})

// ─────────────────────────────────────────────
// POST /api/enhance  — LLM prompt enhancement
// ─────────────────────────────────────────────
app.post('/api/enhance', async (c) => {
  const apiKey = c.env?.OPENROUTER_API_KEY
  if (!apiKey || apiKey === 'your_openrouter_api_key_here') {
    return c.json({ error: 'OpenRouter API key not configured.' }, 503)
  }

  let body: any
  try {
    body = await c.req.json()
  } catch {
    return c.json({ error: 'Invalid JSON body' }, 400)
  }

  const { prompt, style = 'semi-realistic', genre = '' } = body
  if (!prompt?.trim()) {
    return c.json({ error: 'prompt is required' }, 400)
  }

  const systemPrompt = `You are an expert webtoon/manhwa panel art director. 
Your job is to enhance a user's rough panel description into a precise, detailed image generation prompt.

Rules:
- Keep the core scene idea intact
- Add specific visual details: lighting, camera angle, character positioning, atmosphere
- Enforce the style: Korean manhwa webtoon, naturally proportioned eyes (NOT large anime), semi-realistic illustration
- Keep response to 2-3 sentences max, NO bullet points, NO markdown
- Output ONLY the enhanced prompt, nothing else`

  const userMessage = `Enhance this webtoon panel prompt for a "${style}" style${genre ? ` ${genre} story` : ''}:
"${prompt.trim()}"`

  try {
    const orRes = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': c.env?.OPENROUTER_APP_URL || 'https://ttoons.pages.dev',
        'X-Title': c.env?.OPENROUTER_APP_NAME || 'T-Toons Designer',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.0-flash-001',   // Fast, cheap text model for enhancement
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userMessage },
        ],
        max_tokens: 200,
      }),
    })

    if (!orRes.ok) {
      const errText = await orRes.text()
      return c.json({ error: `OpenRouter API error: ${orRes.status}`, detail: errText }, orRes.status as any)
    }

    const orData: any = await orRes.json()
    const enhanced = orData?.choices?.[0]?.message?.content?.trim()

    if (!enhanced) {
      return c.json({ error: 'No enhanced prompt returned' }, 500)
    }

    return c.json({ success: true, enhanced })
  } catch (err: any) {
    return c.json({ error: 'Failed to reach OpenRouter API', detail: err?.message }, 500)
  }
})

// ─────────────────────────────────────────────
// GET /api/models  — list available models
// ─────────────────────────────────────────────
app.get('/api/models', (c) => {
  return c.json({
    models: [
      {
        id: 'flux2-pro',
        name: 'Flux.2 Pro',
        orId: 'black-forest-labs/flux.2-pro',
        badge: 'Quality',
        desc: 'Best quality, ideal for covers and hero panels',
        color: '#8B5CF6',
        aspectRatios: ['9:16', '1:1', '16:9'],
      },
      {
        id: 'flux2-flex',
        name: 'Flux.2 Flex',
        orId: 'black-forest-labs/flux.2-flex',
        badge: 'Balanced',
        desc: 'Faster generation, great for story panels',
        color: '#06B6D4',
        aspectRatios: ['9:16', '1:1', '16:9'],
      },
      {
        id: 'gemini-flash',
        name: 'Gemini 3.1 Flash',
        orId: 'google/gemini-3.1-flash-image-preview',
        badge: 'Extended',
        desc: 'Supports extended aspect ratios, multi-modal',
        color: '#F59E0B',
        aspectRatios: ['9:16', '1:1', '16:9', '2:3', '3:4', '21:9'],
      },
    ],
  })
})

// ─────────────────────────────────────────────
// GET /api/health
// ─────────────────────────────────────────────
app.get('/api/health', (c) => {
  const hasKey = !!(c.env?.OPENROUTER_API_KEY && c.env.OPENROUTER_API_KEY !== 'your_openrouter_api_key_here')
  return c.json({ status: 'ok', apiKeyConfigured: hasKey })
})

// ─────────────────────────────────────────────
// Demo panel data for shared reader
// ─────────────────────────────────────────────
const demoPanels = [
  { image: '/static/img/panels/1.jpg', bubbles: [{ text: 'Where am I?', x: 15, y: 10, type: 'speech' }] },
  { image: '/static/img/panels/2.jpg', bubbles: [{ text: "The stars... they're falling.", x: 50, y: 8, type: 'speech' }, { text: "This can't be real...", x: 10, y: 60, type: 'thought' }] },
  { image: '/static/img/panels/3.jpg', bubbles: [{ text: "You shouldn't have come here.", x: 8, y: 12, type: 'speech' }, { text: 'I had no choice!', x: 55, y: 15, type: 'shout' }] },
  { image: '/static/img/panels/4.jpg', bubbles: [] },
  { image: '/static/img/panels/5.jpg', bubbles: [{ text: 'Finally... power.', x: 20, y: 65, type: 'speech' }] },
  { image: '/static/img/panels/6.jpg', bubbles: [] },
]

// ─────────────────────────────────────────────
// Shareable Reader View
// ─────────────────────────────────────────────
app.get('/share/:token', (c) => {
  const token = c.req.param('token')

  const panelsHTML = demoPanels.map((panel, i) => `
    <div class="panel-reader" style="position:relative">
      <img src="${panel.image}" style="width:100%;display:block" alt="Panel ${i + 1}" loading="lazy">
      ${panel.bubbles.map(b => {
        const bubbleClass = b.type === 'thought' ? 'bubble-thought' : b.type === 'shout' ? 'bubble-shout' : 'bubble-speech'
        return `<div class="${bubbleClass}" style="position:absolute;left:${b.x}%;top:${b.y}%">${b.text}</div>`
      }).join('')}
    </div>
  `).join('')

  return c.html(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="theme-color" content="#0B0B0D">
  <title>Shadow Realm - Episode 1 | T-Toons</title>
  <meta property="og:title" content="Shadow Realm - Episode 1 | T-Toons">
  <meta property="og:description" content="Read this webtoon created with T-Toons AI Studio">
  <meta property="og:image" content="/static/img/covers/1.jpg">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.5.0/css/all.min.css" rel="stylesheet">
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'Inter', sans-serif; background: #0B0B0D; color: #F2F2F2; min-height: 100vh; }
    .reader-header { position: sticky; top: 0; z-index: 50; background: rgba(11,11,13,0.92); backdrop-filter: blur(20px); border-bottom: 1px solid rgba(255,255,255,0.06); padding: 14px 20px; display: flex; align-items: center; justify-content: space-between; }
    .reader-logo { font-size: 18px; font-weight: 700; background: linear-gradient(135deg, #8B5CF6, #06B6D4); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
    .series-hero { padding: 24px 20px; display: flex; align-items: center; gap: 16px; border-bottom: 1px solid rgba(255,255,255,0.04); }
    .series-hero img { width: 64px; height: 64px; border-radius: 14px; object-fit: cover; border: 1.5px solid rgba(139,92,246,0.2); }
    .panels-container { max-width: 600px; margin: 0 auto; padding: 0; }
    .panel-reader { position: relative; border-bottom: 2px solid #0B0B0D; opacity: 0; transform: translateY(20px); transition: opacity 0.5s ease, transform 0.5s ease; }
    .panel-reader.visible { opacity: 1; transform: translateY(0); }
    .panel-reader img { width: 100%; display: block; }
    .bubble-speech, .bubble-thought, .bubble-shout { position: absolute; padding: 8px 14px; font-size: 12px; font-weight: 500; line-height: 1.4; max-width: 150px; pointer-events: none; font-family: 'Inter', sans-serif; }
    .bubble-speech { background: white; border-radius: 18px; color: #1a1a2e; box-shadow: 0 2px 8px rgba(0,0,0,0.2); }
    .bubble-speech::after { content: ''; position: absolute; bottom: -8px; left: 20px; width: 0; height: 0; border-left: 8px solid transparent; border-right: 8px solid transparent; border-top: 10px solid white; }
    .bubble-thought { background: white; border-radius: 50%; color: #1a1a2e; padding: 10px 16px; box-shadow: 0 2px 8px rgba(0,0,0,0.2); }
    .bubble-shout { background: #FFE135; color: #1a1a2e; font-weight: 700; font-size: 13px; border-radius: 4px; transform: rotate(-1deg); box-shadow: 0 2px 8px rgba(0,0,0,0.2); }
    .reader-footer { padding: 40px 20px; text-align: center; border-top: 1px solid rgba(255,255,255,0.04); }
    .cta-btn { display: inline-flex; align-items: center; gap: 8px; padding: 14px 32px; border-radius: 14px; background: linear-gradient(135deg, #7C3AED, #4F46E5, #2563EB); color: white; font-weight: 600; font-size: 15px; text-decoration: none; box-shadow: 0 4px 20px rgba(139,92,246,0.3); }
    .read-progress { position: fixed; top: 0; left: 0; height: 3px; z-index: 60; background: linear-gradient(90deg, #8B5CF6, #06B6D4); transition: width 0.1s linear; }
    .episode-info { padding: 16px 20px; background: rgba(26,26,34,0.5); border-bottom: 1px solid rgba(255,255,255,0.04); }
    @media (min-width: 601px) { .panels-container { box-shadow: 0 0 60px rgba(0,0,0,0.5); } body { background: #050507; } }
  </style>
</head>
<body>
  <div class="read-progress" id="progressBar" style="width:0%"></div>
  <div class="reader-header">
    <span class="reader-logo">T-Toons</span>
    <span style="font-size:12px;color:#9A9A9A"><i class="fas fa-eye" style="margin-right:4px"></i>1,247 views</span>
  </div>
  <div class="panels-container">
    <div class="series-hero">
      <img src="/static/img/covers/1.jpg" alt="Shadow Realm">
      <div>
        <h1 style="font-size:20px;font-weight:700">Shadow Realm</h1>
        <p style="font-size:13px;color:#9A9A9A;margin-top:4px">Episode 1: The Awakening</p>
        <div style="display:flex;gap:8px;margin-top:8px">
          <span style="font-size:10px;padding:3px 10px;border-radius:20px;background:rgba(139,92,246,0.15);color:#8B5CF6;font-weight:500">Fantasy</span>
          <span style="font-size:10px;padding:3px 10px;border-radius:20px;background:rgba(255,255,255,0.05);color:#9A9A9A;font-weight:500">6 panels</span>
        </div>
      </div>
    </div>
    <div class="episode-info">
      <p style="font-size:13px;color:#6B6B7B;line-height:1.6">In the depths of a forgotten city, a warrior awakens to a power he never knew existed. As the stars begin to fall, ancient enemies emerge from the shadows...</p>
    </div>
    ${panelsHTML}
    <div class="reader-footer">
      <p style="font-size:13px;color:#6B6B7B;margin-bottom:6px">End of Episode 1</p>
      <p style="font-size:20px;font-weight:700;margin-bottom:20px">To be continued...</p>
      <a href="/" class="cta-btn"><i class="fas fa-magic"></i> Create with T-Toons</a>
      <div style="display:flex;align-items:center;justify-content:center;gap:8px;opacity:0.4;margin-top:32px">
        <span class="reader-logo" style="font-size:14px">T-Toons</span>
        <span style="font-size:11px;color:#6B6B7B">AI-Powered Webtoon Studio</span>
      </div>
    </div>
  </div>
  <script>
    window.addEventListener('scroll', () => {
      const p = document.documentElement.scrollHeight - window.innerHeight;
      document.getElementById('progressBar').style.width = (p > 0 ? window.scrollY / p * 100 : 0) + '%';
    });
    const obs = new IntersectionObserver(e => e.forEach(x => x.isIntersecting && x.target.classList.add('visible')), { threshold: 0.1 });
    document.querySelectorAll('.panel-reader').forEach(p => obs.observe(p));
  </script>
</body>
</html>`)
})

// ─────────────────────────────────────────────
// Main SPA — catches everything else (MUST BE LAST)
// ─────────────────────────────────────────────
app.get('*', (c) => {
  return c.html(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover">
  <meta name="theme-color" content="#0B0B0D">
  <meta name="apple-mobile-web-app-capable" content="yes">
  <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
  <meta name="apple-mobile-web-app-title" content="T-Toons">
  <meta name="description" content="AI-Powered Webtoon Studio — create Korean manhwa with AI panel generation">
  <link rel="manifest" href="/static/manifest.json">
  <link rel="apple-touch-icon" href="/static/img/icon-192.png">
  <title>T-Toons</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.5.0/css/all.min.css" rel="stylesheet">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
  <link href="/static/app.css" rel="stylesheet">
  <script>
    tailwind.config = {
      theme: {
        extend: {
          fontFamily: { 'sans': ['Inter', 'system-ui', 'sans-serif'] },
          colors: {
            bg: { primary: '#0B0B0D', secondary: '#111115', elevated: '#1A1A22', sheet: '#16161E' },
            accent: { purple: '#8B5CF6', cyan: '#06B6D4', blue: '#2563EB' },
            txt: { primary: '#F2F2F2', secondary: '#9A9A9A', tertiary: '#6B6B7B' }
          }
        }
      }
    }
  </script>
</head>
<body class="bg-bg-primary text-txt-primary font-sans overflow-hidden">
  <div id="app" class="h-[100dvh] w-full max-w-[430px] mx-auto relative overflow-hidden"></div>
  <script src="/static/app.js"></script>
  <script>
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('/static/sw.js').catch(() => {});
      });
    }
  </script>
</body>
</html>`)
})

export default app
