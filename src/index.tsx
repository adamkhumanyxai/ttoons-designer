import { Hono } from 'hono'

const app = new Hono()

// Placeholder image URLs using picsum for webtoon-style covers
const PLACEHOLDER_IMAGES = {
  covers: [
    'https://picsum.photos/seed/toon1/400/400',
    'https://picsum.photos/seed/toon2/400/400',
    'https://picsum.photos/seed/toon3/400/400',
    'https://picsum.photos/seed/toon4/400/400',
    'https://picsum.photos/seed/toon5/400/400',
    'https://picsum.photos/seed/toon6/400/400',
    'https://picsum.photos/seed/toon7/400/400',
    'https://picsum.photos/seed/toon8/400/400',
    'https://picsum.photos/seed/toon9/400/400',
  ],
  panels: [
    'https://picsum.photos/seed/panel1/800/600',
    'https://picsum.photos/seed/panel2/800/600',
    'https://picsum.photos/seed/panel3/800/500',
    'https://picsum.photos/seed/panel4/800/700',
    'https://picsum.photos/seed/panel5/800/550',
    'https://picsum.photos/seed/panel6/800/650',
    'https://picsum.photos/seed/panel7/800/500',
    'https://picsum.photos/seed/panel8/800/600',
  ]
}

// API endpoint for placeholder data
app.get('/api/placeholder-data', (c) => {
  return c.json(PLACEHOLDER_IMAGES)
})

// Main app - single page application
app.get('*', (c) => {
  return c.html(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover">
  <meta name="theme-color" content="#0B0B0D">
  <meta name="apple-mobile-web-app-capable" content="yes">
  <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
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
</body>
</html>`)
})

export default app
