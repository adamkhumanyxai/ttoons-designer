import { Hono } from 'hono'

const app = new Hono()

// Demo panel data for shared reader
const demoPanels = [
  { image: '/static/img/panels/1.jpg', bubbles: [{ text: 'Where am I?', x: 15, y: 10, type: 'speech' }] },
  { image: '/static/img/panels/2.jpg', bubbles: [{ text: 'The stars... they\'re falling.', x: 50, y: 8, type: 'speech' }, { text: 'This can\'t be real...', x: 10, y: 60, type: 'thought' }] },
  { image: '/static/img/panels/3.jpg', bubbles: [{ text: 'You shouldn\'t have come here.', x: 8, y: 12, type: 'speech' }, { text: 'I had no choice!', x: 55, y: 15, type: 'shout' }] },
  { image: '/static/img/panels/4.jpg', bubbles: [] },
  { image: '/static/img/panels/5.jpg', bubbles: [{ text: 'Finally... power.', x: 20, y: 65, type: 'speech' }] },
  { image: '/static/img/panels/6.jpg', bubbles: [] },
]

// Shareable Reader View - public, no auth needed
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
    body {
      font-family: 'Inter', sans-serif;
      background: #0B0B0D;
      color: #F2F2F2;
      min-height: 100vh;
    }
    
    /* Header */
    .reader-header {
      position: sticky; top: 0; z-index: 50;
      background: rgba(11, 11, 13, 0.92);
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
      border-bottom: 1px solid rgba(255,255,255,0.06);
      padding: 14px 20px;
      display: flex; align-items: center; justify-content: space-between;
    }
    .reader-logo {
      font-size: 18px; font-weight: 700;
      background: linear-gradient(135deg, #8B5CF6, #06B6D4);
      -webkit-background-clip: text; -webkit-text-fill-color: transparent;
      background-clip: text;
    }
    
    /* Series Header */
    .series-hero {
      padding: 24px 20px;
      display: flex; align-items: center; gap: 16px;
      border-bottom: 1px solid rgba(255,255,255,0.04);
    }
    .series-hero img {
      width: 64px; height: 64px; border-radius: 14px; object-fit: cover;
      border: 1.5px solid rgba(139, 92, 246, 0.2);
    }
    
    /* Panels Container */
    .panels-container {
      max-width: 600px;
      margin: 0 auto;
      padding: 0;
    }
    .panel-reader {
      position: relative;
      border-bottom: 2px solid #0B0B0D;
    }
    .panel-reader img { width: 100%; display: block; }
    
    /* Speech Bubbles */
    .bubble-speech, .bubble-thought, .bubble-shout {
      position: absolute; padding: 8px 14px;
      font-size: 12px; font-weight: 500;
      line-height: 1.4; max-width: 150px;
      pointer-events: none; font-family: 'Inter', sans-serif;
    }
    .bubble-speech {
      background: white; border-radius: 18px;
      color: #1a1a2e;
      box-shadow: 0 2px 8px rgba(0,0,0,0.2);
    }
    .bubble-speech::after {
      content: ''; position: absolute; bottom: -8px; left: 20px;
      width: 0; height: 0;
      border-left: 8px solid transparent;
      border-right: 8px solid transparent;
      border-top: 10px solid white;
    }
    .bubble-thought {
      background: white; border-radius: 50%;
      color: #1a1a2e; padding: 10px 16px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.2);
    }
    .bubble-thought::after {
      content: ''; position: absolute; bottom: -12px; left: 24px;
      width: 8px; height: 8px; border-radius: 50%;
      background: white;
    }
    .bubble-shout {
      background: #FFE135; color: #1a1a2e;
      font-weight: 700; font-size: 13px;
      border-radius: 4px; transform: rotate(-1deg);
      box-shadow: 0 2px 8px rgba(0,0,0,0.2);
    }
    .bubble-shout::after {
      content: ''; position: absolute; bottom: -8px; left: 20px;
      width: 0; height: 0;
      border-left: 8px solid transparent;
      border-right: 8px solid transparent;
      border-top: 10px solid #FFE135;
    }
    
    /* Footer CTA */
    .reader-footer {
      padding: 40px 20px;
      text-align: center;
      border-top: 1px solid rgba(255,255,255,0.04);
    }
    .cta-btn {
      display: inline-flex; align-items: center; gap: 8px;
      padding: 14px 32px; border-radius: 14px;
      background: linear-gradient(135deg, #7C3AED, #4F46E5, #2563EB);
      color: white; font-weight: 600; font-size: 15px;
      text-decoration: none;
      box-shadow: 0 4px 20px rgba(139, 92, 246, 0.3);
      transition: all 0.2s ease;
    }
    .cta-btn:hover { filter: brightness(1.1); transform: translateY(-1px); }
    
    /* Progress bar */
    .read-progress {
      position: fixed; top: 0; left: 0; height: 3px; z-index: 60;
      background: linear-gradient(90deg, #8B5CF6, #06B6D4);
      transition: width 0.1s linear;
      box-shadow: 0 0 10px rgba(139, 92, 246, 0.5);
    }
    
    /* Episode info */
    .episode-info {
      padding: 16px 20px;
      background: rgba(26, 26, 34, 0.5);
      border-bottom: 1px solid rgba(255,255,255,0.04);
    }
    
    /* Scroll animation */
    .panel-reader {
      opacity: 0; transform: translateY(20px);
      transition: opacity 0.5s ease, transform 0.5s ease;
    }
    .panel-reader.visible { opacity: 1; transform: translateY(0); }
    
    @media (min-width: 601px) {
      .panels-container { box-shadow: 0 0 60px rgba(0,0,0,0.5); border-radius: 0; }
      body { background: #050507; }
    }
  </style>
</head>
<body>
  <!-- Progress Bar -->
  <div class="read-progress" id="progressBar" style="width:0%"></div>
  
  <!-- Header -->
  <div class="reader-header">
    <span class="reader-logo">T-Toons</span>
    <div style="display:flex;gap:8px;align-items:center">
      <span style="font-size:12px;color:#9A9A9A"><i class="fas fa-eye" style="margin-right:4px"></i>1,247 views</span>
    </div>
  </div>
  
  <div class="panels-container">
    <!-- Series Info -->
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
    
    <!-- Episode Info -->
    <div class="episode-info">
      <p style="font-size:13px;color:#6B6B7B;line-height:1.6">
        In the depths of a forgotten city, a warrior awakens to a power he never knew existed. 
        As the stars begin to fall, ancient enemies emerge from the shadows...
      </p>
    </div>
    
    <!-- Panels -->
    ${panelsHTML}
    
    <!-- End of Episode -->
    <div class="reader-footer">
      <p style="font-size:13px;color:#6B6B7B;margin-bottom:6px">End of Episode 1</p>
      <p style="font-size:20px;font-weight:700;margin-bottom:20px">To be continued...</p>
      <div style="margin-bottom:32px">
        <a href="/" class="cta-btn">
          <i class="fas fa-magic"></i> Create with T-Toons
        </a>
      </div>
      <div style="display:flex;align-items:center;justify-content:center;gap:8px;opacity:0.4">
        <span class="reader-logo" style="font-size:14px">T-Toons</span>
        <span style="font-size:11px;color:#6B6B7B">AI-Powered Webtoon Studio</span>
      </div>
    </div>
  </div>
  
  <script>
    // Reading progress bar
    window.addEventListener('scroll', () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight * 100) : 0;
      document.getElementById('progressBar').style.width = progress + '%';
    });
    
    // Intersection observer for panel reveal animation
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1 });
    
    document.querySelectorAll('.panel-reader').forEach(panel => observer.observe(panel));
  </script>
</body>
</html>`)
})

// API endpoint for placeholder data
app.get('/api/placeholder-data', (c) => {
  return c.json({ status: 'ok' })
})

// Main app - single page application (must be LAST - catches all routes)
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
