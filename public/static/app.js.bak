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
  newToon: { title: '', genre: null, coverPrompt: '', coverGenerating: false, coverReady: false },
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
        
        <!-- Login Form -->
        <div class="w-full mt-10 space-y-4">
          <div>
            <label class="text-xs text-txt-secondary mb-1.5 block font-medium">Email</label>
            <input type="email" class="input-field" placeholder="your@email.com" value="adam@ttoons.io">
          </div>
          <div>
            <label class="text-xs text-txt-secondary mb-1.5 block font-medium">Password</label>
            <input type="password" class="input-field" placeholder="Enter password" value="••••••••">
          </div>
          <button onclick="navigate('dashboard')" class="gradient-btn w-full py-3.5 rounded-xl text-white font-semibold text-[15px] mt-2 relative z-10">
            Sign In
          </button>
          <div class="text-center pt-2">
            <span class="text-txt-tertiary text-sm">Don't have an account? </span>
            <button onclick="showToast('Registration coming soon!', 'fa-info-circle')" class="text-accent-purple text-sm font-medium hover:underline">Sign Up</button>
          </div>
        </div>
        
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
  const seriesGrid = seriesData.map(s => `
    <div class="series-card" onclick="navigate('series-detail', { series: ${JSON.stringify(s).replace(/'/g, "\\'")} })">
      <div class="series-card-img">
        <img src="${s.cover}" alt="${s.title}" loading="lazy">
      </div>
      <p class="text-[15px] font-medium mt-2.5 truncate">${s.subtitle}</p>
      <p class="text-xs text-txt-secondary mt-0.5">Last Edited</p>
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
        <button class="header-btn" onclick="showToast('Search coming soon!')">
          <i class="fas fa-search"></i>
        </button>
      </div>
      
      <!-- Content -->
      <div class="flex-1 overflow-y-auto px-5 pb-48">
        <h2 class="text-[26px] font-bold mt-3 mb-5">My Series</h2>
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
            New Toon
          </button>
          <button onclick="showToast('Import feature coming soon!', 'fa-info-circle')" 
            class="gradient-btn-alt w-full py-4 rounded-2xl font-semibold text-[15px]" style="color: var(--accent-purple)">
            Import Toon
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
        <div class="menu-item" onclick="toggleMenu(); showToast('Templates coming soon!')">
          <i class="fas fa-file-alt"></i> Templates
        </div>
        <div class="menu-item" onclick="toggleMenu(); showToast('Shared links view coming soon!')">
          <i class="fas fa-share-alt"></i> Shared
        </div>
        <div class="menu-item" onclick="toggleMenu(); navigate('settings')">
          <i class="fas fa-cog"></i> Settings
        </div>
        
        <div class="mt-auto pt-8" style="border-top: 1px solid var(--glass-border); margin-top: auto; position: absolute; bottom: 32px; left: 24px; right: 24px;">
          <div class="menu-item" onclick="toggleMenu(); navigate('login')">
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
          <span class="text-[10px] px-2 py-0.5 rounded-full font-medium ${
            ep.status === 'published' ? 'bg-green-500/20 text-green-400' :
            ep.status === 'editing' ? 'bg-purple-500/20 text-purple-400' :
            'bg-gray-500/20 text-gray-400'
          }">${ep.status}</span>
        </div>
      </div>
      <i class="fas fa-chevron-right text-txt-tertiary text-sm"></i>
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
        <button class="header-btn" onclick="showToast('Series settings coming soon!')">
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
              <button onclick="showToast('Export coming soon!')" class="text-xs px-3 py-1.5 rounded-lg bg-white/5 text-txt-secondary font-medium hover:bg-white/10 transition">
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
      
      <!-- FAB -->
      <div class="absolute bottom-8 right-5 z-20">
        <button class="fab" onclick="showToast('New episode created!'); navigate('editor', { episode: episodeData[0] })">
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
              <button onclick="openQuickShare()" class="text-txt-tertiary hover:text-txt-primary transition" style="font-size:14px" title="Quick Share"><i class="fas fa-bolt"></i></button>
              <button onclick="showShareModal()" class="text-txt-tertiary hover:text-txt-primary transition" style="font-size:14px"><i class="fas fa-share-square"></i></button>
              <button onclick="showToast('Episode settings')" class="text-txt-tertiary hover:text-txt-primary transition" style="font-size:14px"><i class="fas fa-cog"></i></button>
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
                <div class="chip" onclick="showToast('Character manager coming from menu')">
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

// ===== RENDER: FLOW MODE =====
function renderFlowMode() {
  return `
    <div class="pr-12">
      <div class="rounded-xl overflow-hidden border border-white/5">
        ${panelData.map((panel, i) => `
          <div class="relative cursor-pointer" onclick="selectPanel(${i + 1})" ondblclick="openPanelEditor(${panel.id})" 
               style="${state.selectedPanel === i + 1 ? 'outline:2px solid var(--accent-purple);outline-offset:-2px;z-index:1' : ''}">
            <img src="${panel.image}" alt="Panel ${i + 1}" class="w-full block" loading="lazy">
            ${panel.bubbles.map(b => `
              <div class="speech-bubble ${b.type}" style="left:${b.x}%;top:${b.y}%">${b.text}</div>
            `).join('')}
            ${state.selectedPanel === i + 1 ? `
              <div class="absolute bottom-2 right-14 bg-cyan-500/90 text-white text-[9px] px-2 py-0.5 rounded-md font-medium cursor-pointer" onclick="event.stopPropagation(); openRemixPanel(${panel.id})">
                <i class="fas fa-shuffle text-[8px] mr-1"></i>Remix
              </div>
              <div class="absolute bottom-2 right-2 bg-accent-purple/90 text-white text-[9px] px-2 py-0.5 rounded-md font-medium cursor-pointer" onclick="event.stopPropagation(); openPanelEditor(${panel.id})">
                <i class="fas fa-pen text-[8px] mr-1"></i>Edit
              </div>
            ` : ''}
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

// ===== RENDER: TOOLBAR =====
function renderToolbar() {
  const tools = [
    { id: 'select', icon: 'fa-mouse-pointer', label: 'Select' },
    { id: 'undo', icon: 'fa-undo', label: 'Undo' },
    { id: 'redo', icon: 'fa-redo', label: 'Redo' },
    { id: 'bubble', icon: 'fa-comment', label: 'Bubble' },
    { id: 'text', icon: 'fa-font', label: 'Text' },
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
        <button class="header-btn" onclick="showToast('New character added!')">
          <i class="fas fa-plus"></i>
        </button>
      </div>
      
      <div class="flex-1 overflow-y-auto px-5 pb-8">
        <p class="text-sm text-txt-secondary mb-5">Save character profiles for consistent AI generation across all your panels.</p>
        
        <div class="space-y-3">
          ${characters.map(ch => `
            <div class="glass-card p-4">
              <div class="flex items-start gap-3">
                <div class="w-14 h-14 rounded-xl flex items-center justify-center text-xl font-bold flex-shrink-0" 
                  style="background:${ch.color}20;color:${ch.color}">
                  ${ch.name[0]}
                </div>
                <div class="flex-1">
                  <div class="flex items-center justify-between">
                    <h3 class="font-semibold text-[15px]">${ch.name}</h3>
                    <button class="text-txt-tertiary hover:text-txt-primary text-sm"><i class="fas fa-pen"></i></button>
                  </div>
                  <p class="text-sm text-txt-secondary mt-1 leading-relaxed">${ch.desc}</p>
                  <div class="flex gap-1.5 mt-2">
                    <span class="text-[10px] px-2 py-0.5 rounded-full bg-white/5 text-txt-tertiary">Used in 12 panels</span>
                  </div>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
        
        <!-- Add Character Card -->
        <div class="glass-card p-8 mt-4 flex flex-col items-center justify-center cursor-pointer" style="border-style:dashed" 
          onclick="showToast('Character creation modal coming soon!')">
          <div class="w-12 h-12 rounded-full bg-accent-purple/10 flex items-center justify-center mb-3">
            <i class="fas fa-plus text-accent-purple"></i>
          </div>
          <p class="text-sm font-medium text-txt-secondary">Add New Character</p>
          <p class="text-xs text-txt-tertiary mt-1">Define appearance & traits</p>
        </div>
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
            <button class="text-xs text-accent-purple font-medium hover:underline">Edit Profile</button>
          </div>
        </div>
        
        <!-- API Configuration -->
        <div class="mb-8">
          <h3 class="text-xs text-txt-tertiary font-semibold uppercase tracking-wider mb-3">AI Configuration</h3>
          <div class="glass-card p-4 space-y-4">
            <div>
              <label class="text-xs text-txt-secondary mb-1.5 block font-medium">OpenRouter API Key</label>
              <input type="password" class="input-field text-sm" placeholder="sk-or-..." value="sk-or-••••••••••••">
            </div>
            <div>
              <label class="text-xs text-txt-secondary mb-1.5 block font-medium">Preferred Model</label>
              <div class="input-field text-sm flex items-center justify-between cursor-pointer">
                <span>Flux Pro 1.1</span>
                <i class="fas fa-chevron-down text-txt-tertiary text-xs"></i>
              </div>
            </div>
            <button onclick="showToast('API key saved!')" class="gradient-btn w-full py-2.5 rounded-xl text-white font-medium text-sm relative z-10">
              Save Configuration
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
              <span class="text-xs text-accent-purple font-medium">Canvas</span>
            </div>
            <div class="p-4 flex items-center justify-between">
              <div>
                <p class="text-sm font-medium">Auto-enhance Prompts</p>
                <p class="text-xs text-txt-tertiary mt-0.5">AI improves your prompts automatically</p>
              </div>
              <div class="w-11 h-6 rounded-full bg-accent-purple/30 relative cursor-pointer">
                <div class="w-5 h-5 rounded-full bg-accent-purple absolute top-0.5 right-0.5 transition-all"></div>
              </div>
            </div>
            <div class="p-4 flex items-center justify-between">
              <div>
                <p class="text-sm font-medium">Export Quality</p>
                <p class="text-xs text-txt-tertiary mt-0.5">Resolution for exported images</p>
              </div>
              <span class="text-xs text-accent-purple font-medium">2K</span>
            </div>
          </div>
        </div>
        
        <!-- Danger Zone -->
        <div>
          <h3 class="text-xs text-red-400/80 font-semibold uppercase tracking-wider mb-3">Danger Zone</h3>
          <div class="glass-card p-4" style="border-color: rgba(239,68,68,0.15)">
            <button class="text-sm text-red-400 font-medium hover:underline" onclick="showToast('This would delete your account', 'fa-exclamation-triangle')">
              Delete Account
            </button>
            <p class="text-xs text-txt-tertiary mt-1">Permanently delete your account and all data</p>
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
  showToast('New panel added!');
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
  if (tool === 'more') { showToast('More options coming soon!'); return; }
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

function simulateGenerate() {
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
  
  // Always: Negative prompt
  steps.push({ icon: 'fa-ban', label: 'Negative prompt (always active)', text: 'large anime eyes, chibi, manga style, cartoon, 3D render, photorealistic, blurry, deformed, watermark', color: '#EF4444' });
  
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
  
  // Show final combined prompt
  setTimeout(() => {
    const finalArea = document.getElementById('finalPromptArea');
    const finalText = document.getElementById('finalPromptText');
    if (finalArea && finalText) {
      const combined = steps.map(s => s.text).join('. ');
      finalText.textContent = combined;
      finalArea.classList.remove('hidden');
      finalArea.style.cssText = 'opacity:0;transform:translateY(10px);transition:all 0.4s ease;margin-top:16px';
      requestAnimationFrame(() => { finalArea.style.opacity = '1'; finalArea.style.transform = 'translateY(0)'; });
    }
  }, delay);
  
  // Show generating state
  setTimeout(() => {
    const finalArea = document.getElementById('finalPromptArea');
    if (finalArea) {
      const genStatus = document.createElement('div');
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
  }, delay + 800);
  
  // Complete - show result and close
  setTimeout(() => {
    // Swap panel image with a different one to simulate new generation
    const currentIdx = state.selectedPanel - 1;
    const newPanelIdx = (currentIdx + 3) % 6; // Rotate to a different panel image
    if (panelData[currentIdx]) {
      panelData[currentIdx].image = `/static/img/panels/${newPanelIdx + 1}.jpg`;
      panelData[currentIdx].prompt = userPrompt;
    }
    
    // Fade out overlay
    overlay.style.opacity = '0';
    setTimeout(() => {
      overlay.remove();
      state.generating = false;
      showToast('Panel generated successfully! \u2728', 'fa-sparkles');
      renderApp();
    }, 400);
  }, delay + 2800);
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
  state.newToon = { title: '', genre: null, coverPrompt: '', coverGenerating: false, coverReady: false };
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
    <div class="flex flex-col items-center justify-center gap-3 py-8">
      <div class="w-16 h-16 rounded-2xl generating flex items-center justify-center" style="background:rgba(139,92,246,0.15)">
        <i class="fas fa-wand-magic-sparkles text-accent-purple text-2xl fa-spin"></i>
      </div>
      <p class="text-sm font-medium gradient-text">Generating cover art...</p>
      <p class="text-xs text-txt-tertiary">Applying Korean manhwa style</p>
    </div>`;
  if (genBtn) { genBtn.disabled = true; genBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Generating...'; }
  
  // Simulate generation with a random cover
  const randomCover = Math.floor(Math.random() * 9) + 1;
  setTimeout(() => {
    state.newToon.coverGenerating = false;
    state.newToon.coverReady = true;
    if (previewArea) previewArea.innerHTML = `
      <div class="relative rounded-xl overflow-hidden" style="border:2px solid var(--accent-purple);box-shadow:0 0 20px rgba(139,92,246,0.3)">
        <img src="/static/img/covers/${randomCover}.jpg" class="w-full aspect-square object-cover" alt="Generated Cover">
        <div class="absolute bottom-0 inset-x-0 p-3 bg-gradient-to-t from-black/80 to-transparent">
          <p class="text-xs text-green-400 font-medium"><i class="fas fa-check-circle mr-1"></i>Cover generated!</p>
        </div>
      </div>`;
    if (genBtn) { genBtn.disabled = false; genBtn.innerHTML = '<i class="fas fa-refresh mr-2"></i>Regenerate'; }
    showToast('Cover art generated! \u2728', 'fa-sparkles');
  }, 3000);
}

function finishCreateToon() {
  closeCreateModal();
  const newSeries = {
    id: seriesData.length + 1,
    title: state.newToon.title,
    subtitle: 'Ep (01)',
    lastEdited: 'Just now',
    cover: `/static/img/covers/${Math.floor(Math.random() * 9) + 1}.jpg`,
    genre: state.newToon.genre,
    episodes: 1
  };
  showToast(`"${state.newToon.title}" created! Let\'s build your first episode.`, 'fa-sparkles');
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
      <div class="text-center mb-4">
        <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent-purple/10 text-accent-purple text-xs font-medium">
          <i class="fas fa-palette"></i> ${state.newToon.title} &bull; ${state.newToon.genre}
        </div>
      </div>
      <div>
        <label class="text-xs text-txt-secondary mb-2 block font-medium">Describe your cover scene</label>
        <textarea id="coverPromptInput" class="input-field resize-none" rows="3" 
          placeholder="e.g. A lone warrior standing on a cliff edge, overlooking a vast dark kingdom below, wind blowing their cape...">${state.newToon.coverPrompt}</textarea>
        <p class="text-[10px] text-txt-tertiary mt-1.5"><i class="fas fa-magic mr-1"></i>Korean manhwa style will be automatically applied</p>
      </div>
      <div id="coverPreview" class="mt-4">
        <div class="aspect-square rounded-xl border-2 border-dashed flex flex-col items-center justify-center gap-2" style="border-color:var(--border-subtle);background:var(--bg-primary)">
          <i class="fas fa-image text-2xl text-txt-tertiary"></i>
          <p class="text-xs text-txt-tertiary">Cover preview will appear here</p>
        </div>
      </div>
      <button id="coverGenBtn" onclick="generateCover()" 
        class="gradient-btn w-full py-3 rounded-xl text-white font-semibold text-sm mt-4 relative z-10">
        <i class="fas fa-wand-magic-sparkles mr-2"></i>Generate Cover
      </button>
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
      <div class="modal-content" onclick="event.stopPropagation()" style="max-width:400px;max-height:85vh;overflow-y:auto">
        <!-- Header -->
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-lg font-bold">New Toon</h3>
          <button onclick="closeCreateModal()" class="text-txt-tertiary hover:text-txt-primary"><i class="fas fa-times"></i></button>
        </div>
        
        <!-- Step Indicator -->
        <div class="flex items-center gap-2 mb-6">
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
        <div class="flex gap-3 mt-6">
          ${state.createStep > 1 ? `
            <button onclick="goCreateStep(${state.createStep - 1})" class="flex-1 py-3 rounded-xl bg-bg-primary border border-white/5 text-txt-secondary font-medium text-sm hover:bg-white/5 transition">
              <i class="fas fa-arrow-left mr-2"></i>Back
            </button>` : ''}
          ${state.createStep < 3 ? `
            <button onclick="goCreateStep(${state.createStep + 1})" class="flex-1 gradient-btn py-3 rounded-xl text-white font-semibold text-sm relative z-10">
              ${state.createStep === 1 ? 'Next: Cover Art' : 'Next: Finish'}<i class="fas fa-arrow-right ml-2"></i>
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
  
  // Simulate generating each panel sequentially
  function genNext(idx) {
    if (idx >= state.storyPanels.length) {
      // All done
      setTimeout(() => {
        state.storyModeStep = 'results';
        state.storyGeneratingIdx = -1;
        closeStoryMode();
        showToast(`Storyboard complete! ${state.storyPanels.length} panels generated \u2728`, 'fa-sparkles');
      }, 500);
      return;
    }
    state.storyGeneratingIdx = idx;
    // Update the UI
    const indicator = document.getElementById(`storyGenIndicator-${idx}`);
    if (indicator) {
      indicator.innerHTML = `<i class="fas fa-spinner fa-spin text-accent-purple text-xs"></i>`;
    }
    
    setTimeout(() => {
      // Mark as done
      if (indicator) {
        indicator.innerHTML = `<i class="fas fa-check-circle text-green-400 text-xs"></i>`;
      }
      // Update progress bar
      const bar = document.getElementById('storyGenProgress');
      if (bar) bar.style.width = `${((idx + 1) / state.storyPanels.length * 100)}%`;
      const label = document.getElementById('storyGenLabel');
      if (label) label.textContent = `Generating panel ${idx + 1} of ${state.storyPanels.length}...`;
      
      genNext(idx + 1);
    }, 1200 + Math.random() * 800);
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
              <button onclick="showToast('Image saved to device!'); closeQuickShare()" class="w-full p-3 rounded-xl bg-bg-secondary border border-white/5 flex items-center gap-3 hover:bg-white/5 transition text-left">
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
              <button onclick="showToast('Opening share sheet...'); closeQuickShare()" class="w-full p-3 rounded-xl bg-bg-secondary border border-white/5 flex items-center gap-3 hover:bg-white/5 transition text-left">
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


// ===== MAIN RENDER =====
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
document.addEventListener('DOMContentLoaded', renderApp);
renderApp();
