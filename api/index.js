import { handle } from 'hono/vercel'
import { Hono } from 'hono'
import { cors } from 'hono/cors'

const app = new Hono().basePath('/api')

app.use('*', cors())

// Demo panel data for shared reader
const demoPanels = [
  { image: '/static/img/panels/1.jpg', bubbles: [{ text: 'Where am I?', x: 15, y: 10, type: 'speech' }] },
  { image: '/static/img/panels/2.jpg', bubbles: [{ text: "The stars... they're falling.", x: 50, y: 8, type: 'speech' }, { text: "This can't be real...", x: 10, y: 60, type: 'thought' }] },
  { image: '/static/img/panels/3.jpg', bubbles: [{ text: "You shouldn't have come here.", x: 8, y: 12, type: 'speech' }, { text: 'I had no choice!', x: 55, y: 15, type: 'shout' }] },
  { image: '/static/img/panels/4.jpg', bubbles: [] },
  { image: '/static/img/panels/5.jpg', bubbles: [{ text: 'Finally... power.', x: 20, y: 65, type: 'speech' }] },
  { image: '/static/img/panels/6.jpg', bubbles: [] },
]

app.get('/placeholder-data', (c) => {
  return c.json({ status: 'ok' })
})

app.get('/share-data/:token', (c) => {
  return c.json({
    series: { title: 'Shadow Realm', genre: 'Fantasy', cover: '/static/img/covers/1.jpg' },
    episode: { number: 1, title: 'The Awakening' },
    panels: demoPanels,
  })
})

// Vercel serverless function exports
const handler = handle(app)
export const GET = handler
export const POST = handler
export const PUT = handler
export const DELETE = handler
export const PATCH = handler
