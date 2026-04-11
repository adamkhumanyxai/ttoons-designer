import { Hono } from 'hono'
import { cors } from 'hono/cors'

// ─────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────
type Bindings = {
  OPENROUTER_API_KEY: string
  OPENROUTER_APP_NAME?: string
  OPENROUTER_APP_URL?: string
  DB: D1Database
  SESSIONS: KVNamespace
}

type Variables = {
  userId: number
  userEmail: string
}

const app = new Hono<{ Bindings: Bindings; Variables: Variables }>()

// ─────────────────────────────────────────────
// CORS
// ─────────────────────────────────────────────
app.use('/api/*', cors({
  origin: '*',
  allowMethods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowHeaders: ['Content-Type', 'Authorization'],
}))

// ─────────────────────────────────────────────
// Crypto helpers (Web Crypto API — works in CF Workers)
// ─────────────────────────────────────────────
async function hashPassword(password: string): Promise<string> {
  const encoder = new TextEncoder()
  const data = encoder.encode(password + 'ttoons-salt-2026')
  const hashBuffer = await crypto.subtle.digest('SHA-256', data)
  const hashArray = Array.from(new Uint8Array(hashBuffer))
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('')
}

function generateToken(): string {
  const arr = new Uint8Array(32)
  crypto.getRandomValues(arr)
  return Array.from(arr).map(b => b.toString(16).padStart(2, '0')).join('')
}

function generateShareToken(): string {
  const arr = new Uint8Array(6)
  crypto.getRandomValues(arr)
  return Array.from(arr).map(b => b.toString(36).padStart(2, '0')).join('').substring(0, 8)
}

// ─────────────────────────────────────────────
// Auth middleware — validates session token from Authorization header
// ─────────────────────────────────────────────
const authMiddleware = async (c: any, next: any) => {
  const authHeader = c.req.header('Authorization')
  if (!authHeader?.startsWith('Bearer ')) {
    return c.json({ error: 'Unauthorized — missing token' }, 401)
  }
  const token = authHeader.slice(7)
  try {
    const sessionJson = await c.env.SESSIONS.get(`session:${token}`)
    if (!sessionJson) {
      return c.json({ error: 'Unauthorized — invalid or expired session' }, 401)
    }
    const session = JSON.parse(sessionJson)
    c.set('userId', session.userId)
    c.set('userEmail', session.email)
    await next()
  } catch {
    return c.json({ error: 'Unauthorized — session error' }, 401)
  }
}

// ─────────────────────────────────────────────
// POST /api/auth/register
// ─────────────────────────────────────────────
app.post('/api/auth/register', async (c) => {
  let body: any
  try { body = await c.req.json() } catch { return c.json({ error: 'Invalid JSON' }, 400) }

  const { name, email, password } = body
  if (!name?.trim()) return c.json({ error: 'Name is required' }, 400)
  if (!email?.includes('@')) return c.json({ error: 'Valid email is required' }, 400)
  if (!password || password.length < 6) return c.json({ error: 'Password must be 6+ characters' }, 400)

  // Check email already exists
  const existing = await c.env.DB.prepare('SELECT id FROM users WHERE email = ?').bind(email.trim().toLowerCase()).first()
  if (existing) return c.json({ error: 'Email already registered' }, 409)

  const passwordHash = await hashPassword(password)
  const result = await c.env.DB.prepare(
    'INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?) RETURNING id, name, email, credits_used, credits_total, created_at'
  ).bind(name.trim(), email.trim().toLowerCase(), passwordHash).first() as any

  if (!result) return c.json({ error: 'Failed to create account' }, 500)

  // Create session
  const token = generateToken()
  await c.env.SESSIONS.put(`session:${token}`, JSON.stringify({ userId: result.id, email: result.email }), { expirationTtl: 60 * 60 * 24 * 30 }) // 30 days

  return c.json({ success: true, token, user: { id: result.id, name: result.name, email: result.email, creditsUsed: result.credits_used, creditsTotal: result.credits_total } })
})

// ─────────────────────────────────────────────
// POST /api/auth/login
// ─────────────────────────────────────────────
app.post('/api/auth/login', async (c) => {
  let body: any
  try { body = await c.req.json() } catch { return c.json({ error: 'Invalid JSON' }, 400) }

  const { email, password } = body
  if (!email || !password) return c.json({ error: 'Email and password required' }, 400)

  const user = await c.env.DB.prepare(
    'SELECT id, name, email, password_hash, credits_used, credits_total FROM users WHERE email = ?'
  ).bind(email.trim().toLowerCase()).first() as any

  if (!user) return c.json({ error: 'Invalid email or password' }, 401)

  const passwordHash = await hashPassword(password)
  if (passwordHash !== user.password_hash) return c.json({ error: 'Invalid email or password' }, 401)

  const token = generateToken()
  await c.env.SESSIONS.put(`session:${token}`, JSON.stringify({ userId: user.id, email: user.email }), { expirationTtl: 60 * 60 * 24 * 30 })

  return c.json({ success: true, token, user: { id: user.id, name: user.name, email: user.email, creditsUsed: user.credits_used, creditsTotal: user.credits_total } })
})

// ─────────────────────────────────────────────
// POST /api/auth/logout
// ─────────────────────────────────────────────
app.post('/api/auth/logout', async (c) => {
  const authHeader = c.req.header('Authorization')
  if (authHeader?.startsWith('Bearer ')) {
    const token = authHeader.slice(7)
    await c.env.SESSIONS.delete(`session:${token}`)
  }
  return c.json({ success: true })
})

// ─────────────────────────────────────────────
// GET /api/auth/me  — get current user
// ─────────────────────────────────────────────
app.get('/api/auth/me', authMiddleware, async (c) => {
  const userId = c.get('userId')
  const user = await c.env.DB.prepare(
    'SELECT id, name, email, credits_used, credits_total, created_at FROM users WHERE id = ?'
  ).bind(userId).first() as any
  if (!user) return c.json({ error: 'User not found' }, 404)
  return c.json({ user: { id: user.id, name: user.name, email: user.email, creditsUsed: user.credits_used, creditsTotal: user.credits_total, createdAt: user.created_at } })
})

// ─────────────────────────────────────────────
// PUT /api/auth/profile  — update name/email
// ─────────────────────────────────────────────
app.put('/api/auth/profile', authMiddleware, async (c) => {
  const userId = c.get('userId')
  let body: any
  try { body = await c.req.json() } catch { return c.json({ error: 'Invalid JSON' }, 400) }
  const { name, email } = body
  if (!name?.trim()) return c.json({ error: 'Name is required' }, 400)
  if (!email?.includes('@')) return c.json({ error: 'Valid email is required' }, 400)

  await c.env.DB.prepare(
    'UPDATE users SET name = ?, email = ?, updated_at = datetime(\'now\') WHERE id = ?'
  ).bind(name.trim(), email.trim().toLowerCase(), userId).run()

  return c.json({ success: true })
})

// ─────────────────────────────────────────────
// ═══ SERIES CRUD ═══
// ─────────────────────────────────────────────

// GET /api/series  — list user's series
app.get('/api/series', authMiddleware, async (c) => {
  const userId = c.get('userId')
  const { results } = await c.env.DB.prepare(`
    SELECT s.*, 
      (SELECT COUNT(*) FROM episodes e WHERE e.series_id = s.id) as episode_count
    FROM series s WHERE s.user_id = ? ORDER BY s.updated_at DESC
  `).bind(userId).all()
  return c.json({ series: results })
})

// POST /api/series  — create series
app.post('/api/series', authMiddleware, async (c) => {
  const userId = c.get('userId')
  let body: any
  try { body = await c.req.json() } catch { return c.json({ error: 'Invalid JSON' }, 400) }
  const { title, genre = 'Fantasy', coverUrl = '/static/img/covers/1.jpg', description = '' } = body
  if (!title?.trim()) return c.json({ error: 'Title is required' }, 400)

  const result = await c.env.DB.prepare(
    'INSERT INTO series (user_id, title, genre, cover_url, description) VALUES (?, ?, ?, ?, ?) RETURNING *'
  ).bind(userId, title.trim(), genre, coverUrl, description).first() as any

  return c.json({ series: result }, 201)
})

// PUT /api/series/:id  — update series
app.put('/api/series/:id', authMiddleware, async (c) => {
  const userId = c.get('userId')
  const seriesId = c.req.param('id')
  let body: any
  try { body = await c.req.json() } catch { return c.json({ error: 'Invalid JSON' }, 400) }
  const { title, genre, coverUrl, description } = body

  const existing = await c.env.DB.prepare('SELECT id FROM series WHERE id = ? AND user_id = ?').bind(seriesId, userId).first()
  if (!existing) return c.json({ error: 'Series not found' }, 404)

  await c.env.DB.prepare(
    'UPDATE series SET title = COALESCE(?, title), genre = COALESCE(?, genre), cover_url = COALESCE(?, cover_url), description = COALESCE(?, description), updated_at = datetime(\'now\') WHERE id = ? AND user_id = ?'
  ).bind(title || null, genre || null, coverUrl || null, description || null, seriesId, userId).run()

  const updated = await c.env.DB.prepare('SELECT * FROM series WHERE id = ?').bind(seriesId).first()
  return c.json({ series: updated })
})

// DELETE /api/series/:id
app.delete('/api/series/:id', authMiddleware, async (c) => {
  const userId = c.get('userId')
  const seriesId = c.req.param('id')
  const existing = await c.env.DB.prepare('SELECT id FROM series WHERE id = ? AND user_id = ?').bind(seriesId, userId).first()
  if (!existing) return c.json({ error: 'Series not found' }, 404)
  await c.env.DB.prepare('DELETE FROM series WHERE id = ? AND user_id = ?').bind(seriesId, userId).run()
  return c.json({ success: true })
})

// ─────────────────────────────────────────────
// ═══ EPISODES CRUD ═══
// ─────────────────────────────────────────────

// GET /api/series/:seriesId/episodes
app.get('/api/series/:seriesId/episodes', authMiddleware, async (c) => {
  const userId = c.get('userId')
  const seriesId = c.req.param('seriesId')
  const { results } = await c.env.DB.prepare(`
    SELECT e.*,
      (SELECT COUNT(*) FROM panels p WHERE p.episode_id = e.id) as panel_count
    FROM episodes e WHERE e.series_id = ? AND e.user_id = ? ORDER BY e.number ASC
  `).bind(seriesId, userId).all()
  return c.json({ episodes: results })
})

// POST /api/series/:seriesId/episodes
app.post('/api/series/:seriesId/episodes', authMiddleware, async (c) => {
  const userId = c.get('userId')
  const seriesId = c.req.param('seriesId')
  let body: any
  try { body = await c.req.json() } catch { return c.json({ error: 'Invalid JSON' }, 400) }
  const { title = 'New Episode', synopsis = '' } = body

  // Get next episode number
  const lastEp = await c.env.DB.prepare(
    'SELECT MAX(number) as max_num FROM episodes WHERE series_id = ?'
  ).bind(seriesId).first() as any
  const nextNum = (lastEp?.max_num || 0) + 1

  const result = await c.env.DB.prepare(
    'INSERT INTO episodes (series_id, user_id, number, title, synopsis) VALUES (?, ?, ?, ?, ?) RETURNING *'
  ).bind(seriesId, userId, nextNum, title.trim(), synopsis).first() as any

  // Update series updated_at
  await c.env.DB.prepare('UPDATE series SET updated_at = datetime(\'now\') WHERE id = ?').bind(seriesId).run()

  return c.json({ episode: result }, 201)
})

// PUT /api/episodes/:id
app.put('/api/episodes/:id', authMiddleware, async (c) => {
  const userId = c.get('userId')
  const episodeId = c.req.param('id')
  let body: any
  try { body = await c.req.json() } catch { return c.json({ error: 'Invalid JSON' }, 400) }
  const { title, status, synopsis } = body

  const existing = await c.env.DB.prepare('SELECT id, series_id FROM episodes WHERE id = ? AND user_id = ?').bind(episodeId, userId).first() as any
  if (!existing) return c.json({ error: 'Episode not found' }, 404)

  await c.env.DB.prepare(
    'UPDATE episodes SET title = COALESCE(?, title), status = COALESCE(?, status), synopsis = COALESCE(?, synopsis), updated_at = datetime(\'now\') WHERE id = ? AND user_id = ?'
  ).bind(title || null, status || null, synopsis || null, episodeId, userId).run()

  await c.env.DB.prepare('UPDATE series SET updated_at = datetime(\'now\') WHERE id = ?').bind(existing.series_id).run()

  const updated = await c.env.DB.prepare('SELECT * FROM episodes WHERE id = ?').bind(episodeId).first()
  return c.json({ episode: updated })
})

// DELETE /api/episodes/:id
app.delete('/api/episodes/:id', authMiddleware, async (c) => {
  const userId = c.get('userId')
  const episodeId = c.req.param('id')
  const existing = await c.env.DB.prepare('SELECT id FROM episodes WHERE id = ? AND user_id = ?').bind(episodeId, userId).first()
  if (!existing) return c.json({ error: 'Episode not found' }, 404)
  await c.env.DB.prepare('DELETE FROM episodes WHERE id = ? AND user_id = ?').bind(episodeId, userId).run()
  return c.json({ success: true })
})

// ─────────────────────────────────────────────
// ═══ PANELS CRUD ═══
// ─────────────────────────────────────────────

// GET /api/episodes/:episodeId/panels  — list panels with bubbles
app.get('/api/episodes/:episodeId/panels', authMiddleware, async (c) => {
  const userId = c.get('userId')
  const episodeId = c.req.param('episodeId')

  const { results: panels } = await c.env.DB.prepare(
    'SELECT * FROM panels WHERE episode_id = ? AND user_id = ? ORDER BY position ASC'
  ).bind(episodeId, userId).all() as any

  // Fetch bubbles for all panels
  const panelsWithBubbles = await Promise.all(panels.map(async (panel: any) => {
    const { results: bubbles } = await c.env.DB.prepare(
      'SELECT * FROM bubbles WHERE panel_id = ? ORDER BY id ASC'
    ).bind(panel.id).all()
    return { ...panel, bubbles }
  }))

  return c.json({ panels: panelsWithBubbles })
})

// POST /api/episodes/:episodeId/panels
app.post('/api/episodes/:episodeId/panels', authMiddleware, async (c) => {
  const userId = c.get('userId')
  const episodeId = c.req.param('episodeId')
  let body: any
  try { body = await c.req.json() } catch { return c.json({ error: 'Invalid JSON' }, 400) }
  const { imageUrl = '/static/img/panels/1.jpg', prompt = '', enhancedPrompt = '', model = '', style = 'semi-realistic', aspectRatio = '9:16' } = body

  // Get next position
  const lastPanel = await c.env.DB.prepare(
    'SELECT MAX(position) as max_pos FROM panels WHERE episode_id = ?'
  ).bind(episodeId).first() as any
  const nextPos = (lastPanel?.max_pos || 0) + 1

  // Check 28 panel limit
  const countRow = await c.env.DB.prepare('SELECT COUNT(*) as cnt FROM panels WHERE episode_id = ?').bind(episodeId).first() as any
  if (countRow?.cnt >= 28) return c.json({ error: 'Maximum 28 panels per episode' }, 400)

  const result = await c.env.DB.prepare(
    'INSERT INTO panels (episode_id, user_id, position, image_url, prompt, enhanced_prompt, model, style, aspect_ratio) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?) RETURNING *'
  ).bind(episodeId, userId, nextPos, imageUrl, prompt, enhancedPrompt, model, style, aspectRatio).first() as any

  // Update episode updated_at
  await c.env.DB.prepare('UPDATE episodes SET updated_at = datetime(\'now\') WHERE id = ?').bind(episodeId).run()

  return c.json({ panel: { ...result, bubbles: [] } }, 201)
})

// PUT /api/panels/:id  — update panel image/prompt
app.put('/api/panels/:id', authMiddleware, async (c) => {
  const userId = c.get('userId')
  const panelId = c.req.param('id')
  let body: any
  try { body = await c.req.json() } catch { return c.json({ error: 'Invalid JSON' }, 400) }
  const { imageUrl, prompt, enhancedPrompt, position } = body

  const existing = await c.env.DB.prepare('SELECT id FROM panels WHERE id = ? AND user_id = ?').bind(panelId, userId).first()
  if (!existing) return c.json({ error: 'Panel not found' }, 404)

  await c.env.DB.prepare(
    'UPDATE panels SET image_url = COALESCE(?, image_url), prompt = COALESCE(?, prompt), enhanced_prompt = COALESCE(?, enhanced_prompt), position = COALESCE(?, position), updated_at = datetime(\'now\') WHERE id = ? AND user_id = ?'
  ).bind(imageUrl || null, prompt || null, enhancedPrompt || null, position || null, panelId, userId).run()

  const updated = await c.env.DB.prepare('SELECT * FROM panels WHERE id = ?').bind(panelId).first()
  return c.json({ panel: updated })
})

// DELETE /api/panels/:id
app.delete('/api/panels/:id', authMiddleware, async (c) => {
  const userId = c.get('userId')
  const panelId = c.req.param('id')
  const existing = await c.env.DB.prepare('SELECT id FROM panels WHERE id = ? AND user_id = ?').bind(panelId, userId).first()
  if (!existing) return c.json({ error: 'Panel not found' }, 404)
  await c.env.DB.prepare('DELETE FROM panels WHERE id = ? AND user_id = ?').bind(panelId, userId).run()
  return c.json({ success: true })
})

// ─────────────────────────────────────────────
// ═══ BUBBLES CRUD ═══
// ─────────────────────────────────────────────

// POST /api/panels/:panelId/bubbles
app.post('/api/panels/:panelId/bubbles', authMiddleware, async (c) => {
  const userId = c.get('userId')
  const panelId = c.req.param('panelId')
  let body: any
  try { body = await c.req.json() } catch { return c.json({ error: 'Invalid JSON' }, 400) }
  const { text, type = 'speech', x = 10, y = 10 } = body
  if (!text?.trim()) return c.json({ error: 'Bubble text is required' }, 400)

  const panelExists = await c.env.DB.prepare('SELECT id FROM panels WHERE id = ? AND user_id = ?').bind(panelId, userId).first()
  if (!panelExists) return c.json({ error: 'Panel not found' }, 404)

  const result = await c.env.DB.prepare(
    'INSERT INTO bubbles (panel_id, text, type, x, y) VALUES (?, ?, ?, ?, ?) RETURNING *'
  ).bind(panelId, text.trim(), type, x, y).first()

  return c.json({ bubble: result }, 201)
})

// PUT /api/bubbles/:id  — move or edit bubble
app.put('/api/bubbles/:id', authMiddleware, async (c) => {
  const panelId = c.req.param('id')
  let body: any
  try { body = await c.req.json() } catch { return c.json({ error: 'Invalid JSON' }, 400) }
  const { text, type, x, y } = body
  await c.env.DB.prepare(
    'UPDATE bubbles SET text = COALESCE(?, text), type = COALESCE(?, type), x = COALESCE(?, x), y = COALESCE(?, y) WHERE id = ?'
  ).bind(text || null, type || null, x ?? null, y ?? null, panelId).run()
  const updated = await c.env.DB.prepare('SELECT * FROM bubbles WHERE id = ?').bind(panelId).first()
  return c.json({ bubble: updated })
})

// DELETE /api/bubbles/:id
app.delete('/api/bubbles/:id', authMiddleware, async (c) => {
  const bubbleId = c.req.param('id')
  await c.env.DB.prepare('DELETE FROM bubbles WHERE id = ?').bind(bubbleId).run()
  return c.json({ success: true })
})

// ─────────────────────────────────────────────
// ═══ CHARACTERS CRUD ═══
// ─────────────────────────────────────────────

// GET /api/characters
app.get('/api/characters', authMiddleware, async (c) => {
  const userId = c.get('userId')
  const { results } = await c.env.DB.prepare(
    'SELECT * FROM characters WHERE user_id = ? ORDER BY name ASC'
  ).bind(userId).all()
  return c.json({ characters: results })
})

// POST /api/characters
app.post('/api/characters', authMiddleware, async (c) => {
  const userId = c.get('userId')
  let body: any
  try { body = await c.req.json() } catch { return c.json({ error: 'Invalid JSON' }, 400) }
  const { name, description, color = '#8B5CF6' } = body
  if (!name?.trim()) return c.json({ error: 'Name is required' }, 400)
  if (!description?.trim()) return c.json({ error: 'Description is required' }, 400)

  const result = await c.env.DB.prepare(
    'INSERT INTO characters (user_id, name, description, color) VALUES (?, ?, ?, ?) RETURNING *'
  ).bind(userId, name.trim(), description.trim(), color).first()

  return c.json({ character: result }, 201)
})

// PUT /api/characters/:id
app.put('/api/characters/:id', authMiddleware, async (c) => {
  const userId = c.get('userId')
  const charId = c.req.param('id')
  let body: any
  try { body = await c.req.json() } catch { return c.json({ error: 'Invalid JSON' }, 400) }
  const { name, description, color } = body

  const existing = await c.env.DB.prepare('SELECT id FROM characters WHERE id = ? AND user_id = ?').bind(charId, userId).first()
  if (!existing) return c.json({ error: 'Character not found' }, 404)

  await c.env.DB.prepare(
    'UPDATE characters SET name = COALESCE(?, name), description = COALESCE(?, description), color = COALESCE(?, color), updated_at = datetime(\'now\') WHERE id = ? AND user_id = ?'
  ).bind(name || null, description || null, color || null, charId, userId).run()

  const updated = await c.env.DB.prepare('SELECT * FROM characters WHERE id = ?').bind(charId).first()
  return c.json({ character: updated })
})

// DELETE /api/characters/:id
app.delete('/api/characters/:id', authMiddleware, async (c) => {
  const userId = c.get('userId')
  const charId = c.req.param('id')
  const existing = await c.env.DB.prepare('SELECT id FROM characters WHERE id = ? AND user_id = ?').bind(charId, userId).first()
  if (!existing) return c.json({ error: 'Character not found' }, 404)
  await c.env.DB.prepare('DELETE FROM characters WHERE id = ? AND user_id = ?').bind(charId, userId).run()
  return c.json({ success: true })
})

// ─────────────────────────────────────────────
// ═══ SHARE LINKS ═══
// ─────────────────────────────────────────────

// POST /api/episodes/:episodeId/share  — create or get share link
app.post('/api/episodes/:episodeId/share', authMiddleware, async (c) => {
  const userId = c.get('userId')
  const episodeId = c.req.param('episodeId')

  const episode = await c.env.DB.prepare('SELECT id FROM episodes WHERE id = ? AND user_id = ?').bind(episodeId, userId).first()
  if (!episode) return c.json({ error: 'Episode not found' }, 404)

  // Check if active share link already exists
  const existing = await c.env.DB.prepare(
    'SELECT token, view_count FROM share_links WHERE episode_id = ? AND user_id = ? AND is_active = 1'
  ).bind(episodeId, userId).first() as any
  if (existing) return c.json({ token: existing.token, viewCount: existing.view_count, isNew: false })

  const token = generateShareToken()
  await c.env.DB.prepare(
    'INSERT INTO share_links (user_id, episode_id, token) VALUES (?, ?, ?)'
  ).bind(userId, episodeId, token).run()

  return c.json({ token, viewCount: 0, isNew: true }, 201)
})

// GET /api/share-links  — list user's share links
app.get('/api/share-links', authMiddleware, async (c) => {
  const userId = c.get('userId')
  const { results } = await c.env.DB.prepare(`
    SELECT sl.*, e.title as episode_title, e.number as episode_number, s.title as series_title
    FROM share_links sl
    JOIN episodes e ON sl.episode_id = e.id
    JOIN series s ON e.series_id = s.id
    WHERE sl.user_id = ? AND sl.is_active = 1
    ORDER BY sl.created_at DESC
  `).bind(userId).all()
  return c.json({ shareLinks: results })
})

// DELETE /api/share-links/:token  — revoke a share link
app.delete('/api/share-links/:token', authMiddleware, async (c) => {
  const userId = c.get('userId')
  const token = c.req.param('token')
  await c.env.DB.prepare(
    'UPDATE share_links SET is_active = 0 WHERE token = ? AND user_id = ?'
  ).bind(token, userId).run()
  return c.json({ success: true })
})

// ─────────────────────────────────────────────
// OpenRouter model ID mapping
// ─────────────────────────────────────────────
const MODEL_MAP: Record<string, string> = {
  'flux2-pro':    'black-forest-labs/flux.2-pro',
  'flux2-flex':   'black-forest-labs/flux.2-flex',
  'gemini-flash': 'google/gemini-3.1-flash-image-preview',
}

const RATIO_MAP: Record<string, string> = {
  '9:16': '9:16',
  '1:1':  '1:1',
  '16:9': '16:9',
}

// ─────────────────────────────────────────────
// Build the full enhanced prompt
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

  const styleMap: Record<string, string> = {
    'semi-realistic': 'Korean manhwa webtoon art style, naturally proportioned eyes (NOT large anime eyes), semi-realistic, clean cel-shaded linework, soft shading',
    'realistic':      'Korean manhwa webtoon art, photorealistic proportions, realistic skin texture, semi-realistic eyes, detailed illustration',
    'cartoon':        'Korean webtoon cartoon style, clean bold linework, expressive but proportional features, stylized but not chibi',
  }
  parts.push(styleMap[params.style] || styleMap['semi-realistic'])

  if (params.characters?.length) {
    parts.push(`Characters: ${params.characters.join('; ')}`)
  }

  const compMap: Record<string, string> = {
    'Close-up':      'extreme close-up shot, face filling frame, detailed expression',
    'Medium Shot':   'medium shot from waist up, balanced composition',
    'Wide Shot':     'wide establishing shot, full environment visible',
    'Action Shot':   'dynamic action pose, motion lines, dramatic perspective',
    'Over Shoulder': 'over-the-shoulder perspective, depth of field',
    "Bird's Eye":    "top-down bird's eye view, looking down at scene",
    'Low Angle':     'low angle looking up, dramatic and imposing',
    'Split Panel':   'split composition, two contrasting scenes',
    'Silhouette':    'silhouette against bright background, dramatic contrast',
  }
  if (params.composition && compMap[params.composition]) parts.push(compMap[params.composition])

  const moodMap: Record<string, string> = {
    'Dramatic':   'dramatic lighting, high contrast, intense shadows, cinematic atmosphere',
    'Tender':     'soft warm lighting, gentle tones, intimate atmosphere',
    'Intense':    'harsh lighting, speed lines, impact effects, high energy',
    'Comedic':    'bright even lighting, exaggerated expression, light-hearted feel',
    'Mysterious': 'foggy atmosphere, muted colors, obscured details, eerie mood',
    'Epic':       'grand scale, sweeping vista, dramatic sky, awe-inspiring',
    'Melancholy': 'muted desaturated colors, rain or overcast, isolated feeling',
    'Romantic':   'warm golden hour lighting, soft focus, cherry blossoms',
  }
  if (params.mood && moodMap[params.mood]) parts.push(moodMap[params.mood])

  if (params.scene) parts.push(`${params.scene} environment, detailed background`)

  const typeMap: Record<string, string> = {
    'Dialog':      'conversational pose, speech bubble space reserved in upper area',
    'Action':      'dynamic movement, motion blur, impact effects',
    'Reveal':      'dramatic wide shot, sense of scale and wonder',
    'Emotional':   'close-up on face, detailed expression, emotional impact',
    'Transition':  'establishing shot, scene change indicator',
    'Flashback':   'desaturated sepia tones, soft vignette, memory aesthetic',
    'Cliffhanger': 'dramatic angle, partial reveal, tension building',
  }
  if (params.panelType && typeMap[params.panelType]) parts.push(typeMap[params.panelType])

  parts.push('high quality webtoon illustration, sharp linework, professional comic art, no text, no watermarks, no borders')

  return parts.join('. ')
}

// ─────────────────────────────────────────────
// POST /api/generate  — image generation
// ─────────────────────────────────────────────
app.post('/api/generate', async (c) => {
  const apiKey = c.env?.OPENROUTER_API_KEY
  if (!apiKey || apiKey === 'your_openrouter_api_key_here') {
    return c.json({ error: 'OpenRouter API key not configured.' }, 503)
  }

  let body: any
  try { body = await c.req.json() } catch { return c.json({ error: 'Invalid JSON body' }, 400) }

  const { prompt, model = 'flux2-pro', style = 'semi-realistic', aspectRatio = '9:16', characters = [], composition, mood, scene, panelType, negativePrompt, imageSize = '1K' } = body
  if (!prompt?.trim()) return c.json({ error: 'prompt is required' }, 400)

  const orModel   = MODEL_MAP[model]   || MODEL_MAP['flux2-pro']
  const orRatio   = RATIO_MAP[aspectRatio] || '9:16'
  const isGemini  = orModel.startsWith('google/')
  const modalities = isGemini ? ['image', 'text'] : ['image']

  const enhancedPrompt = buildPrompt({ userPrompt: prompt.trim(), style, characters, composition, mood, scene, panelType })

  const orPayload: any = {
    model: orModel,
    messages: [{
      role: 'user',
      content: negativePrompt ? `${enhancedPrompt}\n\nNegative: ${negativePrompt}` : enhancedPrompt,
    }],
    modalities,
    stream: false,
    image_config: { aspect_ratio: orRatio, image_size: imageSize },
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
    const message = orData?.choices?.[0]?.message
    const imageData = message?.images?.[0]?.image_url?.url

    if (!imageData) {
      console.error('No image in response:', JSON.stringify(orData).substring(0, 500))
      return c.json({ error: 'No image returned from model', detail: orData }, 500)
    }

    // If DB is available and user is authenticated, bump credit usage
    const authHeader = c.req.header('Authorization')
    if (authHeader?.startsWith('Bearer ') && c.env.SESSIONS && c.env.DB) {
      try {
        const token = authHeader.slice(7)
        const sessionJson = await c.env.SESSIONS.get(`session:${token}`)
        if (sessionJson) {
          const session = JSON.parse(sessionJson)
          await c.env.DB.prepare('UPDATE users SET credits_used = credits_used + 1, updated_at = datetime(\'now\') WHERE id = ?').bind(session.userId).run()
        }
      } catch { /* non-fatal */ }
    }

    return c.json({ success: true, imageUrl: imageData, enhancedPrompt, model: orModel, aspectRatio: orRatio })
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
  try { body = await c.req.json() } catch { return c.json({ error: 'Invalid JSON body' }, 400) }
  const { prompt, style = 'semi-realistic', genre = '' } = body
  if (!prompt?.trim()) return c.json({ error: 'prompt is required' }, 400)

  const systemPrompt = `You are an expert webtoon/manhwa panel art director.
Your job is to enhance a user's rough panel description into a precise, detailed image generation prompt.
Rules:
- Keep the core scene idea intact
- Add specific visual details: lighting, camera angle, character positioning, atmosphere
- Enforce the style: Korean manhwa webtoon, naturally proportioned eyes (NOT large anime), semi-realistic illustration
- Keep response to 2-3 sentences max, NO bullet points, NO markdown
- Output ONLY the enhanced prompt, nothing else`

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
        model: 'google/gemini-2.0-flash-001',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: `Enhance this webtoon panel prompt for a "${style}" style${genre ? ` ${genre} story` : ''}:\n"${prompt.trim()}"` },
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
    if (!enhanced) return c.json({ error: 'No enhanced prompt returned' }, 500)
    return c.json({ success: true, enhanced })
  } catch (err: any) {
    return c.json({ error: 'Failed to reach OpenRouter API', detail: err?.message }, 500)
  }
})

// ─────────────────────────────────────────────
// GET /api/models
// ─────────────────────────────────────────────
app.get('/api/models', (c) => {
  return c.json({
    models: [
      { id: 'flux2-pro', name: 'Flux.2 Pro', orId: 'black-forest-labs/flux.2-pro', badge: 'Quality', desc: 'Best quality, ideal for covers and hero panels', color: '#8B5CF6', aspectRatios: ['9:16','1:1','16:9'] },
      { id: 'flux2-flex', name: 'Flux.2 Flex', orId: 'black-forest-labs/flux.2-flex', badge: 'Balanced', desc: 'Faster generation, great for story panels', color: '#06B6D4', aspectRatios: ['9:16','1:1','16:9'] },
      { id: 'gemini-flash', name: 'Gemini 3.1 Flash', orId: 'google/gemini-3.1-flash-image-preview', badge: 'Extended', desc: 'Supports extended aspect ratios, multi-modal', color: '#F59E0B', aspectRatios: ['9:16','1:1','16:9','2:3','3:4','21:9'] },
    ],
  })
})

// ─────────────────────────────────────────────
// GET /api/health
// ─────────────────────────────────────────────
app.get('/api/health', (c) => {
  const hasKey = !!(c.env?.OPENROUTER_API_KEY && c.env.OPENROUTER_API_KEY !== 'your_openrouter_api_key_here')
  const hasDB  = !!c.env?.DB
  const hasKV  = !!c.env?.SESSIONS
  return c.json({ status: 'ok', apiKeyConfigured: hasKey, dbConnected: hasDB, kvConnected: hasKV })
})

// ─────────────────────────────────────────────
// Public Share Reader  GET /share/:token
// ─────────────────────────────────────────────
app.get('/share/:token', async (c) => {
  const token = c.req.param('token')

  // Try to load from DB if available
  let seriesTitle = 'T-Toons Episode'
  let episodeTitle = 'Episode'
  let episodeNumber = 1
  let genre = 'Fantasy'
  let coverUrl = '/static/img/covers/1.jpg'
  let panels: any[] = []

  if (c.env?.DB) {
    try {
      const link = await c.env.DB.prepare(
        'SELECT sl.episode_id, sl.view_count, e.title as ep_title, e.number as ep_num, s.title as s_title, s.genre, s.cover_url FROM share_links sl JOIN episodes e ON sl.episode_id = e.id JOIN series s ON e.series_id = s.id WHERE sl.token = ? AND sl.is_active = 1'
      ).bind(token).first() as any

      if (!link) {
        return c.html('<html><body style="background:#0B0B0D;color:white;font-family:sans-serif;padding:40px;text-align:center"><h2>Link not found or has been revoked</h2><a href="/" style="color:#8B5CF6">← Go to T-Toons</a></body></html>', 404)
      }

      seriesTitle   = link.s_title
      episodeTitle  = link.ep_title
      episodeNumber = link.ep_num
      genre         = link.genre
      coverUrl      = link.cover_url

      // Increment view count (fire and forget)
      c.env.DB.prepare('UPDATE share_links SET view_count = view_count + 1 WHERE token = ?').bind(token).run()

      // Load panels + bubbles
      const { results: dbPanels } = await c.env.DB.prepare(
        'SELECT * FROM panels WHERE episode_id = ? ORDER BY position ASC'
      ).bind(link.episode_id).all() as any

      panels = await Promise.all(dbPanels.map(async (p: any) => {
        const { results: bubbles } = await c.env.DB.prepare('SELECT * FROM bubbles WHERE panel_id = ?').bind(p.id).all()
        return { image: p.image_url, bubbles }
      }))
    } catch (e) {
      console.error('Share reader DB error:', e)
    }
  }

  // Fallback to demo panels if none loaded
  if (!panels.length) {
    panels = [
      { image: '/static/img/panels/1.jpg', bubbles: [{ text: 'Where am I?', x: 15, y: 10, type: 'speech' }] },
      { image: '/static/img/panels/2.jpg', bubbles: [{ text: "The stars... they're falling.", x: 50, y: 8, type: 'speech' }] },
      { image: '/static/img/panels/3.jpg', bubbles: [{ text: "You shouldn't have come here.", x: 8, y: 12, type: 'speech' }] },
      { image: '/static/img/panels/4.jpg', bubbles: [] },
      { image: '/static/img/panels/5.jpg', bubbles: [{ text: 'Finally... power.', x: 20, y: 65, type: 'speech' }] },
      { image: '/static/img/panels/6.jpg', bubbles: [] },
    ]
  }

  const panelsHTML = panels.map((panel: any, i: number) => `
    <div class="panel-reader" style="position:relative">
      <img src="${panel.image}" style="width:100%;display:block" alt="Panel ${i + 1}" loading="lazy">
      ${(panel.bubbles || []).map((b: any) => {
        const cls = b.type === 'thought' ? 'bubble-thought' : b.type === 'shout' ? 'bubble-shout' : 'bubble-speech'
        return `<div class="${cls}" style="position:absolute;left:${b.x}%;top:${b.y}%">${b.text}</div>`
      }).join('')}
    </div>
  `).join('')

  return c.html(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="theme-color" content="#0B0B0D">
  <title>${seriesTitle} - Episode ${episodeNumber} | T-Toons</title>
  <meta property="og:title" content="${seriesTitle} - Episode ${episodeNumber} | T-Toons">
  <meta property="og:description" content="Read this webtoon created with T-Toons AI Studio">
  <meta property="og:image" content="${coverUrl}">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.5.0/css/all.min.css" rel="stylesheet">
  <style>
    * { box-sizing:border-box;margin:0;padding:0 }
    body { font-family:'Inter',sans-serif;background:#0B0B0D;color:#F2F2F2;min-height:100vh }
    .reader-header { position:sticky;top:0;z-index:50;background:rgba(11,11,13,0.92);backdrop-filter:blur(20px);border-bottom:1px solid rgba(255,255,255,0.06);padding:14px 20px;display:flex;align-items:center;justify-content:space-between }
    .reader-logo { font-size:18px;font-weight:700;background:linear-gradient(135deg,#8B5CF6,#06B6D4);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text }
    .panels-container { max-width:600px;margin:0 auto }
    .series-hero { padding:24px 20px;display:flex;align-items:center;gap:16px;border-bottom:1px solid rgba(255,255,255,0.04) }
    .series-hero img { width:64px;height:64px;border-radius:14px;object-fit:cover;border:1.5px solid rgba(139,92,246,0.2) }
    .panel-reader { position:relative;border-bottom:2px solid #0B0B0D;opacity:0;transform:translateY(20px);transition:opacity 0.5s ease,transform 0.5s ease }
    .panel-reader.visible { opacity:1;transform:translateY(0) }
    .bubble-speech,.bubble-thought,.bubble-shout { position:absolute;padding:8px 14px;font-size:12px;font-weight:500;line-height:1.4;max-width:150px;pointer-events:none }
    .bubble-speech { background:white;border-radius:18px;color:#1a1a2e;box-shadow:0 2px 8px rgba(0,0,0,0.2) }
    .bubble-speech::after { content:'';position:absolute;bottom:-8px;left:20px;width:0;height:0;border-left:8px solid transparent;border-right:8px solid transparent;border-top:10px solid white }
    .bubble-thought { background:white;border-radius:50%;color:#1a1a2e;padding:10px 16px }
    .bubble-shout { background:#FFE135;color:#1a1a2e;font-weight:700;font-size:13px;border-radius:4px;transform:rotate(-1deg) }
    .reader-footer { padding:40px 20px;text-align:center;border-top:1px solid rgba(255,255,255,0.04) }
    .cta-btn { display:inline-flex;align-items:center;gap:8px;padding:14px 32px;border-radius:14px;background:linear-gradient(135deg,#7C3AED,#4F46E5,#2563EB);color:white;font-weight:600;font-size:15px;text-decoration:none }
    .read-progress { position:fixed;top:0;left:0;height:3px;z-index:60;background:linear-gradient(90deg,#8B5CF6,#06B6D4);transition:width 0.1s linear }
    @media (min-width:601px) { .panels-container { box-shadow:0 0 60px rgba(0,0,0,0.5) } body { background:#050507 } }
  </style>
</head>
<body>
  <div class="read-progress" id="progressBar" style="width:0%"></div>
  <div class="reader-header">
    <span class="reader-logo">T-Toons</span>
    <a href="/" style="font-size:12px;color:#9A9A9A;text-decoration:none"><i class="fas fa-magic" style="margin-right:4px"></i>Create yours</a>
  </div>
  <div class="panels-container">
    <div class="series-hero">
      <img src="${coverUrl}" alt="${seriesTitle}">
      <div>
        <h1 style="font-size:20px;font-weight:700">${seriesTitle}</h1>
        <p style="font-size:13px;color:#9A9A9A;margin-top:4px">Episode ${episodeNumber}: ${episodeTitle}</p>
        <div style="display:flex;gap:8px;margin-top:8px">
          <span style="font-size:10px;padding:3px 10px;border-radius:20px;background:rgba(139,92,246,0.15);color:#8B5CF6;font-weight:500">${genre}</span>
          <span style="font-size:10px;padding:3px 10px;border-radius:20px;background:rgba(255,255,255,0.05);color:#9A9A9A;font-weight:500">${panels.length} panels</span>
        </div>
      </div>
    </div>
    ${panelsHTML}
    <div class="reader-footer">
      <p style="font-size:13px;color:#6B6B7B;margin-bottom:6px">End of Episode ${episodeNumber}</p>
      <p style="font-size:20px;font-weight:700;margin-bottom:20px">To be continued...</p>
      <a href="/" class="cta-btn"><i class="fas fa-magic"></i> Create with T-Toons</a>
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
// SPA catch-all (MUST BE LAST)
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
  <script src="/static/api.js"></script>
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
