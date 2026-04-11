// Build script for Vercel deployment
// Copies static assets to dist/ for static serving
// The api/index.js serverless function handles all dynamic routes

import { cpSync, mkdirSync, rmSync, existsSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = join(__dirname, '..')

const distDir = join(root, 'dist')

// Clean dist
if (existsSync(distDir)) {
  rmSync(distDir, { recursive: true })
}
mkdirSync(distDir, { recursive: true })

// Copy public/ to dist/ (these become static files on Vercel)
const publicDir = join(root, 'public')
if (existsSync(publicDir)) {
  cpSync(publicDir, distDir, { recursive: true })
  console.log('✓ Copied public/ → dist/')
}

console.log('✓ Vercel build complete')
console.log('  Static files: dist/')
console.log('  Serverless:   api/index.js → handles all routes via rewrites')
