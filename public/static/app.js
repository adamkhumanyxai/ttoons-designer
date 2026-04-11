/* ===================================================
   T-Toons - Full UI Prototype
   All screens, navigation, and interactions
   =================================================== */

// ===== STATE =====
const state = {
  currentScreen: 'login',
  previousScreen: null,
  menuOpen: false,
  bottomSheetOpen: false,
  currentSeries: null,
  currentEpisode: null,
  editorMode: 'canvas', // canvas | flow
  selectedPanel: 1,
  promptExpanded: false,
  selectedChips: { composition: null, mood: null, scene: null, panelType: null },
  selectedCharacters: [],
  activeTool: 'select',
  generating: false,
  bubbleMode: false,
  // Panel Editor
  panelEditorOpen: false,
  editingPanelId: null,
  placingBubble: false,
  editingBubbleId: null,
  dragBubble: null,
  // New Toon Creation Flow
  createModal: false,
  createStep: 1,
  newToon: { title: '', genre: null, coverPrompt: '', coverGenerating: false, coverReady: false, coverUrl: null },
  // Story Mode
  storyModeOpen: false,
  storyModeStep: 'input', // input | analyzing | results | generating
  storySynopsis: '',
  storyPanels: [],
  storyGeneratingIdx: -1,
  // Panel Remix
  remixOpen: false,
  remixPanelId: null,
  remixVariations: [],
  remixLocks: { character: false, scene: false, mood: false },
  remixDifference: 50,
  remixGenerating: false,
  // Quick Share
  quickShareOpen: false,
  quickSharePlatform: 'instagram',
  quickSharePanels: [0, 1, 2],
  quickShareGenerating: false,
  quickShareReady: false,
  // NEW: Generation Settings
  selectedModel: 'flux2-pro',
  selectedStyle: 'semi-realistic',
  selectedAspectRatio: '9:16',
  sfxMode: false,
  sfxText: '',
  negativePrompt: 'large anime eyes, chibi, manga, cartoon, 3D render, photorealistic, blurry, deformed, watermark, ugly',
  // NEW: Advanced Generation
  imageToImageOpen: false,
  imageToImageFile: null,
  imageToImageMode: 'i2i', // i2i | style-ref | char-ref
  imageToImageUploads: [],
  // NEW: Inpainting
  inpaintOpen: false,
  inpaintPanelId: null,
  inpaintPrompt: '',
  // NEW: Variations
  variationsOpen: false,
  variationsPanelId: null,
  variationsMode: 'subtle', // subtle | strong
  variationsData: [],
  variationsGenerating: false,
  // NEW: Image Adjustments
  adjustmentsOpen: false,
  adjustmentsPanelId: null,
  adjustBrightness: 100,
  adjustContrast: 100,
  adjustSaturation: 100,
  // NEW: Quick Sketch
  sketchOpen: false,
  sketchAIStrength: 70,
  sketchDrawing: false,
  // NEW: Scene Manager
  sceneManagerOpen: false,
  scenes: [],
  sceneForm: { name: '', description: '', generating: false, imageReady: false },
  // NEW: Character Creation Modal
  characterModalOpen: false,
  characterForm: { name: '', description: '', color: '#8B5CF6', uploadsCount: 0 },
  // NEW: Upscaling
  upscaleOpen: false,
  upscalePanelId: null,
  upscaleLevel: '2x',
  upscaleGenerating: false,
  // NEW: Prompt History
  promptHistoryOpen: false,
  promptHistoryPanelId: null,
  // NEW: Register view
  authView: 'login', // login | register
  // NEW: Credits
  creditsUsed: 12,
  creditsTotal: 100,
  // NEW: Outpaint
  outpaintOpen: false,
  outpaintPanelId: null,
  outpaintDirection: null,
  outpaintGenerating: false,
  // NEW: Panel grid / filmstrip view
  gridViewOpen: false,
  // NEW: Undo/redo stacks
  undoStack: [],
  redoStack: [],
  // NEW: Model Selector
  modelSelectorOpen: false,
  variationsCount: 4,
  // NEW: Export
  exportOpen: false,
  exportFormat: 'png',
  exportQuality: '2k',
  exportWatermark: false,
  exportGenerating: false,
  // NEW: Import Panel
  importPanelOpen: false,
  importPanelPreview: null,
};

// ===== PLACEHOLDER DATA =====
const seriesData = [
  { id: 1, title: 'Shadow Realm', subtitle: 'Ep (0.2)', lastEdited: '2h ago', cover: '/static/img/covers/1.jpg', genre: 'Fantasy', episodes: 4 },
  { id: 2, title: 'Starlight', subtitle: 'Ep (0.4)', lastEdited: '5h ago', cover: '/static/img/covers/2.jpg', genre: 'Romance', episodes: 7 },
  { id: 3, title: 'Dark Prince', subtitle: 'Ep (0.7)', lastEdited: '1d ago', cover: '/static/img/covers/3.jpg', genre: 'Action', episodes: 12 },
  { id: 4, title: 'Neon Blade', subtitle: 'Ep (06)', lastEdited: '2d ago', cover: '/static/img/covers/4.jpg', genre: 'Sci-Fi', episodes: 6 },
  { id: 5, title: 'Moonlit Path', subtitle: 'Ep (03)', lastEdited: '3d ago', cover: '/static/img/covers/5.jpg', genre: 'Drama', episodes: 3 },
  { id: 6, title: 'Golden Dawn', subtitle: 'Ep (04)', lastEdited: '1w ago', cover: '/static/img/covers/6.jpg', genre: 'Fantasy', episodes: 4 },
  { id: 7, title: 'Iron Will', subtitle: 'Ep (02)', lastEdited: '1w ago', cover: '/static/img/covers/7.jpg', genre: 'Action', episodes: 2 },
  { id: 8, title: 'Crystal Heart', subtitle: 'Ep (05)', lastEdited: '2w ago', cover: '/static/img/covers/8.jpg', genre: 'Romance', episodes: 5 },
  { id: 9, title: 'Void Walker', subtitle: 'Ep (01)', lastEdited: '2w ago', cover: '/static/img/covers/9.jpg', genre: 'Fantasy', episodes: 1 },
];

const episodeData = [
  { id: 1, number: 1, title: 'The Awakening', status: 'published', panels: 8, lastEdited: '2h ago' },
  { id: 2, number: 2, title: 'First Light', status: 'editing', panels: 6, lastEdited: '5h ago' },
  { id: 3, number: 3, title: 'Into Darkness', status: 'draft', panels: 4, lastEdited: '1d ago' },
  { id: 4, number: 4, title: 'The Betrayal', status: 'draft', panels: 0, lastEdited: '3d ago' },
];

const panelData = [
  { id: 1, image: '/static/img/panels/1.jpg', prompt: 'A dark city alleyway at night, lone figure under streetlight', bubbles: [{ text: 'Where am I?', x: 15, y: 10, type: 'speech' }] },
  { id: 2, image: '/static/img/panels/2.jpg', prompt: 'Character looking up at a crimson sky with falling stars', bubbles: [{ text: 'The stars... they\'re falling.', x: 50, y: 8, type: 'speech' }, { text: 'This can\'t be real...', x: 10, y: 60, type: 'thought' }] },
  { id: 3, image: '/static/img/panels/3.jpg', prompt: 'Two warriors facing each other in a ruined temple', bubbles: [{ text: 'You shouldn\'t have come here.', x: 8, y: 12, type: 'speech' }, { text: 'I had no choice!', x: 55, y: 15, type: 'shout' }] },
  { id: 4, image: '/static/img/panels/4.jpg', prompt: 'Mysterious cloaked figure emerging from dark portal', bubbles: [] },
  { id: 5, image: '/static/img/panels/5.jpg', prompt: 'Dramatic closeup of character with glowing blue eye', bubbles: [{ text: 'Finally... power.', x: 20, y: 65, type: 'speech' }] },
  { id: 6, image: '/static/img/panels/6.jpg', prompt: 'Wide shot of a floating castle above clouds at sunset', bubbles: [] },
];

const characters = [
  { id: 1, name: 'Kai', desc: 'Silver hair, sharp jawline, deep blue eyes, leather jacket', color: '#06B6D4' },
  { id: 2, name: 'Luna', desc: 'Long black hair, amber eyes, flowing white dress', color: '#8B5CF6' },
  { id: 3, name: 'Rex', desc: 'Muscular, scarred face, military outfit, bald', color: '#EF4444' },
];

const promptChips = {
  composition: ['Close-up', 'Medium Shot', 'Wide Shot', 'Action Shot', 'Over Shoulder', 'Bird\'s Eye', 'Low Angle', 'Split Panel', 'Silhouette'],
  mood: ['Dramatic', 'Tender', 'Intense', 'Comedic', 'Mysterious', 'Epic', 'Melancholy', 'Romantic'],
  scene: ['Indoor', 'Outdoor', 'City', 'Forest', 'Ocean', 'Mountain', 'Ruins', 'Space', 'Underground'],
  panelType: ['Dialog', 'Action', 'Reveal', 'Emotional', 'Transition', 'Flashback', 'Cliffhanger'],
};

const aiModels = [
  { id: 'flux2-pro', name: 'Flux.2 Pro', badge: 'Quality', desc: 'Best quality, slower', color: '#8B5CF6' },
  { id: 'flux2-flex', name: 'Flux.2 Flex', badge: 'Fast', desc: 'Faster & cost-efficient', color: '#06B6D4' },
  { id: 'gemini-flash', name: 'Gemini Flash', badge: 'Extended', desc: 'Extended aspect ratios', color: '#F59E0B' },
];

const stylePresets = [
  { id: 'semi-realistic', name: 'Semi-Realistic', icon: 'fa-star-half-stroke', desc: 'Balanced manhwa look' },
  { id: 'realistic', name: 'Realistic', icon: 'fa-person', desc: 'Cinematic & detailed' },
  { id: 'cartoon', name: 'Cartoon', icon: 'fa-paintbrush', desc: 'Expressive & stylized' },
];

const aspectRatios = [
  { id: '9:16', label: '9:16', icon: 'fa-mobile-screen', desc: 'Portrait (Webtoon)' },
  { id: '1:1', label: '1:1', icon: 'fa-square', desc: 'Square' },
  { id: '16:9', label: '16:9', icon: 'fa-display', desc: 'Wide' },
];

const storyTemplates = [
  { id: 'action', name: 'Action Arc', icon: 'fa-bolt', color: '#EF4444', desc: 'Hero faces a powerful enemy', synopsis: 'A lone warrior discovers their dormant power after their city is attacked. Trained by a mysterious mentor, they must master their abilities in time to stop the approaching army of shadows before everything they love is destroyed.' },
  { id: 'romance', name: 'Romance', icon: 'fa-heart', color: '#EC4899', desc: 'Two unlikely people meet', synopsis: 'Two strangers from opposite worlds collide at the worst possible moment — right before her contract marriage. Despite every reason to stay apart, every encounter pulls them closer, until one revelation changes everything between them.' },
  { id: 'mystery', name: 'Mystery', icon: 'fa-magnifying-glass', color: '#8B5CF6', desc: 'Dark secrets unravel', synopsis: 'A detective receives an anonymous tip about a string of disappearances all connected to an elite academy. Going undercover as a student, they begin uncovering a conspiracy far older and darker than anyone imagined.' },
  { id: 'drama', name: 'Drama', icon: 'fa-masks-theater', color: '#06B6D4', desc: 'Personal struggle & growth', synopsis: 'After losing her scholarship, a gifted musician takes a part-time job at a recording studio where she meets a reclusive producer with a buried past. Through music, they learn to trust again and face the ghosts they\'ve both been running from.' },
];

const scenesData = [
  { id: 1, name: 'City Night', description: 'Neon-lit urban streets, rain-slicked pavement, towering buildings', image: '/static/img/panels/1.jpg' },
  { id: 2, name: 'Ancient Ruins', description: 'Crumbling stone temple, overgrown with vines, mystical atmosphere', image: '/static/img/panels/3.jpg' },
  { id: 3, name: 'Rooftop Dusk', description: 'Urban rooftop at golden hour, city skyline, warm dramatic sky', image: '/static/img/panels/5.jpg' },
];

const promptHistory = [
  { panelId: 1, prompt: 'A dark city alleyway at night, lone figure under streetlight', enhanced: 'Dark city alleyway at night, lone figure under sodium streetlight. Korean manhwa style, naturally proportioned eyes, semi-realistic linework, soft cel-shading.', timestamp: '2h ago' },
  { panelId: 2, prompt: 'Character looking up at crimson sky', enhanced: 'Medium shot character looking up at crimson sky with falling stars. Wide establishing shot, full environment visible. Dramatic lighting, high contrast, intense shadows, cinematic. Korean manhwa style.', timestamp: '2h ago' },
  { panelId: 3, prompt: 'Two warriors facing each other', enhanced: 'Two warriors facing each other in ruined temple. Dynamic action pose, motion lines, dramatic perspective. Intense: harsh lighting, speed lines, impact effects. Korean manhwa style.', timestamp: '3h ago' },
];

// ===== NAVIGATION =====
function navigate(screen, data = {}) {
  const prev = document.querySelector('.screen.active');
  if (prev) { prev.classList.remove('active'); prev.classList.add('exit-left'); }
  
  state.previousScreen = state.currentScreen;
  state.currentScreen = screen;
  
  if (data.series) state.currentSeries = data.series;
  if (data.episode) state.currentEpisode = data.episode;
  
  renderApp();
  
  requestAnimationFrame(() => {
    const next = document.querySelector(`[data-screen="${screen}"]`);
    if (next) {
      next.classList.remove('exit-left');
      next.classList.add('active');
    }
  });
}

function goBack() {
  if (state.currentScreen === 'editor') navigate('series-detail');
  else if (state.currentScreen === 'series-detail') navigate('dashboard');
  else if (state.currentScreen === 'characters') navigate('dashboard');
  else if (state.currentScreen === 'settings') navigate('dashboard');
  else if (state.currentScreen === 'templates') navigate('dashboard');
  else if (state.currentScreen === 'shared') navigate('dashboard');
  else navigate('dashboard');
}

// ===== TOAST =====
function showToast(message, icon = 'fa-check-circle') {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();
  
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<i class="fas ${icon}" style="margin-right:8px;color:var(--accent-purple)"></i>${message}`;
  document.body.appendChild(toast);
  
  requestAnimationFrame(() => toast.classList.add('show'));
  setTimeout(() => { toast.classList.remove('show'); setTimeout(() => toast.remove(), 400); }, 2500);
}

// ===== RENDER: LOGIN =====
function renderLogin() {
  return `
    <div class="screen active" data-screen="login">
      <div class="flex-1 flex flex-col items-center justify-center px-8">
        <!-- Logo -->
        <div class="mb-2">
          <div class="w-20 h-20 rounded-2xl bg-gradient-to-br from-purple-600 to-cyan-500 flex items-center justify-center mb-6 mx-auto shadow-lg shadow-purple-500/20">
            <span class="text-4xl font-extrabold text-white" style="font-family:Inter">T</span>
          </div>
          <h1 class="text-3xl font-bold gradient-text text-center mb-1">T-Toons</h1>
          <p class="text-txt-tertiary text-sm text-center">AI-Powered Webtoon Studio</p>
        </div>

        ${state.authView === 'login' ? `
        <!-- Login Form -->
        <div class="w-full mt-10 space-y-4">
          <div>
            <label class="text-xs text-txt-secondary mb-1.5 block font-medium">Email</label>
            <input type="email" id="loginEmail" class="input-field" placeholder="your@email.com" value="adam@ttoons.io">
          </div>
          <div>
            <label class="text-xs text-txt-secondary mb-1.5 block font-medium">Password</label>
            <input type="password" id="loginPassword" class="input-field" placeholder="Enter password" value="password">
          </div>
          <div class="flex items-center justify-between pt-1">
            <label class="flex items-center gap-2 cursor-pointer">
              <div class="w-4 h-4 rounded bg-accent-purple/20 border border-accent-purple/40 flex items-center justify-center">
                <i class="fas fa-check text-accent-purple" style="font-size:9px"></i>
              </div>
              <span class="text-xs text-txt-secondary">Remember me</span>
            </label>
            <button class="text-xs text-accent-purple font-medium">Forgot password?</button>
          </div>
          <button onclick="handleLogin()" class="gradient-btn w-full py-3.5 rounded-xl text-white font-semibold text-[15px] mt-2 relative z-10">
            Sign In
          </button>
          <div class="text-center pt-2">
            <span class="text-txt-tertiary text-sm">Don't have an account? </span>
            <button onclick="state.authView='register'; renderApp()" class="text-accent-purple text-sm font-medium hover:underline">Sign Up</button>
          </div>
        </div>
        ` : `
        <!-- Register Form -->
        <div class="w-full mt-8 space-y-4">
          <div>
            <label class="text-xs text-txt-secondary mb-1.5 block font-medium">Your Name</label>
            <input type="text" id="regName" class="input-field" placeholder="Creator name">
          </div>
          <div>
            <label class="text-xs text-txt-secondary mb-1.5 block font-medium">Email</label>
            <input type="email" id="regEmail" class="input-field" placeholder="your@email.com">
          </div>
          <div>
            <label class="text-xs text-txt-secondary mb-1.5 block font-medium">Password</label>
            <input type="password" id="regPassword" class="input-field" placeholder="Create a password">
          </div>
          <div>
            <label class="text-xs text-txt-secondary mb-1.5 block font-medium">Confirm Password</label>
            <input type="password" id="regConfirm" class="input-field" placeholder="Confirm your password">
          </div>
          <button onclick="handleRegister()" class="gradient-btn w-full py-3.5 rounded-xl text-white font-semibold text-[15px] mt-2 relative z-10">
            Create Account
          </button>
          <div class="text-center pt-2">
            <span class="text-txt-tertiary text-sm">Already have an account? </span>
            <button onclick="state.authView='login'; renderApp()" class="text-accent-purple text-sm font-medium hover:underline">Sign In</button>
          </div>
        </div>
        `}
        
        <!-- Divider -->
        <div class="flex items-center gap-3 mt-6 w-full">
          <div class="flex-1 h-px bg-white/5"></div>
          <span class="text-txt-tertiary text-xs">or continue with</span>
          <div class="flex-1 h-px bg-white/5"></div>
        </div>
        
        <div class="flex gap-3 mt-4">
          <button onclick="navigate('dashboard')" class="flex-1 py-3 rounded-xl bg-bg-elevated border border-white/5 text-txt-secondary text-sm font-medium hover:bg-white/5 transition">
            <i class="fab fa-google mr-2"></i>Google
          </button>
          <button onclick="navigate('dashboard')" class="flex-1 py-3 rounded-xl bg-bg-elevated border border-white/5 text-txt-secondary text-sm font-medium hover:bg-white/5 transition">
            <i class="fab fa-apple mr-2"></i>Apple
          </button>
        </div>
      </div>
    </div>
  `;
}

// ===== RENDER: DASHBOARD =====
function renderDashboard() {
  const creditPct = Math.round((state.creditsUsed / state.creditsTotal) * 100);
  const creditColor = creditPct > 80 ? '#EF4444' : creditPct > 60 ? '#F59E0B' : '#8B5CF6';

  const seriesGrid = seriesData.map(s => `
    <div class="series-card" onclick="navigate('series-detail', { series: ${JSON.stringify(s).replace(/'/g, "\\'")} })">
      <div class="series-card-img">
        <img src="${s.cover}" alt="${s.title}" loading="lazy">
        <div class="absolute top-2 left-2">
          <span class="text-[9px] px-1.5 py-0.5 rounded-full font-semibold" style="background:rgba(0,0,0,0.6);color:#F2F2F2">${s.genre}</span>
        </div>
        <div class="absolute top-2 right-2">
          <span class="text-[9px] px-1.5 py-0.5 rounded-full font-semibold" style="background:rgba(139,92,246,0.7);color:#fff">${s.episodes} ep</span>
        </div>
      </div>
      <p class="text-[13px] font-semibold mt-2 truncate">${s.title}</p>
      <p class="text-[10px] text-txt-tertiary mt-0.5">${s.lastEdited}</p>
    </div>
  `).join('');

  return `
    <div class="screen" data-screen="dashboard">
      <!-- Header -->
      <div class="page-header" style="padding-top:16px">
        <button class="header-btn" onclick="toggleMenu()">
          <i class="fas fa-bars"></i>
        </button>
        <h1 class="text-xl font-bold gradient-text">T-Toons</h1>
        <button class="header-btn" style="position:relative" onclick="showCreditsInfo()">
          <i class="fas fa-bolt" style="color:${creditColor}"></i>
          <span style="position:absolute;bottom:-2px;right:-2px;font-size:8px;background:${creditColor};color:white;border-radius:10px;padding:1px 4px;font-weight:700">${state.creditsTotal - state.creditsUsed}</span>
        </button>
      </div>
      
      <!-- Content -->
      <div class="flex-1 overflow-y-auto px-5 pb-48">
        <!-- Credits Bar -->
        <div class="mb-5 p-3 rounded-xl" style="background:rgba(139,92,246,0.06);border:1px solid rgba(139,92,246,0.12)">
          <div class="flex items-center justify-between mb-1.5">
            <span class="text-[11px] text-txt-secondary font-medium"><i class="fas fa-bolt mr-1" style="color:${creditColor}"></i>Generation Credits</span>
            <span class="text-[11px] font-semibold" style="color:${creditColor}">${state.creditsUsed}/${state.creditsTotal} used</span>
          </div>
          <div class="h-1.5 rounded-full" style="background:rgba(255,255,255,0.08)">
            <div class="h-full rounded-full transition-all" style="width:${creditPct}%;background:${creditColor}"></div>
          </div>
        </div>

        <h2 class="text-[26px] font-bold mt-1 mb-5">My Series</h2>
        <div class="grid grid-cols-3 gap-3.5">
          ${seriesGrid}
        </div>
      </div>
      
      <!-- Bottom Sheet -->
      <div class="bottom-sheet ${state.bottomSheetOpen ? 'open' : ''}" id="dashboardSheet" style="transform: translateY(0)">
        <div class="bottom-sheet-handle" onclick="toggleBottomSheet()"></div>
        <div class="space-y-3">
          <button onclick="openCreateModal()" 
            class="gradient-btn w-full py-4 rounded-2xl text-white font-semibold text-[15px] relative z-10">
            <i class="fas fa-plus mr-2"></i>New Toon
          </button>
          <button onclick="toggleBottomSheet(); openImportPanel()" 
            class="gradient-btn-alt w-full py-4 rounded-2xl font-semibold text-[15px]" style="color: var(--accent-purple)">
            <i class="fas fa-file-import mr-2"></i>Import Toon
          </button>
        </div>
      </div>
      
      <!-- Menu Overlay -->
      ${renderMenu()}
      
      <!-- Create Toon Modal -->
      ${renderCreateModal()}
    </div>
  `;
}

function showCreditsInfo() {
  showToast(`${state.creditsTotal - state.creditsUsed} credits remaining this month`, 'fa-bolt');
}

// ===== RENDER: MENU =====
function renderMenu() {
  return `
    <div class="menu-overlay ${state.menuOpen ? 'open' : ''}" onclick="toggleMenu()">
      <div class="menu-panel" onclick="event.stopPropagation()">
        <!-- Profile -->
        <div class="flex items-center gap-3 mb-8 pb-6" style="border-bottom: 1px solid var(--glass-border)">
          <div class="w-12 h-12 rounded-full bg-gradient-to-br from-purple-600 to-cyan-500 flex items-center justify-center text-white font-bold text-lg">A</div>
          <div>
            <p class="font-semibold text-[15px]">Adam K.</p>
            <p class="text-xs text-txt-tertiary">Creator</p>
          </div>
        </div>
        
        <div class="menu-item active" onclick="toggleMenu(); navigate('dashboard')">
          <i class="fas fa-th-large"></i> My Series
        </div>
        <div class="menu-item" onclick="toggleMenu(); navigate('characters')">
          <i class="fas fa-users"></i> Characters
        </div>
        <div class="menu-item" onclick="toggleMenu(); setTimeout(openSceneManager, 50)">
          <i class="fas fa-mountain-sun"></i> Scene Manager
        </div>
        <div class="menu-item" onclick="toggleMenu(); navigate('templates')">
          <i class="fas fa-file-alt"></i> Templates
        </div>
        <div class="menu-item" onclick="toggleMenu(); navigate('shared')">
          <i class="fas fa-share-alt"></i> Shared
        </div>
        <div class="menu-item" onclick="toggleMenu(); navigate('settings')">
          <i class="fas fa-cog"></i> Settings
        </div>
        
        <div class="mt-auto pt-8" style="border-top: 1px solid var(--glass-border); margin-top: auto; position: absolute; bottom: 32px; left: 24px; right: 24px;">
          <div class="menu-item" onclick="handleSignOut()">
            <i class="fas fa-sign-out-alt"></i> Sign Out
          </div>
        </div>
      </div>
    </div>
  `;
}

// ===== RENDER: SERIES DETAIL =====
function renderSeriesDetail() {
  const series = state.currentSeries || seriesData[0];
  
  const episodes = episodeData.map(ep => `
    <div class="glass-card p-4 flex items-center gap-4 cursor-pointer" 
         onclick="navigate('editor', { episode: ${JSON.stringify(ep).replace(/'/g, "\\'")} })">
      <div class="w-16 h-20 rounded-lg overflow-hidden bg-bg-primary flex-shrink-0">
        <img src="${[seriesData[0]?.cover, seriesData[1]?.cover, seriesData[2]?.cover, seriesData[3]?.cover][ep.id - 1] || seriesData[0]?.cover}" class="w-full h-full object-cover" alt="Ep ${ep.number}">
      </div>
      <div class="flex-1 min-w-0">
        <div class="flex items-center gap-2">
          <p class="font-semibold text-[15px] truncate">Episode ${ep.number}: ${ep.title}</p>
        </div>
        <p class="text-xs text-txt-secondary mt-1">${ep.panels} panels &bull; ${ep.lastEdited}</p>
        <div class="flex items-center gap-2 mt-2">
          <span class="text-[10px] px-2 py-0.5 rounded-full font-medium cursor-pointer select-none ${
            ep.status === 'published' ? 'bg-green-500/20 text-green-400' :
            ep.status === 'editing' ? 'bg-purple-500/20 text-purple-400' :
            'bg-gray-500/20 text-gray-400'
          }" onclick="event.stopPropagation(); cycleEpisodeStatus(${ep.id})" title="Tap to change status">${ep.status} <i class="fas fa-sync-alt text-[8px] ml-0.5 opacity-50"></i></span>
        </div>
      </div>
      <div class="flex items-center gap-1.5">
        <button class="w-8 h-8 rounded-lg flex items-center justify-center text-txt-tertiary hover:text-white hover:bg-white/10 transition" 
          onclick="event.stopPropagation(); openEpisodeOptions(${ep.id})" title="Episode options">
          <i class="fas fa-ellipsis-v text-sm"></i>
        </button>
        <i class="fas fa-chevron-right text-txt-tertiary text-sm"></i>
      </div>
    </div>
  `).join('');

  return `
    <div class="screen" data-screen="series-detail">
      <!-- Header -->
      <div class="page-header" style="padding-top:16px">
        <button class="header-btn" onclick="goBack()">
          <i class="fas fa-arrow-left"></i>
        </button>
        <h1 class="text-lg font-bold truncate px-3">${series.title}</h1>
        <button class="header-btn" onclick="openSeriesSettings()">
          <i class="fas fa-ellipsis-v"></i>
        </button>
      </div>
      
      <div class="flex-1 overflow-y-auto px-5 pb-32">
        <!-- Series Hero -->
        <div class="glass-card p-5 mb-6 flex gap-4">
          <div class="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0">
            <img src="${series.cover}" class="w-full h-full object-cover" alt="${series.title}">
          </div>
          <div class="flex-1 min-w-0">
            <h2 class="text-xl font-bold">${series.title}</h2>
            <p class="text-sm text-txt-secondary mt-1">${series.genre} &bull; ${series.episodes} episodes</p>
            <div class="flex gap-2 mt-3">
              <button onclick="showShareModal()" class="text-xs px-3 py-1.5 rounded-lg bg-accent-purple/20 text-accent-purple font-medium hover:bg-accent-purple/30 transition">
                <i class="fas fa-share-alt mr-1"></i>Share
              </button>
              <button onclick="openExport()" class="text-xs px-3 py-1.5 rounded-lg bg-white/5 text-txt-secondary font-medium hover:bg-white/10 transition">
                <i class="fas fa-download mr-1"></i>Export
              </button>
            </div>
          </div>
        </div>
        
        <!-- Episodes -->
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-lg font-semibold">Episodes</h3>
          <span class="text-xs text-txt-tertiary">${episodeData.length} total</span>
        </div>
        <div class="space-y-3">
          ${episodes}
        </div>
      </div>
      
      <!-- FAB: new episode -->
      <div class="absolute bottom-8 right-5 z-20">
        <button class="fab" onclick="addNewEpisode()">
          <i class="fas fa-plus"></i>
        </button>
      </div>
      
      ${renderShareModal()}
    </div>
  `;
}

// ===== RENDER: EDITOR =====
function renderEditor() {
  const episode = state.currentEpisode || episodeData[0];
  const series = state.currentSeries || seriesData[0];
  
  // Flow Mode: full-screen reader — no editor chrome at all
  if (state.editorMode === 'flow') {
    return `
      <div class="screen" data-screen="editor">
        ${renderFlowMode()}
        ${renderShareModal()}
      </div>
    `;
  }
  
  return `
    <div class="screen" data-screen="editor">
      <!-- Header -->
      <div class="page-header" style="padding:10px 16px">
        <div class="flex items-center gap-3">
          <button class="header-btn" style="width:36px;height:36px" onclick="goBack()">
            <i class="fas fa-arrow-left text-sm"></i>
          </button>
          <div>
            <h1 class="text-base font-bold leading-tight">Hybrid Editor</h1>
            <p class="text-[11px] text-txt-tertiary">${series.title} / Ep ${episode.number}</p>
          </div>
        </div>
        <div class="flex items-center gap-2">
          <button onclick="openModelSelector()" 
            class="text-[10px] px-2.5 py-1.5 rounded-lg font-semibold transition hover:opacity-80"
            style="background:rgba(139,92,246,0.12);color:var(--accent-purple);border:1px solid rgba(139,92,246,0.25)">
            <i class="fas fa-microchip mr-1 text-[9px]"></i>${aiModels.find(m=>m.id===state.selectedModel)?.badge || 'Quality'}
          </button>
          <button class="header-btn" style="width:36px;height:36px" onclick="openStoryMode()">
            <i class="fas fa-book-open text-sm"></i>
          </button>
          <button class="header-btn" style="width:36px;height:36px" onclick="showShareModal()">
            <i class="fas fa-share-alt text-sm"></i>
          </button>
        </div>
      </div>
      
      <!-- Mode Toggle -->
      <div class="px-4 mb-3">
        <div class="mode-toggle">
          <div class="mode-toggle-btn ${state.editorMode === 'canvas' ? 'active' : ''}" onclick="switchMode('canvas')">Canvas Mode</div>
          <div class="mode-toggle-btn ${state.editorMode === 'flow' ? 'active' : ''}" onclick="switchMode('flow')">Flow Mode</div>
        </div>
      </div>
      
      <!-- Editor Content Area -->
      <div class="flex-1 flex overflow-hidden relative">
        <!-- Canvas/Flow Area -->
        <div class="flex-1 overflow-y-auto px-3 pb-4" id="editorCanvas">
          ${state.editorMode === 'canvas' ? renderCanvasMode() : renderFlowMode()}
        </div>
        
        <!-- Side Toolbar -->
        <div class="absolute right-3 top-2 z-10">
          <div class="side-toolbar">
            ${renderToolbar()}
          </div>
        </div>
      </div>
      
      <!-- Bottom Composer -->
      <div class="glass" style="border-radius:20px 20px 0 0; padding:12px 16px 28px; border-top:1px solid var(--glass-border)">
        <!-- Episode Strip -->
        <div class="mb-3">
          <div class="flex items-center justify-between mb-2">
            <span class="text-xs font-semibold text-txt-secondary">Episode</span>
            <div class="flex gap-2">
              <button onclick="openGridView()" class="text-txt-tertiary hover:text-txt-primary transition" style="font-size:14px" title="Grid View"><i class="fas fa-th"></i></button>
              <button onclick="openImportPanel()" class="text-txt-tertiary hover:text-txt-primary transition" style="font-size:14px" title="Import Panel"><i class="fas fa-file-import"></i></button>
              <button onclick="openQuickShare()" class="text-txt-tertiary hover:text-txt-primary transition" style="font-size:14px" title="Quick Share"><i class="fas fa-bolt"></i></button>
              <button onclick="openExport()" class="text-txt-tertiary hover:text-txt-primary transition" style="font-size:14px"><i class="fas fa-download"></i></button>
            </div>
          </div>
          <div class="flex gap-2 overflow-x-auto pb-2" style="-webkit-overflow-scrolling:touch">
            ${panelData.map((p, i) => `
              <div class="episode-thumb ${state.selectedPanel === i + 1 ? 'active' : ''}" onclick="selectPanel(${i + 1})">
                <img src="${p.image}" alt="Panel ${i + 1}" loading="lazy">
              </div>
            `).join('')}
            <div class="episode-thumb flex items-center justify-center" style="border:1.5px dashed var(--border-subtle)" onclick="addNewPanel()">
              <i class="fas fa-plus text-txt-tertiary text-xs"></i>
            </div>
          </div>
        </div>
        
        <!-- Prompt Bar -->
        <div class="prompt-bar">
          <input type="text" placeholder="Describe this panel..." id="promptInput" 
            onfocus="expandPromptOptions(true)" value="${panelData[state.selectedPanel - 1]?.prompt || ''}">
          <button onclick="enhancePrompt()" title="Enhance prompt with AI" 
            class="flex-shrink-0 w-9 h-9 rounded-lg flex items-center justify-center transition hover:bg-white/10"
            style="color:var(--accent-cyan);font-size:14px">
            <i class="fas fa-wand-magic-sparkles"></i>
          </button>
          <button class="prompt-generate-btn ${state.generating ? 'generating' : ''}" onclick="simulateGenerate()">
            ${state.generating ? '<i class="fas fa-spinner fa-spin"></i>' : 'Generate'}
          </button>
        </div>
        
        <!-- Expandable Prompt Options -->
        <div id="promptOptions" class="overflow-hidden transition-all duration-300" style="max-height:${state.promptExpanded ? '300px' : '0'}; opacity:${state.promptExpanded ? '1' : '0'}">
          <div class="mt-3 space-y-3">
            <!-- Characters -->
            <div>
              <p class="text-[11px] text-txt-tertiary font-semibold mb-1.5 uppercase tracking-wider">Characters</p>
              <div class="flex gap-2 flex-wrap">
                ${characters.map(ch => `
                  <div class="chip character ${state.selectedCharacters.includes(ch.id) ? 'selected' : ''}" 
                    onclick="toggleCharacter(${ch.id})" style="${state.selectedCharacters.includes(ch.id) ? `border-color:${ch.color};color:${ch.color}` : ''}">
                    <span class="w-2 h-2 rounded-full" style="background:${ch.color}"></span>${ch.name}
                  </div>
                `).join('')}
                <div class="chip" onclick="toggleMenu(); navigate('characters')">
                  <i class="fas fa-plus text-[10px]"></i> Add
                </div>
              </div>
            </div>
            
            <!-- Composition -->
            <div>
              <p class="text-[11px] text-txt-tertiary font-semibold mb-1.5 uppercase tracking-wider">Composition</p>
              <div class="flex gap-2 overflow-x-auto pb-1" style="-webkit-overflow-scrolling:touch">
                ${promptChips.composition.map(c => `
                  <div class="chip ${state.selectedChips.composition === c ? 'selected' : ''}" onclick="toggleChip('composition', '${c}')">${c}</div>
                `).join('')}
              </div>
            </div>
            
            <!-- Mood -->
            <div>
              <p class="text-[11px] text-txt-tertiary font-semibold mb-1.5 uppercase tracking-wider">Mood</p>
              <div class="flex gap-2 overflow-x-auto pb-1" style="-webkit-overflow-scrolling:touch">
                ${promptChips.mood.map(c => `
                  <div class="chip ${state.selectedChips.mood === c ? 'selected' : ''}" onclick="toggleChip('mood', '${c}')">${c}</div>
                `).join('')}
              </div>
            </div>
            
            <!-- Scene -->
            <div>
              <p class="text-[11px] text-txt-tertiary font-semibold mb-1.5 uppercase tracking-wider">Scene</p>
              <div class="flex gap-2 overflow-x-auto pb-1" style="-webkit-overflow-scrolling:touch">
                ${promptChips.scene.map(c => `
                  <div class="chip ${state.selectedChips.scene === c ? 'selected' : ''}" onclick="toggleChip('scene', '${c}')">${c}</div>
                `).join('')}
              </div>
            </div>
            
            <!-- Panel Type -->
            <div>
              <p class="text-[11px] text-txt-tertiary font-semibold mb-1.5 uppercase tracking-wider">Panel Type</p>
              <div class="flex gap-2 overflow-x-auto pb-1" style="-webkit-overflow-scrolling:touch">
                ${promptChips.panelType.map(c => `
                  <div class="chip ${state.selectedChips.panelType === c ? 'selected' : ''}" onclick="toggleChip('panelType', '${c}')">${c}</div>
                `).join('')}
              </div>
            </div>
          </div>
        </div>
      </div>
      
      ${renderShareModal()}
      ${renderPanelEditor()}
      ${renderStoryMode()}
      ${renderRemixPanel()}
      ${renderQuickShare()}
      ${renderImageToImage()}
      ${renderInpaint()}
      ${renderVariations()}
      ${renderAdjustments()}
      ${renderUpscale()}
      ${renderSketch()}
      ${renderOutpaint()}
      ${renderSceneManager()}
      ${renderModelSelector()}
      ${renderPromptHistory()}
      ${renderGridView()}
      ${renderImportPanel()}
      ${renderExport()}
    </div>
  `;
}

// ===== RENDER: CANVAS MODE =====
function renderCanvasMode() {
  return `
    <div class="space-y-2 pr-12">
      ${panelData.map((panel, i) => `
        <div class="panel-item ${state.selectedPanel === i + 1 ? 'selected' : ''}" onclick="selectPanel(${i + 1})" ondblclick="openPanelEditor(${panel.id})">
          <img src="${panel.image}" alt="Panel ${i + 1}" loading="lazy">
          ${panel.bubbles.map(b => `
            <div class="speech-bubble ${b.type}" style="left:${b.x}%;top:${b.y}%">${b.text}</div>
          `).join('')}
          <div class="absolute bottom-2 left-2 bg-black/60 text-white text-[10px] px-2 py-0.5 rounded-md font-medium">
            ${i + 1}/${panelData.length}
          </div>
          <div class="absolute bottom-2 right-14 bg-cyan-500/80 text-white text-[9px] px-2 py-0.5 rounded-md font-medium cursor-pointer" onclick="event.stopPropagation(); openRemixPanel(${panel.id})">
            <i class="fas fa-shuffle text-[8px] mr-1"></i>Remix
          </div>
          <div class="absolute bottom-2 right-2 bg-accent-purple/80 text-white text-[9px] px-2 py-0.5 rounded-md font-medium cursor-pointer" onclick="event.stopPropagation(); openPanelEditor(${panel.id})">
            <i class="fas fa-pen text-[8px] mr-1"></i>Edit
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

// ===== RENDER: FLOW MODE (pure reader view) =====
function renderFlowMode() {
  const series = state.currentSeries || seriesData[0];
  const episode = state.currentEpisode || episodeData[0];
  return `
    <div id="flowModeReader" style="position:fixed;inset:0;z-index:50;background:#0B0B0D;overflow-y:auto;-webkit-overflow-scrolling:touch">
      <!-- Reader header bar -->
      <div style="position:sticky;top:0;z-index:10;background:rgba(11,11,13,0.92);backdrop-filter:blur(12px);padding:12px 16px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid rgba(255,255,255,0.05)">
        <button onclick="exitFlowMode()" style="background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.1);color:white;padding:8px 14px;border-radius:10px;font-size:13px;cursor:pointer;display:flex;align-items:center;gap:6px">
          <i class="fas fa-pen" style="font-size:10px;color:var(--accent-purple)"></i>
          <span style="font-size:12px">Back to Editor</span>
        </button>
        <div style="text-align:center">
          <p style="font-size:13px;font-weight:700;color:white">${series.title}</p>
          <p style="font-size:10px;color:rgba(255,255,255,0.4)">Ep ${episode.number}: ${episode.title}</p>
        </div>
        <!-- Scroll progress indicator -->
        <div style="font-size:11px;color:rgba(255,255,255,0.4)" id="flowPanelCount">
          <i class="fas fa-scroll" style="margin-right:4px"></i>${panelData.length} panels
        </div>
      </div>
      
      <!-- Progress bar -->
      <div style="height:2px;background:rgba(255,255,255,0.06);position:sticky;top:49px;z-index:10">
        <div id="flowProgressBar" style="height:100%;background:linear-gradient(90deg,#7C3AED,#06B6D4);width:0%;transition:width 0.2s ease"></div>
      </div>
      
      <!-- Full-width panel strip — double-click any panel to return to canvas on that panel -->
      <div style="max-width:430px;margin:0 auto">
        ${panelData.map((panel, i) => `
          <div class="flow-panel-item" data-panel-idx="${i}"
            ondblclick="exitFlowModeToPanel(${i + 1})"
            style="position:relative;cursor:pointer;user-select:none">
            <img src="${panel.image}" alt="Panel ${i + 1}" style="width:100%;display:block;pointer-events:none" loading="lazy">
            ${panel.bubbles.map(b => `
              <div class="speech-bubble ${b.type}" style="left:${b.x}%;top:${b.y}%">${b.text}</div>
            `).join('')}
          </div>
        `).join('')}
        
        <!-- End of episode footer -->
        <div style="text-align:center;padding:40px 20px 60px;color:rgba(255,255,255,0.3)">
          <div style="width:48px;height:1px;background:rgba(255,255,255,0.1);margin:0 auto 16px"></div>
          <p style="font-size:13px;font-weight:600;color:rgba(255,255,255,0.5)">End of Episode ${episode.number}</p>
          <p style="font-size:11px;margin-top:6px">${series.title}</p>
          <button onclick="exitFlowMode()" style="margin-top:24px;background:linear-gradient(135deg,#7C3AED,#4F46E5);border:none;color:white;padding:12px 28px;border-radius:12px;font-size:14px;font-weight:600;cursor:pointer">
            <i class="fas fa-pen" style="margin-right:8px"></i>Return to Editor
          </button>
          <p style="font-size:10px;color:rgba(255,255,255,0.25);margin-top:16px">Double-tap any panel to edit it</p>
        </div>
      </div>
    </div>
    <script>
      // Scroll-based progress bar for flow reader
      (function() {
        const reader = document.getElementById('flowModeReader');
        const bar = document.getElementById('flowProgressBar');
        if (!reader || !bar) return;
        const updateProgress = () => {
          const max = reader.scrollHeight - reader.clientHeight;
          if (max <= 0) return;
          bar.style.width = Math.min(100, (reader.scrollTop / max) * 100) + '%';
        };
        reader.addEventListener('scroll', updateProgress, { passive: true });
        updateProgress();
      })();
    </script>
  `;
}

function exitFlowMode() {
  state.editorMode = 'canvas';
  renderApp();
}

function exitFlowModeToPanel(panelNumber) {
  state.editorMode = 'canvas';
  state.selectedPanel = panelNumber;
  renderApp();
  showToast(`Editing panel ${panelNumber}`, 'fa-pen');
}

// ===== RENDER: TOOLBAR =====
function renderToolbar() {
  const tools = [
    { id: 'select', icon: 'fa-mouse-pointer', label: 'Select' },
    { id: 'undo', icon: 'fa-undo', label: 'Undo' },
    { id: 'redo', icon: 'fa-redo', label: 'Redo' },
    { id: 'bubble', icon: 'fa-comment', label: 'Bubble' },
    { id: 'sketch', icon: 'fa-pencil', label: 'Sketch' },
    { id: 'storymode', icon: 'fa-book-open', label: 'Story Mode' },
    { id: 'more', icon: 'fa-ellipsis-v', label: 'More' },
  ];
  
  return tools.map(t => `
    <button class="toolbar-btn ${state.activeTool === t.id ? 'active' : ''}" 
      onclick="setTool('${t.id}')" title="${t.label}">
      <i class="fas ${t.icon}"></i>
    </button>
  `).join('');
}

// ===== RENDER: CHARACTERS SCREEN =====
function renderCharacters() {
  return `
    <div class="screen" data-screen="characters">
      <div class="page-header" style="padding-top:16px">
        <button class="header-btn" onclick="goBack()">
          <i class="fas fa-arrow-left"></i>
        </button>
        <h1 class="text-lg font-bold">Characters</h1>
        <button class="header-btn" onclick="openCharacterModal()" style="background:rgba(139,92,246,0.15);border-color:rgba(139,92,246,0.3)">
          <i class="fas fa-plus" style="color:var(--accent-purple)"></i>
        </button>
      </div>
      
      <div class="flex-1 overflow-y-auto px-5 pb-8">
        <p class="text-sm text-txt-secondary mb-5 leading-relaxed">Save character profiles for consistent AI generation. Characters are automatically injected into your panel prompts.</p>
        
        <div class="space-y-3">
          ${characters.map(ch => `
            <div class="glass-card p-4">
              <div class="flex items-start gap-3">
                <!-- Avatar / Reference Images -->
                <div class="flex flex-col items-center gap-1.5">
                  <div class="w-14 h-14 rounded-xl flex items-center justify-center text-xl font-bold flex-shrink-0" 
                    style="background:${ch.color}20;color:${ch.color}">
                    ${ch.name[0]}
                  </div>
                  <div class="flex gap-1">
                    ${[1,2,3].map(i => `
                      <div class="w-3.5 h-3.5 rounded-sm cursor-pointer" 
                        style="background:${i <= (ch.refs||1) ? ch.color+'40' : 'rgba(255,255,255,0.05)'};border:1px solid ${i <= (ch.refs||1) ? ch.color+'60' : 'rgba(255,255,255,0.08)'}">
                      </div>
                    `).join('')}
                  </div>
                  <span class="text-[9px] text-txt-tertiary">${ch.refs||1}/4 refs</span>
                </div>
                <div class="flex-1 min-w-0">
                  <div class="flex items-center justify-between">
                    <h3 class="font-semibold text-[15px]">${ch.name}</h3>
                    <div class="flex gap-2">
                      <button class="text-txt-tertiary hover:text-accent-cyan text-sm transition" onclick="openEditCharacterModal(${ch.id})"><i class="fas fa-pen-to-square"></i></button>
                      <button class="text-txt-tertiary hover:text-red-400 text-sm transition" onclick="deleteCharacter(${ch.id})"><i class="fas fa-trash"></i></button>
                    </div>
                  </div>
                  <p class="text-sm text-txt-secondary mt-1 leading-relaxed">${ch.desc}</p>
                  <div class="flex gap-1.5 mt-2 flex-wrap">
                    <span class="text-[10px] px-2 py-0.5 rounded-full" style="background:${ch.color}15;color:${ch.color}">Used in ${ch.usedIn || 12} panels</span>
                    <button onclick="useCharacterInEditor(${ch.id})" class="text-[10px] px-2 py-0.5 rounded-full cursor-pointer transition hover:opacity-80" style="background:rgba(255,255,255,0.05);color:var(--text-tertiary)">
                      <i class="fas fa-plus text-[8px] mr-0.5"></i>Use in editor
                    </button>
                  </div>
                </div>
              </div>
              <!-- Identity Lock indicator -->
              <div class="mt-3 pt-3 flex items-center justify-between" style="border-top:1px solid rgba(255,255,255,0.04)">
                <div class="flex items-center gap-1.5">
                  <i class="fas fa-lock text-[10px] text-accent-purple"></i>
                  <span class="text-[11px] text-txt-tertiary">Identity Lock active</span>
                </div>
                <div class="flex gap-2">
                  <span class="text-[9px] px-1.5 py-0.5 rounded-full" style="background:rgba(139,92,246,0.15);color:#8B5CF6">Face</span>
                  <span class="text-[9px] px-1.5 py-0.5 rounded-full" style="background:rgba(6,182,212,0.15);color:#06B6D4">Style</span>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
        
        <!-- Add Character Card -->
        <div class="glass-card p-8 mt-4 flex flex-col items-center justify-center cursor-pointer hover:border-accent-purple/30 transition-all" style="border-style:dashed" 
          onclick="openCharacterModal()">
          <div class="w-12 h-12 rounded-full bg-accent-purple/10 flex items-center justify-center mb-3">
            <i class="fas fa-plus text-accent-purple"></i>
          </div>
          <p class="text-sm font-medium text-txt-secondary">Add New Character</p>
          <p class="text-xs text-txt-tertiary mt-1">Define appearance, traits & reference images</p>
        </div>
      </div>
      
      <!-- Character Creation Modal -->
      ${renderCharacterModal()}
    </div>
  `;
}

function openCharacterModal() {
  state.characterModalOpen = true;
  state.characterForm = { name: '', description: '', color: '#8B5CF6', uploadsCount: 0 };
  renderApp();
  requestAnimationFrame(() => {
    const overlay = document.getElementById('characterModal');
    if (overlay) overlay.classList.add('open');
  });
}

function closeCharacterModal() {
  state.characterModalOpen = false;
  renderApp();
}

function saveCharacter() {
  const nameEl = document.getElementById('charName');
  const descEl = document.getElementById('charDesc');
  const name = nameEl?.value?.trim() || '';
  const desc = descEl?.value?.trim() || '';
  if (!name) { showToast('Character needs a name!', 'fa-exclamation-triangle'); return; }
  if (!desc) { showToast('Add a description for your character!', 'fa-exclamation-triangle'); return; }
  const color = state.characterForm.color || '#8B5CF6';

  if (state.editingCharId) {
    // Update in local array immediately (optimistic)
    const ch = characters.find(c => c.id === state.editingCharId);
    if (ch) { ch.name = name; ch.desc = desc; ch.color = color; }
    // Persist to API
    if (typeof CharactersAPI !== 'undefined') {
      CharactersAPI.update(state.editingCharId, { name, description: desc, color }).catch(() => {});
    }
    showToast(`${name} updated!`, 'fa-check-circle');
    state.editingCharId = null;
  } else {
    const tempId = Date.now();
    characters.push({ id: tempId, name, desc, color, refs: state.characterForm.uploadsCount || 1, usedIn: 0 });
    // Persist to API and update local ID
    if (typeof CharactersAPI !== 'undefined') {
      CharactersAPI.create(name, desc, color).then(ch => {
        const local = characters.find(c => c.id === tempId);
        if (local && ch) local.id = ch.id;
      }).catch(() => {});
    }
    showToast(`${name} added to your cast!`, 'fa-user-plus');
  }
  closeCharacterModal();
}

function renderCharacterModal() {
  if (!state.characterModalOpen) return '';
  const colors = ['#8B5CF6', '#06B6D4', '#EF4444', '#F59E0B', '#10B981', '#EC4899'];
  return `
    <div class="modal-overlay ${state.characterModalOpen ? 'open' : ''}" id="characterModal" onclick="closeCharacterModal()">
      <div class="modal-content" onclick="event.stopPropagation()" style="max-height:85vh;overflow-y:auto">
        <div class="flex items-center justify-between mb-5">
          <h3 class="text-lg font-bold"><i class="fas fa-user-plus mr-2 text-accent-purple"></i>New Character</h3>
          <button onclick="closeCharacterModal()" class="text-txt-tertiary hover:text-txt-primary"><i class="fas fa-times"></i></button>
        </div>
        
        <!-- Name -->
        <div class="mb-4">
          <label class="text-xs text-txt-secondary font-medium mb-1.5 block">Character Name</label>
          <input type="text" id="charName" class="input-field" placeholder="e.g. Kai, Luna, Rex..." style="font-size:14px;padding:12px 14px">
        </div>
        
        <!-- Description -->
        <div class="mb-4">
          <label class="text-xs text-txt-secondary font-medium mb-1.5 block">Appearance & Traits</label>
          <textarea id="charDesc" class="input-field" rows="3" placeholder="Describe physical appearance in detail: hair color/style, eye color, clothing style, body type, distinctive features..." style="font-size:13px;padding:12px 14px;resize:none;line-height:1.5"></textarea>
          <p class="text-[10px] text-txt-tertiary mt-1">This gets injected into every AI panel prompt when this character is selected</p>
        </div>
        
        <!-- Color Tag -->
        <div class="mb-4">
          <label class="text-xs text-txt-secondary font-medium mb-2 block">Color Tag</label>
          <div class="flex gap-2">
            ${colors.map(c => `
              <button onclick="state.characterForm.color='${c}'; document.querySelectorAll('.color-dot').forEach(d=>d.classList.remove('ring-2')); this.querySelector('.color-dot').classList.add('ring-2')"
                class="w-7 h-7 rounded-full flex items-center justify-center cursor-pointer transition" style="background:${c}20;border:1.5px solid ${c}40">
                <div class="color-dot w-4 h-4 rounded-full ${state.characterForm.color === c ? 'ring-2' : ''}" style="background:${c};ring-color:${c}"></div>
              </button>
            `).join('')}
          </div>
        </div>
        
        <!-- Reference Images -->
        <div class="mb-5">
          <label class="text-xs text-txt-secondary font-medium mb-1.5 block">Reference Images (2-4 recommended)</label>
          <div class="grid grid-cols-4 gap-2">
            ${[0,1,2,3].map(i => `
              <div onclick="showToast('Image upload ready for backend!', 'fa-image')" class="aspect-square rounded-xl cursor-pointer flex items-center justify-center transition hover:border-accent-purple/40" 
                style="background:rgba(255,255,255,0.03);border:1.5px dashed rgba(255,255,255,0.1)">
                ${i < state.characterForm.uploadsCount ? 
                  `<i class="fas fa-check-circle text-green-400"></i>` :
                  `<i class="fas fa-plus text-txt-tertiary text-xs"></i>`
                }
              </div>
            `).join('')}
          </div>
          <p class="text-[10px] text-txt-tertiary mt-1">Used for Identity Lock — face & style consistency across panels</p>
        </div>
        
        <!-- Identity Lock Options -->
        <div class="mb-5 p-3 rounded-xl" style="background:rgba(139,92,246,0.06);border:1px solid rgba(139,92,246,0.15)">
          <div class="flex items-center gap-2 mb-2">
            <i class="fas fa-lock text-xs text-accent-purple"></i>
            <span class="text-xs font-semibold text-txt-secondary">Identity Lock</span>
            <span class="text-[9px] px-1.5 py-0.5 rounded-full ml-auto" style="background:rgba(139,92,246,0.2);color:#8B5CF6">Powered by Gemini</span>
          </div>
          <div class="flex gap-2">
            <label class="flex items-center gap-1.5 cursor-pointer">
              <div class="w-4 h-4 rounded bg-accent-purple/20 border border-accent-purple/40 flex items-center justify-center"><i class="fas fa-check text-accent-purple" style="font-size:8px"></i></div>
              <span class="text-[11px] text-txt-secondary">Face consistency</span>
            </label>
            <label class="flex items-center gap-1.5 cursor-pointer">
              <div class="w-4 h-4 rounded bg-accent-cyan/20 border border-accent-cyan/40 flex items-center justify-center"><i class="fas fa-check text-accent-cyan" style="font-size:8px"></i></div>
              <span class="text-[11px] text-txt-secondary">Style consistency</span>
            </label>
          </div>
        </div>
        
        <button onclick="saveCharacter()" class="gradient-btn w-full py-3.5 rounded-xl text-white font-semibold text-[15px] relative z-10">
          <i class="fas fa-user-plus mr-2"></i>Add to Cast
        </button>
      </div>
    </div>
  `;
}

// ===== RENDER: SETTINGS =====
function renderSettings() {
  return `
    <div class="screen" data-screen="settings">
      <div class="page-header" style="padding-top:16px">
        <button class="header-btn" onclick="goBack()">
          <i class="fas fa-arrow-left"></i>
        </button>
        <h1 class="text-lg font-bold">Settings</h1>
        <div style="width:40px"></div>
      </div>
      
      <div class="flex-1 overflow-y-auto px-5 pb-8">
        <!-- Profile Section -->
        <div class="mb-8">
          <h3 class="text-xs text-txt-tertiary font-semibold uppercase tracking-wider mb-3">Profile</h3>
          <div class="glass-card p-4 space-y-4">
            <div class="flex items-center gap-4">
              <div class="w-16 h-16 rounded-full bg-gradient-to-br from-purple-600 to-cyan-500 flex items-center justify-center text-white font-bold text-xl">A</div>
              <div>
                <p class="font-semibold">Adam K.</p>
                <p class="text-sm text-txt-secondary">adam@ttoons.io</p>
              </div>
            </div>
            <button onclick="openEditProfile()" class="text-xs text-accent-purple font-medium hover:underline">Edit Profile</button>
          </div>
        </div>

        <!-- Credits -->
        <div class="mb-8">
          <h3 class="text-xs text-txt-tertiary font-semibold uppercase tracking-wider mb-3">Generation Credits</h3>
          <div class="glass-card p-4">
            <div class="flex items-center justify-between mb-3">
              <div>
                <p class="font-semibold text-[15px]">${state.creditsTotal - state.creditsUsed} remaining</p>
                <p class="text-xs text-txt-tertiary mt-0.5">${state.creditsUsed} of ${state.creditsTotal} used this month</p>
              </div>
              <div class="w-14 h-14 rounded-full flex items-center justify-center" style="background:rgba(139,92,246,0.1);border:2px solid rgba(139,92,246,0.3)">
                <i class="fas fa-bolt text-accent-purple text-lg"></i>
              </div>
            </div>
            <div class="h-2 rounded-full overflow-hidden" style="background:rgba(255,255,255,0.06)">
              <div class="h-full rounded-full" style="width:${Math.round(state.creditsUsed/state.creditsTotal*100)}%;background:linear-gradient(90deg,#7C3AED,#4F46E5)"></div>
            </div>
            <button onclick="showToast('Credits refill on the 1st of each month ⚡', 'fa-star')" class="gradient-btn w-full py-2.5 rounded-xl text-white font-medium text-sm relative z-10 mt-3">
              <i class="fas fa-bolt mr-1"></i> View Credit Usage
            </button>
          </div>
        </div>
        
        <!-- AI Generation Config -->
        <div class="mb-8">
          <h3 class="text-xs text-txt-tertiary font-semibold uppercase tracking-wider mb-3">AI Generation</h3>
          <div class="glass-card p-4 space-y-5">
            <!-- Default Model -->
            <div>
              <label class="text-xs text-txt-secondary mb-2 block font-medium">Default Model</label>
              <div class="space-y-2">
                ${aiModels.map(m => `
                  <div onclick="state.selectedModel='${m.id}'; renderApp();" 
                    class="flex items-center gap-3 p-3 rounded-xl cursor-pointer transition"
                    style="background:${state.selectedModel===m.id ? m.color+'15' : 'rgba(255,255,255,0.03)'};border:1px solid ${state.selectedModel===m.id ? m.color+'40' : 'rgba(255,255,255,0.06)'}">
                    <div class="w-3 h-3 rounded-full border-2 flex items-center justify-center flex-shrink-0" style="border-color:${m.color}">
                      ${state.selectedModel===m.id ? `<div class="w-1.5 h-1.5 rounded-full" style="background:${m.color}"></div>` : ''}
                    </div>
                    <div class="flex-1">
                      <div class="flex items-center gap-2">
                        <span class="text-sm font-medium">${m.name}</span>
                        <span class="text-[9px] px-1.5 py-0.5 rounded-full font-semibold" style="background:${m.color}20;color:${m.color}">${m.badge}</span>
                      </div>
                      <p class="text-[11px] text-txt-tertiary">${m.desc}</p>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
            <!-- Default Style -->
            <div>
              <label class="text-xs text-txt-secondary mb-2 block font-medium">Default Style</label>
              <div class="flex gap-2">
                ${stylePresets.map(s => `
                  <button onclick="state.selectedStyle='${s.id}'; renderApp();" 
                    class="flex-1 p-2.5 rounded-xl text-center transition"
                    style="background:${state.selectedStyle===s.id ? 'rgba(139,92,246,0.15)' : 'rgba(255,255,255,0.03)'};border:1px solid ${state.selectedStyle===s.id ? 'rgba(139,92,246,0.4)' : 'rgba(255,255,255,0.06)'}">
                    <i class="fas ${s.icon} text-sm mb-1 block ${state.selectedStyle===s.id ? 'text-accent-purple' : 'text-txt-tertiary'}"></i>
                    <span class="text-[10px] font-medium ${state.selectedStyle===s.id ? 'text-accent-purple' : 'text-txt-secondary'}">${s.name}</span>
                  </button>
                `).join('')}
              </div>
            </div>
            <!-- Default Aspect Ratio -->
            <div>
              <label class="text-xs text-txt-secondary mb-2 block font-medium">Default Aspect Ratio</label>
              <div class="flex gap-2">
                ${aspectRatios.map(r => `
                  <button onclick="state.selectedAspectRatio='${r.id}'; renderApp();"
                    class="flex-1 p-2.5 rounded-xl text-center transition"
                    style="background:${state.selectedAspectRatio===r.id ? 'rgba(6,182,212,0.15)' : 'rgba(255,255,255,0.03)'};border:1px solid ${state.selectedAspectRatio===r.id ? 'rgba(6,182,212,0.4)' : 'rgba(255,255,255,0.06)'}">
                    <i class="fas ${r.icon} text-sm mb-1 block ${state.selectedAspectRatio===r.id ? 'text-accent-cyan' : 'text-txt-tertiary'}"></i>
                    <span class="text-[10px] font-medium ${state.selectedAspectRatio===r.id ? 'text-accent-cyan' : 'text-txt-secondary'}">${r.label}</span>
                  </button>
                `).join('')}
              </div>
            </div>
          </div>
        </div>
        
        <!-- API Configuration -->
        <div class="mb-8">
          <h3 class="text-xs text-txt-tertiary font-semibold uppercase tracking-wider mb-3">API Configuration</h3>
          <div class="glass-card p-4 space-y-4">
            <div>
              <label class="text-xs text-txt-secondary mb-1.5 block font-medium">OpenRouter API Key</label>
              <input type="password" class="input-field text-sm" placeholder="sk-or-..." value="sk-or-••••••••••••">
              <p class="text-[10px] text-txt-tertiary mt-1">Stored securely server-side. Never exposed to the browser.</p>
            </div>
            <button onclick="showToast('API key saved!')" class="gradient-btn w-full py-2.5 rounded-xl text-white font-medium text-sm relative z-10">
              Save API Key
            </button>
          </div>
        </div>
        
        <!-- Preferences -->
        <div class="mb-8">
          <h3 class="text-xs text-txt-tertiary font-semibold uppercase tracking-wider mb-3">Preferences</h3>
          <div class="glass-card divide-y divide-white/5">
            <div class="p-4 flex items-center justify-between">
              <div>
                <p class="text-sm font-medium">Default Editor Mode</p>
                <p class="text-xs text-txt-tertiary mt-0.5">Canvas or Flow mode on open</p>
              </div>
              <span class="text-xs text-accent-purple font-medium cursor-pointer" onclick="toggleDefaultEditorMode()">${state.defaultEditorMode||'Canvas'}</span>
            </div>
            <div class="p-4 flex items-center justify-between">
              <div>
                <p class="text-sm font-medium">Auto-enhance Prompts</p>
                <p class="text-xs text-txt-tertiary mt-0.5">AI improves your prompts before generation</p>
              </div>
              <div class="w-11 h-6 rounded-full relative cursor-pointer" style="background:rgba(139,92,246,0.3)" onclick="showToast('Auto-enhance toggled!')">
                <div class="w-5 h-5 rounded-full absolute top-0.5 right-0.5 transition-all" style="background:var(--accent-purple)"></div>
              </div>
            </div>
            <div class="p-4 flex items-center justify-between">
              <div>
                <p class="text-sm font-medium">SFX Text Mode</p>
                <p class="text-xs text-txt-tertiary mt-0.5">Route sound effects to Sourceful for text accuracy</p>
              </div>
              <div class="w-11 h-6 rounded-full relative cursor-pointer" style="background:rgba(255,255,255,0.08)" onclick="state.sfxMode=!state.sfxMode; renderApp();">
                <div class="w-5 h-5 rounded-full absolute top-0.5 transition-all" style="background:var(--text-tertiary);${state.sfxMode ? 'right:0.125rem;background:var(--accent-purple)' : 'left:0.125rem'}"></div>
              </div>
            </div>
            <div class="p-4 flex items-center justify-between">
              <div>
                <p class="text-sm font-medium">Show Prompt History</p>
                <p class="text-xs text-txt-tertiary mt-0.5">View prompts used for each panel</p>
              </div>
              <span class="text-xs text-accent-cyan font-medium">Always on</span>
            </div>
          </div>
        </div>

        <!-- Negative Prompt -->
        <div class="mb-8">
          <h3 class="text-xs text-txt-tertiary font-semibold uppercase tracking-wider mb-3">Global Negative Prompt</h3>
          <div class="glass-card p-4">
            <textarea id="globalNegative" class="input-field text-xs" rows="3" style="padding:10px 12px;resize:none;line-height:1.6">${state.negativePrompt}</textarea>
            <p class="text-[10px] text-txt-tertiary mt-1.5">Applied to every generation automatically. Keep "large anime eyes" to enforce manhwa style.</p>
            <button onclick="state.negativePrompt=document.getElementById('globalNegative')?.value||state.negativePrompt; showToast('Negative prompt saved!')" class="text-xs text-accent-purple font-medium mt-2">Save Changes</button>
          </div>
        </div>
        
        <!-- About -->
        <div>
          <h3 class="text-xs text-txt-tertiary font-semibold uppercase tracking-wider mb-3">About</h3>
          <div class="glass-card p-4 space-y-2">
            <div class="flex justify-between"><span class="text-sm text-txt-secondary">Version</span><span class="text-sm font-medium">1.0.0 (MVP)</span></div>
            <div class="flex justify-between"><span class="text-sm text-txt-secondary">Platform</span><span class="text-sm font-medium">Cloudflare Pages</span></div>
            <div class="flex justify-between"><span class="text-sm text-txt-secondary">AI Engine</span><span class="text-sm font-medium">OpenRouter</span></div>
          </div>
        </div>
      </div>
    </div>
  `;
}

// ===== RENDER: SHARE MODAL =====
function renderShareModal() {
  return `
    <div class="modal-overlay" id="shareModal" onclick="closeShareModal()">
      <div class="modal-content" onclick="event.stopPropagation()">
        <div class="flex items-center justify-between mb-5">
          <h3 class="text-lg font-bold">Share & Export</h3>
          <button onclick="closeShareModal()" class="text-txt-tertiary hover:text-txt-primary"><i class="fas fa-times"></i></button>
        </div>
        
        <!-- Share Link -->
        <div class="mb-5">
          <p class="text-xs text-txt-tertiary font-semibold uppercase tracking-wider mb-2">Shareable Link</p>
          <div class="flex gap-2">
            <a href="${window.location.origin}/share/xK9mP2q" target="_blank" class="input-field text-sm flex-1 truncate" style="padding:10px 14px;text-decoration:none;color:var(--accent-cyan)">
              ${window.location.origin}/share/xK9mP2q
            </a>
            <button onclick="navigator.clipboard?.writeText(window.location.origin+'/share/xK9mP2q'); showToast('Link copied to clipboard!')" class="gradient-btn px-4 py-2 rounded-xl text-white text-sm font-medium relative z-10">
              <i class="fas fa-copy"></i>
            </button>
          </div>
        </div>
        
        <!-- Export Options -->
        <div>
          <p class="text-xs text-txt-tertiary font-semibold uppercase tracking-wider mb-3">Export As</p>
          <div class="space-y-2">
            <button onclick="showToast('Exporting as PNG...'); closeShareModal()" class="w-full p-3.5 rounded-xl bg-bg-primary border border-white/5 flex items-center gap-3 hover:bg-white/5 transition text-left">
              <div class="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center"><i class="fas fa-image text-green-400"></i></div>
              <div>
                <p class="text-sm font-medium">PNG Images</p>
                <p class="text-xs text-txt-tertiary">Individual panel images</p>
              </div>
            </button>
            <button onclick="showToast('Exporting as long image...'); closeShareModal()" class="w-full p-3.5 rounded-xl bg-bg-primary border border-white/5 flex items-center gap-3 hover:bg-white/5 transition text-left">
              <div class="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center"><i class="fas fa-arrows-alt-v text-blue-400"></i></div>
              <div>
                <p class="text-sm font-medium">Webtoon Strip</p>
                <p class="text-xs text-txt-tertiary">Single vertical scroll image</p>
              </div>
            </button>
            <button onclick="showToast('Exporting as PDF...'); closeShareModal()" class="w-full p-3.5 rounded-xl bg-bg-primary border border-white/5 flex items-center gap-3 hover:bg-white/5 transition text-left">
              <div class="w-10 h-10 rounded-lg bg-red-500/10 flex items-center justify-center"><i class="fas fa-file-pdf text-red-400"></i></div>
              <div>
                <p class="text-sm font-medium">PDF Document</p>
                <p class="text-xs text-txt-tertiary">Print-ready comic pages</p>
              </div>
            </button>
            <button onclick="closeShareModal(); setTimeout(()=>openQuickShare(), 300)" class="w-full p-3.5 rounded-xl bg-bg-primary border border-white/5 flex items-center gap-3 hover:bg-white/5 transition text-left">
              <div class="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center"><i class="fas fa-bolt text-purple-400"></i></div>
              <div>
                <p class="text-sm font-medium">Quick Share <span class="text-[10px] px-1.5 py-0.5 rounded-full bg-accent-purple/20 text-accent-purple font-bold ml-1">NEW</span></p>
                <p class="text-xs text-txt-tertiary">Social-media-ready teaser strip</p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
}

// ===== INTERACTION HANDLERS =====
function toggleMenu() {
  state.menuOpen = !state.menuOpen;
  renderApp();
}

function toggleBottomSheet() {
  state.bottomSheetOpen = !state.bottomSheetOpen;
  const sheet = document.getElementById('dashboardSheet');
  if (sheet) sheet.classList.toggle('open');
}

function switchMode(mode) {
  state.editorMode = mode;
  renderApp();
}

function selectPanel(num) {
  state.selectedPanel = num;
  renderApp();
}

function addNewPanel() {
  if (panelData.length >= 28) {
    showToast('Maximum 28 panels per episode!', 'fa-exclamation-triangle');
    return;
  }
  const newPanel = {
    id: Date.now(),
    image: `/static/img/panels/${((panelData.length) % 6) + 1}.jpg`,
    prompt: '',
    bubbles: []
  };
  panelData.push(newPanel);
  state.selectedPanel = panelData.length;
  renderApp();
  showToast(`Panel ${panelData.length} added!`, 'fa-plus');
}

function setTool(tool) {
  if (tool === 'undo') { showToast('Undo'); return; }
  if (tool === 'redo') { showToast('Redo'); return; }
  if (tool === 'bubble') {
    if (!state.panelEditorOpen) { showToast('Tap a panel first, then add bubbles'); }
    else { state.placingBubble = true; showToast('Tap anywhere on the panel to place a bubble', 'fa-comment'); }
    state.activeTool = tool;
    renderApp(); return;
  }
  if (tool === 'storymode') { openStoryMode(); return; }
  if (tool === 'sketch') { openSketch(); return; }
  if (tool === 'more') { openEditorMoreOptions(); return; }
  state.activeTool = tool;
  renderApp();
}

function toggleChip(category, value) {
  state.selectedChips[category] = state.selectedChips[category] === value ? null : value;
  renderApp();
}

function toggleCharacter(id) {
  const idx = state.selectedCharacters.indexOf(id);
  if (idx > -1) state.selectedCharacters.splice(idx, 1);
  else state.selectedCharacters.push(id);
  renderApp();
}

function expandPromptOptions(show) {
  state.promptExpanded = show;
  const el = document.getElementById('promptOptions');
  if (el) {
    el.style.maxHeight = show ? '300px' : '0';
    el.style.opacity = show ? '1' : '0';
  }
}

async function simulateGenerate() {
  if (state.generating) return;
  
  const promptInput = document.getElementById('promptInput');
  const userPrompt = promptInput?.value?.trim() || '';
  if (!userPrompt) { showToast('Describe what you want to see!', 'fa-exclamation-triangle'); return; }
  
  state.generating = true;
  state.promptExpanded = false;
  
  // Collapse prompt options
  const optionsEl = document.getElementById('promptOptions');
  if (optionsEl) { optionsEl.style.maxHeight = '0'; optionsEl.style.opacity = '0'; }
  
  // Create the prompt building overlay
  const overlay = document.createElement('div');
  overlay.id = 'generateOverlay';
  overlay.style.cssText = 'position:fixed;inset:0;z-index:100;background:rgba(11,11,13,0.95);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px;opacity:0;transition:opacity 0.3s ease';
  document.body.appendChild(overlay);
  requestAnimationFrame(() => overlay.style.opacity = '1');
  
  // Build the enhancement steps
  const steps = [];
  
  // Step 1: User prompt
  steps.push({ icon: 'fa-pen', label: 'Your prompt', text: userPrompt, color: '#F2F2F2' });
  
  // Step 2: Character injection
  if (state.selectedCharacters.length > 0) {
    const charDescs = state.selectedCharacters.map(id => {
      const ch = characters.find(c => c.id === id);
      return ch ? `${ch.name}: ${ch.desc}` : '';
    }).filter(Boolean);
    steps.push({ icon: 'fa-user', label: 'Character injection', text: charDescs.join(' | '), color: '#06B6D4' });
  }
  
  // Step 3: Composition
  if (state.selectedChips.composition) {
    const compMap = {
      'Close-up': 'extreme close-up shot, face filling frame, detailed expression',
      'Medium Shot': 'medium shot from waist up, balanced composition',
      'Wide Shot': 'wide establishing shot, full environment visible',
      'Action Shot': 'dynamic action pose, motion lines, dramatic perspective',
      'Over Shoulder': 'over-the-shoulder perspective, depth of field',
      'Bird\'s Eye': 'top-down bird\'s eye view, looking down at scene',
      'Low Angle': 'low angle looking up, dramatic and imposing',
      'Split Panel': 'split composition, two contrasting scenes',
      'Silhouette': 'silhouette against bright background, dramatic contrast',
    };
    steps.push({ icon: 'fa-camera', label: `Composition: ${state.selectedChips.composition}`, text: compMap[state.selectedChips.composition] || state.selectedChips.composition, color: '#8B5CF6' });
  }
  
  // Step 4: Mood
  if (state.selectedChips.mood) {
    const moodMap = {
      'Dramatic': 'dramatic lighting, high contrast, intense shadows, cinematic',
      'Tender': 'soft warm lighting, gentle tones, intimate atmosphere',
      'Intense': 'harsh lighting, speed lines, impact effects, high energy',
      'Comedic': 'bright even lighting, exaggerated expression, light-hearted',
      'Mysterious': 'foggy, muted colors, obscured details, eerie atmosphere',
      'Epic': 'grand scale, sweeping vista, dramatic sky, awe-inspiring',
      'Melancholy': 'muted desaturated colors, rain or overcast, isolated',
      'Romantic': 'warm golden hour, soft focus, cherry blossoms or flowers',
    };
    steps.push({ icon: 'fa-masks-theater', label: `Mood: ${state.selectedChips.mood}`, text: moodMap[state.selectedChips.mood] || state.selectedChips.mood, color: '#F59E0B' });
  }

  // Step 5: Scene
  if (state.selectedChips.scene) {
    steps.push({ icon: 'fa-mountain-sun', label: `Scene: ${state.selectedChips.scene}`, text: `${state.selectedChips.scene.toLowerCase()} environment, detailed background`, color: '#10B981' });
  }

  // Step 6: Panel type
  if (state.selectedChips.panelType) {
    const typeMap = {
      'Dialog': 'conversational pose, speech bubble space reserved',
      'Action': 'dynamic movement, motion blur, impact effects',
      'Reveal': 'dramatic wide shot, sense of scale and wonder',
      'Emotional': 'close-up on face, detailed expression, emotional impact',
      'Transition': 'establishing shot, scene change indicator',
      'Flashback': 'desaturated sepia tones, soft vignette, memory aesthetic',
      'Cliffhanger': 'dramatic angle, partial reveal, tension building',
    };
    steps.push({ icon: 'fa-film', label: `Panel: ${state.selectedChips.panelType}`, text: typeMap[state.selectedChips.panelType] || state.selectedChips.panelType, color: '#EC4899' });
  }
  
  // Always: Style enforcement
  steps.push({ icon: 'fa-shield-halved', label: 'Style enforcement (always active)', text: 'Korean manhwa webtoon style. Naturally proportioned eyes (NOT large anime). Semi-realistic, clean linework, soft cel-shading.', color: '#8B5CF6' });
  
  // Always: Negative prompt — shown in UI but sent separately to the API, NOT concatenated into the positive prompt
  steps.push({ icon: 'fa-ban', label: 'Negative prompt (always active)', text: 'large anime eyes, chibi, manga style, cartoon, 3D render, photorealistic, blurry, deformed, watermark', color: '#EF4444', isNegative: true });
  
  // Render the overlay content
  overlay.innerHTML = `
    <div style="width:100%;max-width:380px">
      <div class="flex items-center gap-3 mb-6">
        <div class="w-10 h-10 rounded-xl generating flex items-center justify-center" style="background:rgba(139,92,246,0.2)">
          <i class="fas fa-wand-magic-sparkles text-accent-purple"></i>
        </div>
        <div>
          <p class="font-bold text-base">Building Enhanced Prompt</p>
          <p class="text-xs text-txt-tertiary">AI is optimizing your request...</p>
        </div>
      </div>
      <div id="promptSteps" class="space-y-0"></div>
      <div id="finalPromptArea" class="mt-4 hidden">
        <div class="p-4 rounded-xl" style="background:var(--bg-secondary);border:1px solid var(--accent-purple);box-shadow:0 0 20px rgba(139,92,246,0.15)">
          <p class="text-[10px] text-accent-purple font-semibold uppercase tracking-wider mb-2"><i class="fas fa-paper-plane mr-1"></i>Sending to AI</p>
          <p id="finalPromptText" class="text-xs text-txt-secondary leading-relaxed"></p>
        </div>
      </div>
    </div>
  `;
  
  // Animate steps appearing one by one
  const stepsContainer = document.getElementById('promptSteps');
  let delay = 400;
  
  steps.forEach((step, i) => {
    setTimeout(() => {
      const stepEl = document.createElement('div');
      stepEl.className = 'flex items-start gap-3 py-2.5';
      stepEl.style.cssText = 'opacity:0;transform:translateY(10px);transition:all 0.3s ease;border-bottom:1px solid rgba(255,255,255,0.03)';
      stepEl.innerHTML = `
        <div class="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5" style="background:${step.color}15">
          <i class="fas ${step.icon} text-xs" style="color:${step.color}"></i>
        </div>
        <div class="min-w-0">
          <p class="text-[11px] font-semibold" style="color:${step.color}"><i class="fas fa-check-circle mr-1 text-[9px]"></i>${step.label}</p>
          <p class="text-xs text-txt-secondary mt-0.5 leading-relaxed">${step.text}</p>
        </div>
      `;
      stepsContainer.appendChild(stepEl);
      requestAnimationFrame(() => { stepEl.style.opacity = '1'; stepEl.style.transform = 'translateY(0)'; });
    }, delay);
    delay += 600;
  });
  
  // Show final combined prompt (positive only — negative is sent separately in the API body)
  setTimeout(() => {
    const finalArea = document.getElementById('finalPromptArea');
    const finalText = document.getElementById('finalPromptText');
    if (finalArea && finalText) {
      const combined = steps.filter(s => !s.isNegative).map(s => s.text).join('. ');
      finalText.textContent = combined;
      finalArea.classList.remove('hidden');
      finalArea.style.cssText = 'opacity:0;transform:translateY(10px);transition:all 0.4s ease;margin-top:16px';
      requestAnimationFrame(() => { finalArea.style.opacity = '1'; finalArea.style.transform = 'translateY(0)'; });
    }
  }, delay);
  
  // Show generating state & fire real API call
  setTimeout(async () => {
    const finalArea = document.getElementById('finalPromptArea');
    if (finalArea) {
      const genStatus = document.createElement('div');
      genStatus.id = 'genStatusMsg';
      genStatus.className = 'mt-4 text-center';
      genStatus.innerHTML = `
        <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full generating" style="background:rgba(139,92,246,0.15)">
          <i class="fas fa-spinner fa-spin text-accent-purple text-sm"></i>
          <span class="text-sm font-medium gradient-text">Generating panel...</span>
        </div>
      `;
      genStatus.style.cssText = 'opacity:0;transition:opacity 0.3s ease';
      finalArea.after(genStatus);
      requestAnimationFrame(() => genStatus.style.opacity = '1');
    }

    // Build chips array
    const chips = Object.values(state.selectedChips).filter(Boolean);
    
    // Build character descriptions
    const charDescs = state.selectedCharacters.map(id => {
      const ch = characters.find(c => c.id === id);
      return ch ? `${ch.name}: ${ch.desc}` : '';
    }).filter(Boolean);

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: userPrompt,
          style: state.selectedStyle,
          model: state.selectedModel,
          aspectRatio: state.selectedAspectRatio,
          negativePrompt: state.negativePrompt || undefined,
          chips,
          characters: charDescs,
        }),
      });

      const data = await res.json();

      if (!res.ok || data.error) {
        // API key not set yet (503) or auth error (401) → fall back to local placeholder rotation
        if (res.status === 401 || res.status === 503) {
          showToast(res.status === 503 ? 'Add your OpenRouter API key to generate! 🔑' : 'API key invalid — check settings', 'fa-key');
          // Still rotate placeholder so UI feels responsive
          const currentIdx = state.selectedPanel - 1;
          const newPanelIdx = (currentIdx + 3) % 7;
          if (panelData[currentIdx]) {
            panelData[currentIdx].image = `/static/img/panels/${newPanelIdx + 1}.jpg`;
            panelData[currentIdx].prompt = userPrompt;
          }
        } else {
          showToast(data.error || 'Generation failed — try again', 'fa-exclamation-triangle');
        }
      } else {
        // Real image — update panel with base64 data URL
        const currentIdx = state.selectedPanel - 1;
        if (panelData[currentIdx]) {
          panelData[currentIdx].image = data.imageUrl;
          panelData[currentIdx].prompt = userPrompt;
        }
        showToast('Panel generated! ✨', 'fa-sparkles');
      }
    } catch (err) {
      // Network failure — rotate placeholder
      console.error('Generate error:', err);
      const currentIdx = state.selectedPanel - 1;
      const newPanelIdx = (currentIdx + 3) % 7;
      if (panelData[currentIdx]) {
        panelData[currentIdx].image = `/static/img/panels/${newPanelIdx + 1}.jpg`;
        panelData[currentIdx].prompt = userPrompt;
      }
      showToast('Network error — using placeholder', 'fa-wifi');
    }

    // Fade out overlay
    overlay.style.opacity = '0';
    setTimeout(() => {
      overlay.remove();
      state.generating = false;
      renderApp();
    }, 400);
  }, delay + 800);
}

function showShareModal() {
  const modal = document.getElementById('shareModal');
  if (modal) modal.classList.add('open');
}

function closeShareModal() {
  const modal = document.getElementById('shareModal');
  if (modal) modal.classList.remove('open');
}

// ===== PANEL EDITOR =====
function openPanelEditor(panelId) {
  state.panelEditorOpen = true;
  state.editingPanelId = panelId;
  state.placingBubble = false;
  state.editingBubbleId = null;
  state.activeTool = 'select';
  renderApp();
  
  // Animate in
  requestAnimationFrame(() => {
    const editor = document.getElementById('panelEditorOverlay');
    if (editor) editor.classList.add('open');
  });
}

function closePanelEditor() {
  const editor = document.getElementById('panelEditorOverlay');
  if (editor) editor.classList.remove('open');
  setTimeout(() => {
    state.panelEditorOpen = false;
    state.editingPanelId = null;
    state.placingBubble = false;
    state.editingBubbleId = null;
    renderApp();
  }, 300);
}

function handlePanelTap(e) {
  if (!state.placingBubble) return;
  
  const panelImg = document.getElementById('panelEditorImage');
  if (!panelImg) return;
  
  const rect = panelImg.getBoundingClientRect();
  const x = ((e.clientX - rect.left) / rect.width * 100).toFixed(1);
  const y = ((e.clientY - rect.top) / rect.height * 100).toFixed(1);
  
  const panel = panelData.find(p => p.id === state.editingPanelId);
  if (!panel) return;
  
  const newBubble = {
    text: 'New text...',
    x: parseFloat(x),
    y: parseFloat(y),
    type: 'speech',
    id: Date.now()
  };
  
  panel.bubbles.push(newBubble);
  state.placingBubble = false;
  state.editingBubbleId = newBubble.id;
  state.activeTool = 'select';
  showToast('Bubble added! Tap it to edit text.', 'fa-comment');
  renderPanelEditorBubbles();
}

function editBubbleText(bubbleId) {
  const panel = panelData.find(p => p.id === state.editingPanelId);
  if (!panel) return;
  const bubble = panel.bubbles.find(b => b.id === bubbleId);
  if (!bubble) return;
  
  state.editingBubbleId = bubbleId;
  
  // Show inline editor
  const el = document.getElementById(`bubble-${bubbleId}`);
  if (!el) return;
  
  const currentText = bubble.text;
  el.innerHTML = `
    <textarea id="bubbleTextInput" 
      style="background:transparent;border:none;outline:none;color:#1a1a2e;font-size:11px;font-weight:500;width:100%;min-height:30px;resize:none;font-family:Inter,sans-serif;line-height:1.4"
      onblur="saveBubbleText(${bubbleId})"
      onkeydown="if(event.key==='Enter'&&!event.shiftKey){event.preventDefault();saveBubbleText(${bubbleId})}"
    >${currentText}</textarea>
  `;
  const textarea = document.getElementById('bubbleTextInput');
  if (textarea) { textarea.focus(); textarea.select(); }
}

function saveBubbleText(bubbleId) {
  const textarea = document.getElementById('bubbleTextInput');
  if (!textarea) return;
  
  const panel = panelData.find(p => p.id === state.editingPanelId);
  if (!panel) return;
  const bubble = panel.bubbles.find(b => b.id === bubbleId);
  if (!bubble) return;
  
  bubble.text = textarea.value || 'New text...';
  state.editingBubbleId = null;
  renderPanelEditorBubbles();
}

function changeBubbleType(bubbleId, type) {
  const panel = panelData.find(p => p.id === state.editingPanelId);
  if (!panel) return;
  const bubble = panel.bubbles.find(b => b.id === bubbleId);
  if (!bubble) return;
  bubble.type = type;
  renderPanelEditorBubbles();
  showToast(`Bubble style: ${type}`);
}

function deleteBubble(bubbleId) {
  const panel = panelData.find(p => p.id === state.editingPanelId);
  if (!panel) return;
  panel.bubbles = panel.bubbles.filter(b => b.id !== bubbleId);
  state.editingBubbleId = null;
  renderPanelEditorBubbles();
  showToast('Bubble removed');
}

function renderPanelEditorBubbles() {
  const container = document.getElementById('panelBubblesContainer');
  if (!container) return;
  const panel = panelData.find(p => p.id === state.editingPanelId);
  if (!panel) return;
  
  container.innerHTML = panel.bubbles.map(b => `
    <div id="bubble-${b.id || 0}" class="speech-bubble ${b.type}" 
      style="left:${b.x}%;top:${b.y}%;pointer-events:all;cursor:pointer;${state.editingBubbleId === b.id ? 'outline:2px solid var(--accent-purple);outline-offset:2px;' : ''}"
      onclick="event.stopPropagation(); editBubbleText(${b.id || 0})"
      draggable="false">${b.text}</div>
  `).join('');
  
  // Make bubbles draggable
  panel.bubbles.forEach(b => {
    const el = document.getElementById(`bubble-${b.id || 0}`);
    if (!el) return;
    makeDraggable(el, b);
  });
}

function makeDraggable(el, bubble) {
  let startX, startY, origX, origY;
  
  const onStart = (e) => {
    e.preventDefault();
    const touch = e.touches ? e.touches[0] : e;
    startX = touch.clientX;
    startY = touch.clientY;
    origX = bubble.x;
    origY = bubble.y;
    el.style.zIndex = '10';
    el.style.transition = 'none';
    
    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseup', onEnd);
    document.addEventListener('touchmove', onMove, { passive: false });
    document.addEventListener('touchend', onEnd);
  };
  
  const onMove = (e) => {
    e.preventDefault();
    const touch = e.touches ? e.touches[0] : e;
    const panelImg = document.getElementById('panelEditorImage');
    if (!panelImg) return;
    const rect = panelImg.getBoundingClientRect();
    
    const dx = (touch.clientX - startX) / rect.width * 100;
    const dy = (touch.clientY - startY) / rect.height * 100;
    
    bubble.x = Math.max(0, Math.min(85, origX + dx));
    bubble.y = Math.max(0, Math.min(85, origY + dy));
    
    el.style.left = bubble.x + '%';
    el.style.top = bubble.y + '%';
  };
  
  const onEnd = () => {
    el.style.zIndex = '';
    el.style.transition = '';
    document.removeEventListener('mousemove', onMove);
    document.removeEventListener('mouseup', onEnd);
    document.removeEventListener('touchmove', onMove);
    document.removeEventListener('touchend', onEnd);
  };
  
  el.addEventListener('mousedown', (e) => { if (e.detail >= 2) return; onStart(e); });
  el.addEventListener('touchstart', onStart, { passive: false });
}

function renderPanelEditor() {
  if (!state.panelEditorOpen) return '';
  const panel = panelData.find(p => p.id === state.editingPanelId);
  if (!panel) return '';
  
  // Ensure all bubbles have IDs
  panel.bubbles.forEach((b, i) => { if (!b.id) b.id = Date.now() + i; });
  
  const bubbleTypes = ['speech', 'thought', 'shout'];
  const selectedBubble = panel.bubbles.find(b => b.id === state.editingBubbleId);
  
  return `
    <div class="modal-overlay open" id="panelEditorOverlay" style="background:rgba(11,11,13,0.97);padding:0;flex-direction:column">
      <div style="width:100%;max-width:430px;height:100%;display:flex;flex-direction:column;margin:0 auto" onclick="event.stopPropagation()">
        <!-- Header -->
        <div class="page-header" style="padding:14px 16px;flex-shrink:0">
          <button class="header-btn" style="width:36px;height:36px" onclick="closePanelEditor()">
            <i class="fas fa-arrow-left text-sm"></i>
          </button>
          <h1 class="text-base font-bold">Panel ${panelData.indexOf(panel) + 1} Editor</h1>
          <div class="flex gap-2">
            <button class="header-btn ${state.placingBubble ? '' : ''}" style="width:36px;height:36px;${state.placingBubble ? 'background:var(--accent-purple);color:white' : ''}" 
              onclick="state.placingBubble=!state.placingBubble; renderApp(); if(state.placingBubble) showToast('Tap on panel to place bubble','fa-comment');">
              <i class="fas fa-comment text-sm"></i>
            </button>
            <button class="header-btn" style="width:36px;height:36px" onclick="closePanelEditor()">
              <i class="fas fa-check text-sm text-green-400"></i>
            </button>
          </div>
        </div>
        
        <!-- Panel Image with Bubbles -->
        <div class="flex-1 overflow-auto px-4 pb-4">
          <div class="relative rounded-xl overflow-hidden" style="border:1px solid var(--border-subtle)" 
            onclick="handlePanelTap(event)" id="panelEditorArea">
            <img id="panelEditorImage" src="${panel.image}" class="w-full block" alt="Panel" style="${state.placingBubble ? 'cursor:crosshair' : ''}">
            <div id="panelBubblesContainer" class="absolute inset-0">
              ${panel.bubbles.map(b => `
                <div id="bubble-${b.id}" class="speech-bubble ${b.type}" 
                  style="left:${b.x}%;top:${b.y}%;pointer-events:all;cursor:pointer;${state.editingBubbleId === b.id ? 'outline:2px solid var(--accent-purple);outline-offset:2px;' : ''}"
                  onclick="event.stopPropagation(); editBubbleText(${b.id})">${b.text}</div>
              `).join('')}
            </div>
            ${state.placingBubble ? `
              <div class="absolute inset-0 flex items-center justify-center" style="background:rgba(139,92,246,0.08);pointer-events:none">
                <div class="px-4 py-2 rounded-full" style="background:var(--glass-bg);border:1px solid var(--accent-purple)">
                  <p class="text-xs font-medium text-accent-purple"><i class="fas fa-plus mr-1"></i>Tap to place bubble</p>
                </div>
              </div>
            ` : ''}
          </div>
          
          <!-- Bubble Controls (when a bubble is selected) -->
          ${selectedBubble ? `
            <div class="glass-card p-4 mt-3">
              <div class="flex items-center justify-between mb-3">
                <p class="text-xs text-txt-secondary font-semibold">Edit Bubble</p>
                <button onclick="deleteBubble(${selectedBubble.id})" class="text-xs text-red-400 hover:text-red-300"><i class="fas fa-trash mr-1"></i>Delete</button>
              </div>
              <div class="flex gap-2 mb-3">
                ${bubbleTypes.map(t => `
                  <button onclick="changeBubbleType(${selectedBubble.id}, '${t}')" 
                    class="chip ${selectedBubble.type === t ? 'selected' : ''}" style="font-size:11px">
                    <i class="fas ${t === 'speech' ? 'fa-comment' : t === 'thought' ? 'fa-cloud' : 'fa-bolt'} text-[10px]"></i>${t}
                  </button>
                `).join('')}
              </div>
              <p class="text-[10px] text-txt-tertiary"><i class="fas fa-arrows-alt mr-1"></i>Drag bubble to reposition</p>
            </div>
          ` : ''}
          
          <!-- Panel Info -->
          <div class="glass-card p-3 mt-3">
            <p class="text-[10px] text-txt-tertiary font-semibold uppercase tracking-wider mb-1">Prompt used</p>
            <p class="text-xs text-txt-secondary">${panel.prompt}</p>
            <div class="flex items-center gap-4 mt-2">
              <span class="text-[10px] text-txt-tertiary"><i class="fas fa-comment mr-1"></i>${panel.bubbles.length} bubbles</span>
              <span class="text-[10px] text-txt-tertiary"><i class="fas fa-image mr-1"></i>Panel ${panelData.indexOf(panel) + 1} of ${panelData.length}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

// ===== CREATE TOON FLOW =====
function openCreateModal() {
  state.createModal = true;
  state.createStep = 1;
  state.newToon = { title: '', genre: null, coverPrompt: '', coverGenerating: false, coverReady: false, coverUrl: null };
  const modal = document.getElementById('createModal');
  if (modal) modal.classList.add('open');
  else renderApp();
}

function closeCreateModal() {
  state.createModal = false;
  const modal = document.getElementById('createModal');
  if (modal) modal.classList.remove('open');
}

function setCreateGenre(genre) {
  state.newToon.genre = genre;
  const chips = document.querySelectorAll('.create-genre-chip');
  chips.forEach(c => {
    if (c.dataset.genre === genre) c.classList.add('selected');
    else c.classList.remove('selected');
  });
}

function goCreateStep(step) {
  if (step === 2) {
    const titleInput = document.getElementById('newToonTitle');
    if (titleInput) state.newToon.title = titleInput.value;
    if (!state.newToon.title.trim()) { showToast('Give your toon a name!', 'fa-exclamation-triangle'); return; }
    if (!state.newToon.genre) { showToast('Pick a genre!', 'fa-exclamation-triangle'); return; }
  }
  state.createStep = step;

  // Update step content
  const content = document.getElementById('createStepContent');
  if (content) {
    content.style.opacity = '0';
    content.style.transform = 'translateX(20px)';
    setTimeout(() => {
      content.innerHTML = getCreateStepHTML(step);
      requestAnimationFrame(() => {
        content.style.opacity = '1';
        content.style.transform = 'translateX(0)';
      });
    }, 200);
  }

  // Update step indicator dots
  const stepLabels = ['Details', 'Cover Art', 'Ready!'];
  const indicator = document.getElementById('createStepIndicator');
  if (indicator) {
    indicator.innerHTML = [1,2,3].map(s => `
      <div class="flex items-center gap-2 ${s <= step ? '' : 'opacity-40'}">
        <div class="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold
          ${s < step ? 'bg-green-500/20 text-green-400' : s === step ? 'bg-accent-purple/20 text-accent-purple' : 'bg-white/5 text-txt-tertiary'}">
          ${s < step ? '<i class="fas fa-check text-[8px]"></i>' : s}
        </div>
        <span class="text-[11px] font-medium ${s === step ? 'text-txt-primary' : 'text-txt-tertiary'}">${stepLabels[s-1]}</span>
      </div>
      ${s < 3 ? '<div class="flex-1 h-px" style="background:var(--glass-border)"></div>' : ''}
    `).join('');
  }

  // Update nav buttons
  const nav = document.getElementById('createNavButtons');
  if (nav) {
    nav.innerHTML = `
      ${step > 1 ? `
        <button onclick="goCreateStep(${step - 1})" class="flex-1 py-3 rounded-xl bg-bg-primary border border-white/5 text-txt-secondary font-medium text-sm hover:bg-white/5 transition">
          <i class="fas fa-arrow-left mr-2"></i>Back
        </button>` : ''}
      ${step === 1 ? `
        <button onclick="goCreateStep(2)" class="flex-1 gradient-btn py-3 rounded-xl text-white font-semibold text-sm relative z-10">
          Next: Cover Art<i class="fas fa-arrow-right ml-2"></i>
        </button>` : step === 2 ? `
        <button onclick="goCreateStep(3)" class="flex-1 gradient-btn py-3 rounded-xl text-white font-semibold text-sm relative z-10">
          ${state.newToon.coverReady ? 'Next: Finish →' : 'Skip Cover →'}
        </button>` : `
        <button onclick="finishCreateToon()" class="flex-1 gradient-btn py-3 rounded-xl text-white font-semibold text-sm relative z-10">
          <i class="fas fa-rocket mr-2"></i>Start Creating!
        </button>`}
    `;
  }
}

function generateCover() {
  const promptInput = document.getElementById('coverPromptInput');
  if (promptInput) state.newToon.coverPrompt = promptInput.value;
  if (!state.newToon.coverPrompt.trim()) {
    showToast('Describe your cover scene!', 'fa-exclamation-triangle');
    return;
  }
  state.newToon.coverGenerating = true;
  
  // Update UI to show generating state
  const previewArea = document.getElementById('coverPreview');
  const genBtn = document.getElementById('coverGenBtn');
  if (previewArea) previewArea.innerHTML = `
    <div class="flex flex-col items-center justify-center gap-2 h-28">
      <div class="w-12 h-12 rounded-2xl generating flex items-center justify-center" style="background:rgba(139,92,246,0.15)">
        <i class="fas fa-wand-magic-sparkles text-accent-purple text-lg fa-spin"></i>
      </div>
      <p class="text-xs font-medium gradient-text">Generating...</p>
    </div>`;
  if (genBtn) { genBtn.disabled = true; genBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Generating...'; }
  
  // Call real API for cover generation
  (async () => {
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: state.newToon.coverPrompt + ` Cover art for "${state.newToon.title}" ${state.newToon.genre} webtoon. Portrait composition, dynamic title card aesthetic.`,
          title: state.newToon.title,
          genre: state.newToon.genre,
          style: state.selectedStyle,
          model: state.selectedModel,
          aspectRatio: '9:16',
          imageSize: '2K',
        }),
      });
      const data = await res.json();

      state.newToon.coverGenerating = false;
      state.newToon.coverReady = true;

      const imgSrc = (res.ok && data.imageUrl)
        ? data.imageUrl
        : `/static/img/covers/${Math.floor(Math.random() * 7) + 1}.jpg`;

      // Store cover URL on state so finishCreateToon can use it
      state.newToon.coverUrl = imgSrc;

      if (previewArea) previewArea.innerHTML = `
        <div class="relative rounded-xl overflow-hidden h-28" style="border:2px solid var(--accent-purple);box-shadow:0 0 20px rgba(139,92,246,0.3)">
          <img src="${imgSrc}" class="w-full h-full object-cover" alt="Generated Cover">
          <div class="absolute bottom-0 inset-x-0 px-2 py-1.5 bg-gradient-to-t from-black/80 to-transparent">
            <p class="text-[10px] text-green-400 font-medium"><i class="fas fa-check-circle mr-1"></i>Ready!</p>
          </div>
        </div>`;
      if (genBtn) { genBtn.disabled = false; genBtn.innerHTML = '<i class="fas fa-refresh mr-2"></i>Regenerate'; }
      // Flip nav button to "Next: Finish →" now that cover is ready
      const nav = document.getElementById('createNavButtons');
      if (nav) {
        nav.innerHTML = `
          <button onclick="goCreateStep(2)" class="flex-1 py-3 rounded-xl bg-bg-primary border border-white/5 text-txt-secondary font-medium text-sm hover:bg-white/5 transition">
            <i class="fas fa-arrow-left mr-2"></i>Back
          </button>
          <button onclick="goCreateStep(3)" class="flex-1 gradient-btn py-3 rounded-xl text-white font-semibold text-sm relative z-10">
            Next: Finish →
          </button>`;
      }
      if (!res.ok && data.error) {
        showToast(res.status === 401 ? 'Using placeholder — add API key to enable AI covers' : (data.error || 'Using placeholder cover'), 'fa-key');
      } else {
        showToast('Cover art generated! ✨', 'fa-sparkles');
      }
    } catch (err) {
      console.error('Cover gen error:', err);
      const fallback = `/static/img/covers/${Math.floor(Math.random() * 7) + 1}.jpg`;
      state.newToon.coverUrl = fallback;
      state.newToon.coverGenerating = false;
      state.newToon.coverReady = true;
      if (previewArea) previewArea.innerHTML = `
        <div class="relative rounded-xl overflow-hidden h-28" style="border:2px solid var(--accent-purple)">
          <img src="${fallback}" class="w-full h-full object-cover" alt="Cover">
          <div class="absolute bottom-0 inset-x-0 px-2 py-1.5 bg-gradient-to-t from-black/80 to-transparent">
            <p class="text-[10px] text-yellow-400 font-medium"><i class="fas fa-exclamation-circle mr-1"></i>Placeholder</p>
          </div>
        </div>`;
      if (genBtn) { genBtn.disabled = false; genBtn.innerHTML = '<i class="fas fa-refresh mr-2"></i>Retry'; }
      // Still flip nav to "Next: Finish" — placeholder is good enough to proceed
      const nav2 = document.getElementById('createNavButtons');
      if (nav2) {
        nav2.innerHTML = `
          <button onclick="goCreateStep(2)" class="flex-1 py-3 rounded-xl bg-bg-primary border border-white/5 text-txt-secondary font-medium text-sm hover:bg-white/5 transition">
            <i class="fas fa-arrow-left mr-2"></i>Back
          </button>
          <button onclick="goCreateStep(3)" class="flex-1 gradient-btn py-3 rounded-xl text-white font-semibold text-sm relative z-10">
            Next: Finish →
          </button>`;
      }
    }
  })();
}

function skipCoverAndFinish() {
  if (!state.newToon.coverUrl) {
    state.newToon.coverUrl = `/static/img/covers/${Math.floor(Math.random() * 7) + 1}.jpg`;
    state.newToon.coverReady = true;
  }
  goCreateStep(3);
}

function finishCreateToon() {
  closeCreateModal();
  const newSeries = {
    id: seriesData.length + 1,
    title: state.newToon.title,
    subtitle: 'Ep (01)',
    lastEdited: 'Just now',
    cover: state.newToon.coverUrl || `/static/img/covers/${Math.floor(Math.random() * 7) + 1}.jpg`,
    genre: state.newToon.genre,
    episodes: 1
  };
  showToast(`"${state.newToon.title}" created! Let's build your first episode.`, 'fa-sparkles');
  setTimeout(() => navigate('series-detail', { series: newSeries }), 600);
}

function getCreateStepHTML(step) {
  if (step === 1) {
    const genres = ['Fantasy', 'Romance', 'Action', 'Sci-Fi', 'Drama', 'Horror', 'Comedy', 'Thriller', 'Slice of Life'];
    return `
      <div>
        <label class="text-xs text-txt-secondary mb-2 block font-medium">Series Title</label>
        <input type="text" id="newToonTitle" class="input-field text-lg font-semibold" placeholder="Enter your webtoon title..." 
          value="${state.newToon.title}" autofocus>
      </div>
      <div class="mt-5">
        <label class="text-xs text-txt-secondary mb-2 block font-medium">Genre</label>
        <div class="flex flex-wrap gap-2">
          ${genres.map(g => `
            <div class="chip create-genre-chip ${state.newToon.genre === g ? 'selected' : ''}" data-genre="${g}" onclick="setCreateGenre('${g}')">${g}</div>
          `).join('')}
        </div>
      </div>
    `;
  }
  if (step === 2) {
    return `
      <div class="flex items-center justify-between mb-3">
        <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent-purple/10 text-accent-purple text-xs font-medium">
          <i class="fas fa-palette"></i> ${state.newToon.title} &bull; ${state.newToon.genre}
        </div>
        <button onclick="skipCoverAndFinish()" class="text-xs text-txt-tertiary hover:text-txt-secondary transition underline underline-offset-2">Skip &rsaquo;</button>
      </div>
      <div>
        <label class="text-xs text-txt-secondary mb-2 block font-medium">Describe your cover scene <span class="text-txt-tertiary font-normal">(optional)</span></label>
        <textarea id="coverPromptInput" class="input-field resize-none" rows="2" 
          placeholder="A lone warrior on a cliff edge, overlooking a dark kingdom below...">${state.newToon.coverPrompt}</textarea>
        <p class="text-[10px] text-txt-tertiary mt-1"><i class="fas fa-magic mr-1"></i>Korean manhwa style applied automatically</p>
      </div>
      <div class="flex gap-2 mt-3">
        <div id="coverPreview" class="flex-1">
          <div class="h-28 rounded-xl border-2 border-dashed flex flex-col items-center justify-center gap-1" style="border-color:var(--border-subtle);background:var(--bg-primary)">
            <i class="fas fa-image text-xl text-txt-tertiary"></i>
            <p class="text-[10px] text-txt-tertiary">Preview</p>
          </div>
        </div>
        <div class="flex flex-col gap-2 justify-end">
          <button id="coverGenBtn" onclick="generateCover()" 
            class="gradient-btn px-4 py-2.5 rounded-xl text-white font-semibold text-xs whitespace-nowrap relative z-10">
            <i class="fas fa-wand-magic-sparkles mr-1.5"></i>Generate
          </button>
          <button onclick="skipCoverAndFinish()" 
            class="px-4 py-2.5 rounded-xl text-txt-secondary font-medium text-xs whitespace-nowrap border border-white/5 hover:bg-white/5 transition">
            <i class="fas fa-arrow-right mr-1.5"></i>Use later
          </button>
        </div>
      </div>
    `;
  }
  if (step === 3) {
    return `
      <div class="text-center">
        <div class="w-20 h-20 rounded-2xl bg-gradient-to-br from-green-500/20 to-emerald-500/20 flex items-center justify-center mx-auto mb-4">
          <i class="fas fa-check text-3xl text-green-400"></i>
        </div>
        <h3 class="text-xl font-bold mb-1">${state.newToon.title}</h3>
        <p class="text-sm text-txt-secondary">Your webtoon series is ready!</p>
        <div class="flex items-center justify-center gap-3 mt-3">
          <span class="text-xs px-3 py-1 rounded-full bg-accent-purple/15 text-accent-purple font-medium">${state.newToon.genre}</span>
          <span class="text-xs px-3 py-1 rounded-full bg-cyan-500/15 text-cyan-400 font-medium">Episode 1 ready</span>
        </div>
      </div>
      <div class="glass-card p-4 mt-5">
        <p class="text-xs text-txt-secondary font-medium mb-2">What happens next:</p>
        <div class="space-y-2">
          <div class="flex items-start gap-2.5">
            <div class="w-5 h-5 rounded-full bg-accent-purple/20 flex items-center justify-center flex-shrink-0 mt-0.5"><span class="text-[10px] text-accent-purple font-bold">1</span></div>
            <p class="text-sm text-txt-primary">Open the <strong>Hybrid Editor</strong> for Episode 1</p>
          </div>
          <div class="flex items-start gap-2.5">
            <div class="w-5 h-5 rounded-full bg-accent-purple/20 flex items-center justify-center flex-shrink-0 mt-0.5"><span class="text-[10px] text-accent-purple font-bold">2</span></div>
            <p class="text-sm text-txt-primary">Describe scenes and <strong>generate panels</strong> with AI</p>
          </div>
          <div class="flex items-start gap-2.5">
            <div class="w-5 h-5 rounded-full bg-accent-purple/20 flex items-center justify-center flex-shrink-0 mt-0.5"><span class="text-[10px] text-accent-purple font-bold">3</span></div>
            <p class="text-sm text-txt-primary">Add <strong>speech bubbles</strong> and share your story!</p>
          </div>
        </div>
      </div>
    `;
  }
  return '';
}

function renderCreateModal() {
  const stepLabels = ['Details', 'Cover Art', 'Ready!'];
  return `
    <div class="modal-overlay ${state.createModal ? 'open' : ''}" id="createModal" onclick="closeCreateModal()">
      <div class="modal-content" onclick="event.stopPropagation()" style="max-width:400px;max-height:90vh;overflow-y:auto;padding-bottom:env(safe-area-inset-bottom,16px)">
        <!-- Header -->
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-lg font-bold">New Toon</h3>
          <button onclick="closeCreateModal()" class="text-txt-tertiary hover:text-txt-primary"><i class="fas fa-times"></i></button>
        </div>
        
        <!-- Step Indicator -->
        <div id="createStepIndicator" class="flex items-center gap-2 mb-6">
          ${[1,2,3].map(s => `
            <div class="flex items-center gap-2 ${s <= state.createStep ? '' : 'opacity-40'}">
              <div class="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold
                ${s < state.createStep ? 'bg-green-500/20 text-green-400' : s === state.createStep ? 'bg-accent-purple/20 text-accent-purple' : 'bg-white/5 text-txt-tertiary'}">
                ${s < state.createStep ? '<i class="fas fa-check text-[8px]"></i>' : s}
              </div>
              <span class="text-[11px] font-medium ${s === state.createStep ? 'text-txt-primary' : 'text-txt-tertiary'}">${stepLabels[s-1]}</span>
            </div>
            ${s < 3 ? '<div class="flex-1 h-px" style="background:var(--glass-border)"></div>' : ''}
          `).join('')}
        </div>
        
        <!-- Step Content -->
        <div id="createStepContent" style="transition:all 0.2s ease">
          ${getCreateStepHTML(state.createStep)}
        </div>
        
        <!-- Navigation -->
        <div id="createNavButtons" class="flex gap-3 mt-6">
          ${state.createStep > 1 ? `
            <button onclick="goCreateStep(${state.createStep - 1})" class="flex-1 py-3 rounded-xl bg-bg-primary border border-white/5 text-txt-secondary font-medium text-sm hover:bg-white/5 transition">
              <i class="fas fa-arrow-left mr-2"></i>Back
            </button>` : ''}
          ${state.createStep === 1 ? `
            <button onclick="goCreateStep(2)" class="flex-1 gradient-btn py-3 rounded-xl text-white font-semibold text-sm relative z-10">
              Next: Cover Art<i class="fas fa-arrow-right ml-2"></i>
            </button>` : state.createStep === 2 ? `
            <button onclick="goCreateStep(3)" class="flex-1 gradient-btn py-3 rounded-xl text-white font-semibold text-sm relative z-10">
              ${state.newToon.coverReady ? 'Next: Finish →' : 'Skip Cover →'}
            </button>` : `
            <button onclick="finishCreateToon()" class="flex-1 gradient-btn py-3 rounded-xl text-white font-semibold text-sm relative z-10">
              <i class="fas fa-rocket mr-2"></i>Start Creating!
            </button>`}
        </div>
      </div>
    </div>
  `;
}


// =====================================================
// FEATURE 1: STORY MODE - AI STORYBOARD AUTO-GENERATOR
// =====================================================

function openStoryMode() {
  state.storyModeOpen = true;
  state.storyModeStep = 'input';
  state.storySynopsis = '';
  state.storyPanels = [];
  state.storyGeneratingIdx = -1;
  renderApp();
  requestAnimationFrame(() => {
    const overlay = document.getElementById('storyModeOverlay');
    if (overlay) overlay.classList.add('open');
  });
}

function closeStoryMode() {
  state.storyModeOpen = false;
  renderApp();
}

function analyzeStory() {
  const textarea = document.getElementById('storySynopsisInput');
  if (textarea) state.storySynopsis = textarea.value;
  if (!state.storySynopsis.trim()) {
    showToast('Write your story synopsis first!', 'fa-exclamation-triangle');
    return;
  }
  state.storyModeStep = 'analyzing';
  renderApp();
  
  // Build the animated analysis overlay
  const container = document.getElementById('storyAnalysisContent');
  if (!container) return;
  
  const analysisSteps = [
    { icon: 'fa-brain', label: 'Reading your synopsis...', color: '#8B5CF6', delay: 0 },
    { icon: 'fa-sitemap', label: 'Identifying story beats...', color: '#06B6D4', delay: 800 },
    { icon: 'fa-users', label: 'Mapping character appearances...', color: '#F59E0B', delay: 1600 },
    { icon: 'fa-camera', label: 'Choosing compositions & angles...', color: '#10B981', delay: 2400 },
    { icon: 'fa-masks-theater', label: 'Setting mood for each panel...', color: '#EC4899', delay: 3200 },
    { icon: 'fa-pen-nib', label: 'Writing dialogue suggestions...', color: '#F2F2F2', delay: 4000 },
  ];
  
  analysisSteps.forEach((step, i) => {
    setTimeout(() => {
      const el = document.createElement('div');
      el.className = 'flex items-center gap-3 py-2';
      el.style.cssText = 'opacity:0;transform:translateX(-10px);transition:all 0.3s ease';
      el.innerHTML = `
        <div class="w-7 h-7 rounded-lg flex items-center justify-center" style="background:${step.color}15">
          <i class="fas ${step.icon} text-xs" style="color:${step.color}"></i>
        </div>
        <span class="text-sm" style="color:${step.color}">${step.label}</span>
        <i class="fas fa-check-circle text-[10px] ml-auto" style="color:${step.color};opacity:0" id="storyCheck${i}"></i>
      `;
      container.appendChild(el);
      requestAnimationFrame(() => { el.style.opacity = '1'; el.style.transform = 'translateX(0)'; });
      // Mark done after a moment
      setTimeout(() => {
        const check = document.getElementById(`storyCheck${i}`);
        if (check) check.style.opacity = '1';
      }, 500);
    }, step.delay);
  });
  
  // Generate the panel breakdown
  setTimeout(() => {
    state.storyPanels = generateStoryboardPanels(state.storySynopsis);
    state.storyModeStep = 'results';
    renderApp();
    requestAnimationFrame(() => {
      const overlay = document.getElementById('storyModeOverlay');
      if (overlay) overlay.classList.add('open');
    });
  }, 5200);
}

function generateStoryboardPanels(synopsis) {
  // AI-simulated panel breakdown based on story length
  const panelTemplates = [
    { composition: 'Wide Shot', mood: 'Epic', type: 'Reveal', prompt: '', dialogue: '', scene: 'Outdoor' },
    { composition: 'Medium Shot', mood: 'Dramatic', type: 'Dialog', prompt: '', dialogue: '', scene: 'Indoor' },
    { composition: 'Close-up', mood: 'Intense', type: 'Emotional', prompt: '', dialogue: '', scene: '' },
    { composition: 'Action Shot', mood: 'Intense', type: 'Action', prompt: '', dialogue: '', scene: '' },
    { composition: 'Over Shoulder', mood: 'Mysterious', type: 'Dialog', prompt: '', dialogue: '', scene: '' },
    { composition: 'Wide Shot', mood: 'Dramatic', type: 'Transition', prompt: '', dialogue: '', scene: '' },
    { composition: 'Low Angle', mood: 'Epic', type: 'Reveal', prompt: '', dialogue: '', scene: '' },
    { composition: 'Close-up', mood: 'Tender', type: 'Emotional', prompt: '', dialogue: '', scene: '' },
  ];
  
  // Generate contextual prompts from synopsis keywords
  const words = synopsis.toLowerCase().split(/\s+/);
  const hasCity = words.some(w => ['city', 'urban', 'street', 'neon', 'building'].includes(w));
  const hasForest = words.some(w => ['forest', 'tree', 'wood', 'nature', 'wild'].includes(w));
  const hasBattle = words.some(w => ['battle', 'fight', 'war', 'attack', 'weapon', 'sword'].includes(w));
  const hasLove = words.some(w => ['love', 'heart', 'romance', 'kiss', 'together'].includes(w));
  const hasMagic = words.some(w => ['magic', 'power', 'spell', 'enchant', 'mystical', 'dragon'].includes(w));
  
  const generatedPanels = [
    {
      num: 1, composition: 'Wide Shot', mood: 'Epic', type: 'Reveal', scene: hasCity ? 'City' : hasForest ? 'Forest' : 'Outdoor',
      prompt: `Establishing wide shot: ${synopsis.slice(0, 60)}...`,
      dialogue: '',
      auto_prompt: `Wide establishing shot of the story's world, ${hasCity ? 'towering dark cityscape with neon lights' : hasForest ? 'ancient mystical forest with towering trees' : 'vast dramatic landscape'}, atmospheric perspective, Korean manhwa style`,
    },
    {
      num: 2, composition: 'Medium Shot', mood: 'Mysterious', type: 'Dialog', scene: 'Indoor',
      prompt: 'Main character introduction - first appearance',
      dialogue: 'Something feels... different today.',
      auto_prompt: 'Medium shot introducing main character, standing in dim interior space, looking contemplative, atmospheric lighting from window, Korean manhwa style',
    },
    {
      num: 3, composition: 'Close-up', mood: 'Intense', type: 'Emotional', scene: '',
      prompt: 'Inciting incident - moment of realization',
      dialogue: 'No... this can\'t be happening.',
      auto_prompt: 'Extreme close-up of character\'s face showing shock and realization, dramatic lighting emphasizing eyes, wind effect on hair, Korean manhwa style',
    },
    {
      num: 4, composition: 'Action Shot', mood: hasBattle ? 'Intense' : 'Dramatic', type: 'Action', scene: hasCity ? 'City' : 'Ruins',
      prompt: hasBattle ? 'First confrontation - action sequence' : 'Rising tension - dramatic moment',
      dialogue: hasBattle ? 'I won\'t back down!' : '',
      auto_prompt: hasBattle ? 'Dynamic action shot, character in combat stance, motion lines, debris flying, dramatic perspective, Korean manhwa style' : 'Dramatic mid-action shot, character running or in motion, environment reacting, speed lines, Korean manhwa style',
    },
    {
      num: 5, composition: 'Over Shoulder', mood: hasLove ? 'Romantic' : 'Mysterious', type: 'Dialog', scene: hasCity ? 'City' : 'Indoor',
      prompt: 'Key encounter - meeting an important character',
      dialogue: hasLove ? 'I\'ve been looking for you.' : 'You know what they say about this place?',
      auto_prompt: hasLove ? 'Over-the-shoulder shot, two characters facing each other in golden light, intimate atmosphere, soft bokeh, Korean manhwa style' : 'Over-the-shoulder shot revealing mysterious figure, dim atmospheric lighting, tension in the air, Korean manhwa style',
    },
    {
      num: 6, composition: 'Bird\'s Eye', mood: 'Epic', type: 'Transition', scene: hasMagic ? 'Space' : 'Mountain',
      prompt: 'Mid-story transition - escalation of stakes',
      dialogue: '',
      auto_prompt: hasMagic ? 'Bird\'s eye view of magical energy erupting from the ground, swirling cosmos above, particles of light, Korean manhwa style' : 'Bird\'s eye view of vast landscape, tiny figures below emphasizing scale, dramatic clouds, Korean manhwa style',
    },
    {
      num: 7, composition: 'Low Angle', mood: 'Dramatic', type: 'Cliffhanger', scene: 'Ruins',
      prompt: 'Climax build-up - confrontation or revelation',
      dialogue: 'It was you all along...',
      auto_prompt: 'Low angle dramatic shot looking up at imposing figure silhouetted against stormy sky, cape/hair flowing, power emanating, Korean manhwa style',
    },
    {
      num: 8, composition: 'Split Panel', mood: 'Melancholy', type: 'Cliffhanger', scene: '',
      prompt: 'Episode ending - cliffhanger',
      dialogue: 'To be continued...',
      auto_prompt: 'Split panel composition, left side showing character walking away into light, right side showing darkness closing in, poetic contrast, Korean manhwa style',
    },
  ];
  
  return generatedPanels;
}

function editStoryPanel(idx) {
  const panel = state.storyPanels[idx];
  if (!panel) return;
  
  const card = document.getElementById(`storyCard-${idx}`);
  if (!card) return;
  
  card.innerHTML = `
    <div class="p-3">
      <div class="flex items-center justify-between mb-2">
        <span class="text-[10px] font-bold text-accent-purple">PANEL ${panel.num}</span>
        <button onclick="saveStoryPanel(${idx})" class="text-[10px] text-green-400 font-semibold"><i class="fas fa-check mr-1"></i>Save</button>
      </div>
      <textarea id="storyPanelPrompt-${idx}" class="input-field text-xs mb-2" rows="2" style="padding:8px 10px">${panel.prompt}</textarea>
      <input id="storyPanelDialogue-${idx}" class="input-field text-xs" style="padding:8px 10px" placeholder="Dialogue (optional)" value="${panel.dialogue}">
      <div class="flex gap-1.5 mt-2 flex-wrap">
        ${promptChips.composition.slice(0, 5).map(c => `
          <span class="text-[9px] px-2 py-0.5 rounded-full cursor-pointer ${panel.composition === c ? 'bg-accent-purple/20 text-accent-purple' : 'bg-white/5 text-txt-tertiary'}" 
            onclick="document.getElementById('storyPanelPrompt-${idx}').value += ' ${c.toLowerCase()} shot,'">${c}</span>
        `).join('')}
      </div>
    </div>
  `;
}

function saveStoryPanel(idx) {
  const promptEl = document.getElementById(`storyPanelPrompt-${idx}`);
  const dialogueEl = document.getElementById(`storyPanelDialogue-${idx}`);
  if (promptEl) state.storyPanels[idx].prompt = promptEl.value;
  if (dialogueEl) state.storyPanels[idx].dialogue = dialogueEl.value;
  showToast('Panel updated!');
  renderApp();
  requestAnimationFrame(() => {
    const overlay = document.getElementById('storyModeOverlay');
    if (overlay) overlay.classList.add('open');
  });
}

function removeStoryPanel(idx) {
  state.storyPanels.splice(idx, 1);
  state.storyPanels.forEach((p, i) => p.num = i + 1);
  showToast('Panel removed');
  renderApp();
  requestAnimationFrame(() => {
    const overlay = document.getElementById('storyModeOverlay');
    if (overlay) overlay.classList.add('open');
  });
}

function generateAllStoryPanels() {
  state.storyModeStep = 'generating';
  state.storyGeneratingIdx = 0;
  renderApp();
  requestAnimationFrame(() => {
    const overlay = document.getElementById('storyModeOverlay');
    if (overlay) overlay.classList.add('open');
  });
  
  // Try real API first, fall back to placeholder rotation
  async function genNext(idx) {
    if (idx >= state.storyPanels.length) {
      // All done
      setTimeout(() => {
        state.storyModeStep = 'results';
        state.storyGeneratingIdx = -1;
        closeStoryMode();
        showToast(`Storyboard complete! ${state.storyPanels.length} panels generated ✨`, 'fa-sparkles');
      }, 500);
      return;
    }
    state.storyGeneratingIdx = idx;
    const indicator = document.getElementById(`storyGenIndicator-${idx}`);
    if (indicator) indicator.innerHTML = `<i class="fas fa-spinner fa-spin text-accent-purple text-xs"></i>`;

    const panel = state.storyPanels[idx];
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: panel.prompt,
          style: state.selectedStyle,
          model: state.selectedModel,
          aspectRatio: state.selectedAspectRatio,
        }),
      });
      const data = await res.json();
      if (res.ok && data.imageUrl) {
        // Insert real image into panelData
        const targetPanel = panelData[idx % panelData.length];
        if (targetPanel) { targetPanel.image = data.imageUrl; targetPanel.prompt = panel.prompt; }
      }
    } catch (err) {
      console.error('Story panel gen error:', err);
    }

    // Update progress indicators
    if (indicator) indicator.innerHTML = `<i class="fas fa-check-circle text-green-400 text-xs"></i>`;
    const bar = document.getElementById('storyGenProgress');
    if (bar) bar.style.width = `${((idx + 1) / state.storyPanels.length * 100)}%`;
    const label = document.getElementById('storyGenLabel');
    if (label) label.textContent = `Generating panel ${idx + 1} of ${state.storyPanels.length}...`;

    genNext(idx + 1);
  }
  
  genNext(0);
}


function renderStoryMode() {
  if (!state.storyModeOpen) return '';
  
  let content = '';
  
  if (state.storyModeStep === 'input') {
    content = `
      <div style="width:100%;max-width:430px;height:100%;display:flex;flex-direction:column;margin:0 auto" onclick="event.stopPropagation()">
        <div class="page-header" style="padding:14px 16px;flex-shrink:0">
          <button class="header-btn" style="width:36px;height:36px" onclick="closeStoryMode()">
            <i class="fas fa-arrow-left text-sm"></i>
          </button>
          <h1 class="text-base font-bold"><i class="fas fa-book-open mr-2 text-accent-purple"></i>Story Mode</h1>
          <div style="width:36px"></div>
        </div>
        <div class="flex-1 overflow-y-auto px-5 pb-8">
          <!-- Intro -->
          <div class="glass-card p-4 mb-5">
            <div class="flex items-start gap-3">
              <div class="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style="background:linear-gradient(135deg, rgba(139,92,246,0.2), rgba(6,182,212,0.2))">
                <i class="fas fa-wand-magic-sparkles text-accent-purple"></i>
              </div>
              <div>
                <p class="text-sm font-semibold">AI Storyboard Generator</p>
                <p class="text-xs text-txt-secondary mt-1 leading-relaxed">Write a synopsis of your episode and AI will break it into panels with compositions, moods, dialogue, and ready-to-generate prompts.</p>
              </div>
            </div>
          </div>
          
          <!-- Synopsis Input -->
          <div>
            <label class="text-xs text-txt-secondary mb-2 block font-medium">Episode Synopsis</label>
            <textarea id="storySynopsisInput" class="input-field resize-none text-sm leading-relaxed" rows="7"
              placeholder="Tell your story in 2-3 paragraphs...&#10;&#10;Example: Kai wakes up in a dark alleyway with no memory. The city around him is burning. He discovers he has strange powers when a shadow creature attacks. A mysterious woman named Luna appears and tells him the world is ending. They must reach the Crystal Tower before midnight..."
              style="min-height:160px">${state.storySynopsis}</textarea>
            <p class="text-[10px] text-txt-tertiary mt-2"><i class="fas fa-lightbulb mr-1 text-yellow-400"></i>Tip: Include character names, locations, key events, and emotional beats for better results.</p>
          </div>
          
          <!-- Quick Templates -->
          <div class="mt-5">
            <p class="text-xs text-txt-tertiary font-semibold uppercase tracking-wider mb-2">Quick Templates</p>
            <div class="space-y-2">
              ${[
                { label: 'Action Chase', icon: 'fa-bolt', text: 'The hero discovers they are being hunted. A dramatic chase through the city ensues. They encounter an ally who helps them escape. The villain reveals themselves at the end.' },
                { label: 'Mystery Reveal', icon: 'fa-eye', text: 'Strange events are happening in a quiet town. The protagonist investigates and discovers clues. Each clue leads deeper into a conspiracy. The shocking truth is revealed in a confrontation.' },
                { label: 'Emotional Arc', icon: 'fa-heart', text: 'Two characters meet for the first time under unusual circumstances. They clash but are forced to work together. Through shared hardship, they develop a deep bond. A sacrifice tests the strength of their connection.' },
              ].map(t => `
                <button onclick="document.getElementById('storySynopsisInput').value='${t.text}'; state.storySynopsis='${t.text}';" 
                  class="w-full p-3 rounded-xl bg-bg-primary border border-white/5 flex items-center gap-3 hover:bg-white/5 transition text-left">
                  <div class="w-8 h-8 rounded-lg bg-accent-purple/10 flex items-center justify-center flex-shrink-0"><i class="fas ${t.icon} text-accent-purple text-xs"></i></div>
                  <div>
                    <p class="text-xs font-medium">${t.label}</p>
                    <p class="text-[10px] text-txt-tertiary mt-0.5 line-clamp-1">${t.text.slice(0, 60)}...</p>
                  </div>
                </button>
              `).join('')}
            </div>
          </div>
        </div>
        
        <!-- Bottom Action -->
        <div class="px-5 pb-8 pt-3" style="border-top:1px solid var(--glass-border)">
          <button onclick="analyzeStory()" class="gradient-btn w-full py-3.5 rounded-xl text-white font-semibold text-[15px] relative z-10">
            <i class="fas fa-brain mr-2"></i>Analyze & Break Down
          </button>
        </div>
      </div>
    `;
  } else if (state.storyModeStep === 'analyzing') {
    content = `
      <div style="width:100%;max-width:430px;height:100%;display:flex;flex-direction:column;margin:0 auto;justify-content:center;padding:24px" onclick="event.stopPropagation()">
        <div class="text-center mb-8">
          <div class="w-16 h-16 rounded-2xl generating flex items-center justify-center mx-auto mb-4" style="background:rgba(139,92,246,0.15)">
            <i class="fas fa-brain text-accent-purple text-2xl"></i>
          </div>
          <h2 class="text-lg font-bold mb-1">Analyzing Your Story</h2>
          <p class="text-xs text-txt-tertiary">AI is breaking down your synopsis into panels...</p>
        </div>
        <div id="storyAnalysisContent" class="space-y-1"></div>
      </div>
    `;
  } else if (state.storyModeStep === 'results') {
    content = `
      <div style="width:100%;max-width:430px;height:100%;display:flex;flex-direction:column;margin:0 auto" onclick="event.stopPropagation()">
        <div class="page-header" style="padding:14px 16px;flex-shrink:0">
          <button class="header-btn" style="width:36px;height:36px" onclick="state.storyModeStep='input'; renderApp(); requestAnimationFrame(()=>{const o=document.getElementById('storyModeOverlay');if(o)o.classList.add('open')})">
            <i class="fas fa-arrow-left text-sm"></i>
          </button>
          <h1 class="text-base font-bold"><i class="fas fa-film mr-2 text-accent-cyan"></i>Storyboard</h1>
          <span class="text-[11px] text-txt-tertiary">${state.storyPanels.length} panels</span>
        </div>
        <div class="flex-1 overflow-y-auto px-4 pb-8">
          <!-- Summary -->
          <div class="glass-card p-3 mb-4" style="border-color:rgba(6,182,212,0.2)">
            <p class="text-[10px] text-accent-cyan font-semibold uppercase tracking-wider mb-1"><i class="fas fa-check-circle mr-1"></i>AI Analysis Complete</p>
            <p class="text-xs text-txt-secondary">${state.storyPanels.length} panels planned. Tap any card to edit the prompt before generating.</p>
          </div>
          
          <!-- Panel Cards -->
          <div class="space-y-3">
            ${state.storyPanels.map((panel, i) => `
              <div id="storyCard-${i}" class="glass-card overflow-hidden">
                <div class="p-3">
                  <div class="flex items-start justify-between mb-2">
                    <div class="flex items-center gap-2">
                      <span class="text-[10px] font-bold text-accent-purple bg-accent-purple/10 px-2 py-0.5 rounded-full">P${panel.num}</span>
                      <div class="flex gap-1">
                        <span class="text-[9px] px-1.5 py-0.5 rounded bg-white/5 text-txt-tertiary">${panel.composition}</span>
                        <span class="text-[9px] px-1.5 py-0.5 rounded bg-white/5 text-txt-tertiary">${panel.mood}</span>
                        <span class="text-[9px] px-1.5 py-0.5 rounded bg-white/5 text-txt-tertiary">${panel.type}</span>
                      </div>
                    </div>
                    <div class="flex items-center gap-1.5">
                      <button onclick="editStoryPanel(${i})" class="text-[10px] text-txt-tertiary hover:text-accent-purple"><i class="fas fa-pen"></i></button>
                      <button onclick="removeStoryPanel(${i})" class="text-[10px] text-txt-tertiary hover:text-red-400"><i class="fas fa-trash"></i></button>
                    </div>
                  </div>
                  <p class="text-xs text-txt-primary leading-relaxed">${panel.prompt}</p>
                  ${panel.dialogue ? `
                    <div class="mt-2 flex items-start gap-2">
                      <i class="fas fa-comment text-[10px] text-accent-cyan mt-0.5"></i>
                      <p class="text-[11px] text-accent-cyan italic">"${panel.dialogue}"</p>
                    </div>
                  ` : ''}
                  ${panel.scene ? `<span class="text-[9px] px-1.5 py-0.5 rounded bg-green-500/10 text-green-400 mt-2 inline-block">${panel.scene}</span>` : ''}
                </div>
              </div>
            `).join('')}
          </div>
        </div>
        
        <!-- Bottom Action -->
        <div class="px-5 pb-8 pt-3" style="border-top:1px solid var(--glass-border)">
          <button onclick="generateAllStoryPanels()" class="gradient-btn w-full py-3.5 rounded-xl text-white font-semibold text-[15px] relative z-10">
            <i class="fas fa-wand-magic-sparkles mr-2"></i>Generate All ${state.storyPanels.length} Panels
          </button>
          <p class="text-[10px] text-txt-tertiary text-center mt-2">Korean manhwa style + anti-anime-eyes enforced automatically</p>
        </div>
      </div>
    `;
  } else if (state.storyModeStep === 'generating') {
    content = `
      <div style="width:100%;max-width:430px;height:100%;display:flex;flex-direction:column;margin:0 auto" onclick="event.stopPropagation()">
        <div class="page-header" style="padding:14px 16px;flex-shrink:0">
          <div style="width:36px"></div>
          <h1 class="text-base font-bold gradient-text"><i class="fas fa-wand-magic-sparkles mr-2"></i>Generating...</h1>
          <div style="width:36px"></div>
        </div>
        <div class="flex-1 overflow-y-auto px-5 pb-8">
          <!-- Progress -->
          <div class="mb-6">
            <div class="flex items-center justify-between mb-2">
              <span id="storyGenLabel" class="text-xs text-txt-secondary">Generating panel 1 of ${state.storyPanels.length}...</span>
              <span class="text-xs text-accent-purple font-medium">${state.storyGeneratingIdx + 1}/${state.storyPanels.length}</span>
            </div>
            <div class="w-full h-2 rounded-full bg-bg-secondary overflow-hidden">
              <div id="storyGenProgress" class="h-full rounded-full transition-all duration-500" style="width:${(state.storyGeneratingIdx + 1) / state.storyPanels.length * 100}%;background:linear-gradient(90deg,#8B5CF6,#06B6D4)"></div>
            </div>
          </div>
          
          <!-- Panel List with indicators -->
          <div class="space-y-2">
            ${state.storyPanels.map((panel, i) => `
              <div class="flex items-center gap-3 py-2 px-3 rounded-xl ${i <= state.storyGeneratingIdx ? 'bg-white/[0.02]' : ''}" style="border:1px solid ${i === state.storyGeneratingIdx ? 'var(--accent-purple)' : 'transparent'}">
                <div id="storyGenIndicator-${i}" class="w-6 h-6 flex items-center justify-center flex-shrink-0">
                  ${i < state.storyGeneratingIdx ? '<i class="fas fa-check-circle text-green-400 text-xs"></i>' : 
                    i === state.storyGeneratingIdx ? '<i class="fas fa-spinner fa-spin text-accent-purple text-xs"></i>' : 
                    '<div class="w-3 h-3 rounded-full bg-white/10"></div>'}
                </div>
                <div class="flex-1 min-w-0">
                  <p class="text-xs font-medium ${i <= state.storyGeneratingIdx ? 'text-txt-primary' : 'text-txt-tertiary'} truncate">Panel ${panel.num}: ${panel.prompt.slice(0, 40)}...</p>
                </div>
              </div>
            `).join('')}
          </div>
          
          <!-- Style reminder -->
          <div class="glass-card p-3 mt-5" style="border-color:rgba(139,92,246,0.2)">
            <div class="flex items-center gap-2">
              <i class="fas fa-shield-halved text-accent-purple text-xs"></i>
              <p class="text-[10px] text-txt-tertiary">Style enforcement active: Korean manhwa, naturally proportioned eyes, clean linework</p>
            </div>
          </div>
        </div>
      </div>
    `;
  }
  
  return `
    <div class="modal-overlay ${state.storyModeOpen ? 'open' : ''}" id="storyModeOverlay" style="background:rgba(11,11,13,0.97);padding:0;flex-direction:column">
      ${content}
    </div>
  `;
}


// =====================================================
// FEATURE 2: PANEL REMIX - VARIATION & ITERATION
// =====================================================

function openRemixPanel(panelId) {
  const panel = panelData.find(p => p.id === panelId);
  if (!panel) return;
  
  state.remixOpen = true;
  state.remixPanelId = panelId;
  state.remixLocks = { character: false, scene: false, mood: false };
  state.remixDifference = 50;
  state.remixGenerating = false;
  
  // Generate 4 simulated variations (with different panel images)
  const imgs = [1, 2, 3, 4, 5, 6];
  const currentImgNum = parseInt(panel.image.match(/(\d+)\.jpg/)?.[1] || '1');
  const available = imgs.filter(n => n !== currentImgNum);
  state.remixVariations = [];
  for (let i = 0; i < 4; i++) {
    state.remixVariations.push({
      image: `/static/img/panels/${available[i % available.length]}.jpg`,
      label: ['Angle shift', 'Mood shift', 'Reframe', 'Dramatic'][i],
      selected: false,
    });
  }
  
  renderApp();
  requestAnimationFrame(() => {
    const overlay = document.getElementById('remixOverlay');
    if (overlay) overlay.classList.add('open');
  });
}

function closeRemixPanel() {
  state.remixOpen = false;
  renderApp();
}

function toggleRemixLock(key) {
  state.remixLocks[key] = !state.remixLocks[key];
  renderApp();
  requestAnimationFrame(() => {
    const overlay = document.getElementById('remixOverlay');
    if (overlay) overlay.classList.add('open');
  });
}

function setRemixDifference(val) {
  state.remixDifference = parseInt(val);
  const label = document.getElementById('remixDiffLabel');
  if (label) label.textContent = val + '%';
}

function selectRemixVariation(idx) {
  state.remixVariations.forEach((v, i) => v.selected = (i === idx));
  renderApp();
  requestAnimationFrame(() => {
    const overlay = document.getElementById('remixOverlay');
    if (overlay) overlay.classList.add('open');
  });
}

function applyRemixVariation() {
  const selected = state.remixVariations.find(v => v.selected);
  if (!selected) {
    showToast('Select a variation first!', 'fa-exclamation-triangle');
    return;
  }
  const panel = panelData.find(p => p.id === state.remixPanelId);
  if (panel) {
    panel.image = selected.image;
  }
  closeRemixPanel();
  showToast('Panel remixed! \u2728', 'fa-sparkles');
}

function regenerateRemix() {
  state.remixGenerating = true;
  renderApp();
  requestAnimationFrame(() => {
    const overlay = document.getElementById('remixOverlay');
    if (overlay) overlay.classList.add('open');
  });
  
  setTimeout(() => {
    // Shuffle the variations
    const imgs = [1, 2, 3, 4, 5, 6];
    const shuffled = imgs.sort(() => Math.random() - 0.5);
    state.remixVariations = state.remixVariations.map((v, i) => ({
      ...v,
      image: `/static/img/panels/${shuffled[i % shuffled.length]}.jpg`,
      selected: false,
    }));
    state.remixGenerating = false;
    showToast('New variations ready!');
    renderApp();
    requestAnimationFrame(() => {
      const overlay = document.getElementById('remixOverlay');
      if (overlay) overlay.classList.add('open');
    });
  }, 2000);
}

function renderRemixPanel() {
  if (!state.remixOpen) return '';
  const panel = panelData.find(p => p.id === state.remixPanelId);
  if (!panel) return '';
  
  return `
    <div class="modal-overlay ${state.remixOpen ? 'open' : ''}" id="remixOverlay" style="background:rgba(11,11,13,0.97);padding:0;flex-direction:column">
      <div style="width:100%;max-width:430px;height:100%;display:flex;flex-direction:column;margin:0 auto" onclick="event.stopPropagation()">
        <!-- Header -->
        <div class="page-header" style="padding:14px 16px;flex-shrink:0">
          <button class="header-btn" style="width:36px;height:36px" onclick="closeRemixPanel()">
            <i class="fas fa-arrow-left text-sm"></i>
          </button>
          <h1 class="text-base font-bold"><i class="fas fa-shuffle mr-2 text-accent-cyan"></i>Panel Remix</h1>
          <div style="width:36px"></div>
        </div>
        
        <div class="flex-1 overflow-y-auto px-4 pb-8">
          <!-- Original Panel -->
          <div class="mb-4">
            <p class="text-[10px] text-txt-tertiary font-semibold uppercase tracking-wider mb-2">Original</p>
            <div class="rounded-xl overflow-hidden border border-white/10" style="max-height:160px">
              <img src="${panel.image}" class="w-full object-cover" alt="Original" style="max-height:160px">
            </div>
            <p class="text-[10px] text-txt-tertiary mt-1.5 italic">"${panel.prompt}"</p>
          </div>
          
          <!-- Lock Controls -->
          <div class="mb-4">
            <p class="text-[10px] text-txt-tertiary font-semibold uppercase tracking-wider mb-2">Lock Elements</p>
            <div class="flex gap-2">
              ${['character', 'scene', 'mood'].map(key => `
                <button onclick="toggleRemixLock('${key}')" 
                  class="flex-1 py-2.5 rounded-xl text-xs font-medium flex items-center justify-center gap-1.5 transition
                    ${state.remixLocks[key] ? 'bg-accent-purple/20 text-accent-purple border border-accent-purple/40' : 'bg-bg-secondary text-txt-tertiary border border-white/5'}">
                  <i class="fas ${state.remixLocks[key] ? 'fa-lock' : 'fa-lock-open'} text-[10px]"></i>
                  ${key.charAt(0).toUpperCase() + key.slice(1)}
                </button>
              `).join('')}
            </div>
          </div>
          
          <!-- Difference Slider -->
          <div class="mb-5">
            <div class="flex items-center justify-between mb-2">
              <p class="text-[10px] text-txt-tertiary font-semibold uppercase tracking-wider">How Different?</p>
              <span id="remixDiffLabel" class="text-xs text-accent-purple font-medium">${state.remixDifference}%</span>
            </div>
            <div class="relative">
              <input type="range" min="10" max="100" value="${state.remixDifference}" 
                oninput="setRemixDifference(this.value)"
                class="remix-slider w-full">
              <div class="flex justify-between text-[9px] text-txt-tertiary mt-1">
                <span>Subtle</span>
                <span>Moderate</span>
                <span>Wild</span>
              </div>
            </div>
          </div>
          
          <!-- Variations Grid -->
          <div class="mb-4">
            <div class="flex items-center justify-between mb-2">
              <p class="text-[10px] text-txt-tertiary font-semibold uppercase tracking-wider">Variations</p>
              <button onclick="regenerateRemix()" class="text-[10px] text-accent-cyan font-medium ${state.remixGenerating ? 'opacity-50' : ''}">
                <i class="fas ${state.remixGenerating ? 'fa-spinner fa-spin' : 'fa-refresh'} mr-1"></i>${state.remixGenerating ? 'Generating...' : 'Regenerate'}
              </button>
            </div>
            <div class="grid grid-cols-2 gap-2.5">
              ${state.remixVariations.map((v, i) => `
                <div class="relative rounded-xl overflow-hidden cursor-pointer transition-all ${v.selected ? 'ring-2 ring-accent-purple ring-offset-2 ring-offset-bg-primary' : 'border border-white/10'}" 
                  onclick="selectRemixVariation(${i})"
                  style="${state.remixGenerating ? 'opacity:0.4;pointer-events:none' : ''}">
                  <img src="${v.image}" class="w-full aspect-[4/3] object-cover" alt="Variation ${i + 1}" loading="lazy">
                  <div class="absolute bottom-0 inset-x-0 p-2 bg-gradient-to-t from-black/70 to-transparent">
                    <div class="flex items-center justify-between">
                      <span class="text-[10px] font-medium text-white/80">${v.label}</span>
                      ${v.selected ? '<i class="fas fa-check-circle text-accent-purple text-sm"></i>' : ''}
                    </div>
                  </div>
                  ${state.remixGenerating ? `
                    <div class="absolute inset-0 flex items-center justify-center bg-bg-primary/50">
                      <div class="skeleton" style="width:40px;height:40px;border-radius:12px"></div>
                    </div>
                  ` : ''}
                </div>
              `).join('')}
            </div>
          </div>
        </div>
        
        <!-- Bottom Action -->
        <div class="px-5 pb-8 pt-3" style="border-top:1px solid var(--glass-border)">
          <button onclick="applyRemixVariation()" 
            class="gradient-btn w-full py-3.5 rounded-xl text-white font-semibold text-[15px] relative z-10 ${!state.remixVariations.some(v => v.selected) ? 'opacity-50' : ''}">
            <i class="fas fa-check mr-2"></i>Apply Variation
          </button>
        </div>
      </div>
    </div>
  `;
}


// =====================================================
// FEATURE 3: QUICK SHARE - SOCIAL MEDIA TEASER EXPORT
// =====================================================

function openQuickShare() {
  state.quickShareOpen = true;
  state.quickSharePlatform = 'instagram';
  state.quickSharePanels = [0, 1, 2];
  state.quickShareGenerating = false;
  state.quickShareReady = false;
  renderApp();
  requestAnimationFrame(() => {
    const overlay = document.getElementById('quickShareOverlay');
    if (overlay) overlay.classList.add('open');
  });
}

function closeQuickShare() {
  state.quickShareOpen = false;
  renderApp();
}

function setQuickSharePlatform(platform) {
  state.quickSharePlatform = platform;
  state.quickShareReady = false;
  renderApp();
  requestAnimationFrame(() => {
    const overlay = document.getElementById('quickShareOverlay');
    if (overlay) overlay.classList.add('open');
  });
}

function toggleQuickSharePanel(idx) {
  const pos = state.quickSharePanels.indexOf(idx);
  if (pos > -1) {
    if (state.quickSharePanels.length <= 1) { showToast('Select at least 1 panel', 'fa-exclamation-triangle'); return; }
    state.quickSharePanels.splice(pos, 1);
  } else {
    if (state.quickSharePanels.length >= 4) { showToast('Maximum 4 panels for teaser', 'fa-exclamation-triangle'); return; }
    state.quickSharePanels.push(idx);
  }
  state.quickShareReady = false;
  renderApp();
  requestAnimationFrame(() => {
    const overlay = document.getElementById('quickShareOverlay');
    if (overlay) overlay.classList.add('open');
  });
}

function generateQuickShare() {
  state.quickShareGenerating = true;
  renderApp();
  requestAnimationFrame(() => {
    const overlay = document.getElementById('quickShareOverlay');
    if (overlay) overlay.classList.add('open');
  });
  
  setTimeout(() => {
    state.quickShareGenerating = false;
    state.quickShareReady = true;
    showToast('Teaser ready! \u2728', 'fa-sparkles');
    renderApp();
    requestAnimationFrame(() => {
      const overlay = document.getElementById('quickShareOverlay');
      if (overlay) overlay.classList.add('open');
    });
  }, 2500);
}

async function downloadQuickShareImage() {
  const platformConfig = {
    instagram: { w: 1080, h: 1920 },
    tiktok: { w: 1080, h: 1920 },
    twitter: { w: 1280, h: 720 },
    square: { w: 1080, h: 1080 },
  };
  const cfg = platformConfig[state.quickSharePlatform] || { w: 1080, h: 1920 };
  const selectedPanelImages = state.quickSharePanels.sort((a, b) => a - b).map(idx => panelData[idx]).filter(Boolean);
  if (selectedPanelImages.length === 0) { showToast('No panels selected', 'fa-exclamation-triangle'); return; }

  showToast('Preparing download…', 'fa-spinner');

  // Load images
  const images = await Promise.all(selectedPanelImages.map(p => new Promise(resolve => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = p.image;
  })));
  const valid = images.filter(Boolean);
  if (!valid.length) { showToast('Could not load images', 'fa-exclamation-triangle'); return; }

  const canvas = document.createElement('canvas');
  canvas.width = cfg.w;
  canvas.height = cfg.h;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#0B0B0D';
  ctx.fillRect(0, 0, cfg.w, cfg.h);

  // Layout: stack images vertically filling the canvas
  const panelH = Math.floor(cfg.h / valid.length);
  valid.forEach((img, i) => {
    const sx = 0, sy = 0, sw = img.naturalWidth, sh = img.naturalHeight;
    ctx.drawImage(img, sx, sy, sw, sh, 0, i * panelH, cfg.w, panelH);
  });

  // Branding overlay
  const series = state.currentSeries || seriesData[0];
  ctx.fillStyle = 'rgba(0,0,0,0.5)';
  ctx.fillRect(0, cfg.h - 80, cfg.w, 80);
  ctx.fillStyle = 'white';
  ctx.font = `bold 28px Inter, sans-serif`;
  ctx.fillText(series.title || 'T-Toons', 24, cfg.h - 44);
  ctx.font = '18px Inter, sans-serif';
  ctx.fillStyle = 'rgba(255,255,255,0.7)';
  ctx.fillText('Read on T-Toons', 24, cfg.h - 18);

  const a = document.createElement('a');
  const seriesTitle = (series.title || 'episode').replace(/\s+/g, '-').toLowerCase();
  a.download = `${seriesTitle}-teaser-${state.quickSharePlatform}.png`;
  a.href = canvas.toDataURL('image/png');
  a.click();
  showToast('Teaser downloaded!', 'fa-download');
}

async function shareDirectly() {
  const series = state.currentSeries || seriesData[0];
  const shareUrl = `${window.location.origin}/share/xK9mP2q`;
  if (navigator.share) {
    try {
      await navigator.share({ title: series.title, text: `Check out "${series.title}" on T-Toons!`, url: shareUrl });
    } catch (e) {
      if (e.name !== 'AbortError') showToast('Share failed', 'fa-exclamation-triangle');
    }
  } else {
    navigator.clipboard?.writeText(shareUrl);
    showToast('Share link copied to clipboard!', 'fa-copy');
  }
}

function renderQuickShare() {
  if (!state.quickShareOpen) return '';
  
  const series = state.currentSeries || seriesData[0];
  const platformConfig = {
    instagram: { label: 'Instagram Story', ratio: '9:16', icon: 'fa-instagram', color: '#E4405F', w: 180, h: 320 },
    tiktok: { label: 'TikTok', ratio: '9:16', icon: 'fa-tiktok', color: '#000000', w: 180, h: 320 },
    twitter: { label: 'X / Twitter', ratio: '16:9', icon: 'fa-x-twitter', color: '#1DA1F2', w: 280, h: 158 },
    square: { label: 'Square Post', ratio: '1:1', icon: 'fa-square', color: '#8B5CF6', w: 240, h: 240 },
  };
  
  const currentPlatform = platformConfig[state.quickSharePlatform];
  const selectedPanelImages = state.quickSharePanels.sort((a,b)=>a-b).map(idx => panelData[idx]);
  
  // Build preview
  const previewPanels = selectedPanelImages.filter(Boolean).map(p => `
    <div style="flex:1;overflow:hidden">
      <img src="${p.image}" style="width:100%;height:100%;object-fit:cover;display:block" alt="">
    </div>
  `).join('');
  
  const isVertical = ['instagram', 'tiktok'].includes(state.quickSharePlatform);
  
  return `
    <div class="modal-overlay ${state.quickShareOpen ? 'open' : ''}" id="quickShareOverlay" style="background:rgba(11,11,13,0.97);padding:0;flex-direction:column">
      <div style="width:100%;max-width:430px;height:100%;display:flex;flex-direction:column;margin:0 auto" onclick="event.stopPropagation()">
        <!-- Header -->
        <div class="page-header" style="padding:14px 16px;flex-shrink:0">
          <button class="header-btn" style="width:36px;height:36px" onclick="closeQuickShare()">
            <i class="fas fa-arrow-left text-sm"></i>
          </button>
          <h1 class="text-base font-bold"><i class="fas fa-bolt mr-2 text-yellow-400"></i>Quick Share</h1>
          <div style="width:36px"></div>
        </div>
        
        <div class="flex-1 overflow-y-auto px-4 pb-8">
          <!-- Platform Selector -->
          <div class="mb-5">
            <p class="text-[10px] text-txt-tertiary font-semibold uppercase tracking-wider mb-2">Platform</p>
            <div class="flex gap-2">
              ${Object.entries(platformConfig).map(([key, cfg]) => `
                <button onclick="setQuickSharePlatform('${key}')" 
                  class="flex-1 py-2.5 rounded-xl text-[11px] font-medium flex flex-col items-center gap-1 transition
                    ${state.quickSharePlatform === key ? 'bg-accent-purple/20 text-accent-purple border border-accent-purple/40' : 'bg-bg-secondary text-txt-tertiary border border-white/5'}">
                  <i class="fab ${cfg.icon} text-sm"></i>
                  ${cfg.ratio}
                </button>
              `).join('')}
            </div>
          </div>
          
          <!-- Panel Selection -->
          <div class="mb-5">
            <p class="text-[10px] text-txt-tertiary font-semibold uppercase tracking-wider mb-2">Select Panels <span class="text-accent-cyan">(${state.quickSharePanels.length}/4)</span></p>
            <div class="flex gap-2 overflow-x-auto pb-1" style="-webkit-overflow-scrolling:touch">
              ${panelData.map((p, i) => `
                <div class="flex-shrink-0 w-14 h-[72px] rounded-lg overflow-hidden cursor-pointer transition-all border-2 ${state.quickSharePanels.includes(i) ? 'border-accent-purple shadow-lg shadow-purple-500/20' : 'border-transparent opacity-50'}" 
                  onclick="toggleQuickSharePanel(${i})">
                  <img src="${p.image}" class="w-full h-full object-cover" alt="Panel ${i + 1}">
                  ${state.quickSharePanels.includes(i) ? `<div class="absolute inset-0 flex items-center justify-center" style="position:relative;margin-top:-72px;height:72px;background:rgba(139,92,246,0.15)"><span class="text-[10px] font-bold text-white">${state.quickSharePanels.indexOf(i) + 1}</span></div>` : ''}
                </div>
              `).join('')}
            </div>
          </div>
          
          <!-- Preview -->
          <div class="mb-4">
            <p class="text-[10px] text-txt-tertiary font-semibold uppercase tracking-wider mb-2">Preview <span class="text-accent-cyan">${currentPlatform.ratio}</span></p>
            <div class="flex justify-center">
              <div style="width:${currentPlatform.w}px;height:${currentPlatform.h}px;border-radius:12px;overflow:hidden;border:2px solid var(--border-subtle);position:relative;background:#000;display:flex;flex-direction:${isVertical ? 'column' : 'row'}">
                <!-- Panels -->
                ${previewPanels}
                <!-- Overlay: Branding -->
                <div style="position:absolute;top:8px;left:8px;z-index:2">
                  <div style="display:flex;align-items:center;gap:4px;background:rgba(0,0,0,0.6);padding:3px 8px;border-radius:8px">
                    <span style="font-size:8px;font-weight:800;background:linear-gradient(135deg,#8B5CF6,#06B6D4);-webkit-background-clip:text;-webkit-text-fill-color:transparent">T-Toons</span>
                  </div>
                </div>
                <!-- Overlay: Title -->
                <div style="position:absolute;bottom:0;left:0;right:0;padding:${isVertical ? '20px 12px 12px' : '12px 8px 8px'};background:linear-gradient(to top,rgba(0,0,0,0.85) 20%,transparent);z-index:2">
                  <p style="font-size:${isVertical ? '11px' : '9px'};font-weight:700;color:white;margin-bottom:2px">${series.title}</p>
                  <p style="font-size:${isVertical ? '9px' : '7px'};color:rgba(255,255,255,0.7)">New episode out now \u2192 Read more</p>
                </div>
                <!-- Watermark -->
                <div style="position:absolute;bottom:${isVertical ? '50px' : '35px'};right:8px;z-index:2;opacity:0.3">
                  <span style="font-size:7px;color:white;font-weight:600">Made with T-Toons</span>
                </div>
                ${state.quickShareGenerating ? `
                  <div style="position:absolute;inset:0;background:rgba(11,11,13,0.8);display:flex;flex-direction:column;align-items:center;justify-content:center;z-index:5">
                    <div class="generating" style="width:40px;height:40px;border-radius:12px;display:flex;align-items:center;justify-content:center;background:rgba(139,92,246,0.2);margin-bottom:8px">
                      <i class="fas fa-spinner fa-spin text-accent-purple"></i>
                    </div>
                    <p style="font-size:10px;color:var(--text-secondary)">Composing teaser...</p>
                  </div>
                ` : ''}
                ${state.quickShareReady ? `
                  <div style="position:absolute;top:8px;right:8px;z-index:3">
                    <div style="background:rgba(34,197,94,0.9);padding:3px 8px;border-radius:6px;display:flex;align-items:center;gap:4px">
                      <i class="fas fa-check" style="font-size:8px;color:white"></i>
                      <span style="font-size:8px;color:white;font-weight:600">Ready</span>
                    </div>
                  </div>
                ` : ''}
              </div>
            </div>
          </div>
          
          <!-- Options -->
          ${state.quickShareReady ? `
            <div class="space-y-2 mb-4">
              <p class="text-[10px] text-txt-tertiary font-semibold uppercase tracking-wider mb-2">Download & Share</p>
              <button onclick="downloadQuickShareImage()" class="w-full p-3 rounded-xl bg-bg-secondary border border-white/5 flex items-center gap-3 hover:bg-white/5 transition text-left">
                <div class="w-9 h-9 rounded-lg bg-green-500/10 flex items-center justify-center"><i class="fas fa-download text-green-400 text-sm"></i></div>
                <div>
                  <p class="text-sm font-medium">Download Image</p>
                  <p class="text-[10px] text-txt-tertiary">${currentPlatform.label} optimized (${currentPlatform.ratio})</p>
                </div>
              </button>
              <button onclick="navigator.clipboard?.writeText(window.location.origin+'/share/xK9mP2q'); showToast('Link copied!'); closeQuickShare()" class="w-full p-3 rounded-xl bg-bg-secondary border border-white/5 flex items-center gap-3 hover:bg-white/5 transition text-left">
                <div class="w-9 h-9 rounded-lg bg-blue-500/10 flex items-center justify-center"><i class="fas fa-link text-blue-400 text-sm"></i></div>
                <div>
                  <p class="text-sm font-medium">Copy Share Link</p>
                  <p class="text-[10px] text-txt-tertiary">Link to full reader view</p>
                </div>
              </button>
              <button onclick="shareDirectly()" class="w-full p-3 rounded-xl bg-bg-secondary border border-white/5 flex items-center gap-3 hover:bg-white/5 transition text-left">
                <div class="w-9 h-9 rounded-lg bg-purple-500/10 flex items-center justify-center"><i class="fas fa-share-nodes text-purple-400 text-sm"></i></div>
                <div>
                  <p class="text-sm font-medium">Share Directly</p>
                  <p class="text-[10px] text-txt-tertiary">Open system share sheet</p>
                </div>
              </button>
            </div>
          ` : ''}
        </div>
        
        <!-- Bottom Action -->
        ${!state.quickShareReady ? `
          <div class="px-5 pb-8 pt-3" style="border-top:1px solid var(--glass-border)">
            <button onclick="generateQuickShare()" 
              class="gradient-btn w-full py-3.5 rounded-xl text-white font-semibold text-[15px] relative z-10 ${state.quickShareGenerating ? 'opacity-50' : ''}">
              ${state.quickShareGenerating ? '<i class="fas fa-spinner fa-spin mr-2"></i>Generating...' : '<i class="fas fa-bolt mr-2"></i>Generate Teaser'}
            </button>
            <p class="text-[10px] text-txt-tertiary text-center mt-2">Optimized for ${currentPlatform.label} (${currentPlatform.ratio})</p>
          </div>
        ` : ''}
      </div>
    </div>
  `;
}


// =====================================================
// FEATURE: IMAGE-TO-IMAGE / STYLE REF / CHAR REF UPLOAD
// =====================================================

function openImageToImage(mode = 'i2i') {
  state.imageToImageOpen = true;
  state.imageToImageMode = mode;
  state.imageToImageUploads = [];
  renderApp();
  requestAnimationFrame(() => {
    const el = document.getElementById('i2iOverlay');
    if (el) el.classList.add('open');
  });
}

function closeImageToImage() {
  state.imageToImageOpen = false;
  renderApp();
}

function renderImageToImage() {
  if (!state.imageToImageOpen) return '';
  const modes = [
    { id: 'i2i', icon: 'fa-image', label: 'Image-to-Image', desc: 'Use image as base, generate variations keeping composition' },
    { id: 'style-ref', icon: 'fa-palette', label: 'Style Reference', desc: 'Transfer the art style from a reference image' },
    { id: 'char-ref', icon: 'fa-user', label: 'Character Reference', desc: 'Lock character identity from a reference photo' },
  ];
  const currentMode = modes.find(m => m.id === state.imageToImageMode) || modes[0];

  return `
    <div class="modal-overlay open" id="i2iOverlay" onclick="closeImageToImage()">
      <div class="modal-content" onclick="event.stopPropagation()" style="max-height:88vh;overflow-y:auto">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-base font-bold"><i class="fas fa-upload mr-2 text-accent-cyan"></i>Image Input</h3>
          <button onclick="closeImageToImage()" class="text-txt-tertiary hover:text-txt-primary"><i class="fas fa-times"></i></button>
        </div>

        <!-- Mode Selector -->
        <div class="flex gap-2 mb-4 overflow-x-auto pb-1">
          ${modes.map(m => `
            <button onclick="state.imageToImageMode='${m.id}'; renderApp(); requestAnimationFrame(()=>{const el=document.getElementById('i2iOverlay');if(el)el.classList.add('open')})"
              class="chip flex-shrink-0 ${state.imageToImageMode === m.id ? 'selected' : ''}">
              <i class="fas ${m.icon} text-[10px]"></i>${m.label}
            </button>
          `).join('')}
        </div>

        <!-- Description -->
        <div class="glass-card p-3 mb-4" style="border-color:rgba(6,182,212,0.2)">
          <p class="text-xs text-txt-secondary"><i class="fas fa-info-circle mr-1 text-accent-cyan"></i>${currentMode.desc}</p>
        </div>

        <!-- Upload Zone -->
        <div id="i2iDropZone" 
          class="rounded-xl border-2 border-dashed flex flex-col items-center justify-center gap-3 py-8 cursor-pointer transition-all"
          style="border-color:var(--border-subtle);background:var(--bg-primary)"
          onclick="document.getElementById('i2iFileInput').click()"
          ondragover="event.preventDefault();this.style.borderColor='var(--accent-cyan)'"
          ondragleave="this.style.borderColor='var(--border-subtle)'"
          ondrop="event.preventDefault();this.style.borderColor='var(--border-subtle)';handleI2IFileDrop(event)">
          ${state.imageToImageUploads.length > 0 ? `
            <div class="grid grid-cols-2 gap-2 w-full px-4">
              ${state.imageToImageUploads.map((url, i) => `
                <div class="relative rounded-lg overflow-hidden aspect-square">
                  <img src="${url}" class="w-full h-full object-cover">
                  <button onclick="event.stopPropagation();state.imageToImageUploads.splice(${i},1);renderApp();requestAnimationFrame(()=>{const el=document.getElementById('i2iOverlay');if(el)el.classList.add('open')})"
                    class="absolute top-1 right-1 w-5 h-5 rounded-full bg-black/70 flex items-center justify-center text-white" style="font-size:9px">
                    <i class="fas fa-times"></i>
                  </button>
                </div>
              `).join('')}
              ${state.imageToImageUploads.length < 4 ? `
                <div class="rounded-lg border-2 border-dashed aspect-square flex items-center justify-center" style="border-color:var(--border-subtle)">
                  <i class="fas fa-plus text-txt-tertiary"></i>
                </div>
              ` : ''}
            </div>
          ` : `
            <div class="w-14 h-14 rounded-2xl flex items-center justify-center" style="background:rgba(6,182,212,0.1)">
              <i class="fas fa-cloud-upload-alt text-2xl text-accent-cyan"></i>
            </div>
            <div class="text-center">
              <p class="text-sm font-medium text-txt-primary">Drop image here or tap to upload</p>
              <p class="text-xs text-txt-tertiary mt-1">JPG, PNG, WEBP • Max 10MB • Up to 4 images</p>
            </div>
          `}
        </div>
        <input type="file" id="i2iFileInput" accept="image/*" multiple class="hidden" onchange="handleI2IFileSelect(event)">

        ${state.imageToImageMode === 'i2i' ? `
          <!-- Strength Slider -->
          <div class="mt-4">
            <div class="flex items-center justify-between mb-2">
              <label class="text-xs font-semibold text-txt-secondary">Image Strength</label>
              <span id="i2iStrengthVal" class="text-xs font-bold text-accent-cyan">70%</span>
            </div>
            <input type="range" min="10" max="95" value="70" class="remix-slider w-full"
              oninput="document.getElementById('i2iStrengthVal').textContent=this.value+'%'">
            <div class="flex justify-between mt-1">
              <span class="text-[10px] text-txt-tertiary">Close to original</span>
              <span class="text-[10px] text-txt-tertiary">High creativity</span>
            </div>
          </div>
        ` : ''}

        <button onclick="applyImageInput()" 
          class="gradient-btn w-full py-3 rounded-xl text-white font-semibold text-sm mt-4 relative z-10">
          <i class="fas fa-wand-magic-sparkles mr-2"></i>Apply & Generate
        </button>
      </div>
    </div>
  `;
}

function handleI2IFileSelect(event) {
  const files = Array.from(event.target.files);
  files.forEach(file => {
    if (state.imageToImageUploads.length >= 4) return;
    const url = URL.createObjectURL(file);
    state.imageToImageUploads.push(url);
  });
  renderApp();
  requestAnimationFrame(() => {
    const el = document.getElementById('i2iOverlay');
    if (el) el.classList.add('open');
  });
}

function handleI2IFileDrop(event) {
  const files = Array.from(event.dataTransfer.files).filter(f => f.type.startsWith('image/'));
  files.forEach(file => {
    if (state.imageToImageUploads.length >= 4) return;
    const url = URL.createObjectURL(file);
    state.imageToImageUploads.push(url);
  });
  renderApp();
  requestAnimationFrame(() => {
    const el = document.getElementById('i2iOverlay');
    if (el) el.classList.add('open');
  });
}

function applyImageInput() {
  if (state.imageToImageUploads.length === 0) {
    showToast('Upload at least one reference image!', 'fa-exclamation-triangle');
    return;
  }
  const modeLabels = { 'i2i': 'Image-to-Image', 'style-ref': 'Style Reference', 'char-ref': 'Character Reference' };
  closeImageToImage();
  showToast(`${modeLabels[state.imageToImageMode]} active — generate your panel now!`, 'fa-check-circle');
}

// =====================================================
// FEATURE: INPAINTING (REGION-BASED EDITING)
// =====================================================

function openInpaint(panelId) {
  state.inpaintOpen = true;
  state.inpaintPanelId = panelId;
  state.inpaintPrompt = '';
  renderApp();
  requestAnimationFrame(() => {
    const el = document.getElementById('inpaintOverlay');
    if (el) el.classList.add('open');
  });
}

function closeInpaint() {
  state.inpaintOpen = false;
  renderApp();
}

function renderInpaint() {
  if (!state.inpaintOpen) return '';
  const panel = panelData.find(p => p.id === state.inpaintPanelId) || panelData[0];
  return `
    <div class="modal-overlay open" id="inpaintOverlay" onclick="closeInpaint()">
      <div onclick="event.stopPropagation()" style="width:100%;max-width:430px;max-height:95vh;display:flex;flex-direction:column;background:var(--bg-elevated);border-radius:20px;overflow:hidden">
        <!-- Header -->
        <div class="page-header" style="padding:12px 16px;flex-shrink:0">
          <button onclick="closeInpaint()" class="header-btn" style="width:36px;height:36px">
            <i class="fas fa-arrow-left text-sm"></i>
          </button>
          <h3 class="text-base font-bold"><i class="fas fa-brush mr-2 text-accent-purple"></i>Inpaint Region</h3>
          <button onclick="applyInpaint()" class="text-xs font-semibold px-3 py-1.5 rounded-lg text-white" style="background:linear-gradient(135deg,#7C3AED,#4F46E5)">Apply</button>
        </div>

        <!-- Canvas Area -->
        <div class="relative flex-shrink-0" style="max-height:50vh;overflow:hidden">
          <img src="${panel.image}" class="w-full block" alt="Panel" id="inpaintImg">
          <!-- Inpaint canvas overlay -->
          <canvas id="inpaintCanvas" class="absolute inset-0 w-full h-full" style="cursor:crosshair;opacity:0.7"></canvas>
          <!-- Brush indicator -->
          <div class="absolute top-3 right-3 px-2 py-1 rounded-lg text-xs font-medium" style="background:var(--glass-bg);border:1px solid var(--accent-purple)">
            <i class="fas fa-circle text-accent-purple text-[8px] mr-1"></i>Brush active
          </div>
        </div>

        <!-- Controls -->
        <div class="flex-1 overflow-y-auto px-4 pb-4 pt-3">
          <!-- Tool selector -->
          <div class="flex gap-2 mb-3">
            <button onclick="setInpaintTool('brush')" class="chip selected flex-1 justify-center text-xs" id="inpaintBrushBtn">
              <i class="fas fa-paintbrush text-[10px]"></i>Brush
            </button>
            <button onclick="setInpaintTool('lasso')" class="chip flex-1 justify-center text-xs" id="inpaintLassoBtn">
              <i class="fas fa-draw-polygon text-[10px]"></i>Lasso
            </button>
            <button onclick="clearInpaintMask()" class="chip flex-1 justify-center text-xs">
              <i class="fas fa-eraser text-[10px]"></i>Clear
            </button>
          </div>

          <!-- Brush size -->
          <div class="mb-3">
            <div class="flex items-center justify-between mb-1.5">
              <span class="text-[11px] text-txt-secondary font-medium">Brush Size</span>
              <span id="inpaintBrushSizeVal" class="text-[11px] font-bold text-accent-purple">24px</span>
            </div>
            <input type="range" min="8" max="80" value="24" class="remix-slider w-full"
              oninput="document.getElementById('inpaintBrushSizeVal').textContent=this.value+'px'; updateInpaintBrushSize(parseInt(this.value))">
          </div>

          <!-- What to replace -->
          <div class="mb-3">
            <label class="text-[11px] text-txt-secondary font-medium block mb-1.5">Replace selected region with...</label>
            <textarea id="inpaintPromptInput" class="input-field text-sm resize-none" rows="2"
              placeholder="e.g. A glowing sword, a window with a night cityscape, snow falling..."
              style="padding:10px 12px;line-height:1.5"
              oninput="state.inpaintPrompt=this.value"></textarea>
          </div>

          <!-- Quick suggestions -->
          <div>
            <p class="text-[10px] text-txt-tertiary font-semibold uppercase tracking-wider mb-2">Quick Replace</p>
            <div class="flex flex-wrap gap-1.5">
              ${['Remove element', 'Add light source', 'Add weather effect', 'Change sky', 'Add crowd', 'Enhance details'].map(s => `
                <button onclick="document.getElementById('inpaintPromptInput').value='${s}';state.inpaintPrompt='${s}'"
                  class="chip text-[10px]" style="padding:4px 10px">${s}</button>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function setInpaintTool(tool) {
  const brushBtn = document.getElementById('inpaintBrushBtn');
  const lassoBtn = document.getElementById('inpaintLassoBtn');
  if (brushBtn) brushBtn.className = `chip ${tool === 'brush' ? 'selected' : ''} flex-1 justify-center text-xs`;
  if (lassoBtn) lassoBtn.className = `chip ${tool === 'lasso' ? 'selected' : ''} flex-1 justify-center text-xs`;
  showToast(`${tool === 'brush' ? 'Brush' : 'Lasso'} tool active`, `fa-${tool === 'brush' ? 'paintbrush' : 'draw-polygon'}`);
}

function clearInpaintMask() {
  const canvas = document.getElementById('inpaintCanvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  showToast('Mask cleared');
}

function updateInpaintBrushSize(size) { /* applies to canvas brush */ }

function applyInpaint() {
  if (!state.inpaintPrompt.trim()) {
    showToast('Describe what to replace the selected region with!', 'fa-exclamation-triangle');
    return;
  }
  closeInpaint();
  showToast('Inpainting applied — generating now!', 'fa-wand-magic-sparkles');
  // Real API call hooks here
}

// =====================================================
// FEATURE: VARIATIONS GENERATOR
// =====================================================

function openVariations(panelId) {
  state.variationsOpen = true;
  state.variationsPanelId = panelId;
  state.variationsMode = 'subtle';
  state.variationsData = [];
  state.variationsGenerating = false;
  renderApp();
  requestAnimationFrame(() => {
    const el = document.getElementById('variationsOverlay');
    if (el) el.classList.add('open');
  });
}

function closeVariations() {
  state.variationsOpen = false;
  renderApp();
}

function renderVariations() {
  if (!state.variationsOpen) return '';
  const panel = panelData.find(p => p.id === state.variationsPanelId) || panelData[0];
  return `
    <div class="modal-overlay open" id="variationsOverlay" onclick="closeVariations()">
      <div class="modal-content" onclick="event.stopPropagation()" style="max-height:88vh;overflow-y:auto">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-base font-bold"><i class="fas fa-layer-group mr-2 text-accent-purple"></i>Generate Variations</h3>
          <button onclick="closeVariations()" class="text-txt-tertiary hover:text-txt-primary"><i class="fas fa-times"></i></button>
        </div>

        <!-- Source Panel -->
        <div class="flex gap-3 mb-4 items-center">
          <div class="rounded-xl overflow-hidden flex-shrink-0" style="width:60px;height:80px;border:1px solid var(--border-subtle)">
            <img src="${panel.image}" class="w-full h-full object-cover">
          </div>
          <div class="flex-1 min-w-0">
            <p class="text-xs font-semibold mb-1">Source Panel</p>
            <p class="text-[11px] text-txt-tertiary line-clamp-2">${panel.prompt}</p>
          </div>
        </div>

        <!-- Variation Mode -->
        <div class="mb-4">
          <p class="text-[11px] text-txt-secondary font-semibold uppercase tracking-wider mb-2">Variation Strength</p>
          <div class="flex gap-2">
            ${['subtle', 'moderate', 'strong'].map(m => `
              <button onclick="state.variationsMode='${m}'; renderApp(); requestAnimationFrame(()=>{const el=document.getElementById('variationsOverlay');if(el)el.classList.add('open')})"
                class="chip flex-1 justify-center capitalize ${state.variationsMode === m ? 'selected' : ''}">${m}</button>
            `).join('')}
          </div>
          <p class="text-[10px] text-txt-tertiary mt-1.5">
            ${state.variationsMode === 'subtle' ? 'Slight changes in lighting, expression, small details' : 
              state.variationsMode === 'moderate' ? 'Noticeable differences in pose, angle, some elements changed' :
              'Strong creative reinterpretation, same characters and scene'}
          </p>
        </div>

        <!-- Number of variants -->
        <div class="mb-4">
          <p class="text-[11px] text-txt-secondary font-semibold uppercase tracking-wider mb-2">Number of Variants</p>
          <div class="flex gap-2">
            ${[2, 4, 6].map(n => `
              <button onclick="state.variationsCount=${n}; renderApp(); requestAnimationFrame(()=>{const el=document.getElementById('variationsOverlay');if(el)el.classList.add('open')})"
                class="chip flex-1 justify-center ${(state.variationsCount||4) === n ? 'selected' : ''}">${n}</button>
            `).join('')}
          </div>
        </div>

        ${state.variationsData.length > 0 ? `
          <!-- Results -->
          <div class="mb-4">
            <p class="text-[11px] text-txt-secondary font-semibold uppercase tracking-wider mb-2">Generated Variations</p>
            <div class="grid grid-cols-2 gap-2">
              ${state.variationsData.map((v, i) => `
                <div class="relative rounded-xl overflow-hidden cursor-pointer" 
                  style="border:2px solid ${v.selected ? 'var(--accent-purple)' : 'transparent'};aspect-ratio:9/12"
                  onclick="state.variationsData.forEach((x,j)=>x.selected=j===  ${i}); renderApp(); requestAnimationFrame(()=>{const el=document.getElementById('variationsOverlay');if(el)el.classList.add('open')})">
                  <img src="${v.image}" class="w-full h-full object-cover">
                  ${v.selected ? `<div class="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-accent-purple flex items-center justify-center"><i class="fas fa-check text-white" style="font-size:9px"></i></div>` : ''}
                  <div class="absolute bottom-0 inset-x-0 p-2 bg-gradient-to-t from-black/80 to-transparent">
                    <p class="text-[10px] text-white font-medium">Variant ${i + 1}</p>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
          <button onclick="applySelectedVariation()" class="gradient-btn w-full py-3 rounded-xl text-white font-semibold text-sm relative z-10 mb-2">
            <i class="fas fa-check mr-2"></i>Apply Selected
          </button>
          <button onclick="generateVariations()" class="gradient-btn-alt w-full py-2.5 rounded-xl font-medium text-sm" style="color:var(--accent-purple)">
            <i class="fas fa-refresh mr-2"></i>Regenerate
          </button>
        ` : `
          <button onclick="generateVariations()" class="gradient-btn w-full py-3 rounded-xl text-white font-semibold text-sm relative z-10 ${state.variationsGenerating ? 'generating' : ''}">
            ${state.variationsGenerating ? '<i class="fas fa-spinner fa-spin mr-2"></i>Generating...' : '<i class="fas fa-layer-group mr-2"></i>Generate Variations'}
          </button>
        `}
      </div>
    </div>
  `;
}

function generateVariations() {
  state.variationsGenerating = true;
  state.variationsData = [];
  renderApp();
  requestAnimationFrame(() => {
    const el = document.getElementById('variationsOverlay');
    if (el) el.classList.add('open');
  });
  
  const imgs = [1, 2, 3, 4, 5, 6];
  const count = state.variationsCount || 4;
  setTimeout(() => {
    state.variationsGenerating = false;
    state.variationsData = Array.from({ length: count }, (_, i) => ({
      image: `/static/img/panels/${imgs[i % imgs.length]}.jpg`,
      selected: i === 0,
    }));
    renderApp();
    requestAnimationFrame(() => {
      const el = document.getElementById('variationsOverlay');
      if (el) el.classList.add('open');
    });
    showToast(`${count} variations ready!`, 'fa-layer-group');
  }, 2500);
}

function applySelectedVariation() {
  const selected = state.variationsData.find(v => v.selected);
  if (!selected) return;
  const panel = panelData.find(p => p.id === state.variationsPanelId);
  if (panel) panel.image = selected.image;
  closeVariations();
  showToast('Variation applied!', 'fa-check-circle');
}

// =====================================================
// FEATURE: IMAGE ADJUSTMENTS (BRIGHTNESS/CONTRAST/SAT)
// =====================================================

function openAdjustments(panelId) {
  state.adjustmentsOpen = true;
  state.adjustmentsPanelId = panelId;
  state.adjustBrightness = 100;
  state.adjustContrast = 100;
  state.adjustSaturation = 100;
  state.adjustFlipH = false;
  state.adjustFlipV = false;
  state.adjustRotation = 0;
  renderApp();
  requestAnimationFrame(() => {
    const el = document.getElementById('adjustmentsOverlay');
    if (el) el.classList.add('open');
  });
}

function closeAdjustments() {
  state.adjustmentsOpen = false;
  renderApp();
}

function updateAdjustPreview() {
  const img = document.getElementById('adjustPreviewImg');
  if (!img) return;
  const flipH = state.adjustFlipH ? -1 : 1;
  const flipV = state.adjustFlipV ? -1 : 1;
  img.style.filter = `brightness(${state.adjustBrightness}%) contrast(${state.adjustContrast}%) saturate(${state.adjustSaturation}%)`;
  img.style.transform = `scaleX(${flipH}) scaleY(${flipV}) rotate(${state.adjustRotation || 0}deg)`;
}

function renderAdjustments() {
  if (!state.adjustmentsOpen) return '';
  const panel = panelData.find(p => p.id === state.adjustmentsPanelId) || panelData[0];
  return `
    <div class="modal-overlay open" id="adjustmentsOverlay" onclick="closeAdjustments()">
      <div onclick="event.stopPropagation()" style="width:100%;max-width:430px;max-height:95vh;display:flex;flex-direction:column;background:var(--bg-elevated);border-radius:20px;overflow:hidden">
        <div class="page-header" style="padding:12px 16px;flex-shrink:0">
          <button onclick="closeAdjustments()" class="header-btn" style="width:36px;height:36px"><i class="fas fa-times text-sm"></i></button>
          <h3 class="text-base font-bold"><i class="fas fa-sliders-h mr-2 text-accent-cyan"></i>Adjustments</h3>
          <button onclick="applyAdjustments()" class="text-xs font-semibold px-3 py-1.5 rounded-lg text-white" style="background:linear-gradient(135deg,#7C3AED,#4F46E5)">Apply</button>
        </div>

        <!-- Preview -->
        <div class="flex-shrink-0 relative overflow-hidden" style="max-height:40vh">
          <img id="adjustPreviewImg" src="${panel.image}" class="w-full block transition-all" alt="Preview"
            style="filter:brightness(${state.adjustBrightness}%) contrast(${state.adjustContrast}%) saturate(${state.adjustSaturation}%);transform:scaleX(${state.adjustFlipH?-1:1}) scaleY(${state.adjustFlipV?-1:1}) rotate(${state.adjustRotation||0}deg)">
        </div>

        <!-- Controls -->
        <div class="flex-1 overflow-y-auto px-4 pb-4 pt-3 space-y-4">
          <!-- Transform Row -->
          <div>
            <p class="text-[11px] text-txt-secondary font-semibold uppercase tracking-wider mb-2">Transform</p>
            <div class="flex gap-2">
              <button onclick="state.adjustRotation=(state.adjustRotation||0)-90; updateAdjustPreview()" class="chip flex-1 justify-center text-xs">
                <i class="fas fa-rotate-left text-[10px]"></i>Rotate L
              </button>
              <button onclick="state.adjustRotation=(state.adjustRotation||0)+90; updateAdjustPreview()" class="chip flex-1 justify-center text-xs">
                <i class="fas fa-rotate-right text-[10px]"></i>Rotate R
              </button>
              <button onclick="state.adjustFlipH=!state.adjustFlipH; updateAdjustPreview()" class="chip flex-1 justify-center text-xs ${state.adjustFlipH?'selected':''}">
                <i class="fas fa-arrows-alt-h text-[10px]"></i>Flip H
              </button>
              <button onclick="state.adjustFlipV=!state.adjustFlipV; updateAdjustPreview()" class="chip flex-1 justify-center text-xs ${state.adjustFlipV?'selected':''}">
                <i class="fas fa-arrows-alt-v text-[10px]"></i>Flip V
              </button>
            </div>
          </div>

          ${[
            { key: 'adjustBrightness', label: 'Brightness', icon: 'fa-sun', color: '#F59E0B' },
            { key: 'adjustContrast', label: 'Contrast', icon: 'fa-circle-half-stroke', color: '#8B5CF6' },
            { key: 'adjustSaturation', label: 'Saturation', icon: 'fa-droplet', color: '#06B6D4' },
          ].map(ctrl => `
            <div>
              <div class="flex items-center justify-between mb-2">
                <label class="text-xs font-medium flex items-center gap-1.5">
                  <i class="fas ${ctrl.icon} text-[11px]" style="color:${ctrl.color}"></i>${ctrl.label}
                </label>
                <span id="${ctrl.key}Val" class="text-xs font-bold" style="color:${ctrl.color}">${state[ctrl.key]}%</span>
              </div>
              <input type="range" min="0" max="200" value="${state[ctrl.key]}" class="remix-slider w-full"
                oninput="state.${ctrl.key}=parseInt(this.value); document.getElementById('${ctrl.key}Val').textContent=this.value+'%'; updateAdjustPreview()">
              <div class="flex justify-between mt-0.5">
                <span class="text-[9px] text-txt-tertiary">0%</span>
                <button onclick="state.${ctrl.key}=100; document.getElementById('${ctrl.key}Val').textContent='100%'; updateAdjustPreview(); this.closest('.range-wrap') && (this.closest('.range-wrap').querySelector('input').value=100)" class="text-[9px] text-accent-purple hover:underline">Reset</button>
                <span class="text-[9px] text-txt-tertiary">200%</span>
              </div>
            </div>
          `).join('')}

          <!-- Reset All -->
          <button onclick="state.adjustBrightness=100;state.adjustContrast=100;state.adjustSaturation=100;state.adjustFlipH=false;state.adjustFlipV=false;state.adjustRotation=0; updateAdjustPreview(); renderApp(); requestAnimationFrame(()=>{const el=document.getElementById('adjustmentsOverlay');if(el)el.classList.add('open')})"
            class="gradient-btn-alt w-full py-2.5 rounded-xl font-medium text-sm" style="color:var(--text-secondary)">
            <i class="fas fa-undo mr-2"></i>Reset All
          </button>
        </div>
      </div>
    </div>
  `;
}

function applyAdjustments() {
  closeAdjustments();
  showToast('Adjustments applied!', 'fa-check-circle');
}

// =====================================================
// FEATURE: UPSCALING
// =====================================================

function openUpscale(panelId) {
  state.upscaleOpen = true;
  state.upscalePanelId = panelId;
  state.upscaleLevel = '2x';
  state.upscaleGenerating = false;
  renderApp();
  requestAnimationFrame(() => {
    const el = document.getElementById('upscaleOverlay');
    if (el) el.classList.add('open');
  });
}

function closeUpscale() {
  state.upscaleOpen = false;
  renderApp();
}

function renderUpscale() {
  if (!state.upscaleOpen) return '';
  const panel = panelData.find(p => p.id === state.upscalePanelId) || panelData[0];
  const levels = [
    { id: '1.5x', label: '1.5×', desc: '~960px wide', badge: 'Light' },
    { id: '2x', label: '2×', desc: '~1280px wide', badge: 'Standard' },
    { id: '4x', label: '4×', desc: '~2560px wide', badge: '4K' },
  ];
  return `
    <div class="modal-overlay open" id="upscaleOverlay" onclick="closeUpscale()">
      <div class="modal-content" onclick="event.stopPropagation()">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-base font-bold"><i class="fas fa-expand-arrows-alt mr-2 text-accent-cyan"></i>Upscale Panel</h3>
          <button onclick="closeUpscale()" class="text-txt-tertiary"><i class="fas fa-times"></i></button>
        </div>

        <!-- Preview -->
        <div class="rounded-xl overflow-hidden mb-4" style="border:1px solid var(--border-subtle);max-height:180px;overflow:hidden">
          <img src="${panel.image}" class="w-full object-cover" style="max-height:180px">
        </div>

        <!-- Level selector -->
        <p class="text-[11px] text-txt-secondary font-semibold uppercase tracking-wider mb-2">Upscale Factor</p>
        <div class="space-y-2 mb-4">
          ${levels.map(l => `
            <button onclick="state.upscaleLevel='${l.id}'; renderApp(); requestAnimationFrame(()=>{const el=document.getElementById('upscaleOverlay');if(el)el.classList.add('open')})"
              class="w-full p-3 rounded-xl text-left flex items-center justify-between transition"
              style="background:${state.upscaleLevel===l.id?'rgba(139,92,246,0.12)':'var(--bg-primary)'};border:1.5px solid ${state.upscaleLevel===l.id?'var(--accent-purple)':'rgba(255,255,255,0.05)'}">
              <div class="flex items-center gap-3">
                <div class="w-9 h-9 rounded-lg flex items-center justify-center font-bold text-sm" style="background:${state.upscaleLevel===l.id?'rgba(139,92,246,0.2)':'rgba(255,255,255,0.04)'}; color:${state.upscaleLevel===l.id?'var(--accent-purple)':'var(--text-secondary)'}">
                  ${l.label}
                </div>
                <div>
                  <p class="text-sm font-medium">${l.label} Upscale</p>
                  <p class="text-xs text-txt-tertiary">${l.desc}</p>
                </div>
              </div>
              <span class="text-[10px] px-2 py-0.5 rounded-full font-semibold" style="background:${state.upscaleLevel===l.id?'rgba(139,92,246,0.2)':'rgba(255,255,255,0.06)'};color:${state.upscaleLevel===l.id?'var(--accent-purple)':'var(--text-tertiary)'}">${l.badge}</span>
            </button>
          `).join('')}
        </div>

        <!-- Credits note -->
        <div class="glass-card p-3 mb-4" style="border-color:rgba(139,92,246,0.15)">
          <p class="text-[11px] text-txt-secondary"><i class="fas fa-bolt mr-1 text-accent-purple"></i>Costs 1 credit · Detail restoration + clarity boost included</p>
        </div>

        <button onclick="runUpscale()" class="gradient-btn w-full py-3 rounded-xl text-white font-semibold text-sm relative z-10 ${state.upscaleGenerating?'generating':''}">
          ${state.upscaleGenerating ? '<i class="fas fa-spinner fa-spin mr-2"></i>Upscaling...' : `<i class="fas fa-expand-arrows-alt mr-2"></i>Upscale to ${state.upscaleLevel}`}
        </button>
      </div>
    </div>
  `;
}

function runUpscale() {
  state.upscaleGenerating = true;
  renderApp();
  requestAnimationFrame(() => {
    const el = document.getElementById('upscaleOverlay');
    if (el) el.classList.add('open');
  });
  setTimeout(() => {
    state.upscaleGenerating = false;
    closeUpscale();
    showToast(`Panel upscaled to ${state.upscaleLevel}!`, 'fa-expand-arrows-alt');
    state.creditsUsed = Math.min(state.creditsUsed + 1, state.creditsTotal);
  }, 2500);
}

// =====================================================
// FEATURE: QUICK SKETCH MODE
// =====================================================

function openSketch() {
  state.sketchOpen = true;
  state.sketchAIStrength = 70;
  state.sketchDrawing = false;
  renderApp();
  requestAnimationFrame(() => {
    const el = document.getElementById('sketchOverlay');
    if (el) {
      el.classList.add('open');
      initSketchCanvas();
    }
  });
}

function closeSketch() {
  state.sketchOpen = false;
  renderApp();
}

function initSketchCanvas() {
  const canvas = document.getElementById('sketchCanvas');
  if (!canvas) return;
  canvas.width = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;
  const ctx = canvas.getContext('2d');
  ctx.strokeStyle = '#A855F7';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  
  let drawing = false;
  let lastX = 0, lastY = 0;
  
  const getPos = (e) => {
    const rect = canvas.getBoundingClientRect();
    const touch = e.touches ? e.touches[0] : e;
    return { x: touch.clientX - rect.left, y: touch.clientY - rect.top };
  };
  
  canvas.addEventListener('mousedown', (e) => { drawing = true; const p = getPos(e); lastX = p.x; lastY = p.y; });
  canvas.addEventListener('touchstart', (e) => { e.preventDefault(); drawing = true; const p = getPos(e); lastX = p.x; lastY = p.y; }, { passive: false });
  
  const draw = (e) => {
    if (!drawing) return;
    const p = getPos(e);
    ctx.beginPath();
    ctx.moveTo(lastX, lastY);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
    lastX = p.x; lastY = p.y;
  };
  
  canvas.addEventListener('mousemove', draw);
  canvas.addEventListener('touchmove', (e) => { e.preventDefault(); draw(e); }, { passive: false });
  canvas.addEventListener('mouseup', () => drawing = false);
  canvas.addEventListener('touchend', () => drawing = false);
}

function clearSketchCanvas() {
  const canvas = document.getElementById('sketchCanvas');
  if (canvas) canvas.getContext('2d').clearRect(0, 0, canvas.width, canvas.height);
  showToast('Canvas cleared');
}

function generateFromSketch() {
  const promptEl = document.getElementById('sketchPromptInput');
  const prompt = promptEl?.value?.trim() || '';
  if (!prompt) { showToast('Add a description to guide the AI!', 'fa-exclamation-triangle'); return; }
  closeSketch();
  showToast('Generating from sketch...', 'fa-wand-magic-sparkles');
}

function renderSketch() {
  if (!state.sketchOpen) return '';
  return `
    <div class="modal-overlay open" id="sketchOverlay" onclick="closeSketch()">
      <div onclick="event.stopPropagation()" style="width:100%;max-width:430px;height:100%;max-height:95vh;display:flex;flex-direction:column;background:var(--bg-elevated);border-radius:20px;overflow:hidden">
        <div class="page-header" style="padding:12px 16px;flex-shrink:0">
          <button onclick="closeSketch()" class="header-btn" style="width:36px;height:36px"><i class="fas fa-times text-sm"></i></button>
          <h3 class="text-base font-bold"><i class="fas fa-pencil mr-2 text-accent-purple"></i>Quick Sketch</h3>
          <div class="flex gap-2">
            <button onclick="clearSketchCanvas()" class="header-btn" style="width:36px;height:36px"><i class="fas fa-eraser text-sm text-txt-secondary"></i></button>
          </div>
        </div>

        <!-- Sketch Area -->
        <div class="flex-1 relative mx-4 rounded-xl overflow-hidden" style="background:#0F0F14;border:1px solid var(--border-subtle);min-height:0">
          <canvas id="sketchCanvas" class="w-full h-full" style="cursor:crosshair;touch-action:none"></canvas>
          <div class="absolute top-3 left-3 text-[10px] text-txt-tertiary pointer-events-none">Draw your composition...</div>
          <!-- Color palette -->
          <div class="absolute bottom-3 left-3 flex gap-1.5 pointer-events-none">
            ${['#A855F7','#06B6D4','#F2F2F2','#EF4444','#10B981'].map(c => `
              <div class="w-5 h-5 rounded-full pointer-events-all cursor-pointer" style="background:${c};border:2px solid rgba(255,255,255,0.2)"
                onclick="event.stopPropagation();changeSketchColor('${c}')"></div>
            `).join('')}
          </div>
          <div class="absolute bottom-3 right-3 pointer-events-none">
            <button class="chip pointer-events-all text-[10px]" style="padding:4px 10px" onclick="event.stopPropagation();changeSketchStrokeWidth()">
              <i class="fas fa-circle text-[8px]"></i>Size
            </button>
          </div>
        </div>

        <!-- Controls -->
        <div class="px-4 pt-3 pb-4 flex-shrink-0">
          <!-- AI Strength -->
          <div class="mb-3">
            <div class="flex items-center justify-between mb-1.5">
              <span class="text-xs font-semibold text-txt-secondary"><i class="fas fa-brain mr-1.5 text-accent-purple"></i>AI Strength</span>
              <span id="sketchStrengthVal" class="text-xs font-bold text-accent-purple">${state.sketchAIStrength}%</span>
            </div>
            <input type="range" min="10" max="95" value="${state.sketchAIStrength}" class="remix-slider w-full"
              oninput="state.sketchAIStrength=parseInt(this.value); document.getElementById('sketchStrengthVal').textContent=this.value+'%'">
            <div class="flex justify-between mt-0.5">
              <span class="text-[9px] text-txt-tertiary">Follow sketch closely</span>
              <span class="text-[9px] text-txt-tertiary">AI takes over</span>
            </div>
          </div>

          <!-- Prompt -->
          <div class="mb-3">
            <input type="text" id="sketchPromptInput" class="input-field text-sm" placeholder="Describe what you sketched..." style="padding:10px 14px">
          </div>

          <button onclick="generateFromSketch()" class="gradient-btn w-full py-3 rounded-xl text-white font-semibold text-sm relative z-10">
            <i class="fas fa-wand-magic-sparkles mr-2"></i>Generate from Sketch
          </button>
        </div>
      </div>
    </div>
  `;
}

function changeSketchColor(color) {
  const canvas = document.getElementById('sketchCanvas');
  if (canvas) canvas.getContext('2d').strokeStyle = color;
}

function changeSketchStrokeWidth() {
  const canvas = document.getElementById('sketchCanvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    ctx.lineWidth = ctx.lineWidth === 3 ? 8 : ctx.lineWidth === 8 ? 16 : 3;
    showToast(`Brush: ${ctx.lineWidth}px`);
  }
}

// =====================================================
// FEATURE: OUTPAINT (CANVAS EXPANSION)
// =====================================================

function openOutpaint(panelId) {
  state.outpaintOpen = true;
  state.outpaintPanelId = panelId;
  state.outpaintDirection = null;
  state.outpaintGenerating = false;
  renderApp();
  requestAnimationFrame(() => {
    const el = document.getElementById('outpaintOverlay');
    if (el) el.classList.add('open');
  });
}

function closeOutpaint() {
  state.outpaintOpen = false;
  renderApp();
}

function renderOutpaint() {
  if (!state.outpaintOpen) return '';
  const panel = panelData.find(p => p.id === state.outpaintPanelId) || panelData[0];
  return `
    <div class="modal-overlay open" id="outpaintOverlay" onclick="closeOutpaint()">
      <div class="modal-content" onclick="event.stopPropagation()">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-base font-bold"><i class="fas fa-expand mr-2 text-accent-cyan"></i>Expand Canvas</h3>
          <button onclick="closeOutpaint()" class="text-txt-tertiary"><i class="fas fa-times"></i></button>
        </div>

        <!-- Preview with direction buttons -->
        <div class="relative mx-auto mb-4" style="width:180px">
          <!-- Up -->
          <div class="flex justify-center mb-1">
            <button onclick="state.outpaintDirection='up'; renderApp(); requestAnimationFrame(()=>{const el=document.getElementById('outpaintOverlay');if(el)el.classList.add('open')})"
              class="w-10 h-10 rounded-xl flex items-center justify-center transition"
              style="background:${state.outpaintDirection==='up'?'rgba(139,92,246,0.3)':'rgba(255,255,255,0.06)'};border:1.5px solid ${state.outpaintDirection==='up'?'var(--accent-purple)':'rgba(255,255,255,0.08)'}">
              <i class="fas fa-arrow-up text-sm ${state.outpaintDirection==='up'?'text-accent-purple':'text-txt-tertiary'}"></i>
            </button>
          </div>
          <!-- Row: Left + Image + Right -->
          <div class="flex items-center gap-1">
            <button onclick="state.outpaintDirection='left'; renderApp(); requestAnimationFrame(()=>{const el=document.getElementById('outpaintOverlay');if(el)el.classList.add('open')})"
              class="w-10 h-10 rounded-xl flex items-center justify-center transition flex-shrink-0"
              style="background:${state.outpaintDirection==='left'?'rgba(139,92,246,0.3)':'rgba(255,255,255,0.06)'};border:1.5px solid ${state.outpaintDirection==='left'?'var(--accent-purple)':'rgba(255,255,255,0.08)'}">
              <i class="fas fa-arrow-left text-sm ${state.outpaintDirection==='left'?'text-accent-purple':'text-txt-tertiary'}"></i>
            </button>
            <div class="flex-1 rounded-xl overflow-hidden" style="border:1px solid var(--border-subtle);aspect-ratio:3/4">
              <img src="${panel.image}" class="w-full h-full object-cover">
            </div>
            <button onclick="state.outpaintDirection='right'; renderApp(); requestAnimationFrame(()=>{const el=document.getElementById('outpaintOverlay');if(el)el.classList.add('open')})"
              class="w-10 h-10 rounded-xl flex items-center justify-center transition flex-shrink-0"
              style="background:${state.outpaintDirection==='right'?'rgba(139,92,246,0.3)':'rgba(255,255,255,0.06)'};border:1.5px solid ${state.outpaintDirection==='right'?'var(--accent-purple)':'rgba(255,255,255,0.08)'}">
              <i class="fas fa-arrow-right text-sm ${state.outpaintDirection==='right'?'text-accent-purple':'text-txt-tertiary'}"></i>
            </button>
          </div>
          <!-- Down -->
          <div class="flex justify-center mt-1">
            <button onclick="state.outpaintDirection='down'; renderApp(); requestAnimationFrame(()=>{const el=document.getElementById('outpaintOverlay');if(el)el.classList.add('open')})"
              class="w-10 h-10 rounded-xl flex items-center justify-center transition"
              style="background:${state.outpaintDirection==='down'?'rgba(139,92,246,0.3)':'rgba(255,255,255,0.06)'};border:1.5px solid ${state.outpaintDirection==='down'?'var(--accent-purple)':'rgba(255,255,255,0.08)'}">
              <i class="fas fa-arrow-down text-sm ${state.outpaintDirection==='down'?'text-accent-purple':'text-txt-tertiary'}"></i>
            </button>
          </div>
        </div>

        <p class="text-[11px] text-txt-secondary text-center mb-4">
          ${state.outpaintDirection ? `Expanding canvas <strong class="text-accent-purple">${state.outpaintDirection}</strong>` : 'Select a direction to expand the canvas'}
        </p>

        <!-- Expand amount -->
        <div class="mb-4">
          <div class="flex items-center justify-between mb-1.5">
            <label class="text-xs font-medium text-txt-secondary">Expand Amount</label>
            <span id="outpaintAmtVal" class="text-xs font-bold text-accent-cyan">25%</span>
          </div>
          <input type="range" min="10" max="75" value="25" class="remix-slider w-full"
            oninput="document.getElementById('outpaintAmtVal').textContent=this.value+'%'">
        </div>

        <!-- Prompt hint -->
        <div class="mb-4">
          <input type="text" id="outpaintPrompt" class="input-field text-sm" placeholder="What's in the expanded area? (optional)" style="padding:10px 14px">
        </div>

        <button onclick="runOutpaint()" class="gradient-btn w-full py-3 rounded-xl text-white font-semibold text-sm relative z-10 ${state.outpaintGenerating?'generating':''}"
          ${!state.outpaintDirection ? 'disabled style="opacity:0.5;cursor:not-allowed"' : ''}>
          ${state.outpaintGenerating ? '<i class="fas fa-spinner fa-spin mr-2"></i>Expanding...' : '<i class="fas fa-expand mr-2"></i>Expand Canvas'}
        </button>
      </div>
    </div>
  `;
}

function runOutpaint() {
  if (!state.outpaintDirection) { showToast('Select a direction first!', 'fa-exclamation-triangle'); return; }
  state.outpaintGenerating = true;
  renderApp();
  requestAnimationFrame(() => { const el = document.getElementById('outpaintOverlay'); if (el) el.classList.add('open'); });
  setTimeout(() => {
    state.outpaintGenerating = false;
    closeOutpaint();
    showToast(`Canvas expanded ${state.outpaintDirection}!`, 'fa-expand');
  }, 2500);
}

// =====================================================
// FEATURE: SCENE MANAGER
// =====================================================

function openSceneManager() {
  state.sceneManagerOpen = true;
  state.sceneForm = { name: '', description: '', generating: false, imageReady: false };
  renderApp();
  requestAnimationFrame(() => {
    const el = document.getElementById('sceneManagerOverlay');
    if (el) el.classList.add('open');
  });
}

function closeSceneManager() {
  state.sceneManagerOpen = false;
  renderApp();
}

function renderSceneManager() {
  if (!state.sceneManagerOpen) return '';
  return `
    <div class="modal-overlay open" id="sceneManagerOverlay" onclick="closeSceneManager()">
      <div onclick="event.stopPropagation()" style="width:100%;max-width:430px;max-height:92vh;display:flex;flex-direction:column;background:var(--bg-elevated);border-radius:20px;overflow:hidden">
        <div class="page-header" style="padding:12px 16px;flex-shrink:0">
          <button onclick="closeSceneManager()" class="header-btn" style="width:36px;height:36px"><i class="fas fa-times text-sm"></i></button>
          <h3 class="text-base font-bold"><i class="fas fa-mountain-sun mr-2 text-accent-cyan"></i>Scene Manager</h3>
          <div style="width:36px"></div>
        </div>

        <div class="flex-1 overflow-y-auto px-4 pb-4">
          <!-- Scene List -->
          <p class="text-[11px] text-txt-secondary font-semibold uppercase tracking-wider mb-3">Saved Scenes</p>
          <div class="space-y-3 mb-5">
            ${scenesData.map(s => `
              <div class="glass-card p-3 flex gap-3 items-center">
                <div class="rounded-lg overflow-hidden flex-shrink-0" style="width:52px;height:64px;border:1px solid var(--border-subtle)">
                  <img src="${s.image}" class="w-full h-full object-cover">
                </div>
                <div class="flex-1 min-w-0">
                  <p class="text-sm font-semibold">${s.name}</p>
                  <p class="text-[11px] text-txt-tertiary mt-0.5 line-clamp-2">${s.description}</p>
                </div>
                <div class="flex flex-col gap-1.5 flex-shrink-0">
                  <button onclick="injectScene('${s.id}')" class="text-[10px] px-2.5 py-1.5 rounded-lg font-semibold text-white" style="background:linear-gradient(135deg,#7C3AED,#4F46E5)">
                    <i class="fas fa-plus text-[9px] mr-0.5"></i>Use
                  </button>
                  <button onclick="deleteScene(${s.id})" class="text-[10px] px-2.5 py-1.5 rounded-lg text-txt-tertiary hover:text-red-400 transition" style="background:rgba(255,255,255,0.05)">
                    <i class="fas fa-trash text-[9px]"></i>
                  </button>
                </div>
              </div>
            `).join('')}
          </div>

          <!-- Add New Scene -->
          <div class="mb-2 flex items-center gap-2">
            <div class="flex-1 h-px" style="background:var(--glass-border)"></div>
            <p class="text-[11px] text-txt-secondary font-semibold uppercase tracking-wider">Add New Scene</p>
            <div class="flex-1 h-px" style="background:var(--glass-border)"></div>
          </div>
          <div class="space-y-3">
            <div>
              <label class="text-xs text-txt-secondary font-medium mb-1.5 block">Scene Name</label>
              <input type="text" id="sceneNameInput" class="input-field text-sm" placeholder="e.g. Rooftop at Midnight" style="padding:10px 14px"
                oninput="state.sceneForm.name=this.value">
            </div>
            <div>
              <label class="text-xs text-txt-secondary font-medium mb-1.5 block">Description</label>
              <textarea id="sceneDescInput" class="input-field text-sm resize-none" rows="2"
                placeholder="Describe the environment for the AI to use..."
                style="padding:10px 14px;line-height:1.5"
                oninput="state.sceneForm.description=this.value"></textarea>
            </div>
            <button onclick="addScene()" class="gradient-btn w-full py-3 rounded-xl text-white font-semibold text-sm relative z-10">
              <i class="fas fa-plus mr-2"></i>Add Scene
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function injectScene(sceneId) {
  const scene = scenesData.find(s => s.id == sceneId);
  if (!scene) return;
  const promptInput = document.getElementById('promptInput');
  if (promptInput) {
    const current = promptInput.value;
    promptInput.value = current ? `${current}, ${scene.description}` : scene.description;
  }
  closeSceneManager();
  showToast(`Scene "${scene.name}" injected into prompt!`, 'fa-mountain-sun');
}

function deleteScene(id) {
  const idx = scenesData.findIndex(s => s.id === id);
  if (idx > -1) {
    const name = scenesData[idx].name;
    scenesData.splice(idx, 1);
    renderApp();
    requestAnimationFrame(() => {
      const el = document.getElementById('sceneManagerOverlay');
      if (el) el.classList.add('open');
    });
    showToast(`"${name}" removed`, 'fa-trash');
  }
}

function addScene() {
  const name = document.getElementById('sceneNameInput')?.value?.trim() || state.sceneForm.name.trim();
  const desc = document.getElementById('sceneDescInput')?.value?.trim() || state.sceneForm.description.trim();
  if (!name) { showToast('Give the scene a name!', 'fa-exclamation-triangle'); return; }
  if (!desc) { showToast('Describe the environment!', 'fa-exclamation-triangle'); return; }
  scenesData.push({ id: Date.now(), name, description: desc, image: `/static/img/panels/${Math.ceil(Math.random()*6)}.jpg` });
  showToast(`"${name}" added to scenes!`, 'fa-mountain-sun');
  state.sceneForm = { name: '', description: '', generating: false, imageReady: false };
  renderApp();
  requestAnimationFrame(() => {
    const el = document.getElementById('sceneManagerOverlay');
    if (el) el.classList.add('open');
  });
}

// =====================================================
// FEATURE: MODEL SELECTOR UI
// =====================================================

function openModelSelector() {
  state.modelSelectorOpen = !state.modelSelectorOpen;
  const el = document.getElementById('modelSelectorSheet');
  if (el) {
    el.style.display = state.modelSelectorOpen ? 'block' : 'none';
  } else {
    renderApp();
    requestAnimationFrame(() => {
      const overlay = document.getElementById('modelSelectorOverlay');
      if (overlay) overlay.classList.add('open');
    });
  }
}

function closeModelSelector() {
  state.modelSelectorOpen = false;
  renderApp();
}

function selectModel(modelId) {
  state.selectedModel = modelId;
  closeModelSelector();
  const model = aiModels.find(m => m.id === modelId);
  if (model) showToast(`Model: ${model.name}`, 'fa-microchip');
}

function renderModelSelector() {
  if (!state.modelSelectorOpen) return '';
  return `
    <div class="modal-overlay open" id="modelSelectorOverlay" onclick="closeModelSelector()">
      <div class="modal-content" onclick="event.stopPropagation()">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-base font-bold"><i class="fas fa-microchip mr-2 text-accent-purple"></i>AI Model</h3>
          <button onclick="closeModelSelector()" class="text-txt-tertiary"><i class="fas fa-times"></i></button>
        </div>

        <div class="space-y-2 mb-4">
          ${aiModels.map(m => `
            <button onclick="selectModel('${m.id}')"
              class="w-full p-4 rounded-xl text-left flex items-center gap-3 transition"
              style="background:${state.selectedModel===m.id?'rgba(139,92,246,0.12)':'var(--bg-primary)'};border:1.5px solid ${state.selectedModel===m.id?'var(--accent-purple)':'rgba(255,255,255,0.05)'}">
              <div class="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style="background:${m.color}18">
                <i class="fas fa-microchip" style="color:${m.color}"></i>
              </div>
              <div class="flex-1 min-w-0">
                <div class="flex items-center gap-2">
                  <p class="text-sm font-semibold">${m.name}</p>
                  <span class="text-[10px] px-1.5 py-0.5 rounded-full font-semibold" style="background:${m.color}20;color:${m.color}">${m.badge}</span>
                </div>
                <p class="text-xs text-txt-tertiary mt-0.5">${m.desc}</p>
              </div>
              ${state.selectedModel === m.id ? `<i class="fas fa-check-circle text-accent-purple flex-shrink-0"></i>` : ''}
            </button>
          `).join('')}
        </div>

        <!-- Style Presets -->
        <p class="text-[11px] text-txt-secondary font-semibold uppercase tracking-wider mb-3">Art Style</p>
        <div class="flex gap-2 mb-4">
          ${stylePresets.map(sp => `
            <button onclick="state.selectedStyle='${sp.id}'; renderApp(); requestAnimationFrame(()=>{const el=document.getElementById('modelSelectorOverlay');if(el)el.classList.add('open')})"
              class="chip flex-1 flex-col items-center gap-1 py-3 ${state.selectedStyle===sp.id?'selected':''}">
              <i class="fas ${sp.icon} text-sm"></i>
              <span class="text-[10px]">${sp.name}</span>
            </button>
          `).join('')}
        </div>

        <!-- Aspect Ratio -->
        <p class="text-[11px] text-txt-secondary font-semibold uppercase tracking-wider mb-3">Aspect Ratio</p>
        <div class="flex gap-2 mb-4">
          ${aspectRatios.map(ar => `
            <button onclick="state.selectedAspectRatio='${ar.id}'; renderApp(); requestAnimationFrame(()=>{const el=document.getElementById('modelSelectorOverlay');if(el)el.classList.add('open')})"
              class="chip flex-1 flex-col items-center gap-1 py-2.5 ${state.selectedAspectRatio===ar.id?'selected':''}">
              <i class="fas ${ar.icon} text-sm"></i>
              <span class="text-[10px]">${ar.label}</span>
            </button>
          `).join('')}
        </div>

        <button onclick="closeModelSelector()" class="gradient-btn w-full py-3 rounded-xl text-white font-semibold text-sm relative z-10">
          <i class="fas fa-check mr-2"></i>Apply Settings
        </button>
      </div>
    </div>
  `;
}

// =====================================================
// FEATURE: ENHANCE MY PROMPT
// =====================================================

async function enhancePrompt() {
  const promptInput = document.getElementById('promptInput');
  const raw = promptInput?.value?.trim() || '';
  if (!raw) { showToast('Type a prompt first!', 'fa-exclamation-triangle'); return; }

  const overlay = document.createElement('div');
  overlay.style.cssText = 'position:fixed;inset:0;z-index:200;background:rgba(11,11,13,0.92);display:flex;align-items:center;justify-content:center;padding:24px;opacity:0;transition:opacity 0.3s ease';
  overlay.innerHTML = `
    <div style="width:100%;max-width:360px;text-align:center">
      <div class="w-16 h-16 rounded-2xl generating flex items-center justify-center mx-auto mb-4" style="background:rgba(139,92,246,0.15)">
        <i class="fas fa-wand-magic-sparkles text-accent-purple text-2xl fa-spin"></i>
      </div>
      <p class="text-lg font-bold mb-1">Enhancing Prompt</p>
      <p class="text-sm text-txt-tertiary">AI is adding composition, mood & style guidance...</p>
    </div>
  `;
  document.body.appendChild(overlay);
  requestAnimationFrame(() => overlay.style.opacity = '1');

  try {
    const res = await fetch('/api/enhance', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt: raw, style: state.selectedStyle }),
    });
    const data = await res.json();

    overlay.style.opacity = '0';
    setTimeout(() => {
      overlay.remove();
      if (res.ok && data.enhanced) {
        if (promptInput) promptInput.value = data.enhanced;
        // Add to prompt history
        promptHistory.unshift({ panelId: state.selectedPanel, prompt: raw, enhanced: data.enhanced, timestamp: 'Just now' });
        if (promptHistory.length > 10) promptHistory.pop();
        showToast('Prompt enhanced! ✨', 'fa-wand-magic-sparkles');
      } else {
        // Fallback local enhancement
        const suffixes = [', dynamic perspective, Korean manhwa style, naturally proportioned eyes', ', dramatic lighting, semi-realistic linework, soft cel-shading', ', detailed environment, cinematic panel framing, clean composition'];
        if (promptInput) promptInput.value = raw + suffixes[Math.floor(Math.random() * suffixes.length)];
        showToast(res.status === 401 ? 'Local enhancement (add API key for AI)' : 'Enhanced locally', 'fa-wand-magic-sparkles');
      }
    }, 300);
  } catch (err) {
    console.error('Enhance error:', err);
    overlay.style.opacity = '0';
    setTimeout(() => {
      overlay.remove();
      const suffixes = [', dynamic perspective, Korean manhwa style', ', dramatic lighting, semi-realistic', ', cinematic framing'];
      if (promptInput) promptInput.value = raw + suffixes[Math.floor(Math.random() * suffixes.length)];
      showToast('Enhanced locally (offline)', 'fa-wand-magic-sparkles');
    }, 300);
  }
}

// =====================================================
// FEATURE: PROMPT HISTORY PANEL
// =====================================================

function openPromptHistory(panelId) {
  state.promptHistoryOpen = true;
  state.promptHistoryPanelId = panelId;
  renderApp();
  requestAnimationFrame(() => {
    const el = document.getElementById('promptHistoryOverlay');
    if (el) el.classList.add('open');
  });
}

function closePromptHistory() {
  state.promptHistoryOpen = false;
  renderApp();
}

function renderPromptHistory() {
  if (!state.promptHistoryOpen) return '';
  const panelHistory = promptHistory.filter(h => h.panelId === state.promptHistoryPanelId);
  return `
    <div class="modal-overlay open" id="promptHistoryOverlay" onclick="closePromptHistory()">
      <div class="modal-content" onclick="event.stopPropagation()" style="max-height:85vh;overflow-y:auto">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-base font-bold"><i class="fas fa-history mr-2 text-accent-cyan"></i>Prompt History</h3>
          <button onclick="closePromptHistory()" class="text-txt-tertiary"><i class="fas fa-times"></i></button>
        </div>

        ${panelHistory.length > 0 ? panelHistory.map((h, i) => `
          <div class="glass-card p-4 mb-3">
            <div class="flex items-start justify-between gap-2 mb-2">
              <span class="text-[10px] px-2 py-0.5 rounded-full font-semibold" style="background:rgba(139,92,246,0.15);color:var(--accent-purple)">
                Gen ${panelHistory.length - i}
              </span>
              <span class="text-[10px] text-txt-tertiary">${h.timestamp}</span>
            </div>
            <div class="mb-2">
              <p class="text-[10px] text-txt-tertiary font-semibold uppercase tracking-wider mb-1">Original</p>
              <p class="text-xs text-txt-secondary">${h.prompt}</p>
            </div>
            ${h.enhanced ? `
              <div class="mb-2 pt-2" style="border-top:1px solid var(--glass-border)">
                <p class="text-[10px] text-accent-purple font-semibold uppercase tracking-wider mb-1"><i class="fas fa-wand-magic-sparkles text-[8px] mr-1"></i>Enhanced</p>
                <p class="text-xs text-txt-secondary">${h.enhanced}</p>
              </div>
            ` : ''}
            <button onclick="reusePrompt('${h.prompt.replace(/'/g, "\\'")}'); closePromptHistory()" 
              class="text-xs text-accent-cyan font-medium mt-2 hover:underline">
              <i class="fas fa-redo text-[10px] mr-1"></i>Reuse this prompt
            </button>
          </div>
        `).join('') : `
          <div class="empty-state py-10">
            <div class="empty-state-icon"><i class="fas fa-history text-3xl"></i></div>
            <p class="text-sm font-medium text-txt-secondary">No history yet</p>
            <p class="text-xs text-txt-tertiary mt-1">Generate some panels to see history here</p>
          </div>
        `}
      </div>
    </div>
  `;
}

function reusePrompt(prompt) {
  const promptInput = document.getElementById('promptInput');
  if (promptInput) promptInput.value = prompt;
  showToast('Prompt loaded!', 'fa-redo');
}

// =====================================================
// FEATURE: PANEL GRID FILMSTRIP VIEW
// =====================================================

function openGridView() {
  state.gridViewOpen = true;
  renderApp();
  requestAnimationFrame(() => {
    const el = document.getElementById('gridViewOverlay');
    if (el) el.classList.add('open');
  });
}

function closeGridView() {
  state.gridViewOpen = false;
  renderApp();
}

function renderGridView() {
  if (!state.gridViewOpen) return '';
  return `
    <div class="modal-overlay open" id="gridViewOverlay" onclick="closeGridView()">
      <div onclick="event.stopPropagation()" style="width:100%;max-width:430px;max-height:95vh;display:flex;flex-direction:column;background:var(--bg-elevated);border-radius:20px;overflow:hidden">
        <div class="page-header" style="padding:12px 16px;flex-shrink:0">
          <button onclick="closeGridView()" class="header-btn" style="width:36px;height:36px"><i class="fas fa-times text-sm"></i></button>
          <h3 class="text-base font-bold"><i class="fas fa-th mr-2 text-accent-purple"></i>All Panels</h3>
          <span class="text-[10px] text-txt-tertiary font-medium">Drag to reorder</span>
        </div>

        <div class="flex-1 overflow-y-auto px-3 pb-4">
          <div id="panelDragGrid" class="grid grid-cols-3 gap-2">
            ${panelData.map((panel, i) => `
              <div class="relative rounded-xl overflow-hidden cursor-grab active:cursor-grabbing group panel-drag-item"
                data-idx="${i}"
                draggable="true"
                style="aspect-ratio:9/12;border:2px solid ${state.selectedPanel === i+1 ? 'var(--accent-purple)' : 'rgba(255,255,255,0.06)'};transition:opacity 0.15s,transform 0.15s"
                onclick="selectPanel(${i+1}); closeGridView()"
                ondragstart="gridDragStart(event,${i})"
                ondragover="gridDragOver(event,${i})"
                ondrop="gridDrop(event,${i})"
                ondragend="gridDragEnd(event)"
                ondragleave="gridDragLeave(event)">
                <img src="${panel.image}" class="w-full h-full object-cover pointer-events-none">
                <!-- Drag handle indicator -->
                <div class="absolute top-1.5 right-1.5 opacity-0 group-hover:opacity-100 transition-opacity" style="pointer-events:none">
                  <div class="w-5 h-5 rounded flex items-center justify-center" style="background:rgba(0,0,0,0.6)">
                    <i class="fas fa-grip-vertical text-white" style="font-size:8px"></i>
                  </div>
                </div>
                <!-- Panel number badge -->
                <div class="absolute top-1.5 left-1.5 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold text-white" style="background:rgba(0,0,0,0.65)">
                  ${i+1}
                </div>
                <!-- Bubble count -->
                ${panel.bubbles.length > 0 ? `
                  <div class="absolute bottom-1.5 right-1.5 text-[9px] px-1.5 py-0.5 rounded-full font-medium text-white" style="background:rgba(139,92,246,0.85)">
                    <i class="fas fa-comment text-[8px] mr-0.5"></i>${panel.bubbles.length}
                  </div>
                ` : ''}
                <!-- Action overlay on hover -->
                <div class="absolute inset-0 bg-black/55 opacity-0 group-hover:opacity-100 transition-all flex flex-col items-center justify-end pb-2 gap-1">
                  <div class="flex gap-1.5">
                    <button onclick="event.stopPropagation(); openPanelEditor(${panel.id}); closeGridView()" class="text-white text-[10px] px-2 py-1 rounded-lg" style="background:rgba(139,92,246,0.85)">
                      <i class="fas fa-pen text-[9px]"></i>
                    </button>
                    <button onclick="event.stopPropagation(); duplicatePanel(${i})" class="text-white text-[10px] px-2 py-1 rounded-lg" style="background:rgba(255,255,255,0.2)">
                      <i class="fas fa-copy text-[9px]"></i>
                    </button>
                    <button onclick="event.stopPropagation(); deletePanel(${i})" class="text-white text-[10px] px-2 py-1 rounded-lg" style="background:rgba(239,68,68,0.7)">
                      <i class="fas fa-trash text-[9px]"></i>
                    </button>
                  </div>
                </div>
              </div>
            `).join('')}
            <!-- Add new panel card -->
            <div class="rounded-xl border-2 border-dashed flex flex-col items-center justify-center cursor-pointer hover:border-accent-purple/40 transition"
              style="aspect-ratio:9/12;border-color:var(--border-subtle)"
              onclick="addNewPanel(); closeGridView()">
              <i class="fas fa-plus text-txt-tertiary text-xl mb-1"></i>
              <p class="text-[10px] text-txt-tertiary">Add Panel</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

// ===== PANEL GRID DRAG-AND-DROP =====
let gridDragSrcIdx = null;

function gridDragStart(e, idx) {
  gridDragSrcIdx = idx;
  e.currentTarget.style.opacity = '0.4';
  e.dataTransfer.effectAllowed = 'move';
  e.dataTransfer.setData('text/plain', idx);
}

function gridDragOver(e, idx) {
  e.preventDefault();
  e.dataTransfer.dropEffect = 'move';
  if (idx === gridDragSrcIdx) return;
  // Visual indicator for drop target
  document.querySelectorAll('.panel-drag-item').forEach((el, i) => {
    el.style.transform = i === idx ? 'scale(0.96)' : '';
    el.style.borderColor = i === idx ? 'var(--accent-cyan)' : (state.selectedPanel === i+1 ? 'var(--accent-purple)' : 'rgba(255,255,255,0.06)');
  });
}

function gridDragLeave(e) {
  e.currentTarget.style.transform = '';
  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)';
}

function gridDrop(e, targetIdx) {
  e.preventDefault();
  if (gridDragSrcIdx === null || gridDragSrcIdx === targetIdx) return;
  // Reorder panelData
  const moved = panelData.splice(gridDragSrcIdx, 1)[0];
  panelData.splice(targetIdx, 0, moved);
  // Keep selectedPanel in sync
  if (state.selectedPanel - 1 === gridDragSrcIdx) state.selectedPanel = targetIdx + 1;
  showToast('Panel moved!', 'fa-check');
  gridDragSrcIdx = null;
  renderApp();
  requestAnimationFrame(() => {
    const el = document.getElementById('gridViewOverlay');
    if (el) el.classList.add('open');
  });
}

function gridDragEnd(e) {
  gridDragSrcIdx = null;
  // Reset all visual states
  document.querySelectorAll('.panel-drag-item').forEach(el => {
    el.style.opacity = '';
    el.style.transform = '';
  });
}

function duplicatePanel(idx) {
  if (panelData.length >= 28) { showToast('Max 28 panels!', 'fa-exclamation-triangle'); return; }
  const copy = JSON.parse(JSON.stringify(panelData[idx]));
  copy.id = Date.now();
  panelData.splice(idx + 1, 0, copy);
  renderApp();
  requestAnimationFrame(() => {
    const el = document.getElementById('gridViewOverlay');
    if (el) el.classList.add('open');
  });
  showToast('Panel duplicated!', 'fa-copy');
}

function deletePanel(idx) {
  if (panelData.length <= 1) { showToast('Need at least 1 panel!', 'fa-exclamation-triangle'); return; }
  panelData.splice(idx, 1);
  if (state.selectedPanel > panelData.length) state.selectedPanel = panelData.length;
  renderApp();
  requestAnimationFrame(() => {
    const el = document.getElementById('gridViewOverlay');
    if (el) el.classList.add('open');
  });
  showToast('Panel removed', 'fa-trash');
}

// =====================================================
// FEATURE: IMPORT PANEL FROM IMAGE
// =====================================================

function openImportPanel() {
  state.importPanelOpen = true;
  state.importPanelPreview = null;
  renderApp();
  requestAnimationFrame(() => {
    const el = document.getElementById('importPanelOverlay');
    if (el) el.classList.add('open');
  });
}

function closeImportPanel() {
  state.importPanelOpen = false;
  renderApp();
}

function renderImportPanel() {
  if (!state.importPanelOpen) return '';
  return `
    <div class="modal-overlay open" id="importPanelOverlay" onclick="closeImportPanel()">
      <div class="modal-content" onclick="event.stopPropagation()" style="max-height:85vh;overflow-y:auto">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-base font-bold"><i class="fas fa-file-import mr-2 text-accent-cyan"></i>Import Panel</h3>
          <button onclick="closeImportPanel()" class="text-txt-tertiary"><i class="fas fa-times"></i></button>
        </div>

        <!-- Drop zone -->
        <div id="importDropZone"
          class="rounded-xl border-2 border-dashed flex flex-col items-center justify-center gap-3 py-8 cursor-pointer transition-all mb-4"
          style="border-color:var(--border-subtle);background:var(--bg-primary);min-height:160px"
          onclick="document.getElementById('importFileInput').click()"
          ondragover="event.preventDefault();this.style.borderColor='var(--accent-cyan)'"
          ondragleave="this.style.borderColor='var(--border-subtle)'"
          ondrop="event.preventDefault();this.style.borderColor='var(--border-subtle)';handleImportDrop(event)">
          ${state.importPanelPreview ? `
            <div class="relative w-full max-h-64 overflow-hidden rounded-lg mx-auto" style="max-width:200px">
              <img src="${state.importPanelPreview}" class="w-full block rounded-lg" alt="Preview">
            </div>
          ` : `
            <div class="w-14 h-14 rounded-2xl flex items-center justify-center" style="background:rgba(6,182,212,0.1)">
              <i class="fas fa-image text-2xl text-accent-cyan"></i>
            </div>
            <div class="text-center px-4">
              <p class="text-sm font-medium">Drop your panel image here</p>
              <p class="text-xs text-txt-tertiary mt-1">Works great with Midjourney exports, screenshots, hand-drawn scans</p>
            </div>
          `}
        </div>
        <input type="file" id="importFileInput" accept="image/*" class="hidden" onchange="handleImportFileSelect(event)">

        ${state.importPanelPreview ? `
          <button onclick="confirmImportPanel()" class="gradient-btn w-full py-3 rounded-xl text-white font-semibold text-sm relative z-10 mb-2">
            <i class="fas fa-plus mr-2"></i>Add to Episode
          </button>
          <button onclick="state.importPanelPreview=null; renderApp(); requestAnimationFrame(()=>{const el=document.getElementById('importPanelOverlay');if(el)el.classList.add('open')})"
            class="gradient-btn-alt w-full py-2.5 rounded-xl font-medium text-sm" style="color:var(--text-secondary)">
            <i class="fas fa-redo mr-2"></i>Choose Different
          </button>
        ` : ''}
      </div>
    </div>
  `;
}

function handleImportFileSelect(event) {
  const file = event.target.files[0];
  if (!file) return;
  state.importPanelPreview = URL.createObjectURL(file);
  renderApp();
  requestAnimationFrame(() => {
    const el = document.getElementById('importPanelOverlay');
    if (el) el.classList.add('open');
  });
}

function handleImportDrop(event) {
  const file = event.dataTransfer.files[0];
  if (!file || !file.type.startsWith('image/')) return;
  state.importPanelPreview = URL.createObjectURL(file);
  renderApp();
  requestAnimationFrame(() => {
    const el = document.getElementById('importPanelOverlay');
    if (el) el.classList.add('open');
  });
}

function confirmImportPanel() {
  if (panelData.length >= 28) { showToast('Max 28 panels!', 'fa-exclamation-triangle'); return; }
  panelData.push({
    id: Date.now(),
    image: state.importPanelPreview,
    prompt: 'Imported panel',
    bubbles: [],
  });
  closeImportPanel();
  showToast('Panel imported into episode!', 'fa-check-circle');
}

// =====================================================
// FEATURE: ADVANCED EXPORT UI
// =====================================================

function openExport() {
  state.exportOpen = true;
  state.exportFormat = 'png';
  state.exportQuality = '2k';
  state.exportGenerating = false;
  renderApp();
  requestAnimationFrame(() => {
    const el = document.getElementById('exportOverlay');
    if (el) el.classList.add('open');
  });
}

function closeExport() {
  state.exportOpen = false;
  renderApp();
}

function renderExport() {
  if (!state.exportOpen) return '';
  const formats = [
    { id: 'png', icon: 'fa-image', label: 'PNG Images', desc: 'Individual high-res panel files', color: '#10B981' },
    { id: 'strip', icon: 'fa-arrows-alt-v', label: 'Webtoon Strip', desc: 'All panels as one vertical image', color: '#2563EB' },
    { id: 'pdf', icon: 'fa-file-pdf', label: 'PDF Comic', desc: 'Print-ready with panel gutters', color: '#EF4444' },
  ];
  const qualities = ['1k', '2k', '4k'];
  return `
    <div class="modal-overlay open" id="exportOverlay" onclick="closeExport()">
      <div onclick="event.stopPropagation()" style="width:100%;max-width:430px;max-height:90vh;display:flex;flex-direction:column;background:var(--bg-elevated);border-radius:20px;overflow:hidden">
        <div class="page-header" style="padding:12px 16px;flex-shrink:0">
          <button onclick="closeExport()" class="header-btn" style="width:36px;height:36px"><i class="fas fa-times text-sm"></i></button>
          <h3 class="text-base font-bold"><i class="fas fa-download mr-2 text-accent-cyan"></i>Export Episode</h3>
          <div style="width:36px"></div>
        </div>

        <div class="flex-1 overflow-y-auto px-4 pb-4">
          <!-- Panel preview strip -->
          <div class="mb-4">
            <p class="text-[11px] text-txt-secondary font-semibold uppercase tracking-wider mb-2">Episode Preview</p>
            <div class="flex gap-2 overflow-x-auto pb-1">
              ${panelData.map((p, i) => `
                <div class="flex-shrink-0 rounded-lg overflow-hidden" style="width:48px;height:64px;border:1px solid var(--border-subtle)">
                  <img src="${p.image}" class="w-full h-full object-cover">
                </div>
              `).join('')}
            </div>
            <p class="text-[10px] text-txt-tertiary mt-1.5">${panelData.length} panels selected for export</p>
          </div>

          <!-- Format -->
          <p class="text-[11px] text-txt-secondary font-semibold uppercase tracking-wider mb-2">Export Format</p>
          <div class="space-y-2 mb-4">
            ${formats.map(f => `
              <button onclick="state.exportFormat='${f.id}'; renderApp(); requestAnimationFrame(()=>{const el=document.getElementById('exportOverlay');if(el)el.classList.add('open')})"
                class="w-full p-3.5 rounded-xl text-left flex items-center gap-3 transition"
                style="background:${state.exportFormat===f.id?`${f.color}10`:'var(--bg-primary)'};border:1.5px solid ${state.exportFormat===f.id?f.color:'rgba(255,255,255,0.05)'}">
                <div class="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style="background:${f.color}15">
                  <i class="fas ${f.icon}" style="color:${f.color}"></i>
                </div>
                <div class="flex-1">
                  <p class="text-sm font-medium">${f.label}</p>
                  <p class="text-xs text-txt-tertiary mt-0.5">${f.desc}</p>
                </div>
                ${state.exportFormat===f.id ? `<i class="fas fa-check-circle flex-shrink-0" style="color:${f.color}"></i>` : ''}
              </button>
            `).join('')}
          </div>

          <!-- Quality -->
          <p class="text-[11px] text-txt-secondary font-semibold uppercase tracking-wider mb-2">Quality</p>
          <div class="flex gap-2 mb-4">
            ${qualities.map(q => `
              <button onclick="state.exportQuality='${q}'; renderApp(); requestAnimationFrame(()=>{const el=document.getElementById('exportOverlay');if(el)el.classList.add('open')})"
                class="chip flex-1 justify-center uppercase font-bold ${state.exportQuality===q?'selected':''}">${q}</button>
            `).join('')}
          </div>

          <!-- Watermark toggle -->
          <div class="glass-card p-4 mb-4 flex items-center justify-between">
            <div>
              <p class="text-sm font-medium">Include Watermark</p>
              <p class="text-xs text-txt-tertiary mt-0.5">Add "T-Toons" branding to panels</p>
            </div>
            <div class="w-11 h-6 rounded-full relative cursor-pointer" 
              style="background:${state.exportWatermark?'rgba(139,92,246,0.3)':'rgba(255,255,255,0.08)'}"
              onclick="state.exportWatermark=!state.exportWatermark; renderApp(); requestAnimationFrame(()=>{const el=document.getElementById('exportOverlay');if(el)el.classList.add('open')})">
              <div class="w-5 h-5 rounded-full absolute top-0.5 transition-all" 
                style="background:${state.exportWatermark?'var(--accent-purple)':'var(--text-tertiary)'};${state.exportWatermark?'right:0.125rem':'left:0.125rem'}"></div>
            </div>
          </div>
        </div>

        <div class="px-4 pb-6 pt-3 flex-shrink-0" style="border-top:1px solid var(--glass-border)">
          <button onclick="runExport()" class="gradient-btn w-full py-3.5 rounded-xl text-white font-semibold relative z-10 ${state.exportGenerating?'generating':''}">
            ${state.exportGenerating ? '<i class="fas fa-spinner fa-spin mr-2"></i>Preparing export...' : `<i class="fas fa-download mr-2"></i>Export ${state.exportQuality.toUpperCase()} ${formats.find(f=>f.id===state.exportFormat)?.label || ''}`}
          </button>
        </div>
      </div>
    </div>
  `;
}

function runExport() {
  if (state.exportGenerating) return;
  state.exportGenerating = true;
  renderApp();
  requestAnimationFrame(() => { const el = document.getElementById('exportOverlay'); if (el) el.classList.add('open'); });

  const doExport = async () => {
    try {
      const panels = panelData;
      if (panels.length === 0) { showToast('No panels to export!', 'fa-exclamation-triangle'); return; }

      if (state.exportFormat === 'png') {
        // Export each panel individually as a PNG download
        for (let i = 0; i < panels.length; i++) {
          await downloadPanelAsImage(panels[i], i + 1);
          await new Promise(r => setTimeout(r, 200));
        }
        showToast(`${panels.length} panel${panels.length > 1 ? 's' : ''} downloaded!`, 'fa-download');
      } else if (state.exportFormat === 'strip') {
        // Export as a single vertical strip
        await exportAsStrip(panels);
        showToast('Webtoon strip downloaded!', 'fa-arrows-alt-v');
      } else {
        // PDF: just notify — canvas-to-PDF requires jsPDF which isn't loaded
        showToast('PDF export: save the webtoon strip and print to PDF', 'fa-file-pdf');
      }
    } catch (err) {
      console.error('Export error:', err);
      showToast('Export error — try PNG format', 'fa-exclamation-triangle');
    } finally {
      state.exportGenerating = false;
      closeExport();
    }
  };
  setTimeout(doExport, 300);
}

async function downloadPanelAsImage(panel, index) {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const scale = state.exportQuality === '4k' ? 4 : state.exportQuality === '2k' ? 2 : 1;
      canvas.width = img.naturalWidth * scale;
      canvas.height = img.naturalHeight * scale;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      if (state.exportWatermark) {
        ctx.fillStyle = 'rgba(255,255,255,0.6)';
        ctx.font = `bold ${18 * scale}px Inter, sans-serif`;
        ctx.fillText('T-Toons', 12 * scale, canvas.height - 12 * scale);
      }
      const a = document.createElement('a');
      const seriesTitle = (state.currentSeries?.title || 'episode').replace(/\s+/g, '-').toLowerCase();
      a.download = `${seriesTitle}-panel-${String(index).padStart(2, '0')}.png`;
      a.href = canvas.toDataURL('image/png');
      a.click();
      resolve();
    };
    img.onerror = () => resolve(); // skip on error
    img.src = panel.image;
  });
}

async function exportAsStrip(panels) {
  // Load all images first
  const images = await Promise.all(panels.map(p => new Promise(resolve => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = p.image;
  })));
  const valid = images.filter(Boolean);
  if (valid.length === 0) { showToast('Could not load panel images', 'fa-exclamation-triangle'); return; }
  const scale = state.exportQuality === '4k' ? 4 : state.exportQuality === '2k' ? 2 : 1;
  const W = valid[0].naturalWidth * scale;
  const totalH = valid.reduce((acc, img) => acc + img.naturalHeight * scale, 0);
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = totalH;
  const ctx = canvas.getContext('2d');
  let y = 0;
  for (const img of valid) {
    const h = img.naturalHeight * scale;
    ctx.drawImage(img, 0, y, W, h);
    y += h;
  }
  if (state.exportWatermark) {
    ctx.fillStyle = 'rgba(255,255,255,0.6)';
    ctx.font = `bold ${20 * scale}px Inter, sans-serif`;
    ctx.fillText('T-Toons', 12 * scale, totalH - 12 * scale);
  }
  const a = document.createElement('a');
  const seriesTitle = (state.currentSeries?.title || 'episode').replace(/\s+/g, '-').toLowerCase();
  a.download = `${seriesTitle}-webtoon-strip.png`;
  a.href = canvas.toDataURL('image/png');
  a.click();
}

// =====================================================
// FEATURE: PWA INSTALL PROMPT
// =====================================================

let deferredInstallPrompt = null;

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;
  // Show install banner after 5 seconds
  setTimeout(() => {
    if (!localStorage.getItem('pwaInstallDismissed')) showPWABanner();
  }, 5000);
});

function showPWABanner() {
  const existing = document.getElementById('pwaBanner');
  if (existing) return;
  const banner = document.createElement('div');
  banner.id = 'pwaBanner';
  banner.style.cssText = 'position:fixed;bottom:80px;left:16px;right:16px;z-index:90;padding:12px 16px;border-radius:16px;display:flex;align-items:center;gap:12px;opacity:0;transform:translateY(20px);transition:all 0.4s ease;max-width:398px;margin:0 auto';
  banner.style.background = 'var(--bg-elevated)';
  banner.style.border = '1px solid rgba(139,92,246,0.3)';
  banner.style.boxShadow = '0 8px 32px rgba(0,0,0,0.4)';
  banner.innerHTML = `
    <div class="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style="background:linear-gradient(135deg,#7C3AED,#4F46E5)">
      <span class="text-white font-bold text-lg" style="font-family:Inter">T</span>
    </div>
    <div class="flex-1 min-w-0">
      <p class="text-sm font-semibold text-white">Install T-Toons</p>
      <p class="text-xs text-txt-tertiary mt-0.5">Add to home screen for the best experience</p>
    </div>
    <div class="flex gap-2 flex-shrink-0">
      <button onclick="installPWA()" class="text-xs font-semibold px-3 py-1.5 rounded-lg text-white" style="background:linear-gradient(135deg,#7C3AED,#4F46E5)">Install</button>
      <button onclick="dismissPWA()" class="text-xs text-txt-tertiary px-2"><i class="fas fa-times"></i></button>
    </div>
  `;
  document.body.appendChild(banner);
  requestAnimationFrame(() => { banner.style.opacity = '1'; banner.style.transform = 'translateY(0)'; });
}

function installPWA() {
  if (deferredInstallPrompt) {
    deferredInstallPrompt.prompt();
    deferredInstallPrompt.userChoice.then(() => {
      deferredInstallPrompt = null;
      dismissPWA();
    });
  } else {
    showToast('Add to Home Screen from your browser menu', 'fa-mobile-screen');
    dismissPWA();
  }
}

function dismissPWA() {
  localStorage.setItem('pwaInstallDismissed', '1');
  const banner = document.getElementById('pwaBanner');
  if (banner) { banner.style.opacity = '0'; banner.style.transform = 'translateY(20px)'; setTimeout(() => banner.remove(), 400); }
}

// =====================================================
// WIRE: UPDATE TOOLBAR WITH MORE OPTIONS
// =====================================================

function openEditorMoreOptions() {
  const panel = panelData[state.selectedPanel - 1];
  if (!panel) { showToast('Select a panel first!', 'fa-exclamation-triangle'); return; }
  
  const existing = document.getElementById('editorMoreSheet');
  if (existing) { existing.remove(); return; }
  
  const sheet = document.createElement('div');
  sheet.id = 'editorMoreSheet';
  sheet.style.cssText = 'position:fixed;bottom:0;left:50%;transform:translateX(-50%);width:100%;max-width:430px;background:var(--bg-elevated);border-radius:24px 24px 0 0;border-top:1px solid var(--glass-border);padding:16px 20px 32px;z-index:80;opacity:0;transform:translateX(-50%) translateY(40px);transition:all 0.3s ease';
  sheet.innerHTML = `
    <div style="width:36px;height:4px;background:rgba(255,255,255,0.2);border-radius:2px;margin:0 auto 16px"></div>
    <p class="text-[11px] text-txt-secondary font-semibold uppercase tracking-wider mb-3">Panel ${state.selectedPanel} Tools</p>
    <div class="grid grid-cols-4 gap-3 mb-4">
      ${[
        { icon: 'fa-wand-magic-sparkles', label: 'Enhance', action: `enhancePrompt()` },
        { icon: 'fa-layer-group', label: 'Variations', action: `openVariations(${panel.id})` },
        { icon: 'fa-brush', label: 'Inpaint', action: `openInpaint(${panel.id})` },
        { icon: 'fa-expand', label: 'Outpaint', action: `openOutpaint(${panel.id})` },
        { icon: 'fa-expand-arrows-alt', label: 'Upscale', action: `openUpscale(${panel.id})` },
        { icon: 'fa-sliders-h', label: 'Adjust', action: `openAdjustments(${panel.id})` },
        { icon: 'fa-pencil', label: 'Sketch', action: `openSketch()` },
        { icon: 'fa-image', label: 'Img2Img', action: `openImageToImage('i2i')` },
        { icon: 'fa-palette', label: 'Style Ref', action: `openImageToImage('style-ref')` },
        { icon: 'fa-user', label: 'Char Ref', action: `openImageToImage('char-ref')` },
        { icon: 'fa-history', label: 'History', action: `openPromptHistory(${panel.id})` },
        { icon: 'fa-copy', label: 'Duplicate', action: `duplicatePanel(${state.selectedPanel-1})` },
      ].map(item => `
        <button onclick="removeEditorMoreSheet(); ${item.action}" 
          class="flex flex-col items-center gap-1.5 p-2.5 rounded-xl hover:bg-white/5 transition cursor-pointer"
          style="background:var(--bg-secondary)">
          <div class="w-10 h-10 rounded-xl flex items-center justify-center" style="background:rgba(139,92,246,0.12)">
            <i class="fas ${item.icon} text-sm text-accent-purple"></i>
          </div>
          <span class="text-[10px] text-txt-secondary font-medium">${item.label}</span>
        </button>
      `).join('')}
    </div>
    <div class="flex gap-2">
      <button onclick="openModelSelector(); removeEditorMoreSheet()" 
        class="flex-1 p-3 rounded-xl flex items-center justify-center gap-2 transition" style="background:var(--bg-secondary)">
        <i class="fas fa-microchip text-accent-purple text-sm"></i>
        <span class="text-sm font-medium">${aiModels.find(m=>m.id===state.selectedModel)?.name || 'Flux.2 Pro'}</span>
        <i class="fas fa-chevron-right text-txt-tertiary text-xs"></i>
      </button>
      <button onclick="openGridView(); removeEditorMoreSheet()"
        class="flex-1 p-3 rounded-xl flex items-center justify-center gap-2 transition" style="background:var(--bg-secondary)">
        <i class="fas fa-th text-accent-cyan text-sm"></i>
        <span class="text-sm font-medium">Grid View</span>
      </button>
    </div>
  `;
  
  document.getElementById('app').appendChild(sheet);
  
  // Backdrop
  const backdrop = document.createElement('div');
  backdrop.id = 'editorMoreBackdrop';
  backdrop.style.cssText = 'position:fixed;inset:0;z-index:79;background:rgba(0,0,0,0.5)';
  backdrop.onclick = removeEditorMoreSheet;
  document.getElementById('app').appendChild(backdrop);
  
  requestAnimationFrame(() => {
    sheet.style.opacity = '1';
    sheet.style.transform = 'translateX(-50%) translateY(0)';
  });
}

function removeEditorMoreSheet() {
  const sheet = document.getElementById('editorMoreSheet');
  const backdrop = document.getElementById('editorMoreBackdrop');
  if (sheet) { sheet.style.opacity = '0'; sheet.style.transform = 'translateX(-50%) translateY(40px)'; setTimeout(() => sheet.remove(), 300); }
  if (backdrop) backdrop.remove();
}

// =====================================================
// WIRE: UPDATE RENDER FUNCTIONS
// =====================================================

// ===== LOGIN HANDLERS =====
function handleLogin() {
  const email = document.getElementById('loginEmail')?.value?.trim();
  const pass  = document.getElementById('loginPassword')?.value?.trim();
  if (!email) { showToast('Enter your email!', 'fa-exclamation-triangle'); return; }
  if (!pass)  { showToast('Enter your password!', 'fa-exclamation-triangle'); return; }

  // Try real API first, fall back to demo mode
  if (typeof AuthAPI !== 'undefined') {
    const btn = document.querySelector('button[onclick="handleLogin()"]');
    if (btn) { btn.disabled = true; btn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Signing in...'; }

    AuthAPI.login(email, pass)
      .then(data => {
        state.creditsUsed  = data.user.creditsUsed  || 0;
        state.creditsTotal = data.user.creditsTotal || 100;
        showToast(`Welcome back, ${data.user.name}! 👋`, 'fa-check-circle');
        setTimeout(() => bootstrapApp(), 400);
      })
      .catch(err => {
        if (btn) { btn.disabled = false; btn.innerHTML = '<i class="fas fa-sign-in-alt mr-2"></i>Sign In'; }
        showToast(err.message || 'Login failed — check your credentials', 'fa-exclamation-triangle');
      });
  } else {
    // Demo fallback
    showToast('Welcome back! 👋', 'fa-check-circle');
    setTimeout(() => navigate('dashboard'), 400);
  }
}

function handleRegister() {
  const name    = document.getElementById('regName')?.value?.trim();
  const email   = document.getElementById('regEmail')?.value?.trim();
  const pass    = document.getElementById('regPassword')?.value?.trim();
  const confirm = document.getElementById('regConfirm')?.value?.trim();
  if (!name)                       { showToast('Enter your name!', 'fa-exclamation-triangle'); return; }
  if (!email || !email.includes('@')) { showToast('Enter a valid email!', 'fa-exclamation-triangle'); return; }
  if (!pass || pass.length < 6)    { showToast('Password must be 6+ characters', 'fa-exclamation-triangle'); return; }
  if (pass !== confirm)            { showToast("Passwords don't match!", 'fa-exclamation-triangle'); return; }

  if (typeof AuthAPI !== 'undefined') {
    const btn = document.querySelector('button[onclick="handleRegister()"]');
    if (btn) { btn.disabled = true; btn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Creating account...'; }

    AuthAPI.register(name, email, pass)
      .then(data => {
        state.creditsUsed  = data.user.creditsUsed  || 0;
        state.creditsTotal = data.user.creditsTotal || 100;
        showToast('Account created! Welcome to T-Toons 🎨', 'fa-check-circle');
        setTimeout(() => bootstrapApp(), 400);
      })
      .catch(err => {
        if (btn) { btn.disabled = false; btn.innerHTML = '<i class="fas fa-user-plus mr-2"></i>Create Account'; }
        showToast(err.message || 'Registration failed', 'fa-exclamation-triangle');
      });
  } else {
    showToast('Account created! Welcome to T-Toons 🎨', 'fa-check-circle');
    setTimeout(() => navigate('dashboard'), 400);
  }
}

function handleSignOut() {
  // Close any open menus/modals
  state.menuOpen = false;
  state.panelEditorOpen = false;
  state.remixOpen = false;
  state.storyModeOpen = false;
  state.quickShareOpen = false;
  state.sceneManagerOpen = false;
  state.characterModalOpen = false;
  state.imageToImageOpen = false;
  state.inpaintOpen = false;
  state.variationsOpen = false;
  state.adjustmentsOpen = false;
  state.upscaleOpen = false;
  state.sketchOpen = false;
  // Reset navigation state
  state.currentSeries = null;
  state.currentEpisode = null;
  state.currentScreen = 'login';
  state.previousScreen = null;
  state.authView = 'login';

  // Clear real auth session
  if (typeof AuthAPI !== 'undefined') {
    AuthAPI.logout().catch(() => {});
  }

  showToast('Signed out. See you next time! 👋', 'fa-sign-out-alt');
  setTimeout(() => renderApp(), 300);
}

// ===== CHARACTER EDIT & DELETE =====
function openEditCharacterModal(charId) {
  const ch = characters.find(c => c.id === charId);
  if (!ch) return;
  state.editingCharId = charId;
  state.characterModalOpen = true;
  state.characterForm = { name: ch.name, description: ch.desc, color: ch.color, uploadsCount: ch.refs || 1 };
  renderApp();
  requestAnimationFrame(() => {
    const overlay = document.getElementById('characterModal');
    if (overlay) overlay.classList.add('open');
    const nameEl = document.getElementById('charName');
    const descEl = document.getElementById('charDesc');
    if (nameEl) nameEl.value = ch.name;
    if (descEl) descEl.value = ch.desc;
    // Update modal title for edit mode
    const titleEl = overlay?.querySelector('h3');
    if (titleEl) titleEl.innerHTML = '<i class="fas fa-pen-to-square mr-2 text-accent-cyan"></i>Edit Character';
    const btnEl = overlay?.querySelector('button[onclick="saveCharacter()"]');
    if (btnEl) btnEl.innerHTML = '<i class="fas fa-save mr-2"></i>Save Changes';
  });
}


function deleteCharacter(charId) {
  const ch = characters.find(c => c.id === charId);
  if (!ch) return;
  const idx = characters.indexOf(ch);
  characters.splice(idx, 1);
  const selIdx = state.selectedCharacters.indexOf(charId);
  if (selIdx > -1) state.selectedCharacters.splice(selIdx, 1);
  // Persist deletion to API
  if (typeof CharactersAPI !== 'undefined') {
    CharactersAPI.delete(charId).catch(() => {});
  }
  showToast(`${ch.name} deleted`, 'fa-trash');
  renderApp();
}

function useCharacterInEditor(charId) {
  const ch = characters.find(c => c.id === charId);
  if (!ch) return;
  if (!state.selectedCharacters.includes(charId)) {
    state.selectedCharacters.push(charId);
    showToast(`${ch.name} added to next generation!`, 'fa-user');
  } else {
    showToast(`${ch.name} already active in editor`, 'fa-info-circle');
  }
  // Navigate to editor if not already there
  if (state.currentScreen !== 'editor') {
    showToast(`Open a series to use ${ch.name} in a panel`, 'fa-arrow-right');
  }
}

// ===== SERIES SETTINGS SHEET =====
function openSeriesSettings() {
  const series = state.currentSeries || seriesData[0];
  // Build a quick bottom sheet in the DOM
  const existing = document.getElementById('seriesSettingsSheet');
  if (existing) existing.remove();
  const sheet = document.createElement('div');
  sheet.id = 'seriesSettingsSheet';
  sheet.style.cssText = 'position:fixed;inset:0;z-index:80;background:rgba(0,0,0,0.6);display:flex;align-items:flex-end';
  sheet.innerHTML = `
    <div style="width:100%;max-width:430px;margin:0 auto;background:var(--bg-sheet);border-radius:24px 24px 0 0;padding:20px 20px 36px" onclick="event.stopPropagation()">
      <div style="width:36px;height:4px;border-radius:2px;background:rgba(255,255,255,0.12);margin:0 auto 20px"></div>
      <h3 style="font-size:16px;font-weight:700;margin-bottom:16px">${series.title}</h3>
      <div style="display:flex;flex-direction:column;gap:2px">
        <button onclick="document.getElementById('seriesSettingsSheet').remove(); openRenameSeriesModal()" 
          style="padding:14px 16px;border-radius:12px;background:var(--bg-elevated);border:none;color:var(--text-primary);font-size:14px;text-align:left;cursor:pointer;display:flex;align-items:center;gap:12px">
          <i class="fas fa-pen" style="color:var(--accent-purple);width:16px"></i> Rename Series
        </button>
        <button onclick="document.getElementById('seriesSettingsSheet').remove(); openExport()" 
          style="padding:14px 16px;border-radius:12px;background:var(--bg-elevated);border:none;color:var(--text-primary);font-size:14px;text-align:left;cursor:pointer;display:flex;align-items:center;gap:12px">
          <i class="fas fa-download" style="color:var(--accent-cyan);width:16px"></i> Export Series
        </button>
        <button onclick="document.getElementById('seriesSettingsSheet').remove(); showShareModal()" 
          style="padding:14px 16px;border-radius:12px;background:var(--bg-elevated);border:none;color:var(--text-primary);font-size:14px;text-align:left;cursor:pointer;display:flex;align-items:center;gap:12px">
          <i class="fas fa-share-alt" style="color:#10B981;width:16px"></i> Share Series
        </button>
        <button onclick="document.getElementById('seriesSettingsSheet').remove(); confirmDeleteSeries()" 
          style="padding:14px 16px;border-radius:12px;background:rgba(239,68,68,0.08);border:none;color:#EF4444;font-size:14px;text-align:left;cursor:pointer;display:flex;align-items:center;gap:12px;margin-top:8px">
          <i class="fas fa-trash" style="width:16px"></i> Delete Series
        </button>
      </div>
    </div>`;
  sheet.onclick = () => sheet.remove();
  document.body.appendChild(sheet);
}

function confirmDeleteSeries() {
  const series = state.currentSeries || seriesData[0];
  const idx = seriesData.findIndex(s => s.id === series.id);
  if (idx > -1) seriesData.splice(idx, 1);
  showToast(`"${series.title}" deleted`, 'fa-trash');
  navigate('dashboard');
}

// ===== EDIT PROFILE =====
function openEditProfile() {
  const existing = document.getElementById('editProfileSheet');
  if (existing) existing.remove();
  const sheet = document.createElement('div');
  sheet.id = 'editProfileSheet';
  sheet.style.cssText = 'position:fixed;inset:0;z-index:90;background:rgba(0,0,0,0.7);display:flex;align-items:flex-end';
  sheet.innerHTML = `
    <div style="width:100%;max-width:430px;margin:0 auto;background:var(--bg-elevated);border-radius:24px 24px 0 0;padding:24px 20px 40px" onclick="event.stopPropagation()">
      <div style="width:36px;height:4px;border-radius:2px;background:rgba(255,255,255,0.12);margin:0 auto 20px"></div>
      <h3 style="font-size:16px;font-weight:700;margin-bottom:20px"><i class="fas fa-user-pen" style="color:var(--accent-purple);margin-right:8px"></i>Edit Profile</h3>
      <div style="display:flex;flex-direction:column;gap:14px">
        <div>
          <label style="font-size:11px;color:var(--text-secondary);font-weight:600;display:block;margin-bottom:6px">Display Name</label>
          <input id="profileName" type="text" value="Adam K." class="input-field" style="font-size:14px;padding:12px 14px">
        </div>
        <div>
          <label style="font-size:11px;color:var(--text-secondary);font-weight:600;display:block;margin-bottom:6px">Email</label>
          <input id="profileEmail" type="email" value="adam@ttoons.io" class="input-field" style="font-size:14px;padding:12px 14px">
        </div>
        <button onclick="saveEditProfile()" style="background:linear-gradient(135deg,#7C3AED,#4F46E5);border:none;color:white;padding:14px;border-radius:14px;font-size:15px;font-weight:600;cursor:pointer;margin-top:4px">
          <i class="fas fa-save" style="margin-right:8px"></i>Save Profile
        </button>
        <button onclick="document.getElementById('editProfileSheet').remove()" style="background:transparent;border:none;color:var(--text-secondary);font-size:14px;cursor:pointer;padding:6px">Cancel</button>
      </div>
    </div>`;
  sheet.onclick = () => sheet.remove();
  document.body.appendChild(sheet);
}

function saveEditProfile() {
  const name = document.getElementById('profileName')?.value?.trim();
  const email = document.getElementById('profileEmail')?.value?.trim();
  if (!name) { showToast('Name can\'t be empty!', 'fa-exclamation-triangle'); return; }
  if (!email || !email.includes('@')) { showToast('Enter a valid email', 'fa-exclamation-triangle'); return; }
  document.getElementById('editProfileSheet')?.remove();
  showToast('Profile updated!', 'fa-check-circle');
}

// ===== RENAME SERIES =====
function openRenameSeriesModal() {
  const series = state.currentSeries || seriesData[0];
  const existing = document.getElementById('renameSeriesSheet');
  if (existing) existing.remove();
  const sheet = document.createElement('div');
  sheet.id = 'renameSeriesSheet';
  sheet.style.cssText = 'position:fixed;inset:0;z-index:90;background:rgba(0,0,0,0.7);display:flex;align-items:flex-end';
  sheet.innerHTML = `
    <div style="width:100%;max-width:430px;margin:0 auto;background:var(--bg-elevated);border-radius:24px 24px 0 0;padding:24px 20px 40px" onclick="event.stopPropagation()">
      <div style="width:36px;height:4px;border-radius:2px;background:rgba(255,255,255,0.12);margin:0 auto 20px"></div>
      <h3 style="font-size:16px;font-weight:700;margin-bottom:20px"><i class="fas fa-pen" style="color:var(--accent-purple);margin-right:8px"></i>Rename Series</h3>
      <input id="renameSeriesInput" type="text" value="${series.title}" class="input-field" style="font-size:15px;padding:13px 14px;margin-bottom:16px">
      <button onclick="confirmRenameSeries(${series.id})" style="background:linear-gradient(135deg,#7C3AED,#4F46E5);border:none;color:white;width:100%;padding:14px;border-radius:14px;font-size:15px;font-weight:600;cursor:pointer;margin-bottom:8px">
        <i class="fas fa-check" style="margin-right:8px"></i>Rename
      </button>
      <button onclick="document.getElementById('renameSeriesSheet').remove()" style="background:transparent;border:none;color:var(--text-secondary);font-size:14px;cursor:pointer;width:100%;padding:6px">Cancel</button>
    </div>`;
  sheet.onclick = () => sheet.remove();
  document.body.appendChild(sheet);
  setTimeout(() => document.getElementById('renameSeriesInput')?.select(), 50);
}

function confirmRenameSeries(seriesId) {
  const newTitle = document.getElementById('renameSeriesInput')?.value?.trim();
  if (!newTitle) { showToast('Title can\'t be empty!', 'fa-exclamation-triangle'); return; }
  const s = seriesData.find(s => s.id === seriesId);
  if (s) {
    s.title = newTitle;
    if (state.currentSeries && state.currentSeries.id === seriesId) state.currentSeries.title = newTitle;
  }
  document.getElementById('renameSeriesSheet')?.remove();
  showToast(`Renamed to "${newTitle}"`, 'fa-check-circle');
  renderApp();
}

// ===== ADD NEW EPISODE =====
function addNewEpisode() {
  const series = state.currentSeries || seriesData[0];
  const newEp = {
    id: Date.now(),
    number: episodeData.length + 1,
    title: 'New Episode',
    status: 'draft',
    panels: 0,
    lastEdited: 'Just now'
  };
  episodeData.push(newEp);
  showToast(`Episode ${newEp.number} created!`, 'fa-plus');
  // Persist to API (uses series DB id if available)
  if (typeof EpisodesAPI !== 'undefined' && series?.id) {
    EpisodesAPI.create(series.id, 'New Episode', '').then(ep => {
      if (ep) { newEp.id = ep.id; }
    }).catch(() => {});
  }
  navigate('editor', { episode: newEp });
}

function cycleEpisodeStatus(epId) {
  const ep = episodeData.find(e => e.id === epId);
  if (!ep) return;
  const cycle = ['draft', 'editing', 'published'];
  const nextIdx = (cycle.indexOf(ep.status) + 1) % cycle.length;
  ep.status = cycle[nextIdx];
  ep.lastEdited = 'Just now';
  renderApp();
  const icons = { draft: 'fa-file', editing: 'fa-pen', published: 'fa-check-circle' };
  showToast(`Episode ${ep.number} → ${ep.status}`, icons[ep.status] || 'fa-sync');
}

function openEpisodeOptions(epId) {
  const ep = episodeData.find(e => e.id === epId);
  if (!ep) return;

  // Remove any existing sheet
  const existing = document.getElementById('episodeOptionsSheet');
  if (existing) existing.remove();

  const sheet = document.createElement('div');
  sheet.id = 'episodeOptionsSheet';
  sheet.style.cssText = 'position:fixed;inset:0;z-index:200;background:rgba(0,0,0,0.6);display:flex;align-items:flex-end;justify-content:center';
  sheet.innerHTML = `
    <div style="background:var(--bg-sheet,#1A1A22);border-radius:24px 24px 0 0;padding:20px;width:100%;max-width:430px;padding-bottom:32px" onclick="event.stopPropagation()">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px">
        <h3 style="font-size:16px;font-weight:700;color:white">Episode ${ep.number}: ${ep.title}</h3>
        <button onclick="document.getElementById('episodeOptionsSheet').remove()" style="background:rgba(255,255,255,0.08);border:none;color:white;width:32px;height:32px;border-radius:50%;font-size:14px;cursor:pointer">✕</button>
      </div>
      
      <!-- Rename -->
      <div style="margin-bottom:12px">
        <label style="font-size:11px;color:rgba(255,255,255,0.5);font-weight:600;text-transform:uppercase;letter-spacing:0.05em;display:block;margin-bottom:8px">Rename Episode</label>
        <div style="display:flex;gap:8px">
          <input id="epRenameInput" type="text" value="${ep.title}" style="flex:1;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.1);border-radius:10px;padding:10px 12px;color:white;font-size:14px;outline:none">
          <button onclick="saveEpisodeRename(${ep.id})" style="background:linear-gradient(135deg,#7C3AED,#4F46E5);border:none;color:white;padding:10px 16px;border-radius:10px;font-size:13px;font-weight:600;cursor:pointer">Save</button>
        </div>
      </div>
      
      <!-- Status picker -->
      <div style="margin-bottom:16px">
        <label style="font-size:11px;color:rgba(255,255,255,0.5);font-weight:600;text-transform:uppercase;letter-spacing:0.05em;display:block;margin-bottom:8px">Status</label>
        <div style="display:flex;gap:8px">
          ${['draft', 'editing', 'published'].map(s => `
            <button onclick="setEpisodeStatus(${ep.id},'${s}');document.getElementById('episodeOptionsSheet').remove()"
              style="flex:1;padding:9px 6px;border-radius:10px;font-size:12px;font-weight:600;cursor:pointer;border:1.5px solid ${
                ep.status === s ? (s === 'published' ? '#22C55E' : s === 'editing' ? '#8B5CF6' : '#6B7280') : 'rgba(255,255,255,0.1)'
              };background:${
                ep.status === s ? (s === 'published' ? 'rgba(34,197,94,0.12)' : s === 'editing' ? 'rgba(139,92,246,0.12)' : 'rgba(107,114,128,0.12)') : 'rgba(255,255,255,0.04)'
              };color:${
                ep.status === s ? (s === 'published' ? '#22C55E' : s === 'editing' ? '#8B5CF6' : '#9CA3AF') : 'rgba(255,255,255,0.5)'
              }">
              <i class="fas ${s === 'published' ? 'fa-check-circle' : s === 'editing' ? 'fa-pen' : 'fa-file'} text-[10px] mr-1"></i>${s}
            </button>
          `).join('')}
        </div>
      </div>
      
      <!-- Open in editor -->
      <button onclick="document.getElementById('episodeOptionsSheet').remove(); navigate('editor', { episode: episodeData.find(e=>e.id===${ep.id}) })"
        style="width:100%;background:rgba(139,92,246,0.12);border:1px solid rgba(139,92,246,0.25);color:#8B5CF6;padding:12px;border-radius:12px;font-size:14px;font-weight:600;cursor:pointer;margin-bottom:8px">
        <i class="fas fa-pen mr-2"></i>Open in Editor
      </button>
      
      <!-- Delete -->
      <button onclick="deleteEpisode(${ep.id})"
        style="width:100%;background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.15);color:#EF4444;padding:12px;border-radius:12px;font-size:14px;font-weight:600;cursor:pointer">
        <i class="fas fa-trash mr-2"></i>Delete Episode
      </button>
    </div>
  `;
  sheet.addEventListener('click', () => sheet.remove());
  document.body.appendChild(sheet);
  requestAnimationFrame(() => sheet.style.opacity = '1');
}

function saveEpisodeRename(epId) {
  const ep = episodeData.find(e => e.id === epId);
  if (!ep) return;
  const input = document.getElementById('epRenameInput');
  const newTitle = input?.value?.trim();
  if (!newTitle) { showToast('Title cannot be empty!', 'fa-exclamation-triangle'); return; }
  ep.title = newTitle;
  ep.lastEdited = 'Just now';
  if (typeof EpisodesAPI !== 'undefined') {
    EpisodesAPI.update(epId, { title: newTitle }).catch(() => {});
  }
  document.getElementById('episodeOptionsSheet')?.remove();
  renderApp();
  showToast(`Episode renamed to "${newTitle}"`, 'fa-check');
}

function setEpisodeStatus(epId, status) {
  const ep = episodeData.find(e => e.id === epId);
  if (!ep) return;
  ep.status = status;
  ep.lastEdited = 'Just now';
  if (typeof EpisodesAPI !== 'undefined') {
    EpisodesAPI.update(epId, { status }).catch(() => {});
  }
  renderApp();
  const icons = { draft: 'fa-file', editing: 'fa-pen', published: 'fa-check-circle' };
  showToast(`Episode ${ep.number} → ${status}`, icons[status] || 'fa-sync');
}

function deleteEpisode(epId) {
  const idx = episodeData.findIndex(e => e.id === epId);
  if (idx < 0) return;
  if (episodeData.length <= 1) { showToast('Need at least one episode!', 'fa-exclamation-triangle'); return; }
  const epNum = episodeData[idx].number;
  episodeData.splice(idx, 1);
  if (typeof EpisodesAPI !== 'undefined') {
    EpisodesAPI.delete(epId).catch(() => {});
  }
  document.getElementById('episodeOptionsSheet')?.remove();
  renderApp();
  showToast(`Episode ${epNum} deleted`, 'fa-trash');
}

// ===== SETTINGS HELPERS =====
function toggleDefaultEditorMode() {
  state.defaultEditorMode = (state.defaultEditorMode || 'Canvas') === 'Canvas' ? 'Flow' : 'Canvas';
  state.editorMode = state.defaultEditorMode.toLowerCase();
  showToast(`Default mode: ${state.defaultEditorMode}`, 'fa-columns');
  renderApp();
}

// ===== REORDER MODE (panel grid) =====
function toggleReorderMode() {
  state.reorderMode = !state.reorderMode;
  showToast(state.reorderMode ? 'Drag panels to reorder' : 'Order saved!', state.reorderMode ? 'fa-grip-vertical' : 'fa-check');
  renderApp();
}

// ===== TEMPLATES SCREEN =====
function renderTemplates() {
  const templates = [
    { id: 1, icon: '⚔️', title: 'Action Arc', genre: 'Action', desc: 'Hero discovers power, faces rival, epic confrontation', color: '#EF4444',
      synopsis: 'A young warrior with a mysterious sealed power is thrust into conflict when a rival faction attacks their village. Through training and self-discovery, they unlock their true potential and face the antagonist in a climactic battle that reshapes the world.' },
    { id: 2, icon: '💕', title: 'Romance Bloom', genre: 'Romance', desc: 'Two strangers meet, misunderstandings, confessions', color: '#EC4899',
      synopsis: 'Two people from very different worlds keep crossing paths by chance. Initial misunderstandings create distance, but shared moments reveal deeper connections. A heartfelt confession under unexpected circumstances changes everything.' },
    { id: 3, icon: '🔍', title: 'Mystery Unravels', genre: 'Mystery', desc: 'Strange event, investigation, shocking twist', color: '#8B5CF6',
      synopsis: 'A seemingly ordinary day is shattered by a mysterious event that defies explanation. Our protagonist begins investigating, uncovering layers of deception and hidden motives. Just when the truth seems clear, a shocking revelation overturns everything.' },
    { id: 4, icon: '🎭', title: 'Coming of Age', genre: 'Drama', desc: 'Growth, friendship tested, identity found', color: '#F59E0B',
      synopsis: 'A student navigating the pressures of expectations and identity forms an unlikely friendship. When loyalties are tested by betrayal and circumstance, they must decide who they truly are and what they stand for.' },
    { id: 5, icon: '🌌', title: 'Fantasy Quest', genre: 'Fantasy', desc: 'Chosen hero, ancient prophecy, world-saving journey', color: '#06B6D4',
      synopsis: 'An unremarkable person is revealed to be the subject of an ancient prophecy. Joined by unlikely companions, they journey through magical realms, face mythical creatures, and confront a darkness that threatens to consume all light in the world.' },
    { id: 6, icon: '🤖', title: 'Sci-Fi Awakening', genre: 'Sci-Fi', desc: 'Dystopian future, rebellion, human vs machine', color: '#10B981',
      synopsis: 'In a future where AI governs all aspects of life, one person starts experiencing glitches that reveal the truth behind the system. They must decide whether to conform or lead a rebellion that could either free humanity or destroy it.' },
  ];

  return `
    <div class="screen" data-screen="templates">
      <div class="page-header" style="padding-top:16px">
        <button class="header-btn" onclick="goBack()"><i class="fas fa-arrow-left"></i></button>
        <h1 class="text-lg font-bold">Story Templates</h1>
        <div style="width:40px"></div>
      </div>
      <div class="flex-1 overflow-y-auto px-5 pb-8">
        <p class="text-sm text-txt-secondary mb-5 leading-relaxed">Start from a proven narrative structure. Each template pre-fills your Story Mode synopsis — customise it to make it yours.</p>
        <div class="space-y-3">
          ${templates.map(t => `
            <div class="glass-card p-4 cursor-pointer hover:scale-[1.01] transition-transform" 
                 onclick="useTemplate(${JSON.stringify(t).replace(/"/g, '&quot;')})">
              <div class="flex items-start gap-3">
                <div class="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0" 
                     style="background:${t.color}15">${t.icon}</div>
                <div class="flex-1 min-w-0">
                  <div class="flex items-center gap-2 mb-1">
                    <h3 class="font-semibold text-[15px]">${t.title}</h3>
                    <span class="text-[10px] px-2 py-0.5 rounded-full font-medium" 
                          style="background:${t.color}20;color:${t.color}">${t.genre}</span>
                  </div>
                  <p class="text-sm text-txt-secondary leading-relaxed">${t.desc}</p>
                </div>
                <i class="fas fa-arrow-right text-txt-tertiary text-sm flex-shrink-0 mt-1"></i>
              </div>
            </div>
          `).join('')}
        </div>
        <div class="glass-card p-4 mt-4 flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-accent-purple/10 flex items-center justify-center flex-shrink-0">
            <i class="fas fa-lightbulb text-accent-purple"></i>
          </div>
          <div>
            <p class="text-sm font-medium">Blank Canvas</p>
            <p class="text-xs text-txt-tertiary">Start with a completely empty storyboard</p>
          </div>
          <button onclick="navigate('dashboard'); setTimeout(openCreateModal, 300)" 
            class="gradient-btn px-4 py-2 rounded-xl text-white text-sm font-semibold ml-auto relative z-10">
            Start
          </button>
        </div>
      </div>
      ${renderMenu()}
    </div>`;
}

function useTemplate(t) {
  // Pre-fill story mode with the template synopsis and navigate to create a new toon
  state.templateSynopsis = t.synopsis;
  state.templateGenre = t.genre;
  showToast(`"${t.title}" template loaded!`, 'fa-magic');
  // Open create modal pre-filled with genre, then open story mode
  state.newToon.genre = t.genre;
  state.createModal = true;
  state.createStep = 1;
  navigate('dashboard');
  setTimeout(() => {
    renderApp();
    requestAnimationFrame(() => {
      const modal = document.getElementById('createModal');
      if (modal) modal.classList.add('open');
    });
  }, 300);
}

// ===== SHARED LINKS SCREEN =====
function renderShared() {
  const sharedLinks = [
    { id: 1, title: 'Shadow Realm', episode: 'Episode 1: The Awakening', token: 'xK9mP2q', views: 1247, created: '2 days ago', cover: '/static/img/covers/1.jpg' },
    { id: 2, title: 'Starlight', episode: 'Episode 2: First Light', token: 'bR4nPw1', views: 583, created: '5 days ago', cover: '/static/img/covers/2.jpg' },
    { id: 3, title: 'Dark Prince', episode: 'Episode 3: The Reckoning', token: 'mT7kQz9', views: 2104, created: '1 week ago', cover: '/static/img/covers/3.jpg' },
  ];

  return `
    <div class="screen" data-screen="shared">
      <div class="page-header" style="padding-top:16px">
        <button class="header-btn" onclick="goBack()"><i class="fas fa-arrow-left"></i></button>
        <h1 class="text-lg font-bold">Shared Links</h1>
        <div style="width:40px"></div>
      </div>
      <div class="flex-1 overflow-y-auto px-5 pb-8">
        <p class="text-sm text-txt-secondary mb-5 leading-relaxed">All your publicly shared episodes. Anyone with the link can read them — no account required.</p>
        ${sharedLinks.length === 0 ? `
          <div class="flex flex-col items-center justify-center py-16 text-center">
            <div class="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-4">
              <i class="fas fa-share-alt text-2xl text-txt-tertiary"></i>
            </div>
            <p class="font-semibold mb-1">No shared episodes yet</p>
            <p class="text-sm text-txt-secondary">Open an episode and tap Share to create a public link</p>
          </div>` : `
          <div class="space-y-3">
            ${sharedLinks.map(link => `
              <div class="glass-card p-4">
                <div class="flex items-center gap-3 mb-3">
                  <img src="${link.cover}" class="w-12 h-12 rounded-xl object-cover flex-shrink-0" alt="${link.title}">
                  <div class="flex-1 min-w-0">
                    <p class="font-semibold text-[14px] truncate">${link.title}</p>
                    <p class="text-xs text-txt-tertiary truncate">${link.episode}</p>
                  </div>
                  <div class="text-right flex-shrink-0">
                    <p class="text-sm font-semibold gradient-text">${link.views.toLocaleString()}</p>
                    <p class="text-[10px] text-txt-tertiary">views</p>
                  </div>
                </div>
                <div class="flex gap-2">
                  <div class="flex-1 px-3 py-2 rounded-lg text-xs truncate" 
                       style="background:var(--bg-primary);color:var(--accent-cyan)">
                    ${window.location.origin}/share/${link.token}
                  </div>
                  <button onclick="navigator.clipboard?.writeText('${window.location.origin}/share/${link.token}'); showToast('Link copied!', 'fa-copy')"
                    class="px-3 py-2 rounded-lg text-txt-secondary hover:text-txt-primary transition"
                    style="background:var(--bg-primary)">
                    <i class="fas fa-copy text-xs"></i>
                  </button>
                  <a href="${window.location.origin}/share/${link.token}" target="_blank"
                    class="px-3 py-2 rounded-lg text-txt-secondary hover:text-txt-primary transition"
                    style="background:var(--bg-primary)">
                    <i class="fas fa-external-link-alt text-xs"></i>
                  </a>
                </div>
                <div class="flex items-center justify-between mt-2">
                  <span class="text-[10px] text-txt-tertiary">Shared ${link.created}</span>
                  <button onclick="revokeShareLink(${link.id})" class="text-[10px] text-red-400 hover:text-red-300 transition">
                    <i class="fas fa-times mr-1"></i>Revoke
                  </button>
                </div>
              </div>
            `).join('')}
          </div>`}
        
        <!-- Info card -->
        <div class="glass-card p-4 mt-4 flex items-start gap-3">
          <i class="fas fa-info-circle text-accent-cyan mt-0.5 flex-shrink-0"></i>
          <p class="text-xs text-txt-secondary leading-relaxed">Shared episodes are read-only public pages. Revoking a link makes it instantly inaccessible. Persistent sharing and view analytics require backend setup (Phase 3).</p>
        </div>
      </div>
      ${renderMenu()}
    </div>`;
}

function revokeShareLink(tokenOrId) {
  if (typeof ShareAPI !== 'undefined') {
    ShareAPI.revoke(tokenOrId)
      .then(() => showToast('Share link revoked — link is now inactive', 'fa-times-circle'))
      .catch(() => showToast('Share link revoked — link is now inactive', 'fa-times-circle'));
  } else {
    showToast('Share link revoked — link is now inactive', 'fa-times-circle');
  }
}


function renderApp() {
  const app = document.getElementById('app');
  let html = '';
  
  switch (state.currentScreen) {
    case 'login': html = renderLogin(); break;
    case 'dashboard': html = renderDashboard(); break;
    case 'series-detail': html = renderSeriesDetail(); break;
    case 'editor': html = renderEditor(); break;
    case 'characters': html = renderCharacters(); break;
    case 'settings': html = renderSettings(); break;
    case 'templates': html = renderTemplates(); break;
    case 'shared': html = renderShared(); break;
    default: html = renderLogin();
  }
  
  app.innerHTML = html;
  
  // Activate current screen
  const screen = document.querySelector(`[data-screen="${state.currentScreen}"]`);
  if (screen) screen.classList.add('active');
  
  // Post-render: init draggable bubbles in panel editor
  if (state.panelEditorOpen && state.editingPanelId) {
    const panel = panelData.find(p => p.id === state.editingPanelId);
    if (panel) {
      panel.bubbles.forEach(b => {
        const el = document.getElementById(`bubble-${b.id || 0}`);
        if (el) makeDraggable(el, b);
      });
    }
  }
}

// ===== Close prompt options when clicking outside =====
document.addEventListener('click', (e) => {
  if (state.promptExpanded && !e.target.closest('.prompt-bar') && !e.target.closest('#promptOptions')) {
    expandPromptOptions(false);
  }
});

// ===== Handle back gesture / button =====
window.addEventListener('popstate', goBack);

// ===== INITIALIZE =====
// Use bootstrapApp (api.js) if available for real auth/data loading,
// otherwise fall back to plain renderApp for offline/demo mode.
document.addEventListener('DOMContentLoaded', () => {
  if (typeof bootstrapApp === 'function') {
    bootstrapApp();
  } else {
    renderApp();
  }
});
if (document.readyState !== 'loading') {
  if (typeof bootstrapApp === 'function') {
    bootstrapApp();
  } else {
    renderApp();
  }
}
