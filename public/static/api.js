/* ===================================================
   T-Toons API Client
   Handles all communication with the Hono backend.
   Falls back gracefully to in-memory data when offline.
   =================================================== */

const API_BASE = '';  // same origin

// ─────────────────────────────────────────────
// Auth token storage
// ─────────────────────────────────────────────
const Auth = {
  getToken: () => localStorage.getItem('ttoons_token'),
  setToken: (t) => localStorage.setItem('ttoons_token', t),
  clearToken: () => localStorage.removeItem('ttoons_token'),
  getUser: () => { try { return JSON.parse(localStorage.getItem('ttoons_user') || 'null') } catch { return null } },
  setUser: (u) => localStorage.setItem('ttoons_user', JSON.stringify(u)),
  clearUser: () => localStorage.removeItem('ttoons_user'),
  isLoggedIn: () => !!localStorage.getItem('ttoons_token'),
};

// ─────────────────────────────────────────────
// Core fetch wrapper
// ─────────────────────────────────────────────
async function apiFetch(path, options = {}) {
  const token = Auth.getToken();
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
  if (token) headers['Authorization'] = `Bearer ${token}`;

  try {
    const res = await fetch(`${API_BASE}${path}`, { ...options, headers });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      // 401 — session expired, kick to login
      if (res.status === 401) {
        Auth.clearToken();
        Auth.clearUser();
        state.currentScreen = 'login';
        renderApp();
        showToast('Session expired — please sign in again', 'fa-lock');
      }
      throw Object.assign(new Error(data.error || `HTTP ${res.status}`), { status: res.status, data });
    }
    return data;
  } catch (err) {
    if (err.status) throw err; // already processed
    console.warn('API fetch failed (offline?):', path, err.message);
    throw err;
  }
}

// ─────────────────────────────────────────────
// Auth API
// ─────────────────────────────────────────────
const AuthAPI = {
  async register(name, email, password) {
    const data = await apiFetch('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password }),
    });
    Auth.setToken(data.token);
    Auth.setUser(data.user);
    return data;
  },

  async login(email, password) {
    const data = await apiFetch('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    Auth.setToken(data.token);
    Auth.setUser(data.user);
    return data;
  },

  async logout() {
    try {
      await apiFetch('/api/auth/logout', { method: 'POST' });
    } catch { /* ignore */ }
    Auth.clearToken();
    Auth.clearUser();
  },

  async me() {
    return await apiFetch('/api/auth/me');
  },

  async updateProfile(name, email) {
    return await apiFetch('/api/auth/profile', {
      method: 'PUT',
      body: JSON.stringify({ name, email }),
    });
  },
};

// ─────────────────────────────────────────────
// Series API
// ─────────────────────────────────────────────
const SeriesAPI = {
  async list() {
    const data = await apiFetch('/api/series');
    return data.series || [];
  },

  async create(title, genre, coverUrl, description) {
    const data = await apiFetch('/api/series', {
      method: 'POST',
      body: JSON.stringify({ title, genre, coverUrl, description }),
    });
    return data.series;
  },

  async update(id, updates) {
    const data = await apiFetch(`/api/series/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
    return data.series;
  },

  async delete(id) {
    return await apiFetch(`/api/series/${id}`, { method: 'DELETE' });
  },
};

// ─────────────────────────────────────────────
// Episodes API
// ─────────────────────────────────────────────
const EpisodesAPI = {
  async list(seriesId) {
    const data = await apiFetch(`/api/series/${seriesId}/episodes`);
    return data.episodes || [];
  },

  async create(seriesId, title, synopsis) {
    const data = await apiFetch(`/api/series/${seriesId}/episodes`, {
      method: 'POST',
      body: JSON.stringify({ title, synopsis }),
    });
    return data.episode;
  },

  async update(id, updates) {
    const data = await apiFetch(`/api/episodes/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
    return data.episode;
  },

  async delete(id) {
    return await apiFetch(`/api/episodes/${id}`, { method: 'DELETE' });
  },
};

// ─────────────────────────────────────────────
// Panels API
// ─────────────────────────────────────────────
const PanelsAPI = {
  async list(episodeId) {
    const data = await apiFetch(`/api/episodes/${episodeId}/panels`);
    return data.panels || [];
  },

  async create(episodeId, panelData) {
    const data = await apiFetch(`/api/episodes/${episodeId}/panels`, {
      method: 'POST',
      body: JSON.stringify(panelData),
    });
    return data.panel;
  },

  async update(id, updates) {
    const data = await apiFetch(`/api/panels/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
    return data.panel;
  },

  async delete(id) {
    return await apiFetch(`/api/panels/${id}`, { method: 'DELETE' });
  },

  async addBubble(panelId, text, type, x, y) {
    const data = await apiFetch(`/api/panels/${panelId}/bubbles`, {
      method: 'POST',
      body: JSON.stringify({ text, type, x, y }),
    });
    return data.bubble;
  },

  async updateBubble(bubbleId, updates) {
    const data = await apiFetch(`/api/bubbles/${bubbleId}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
    return data.bubble;
  },

  async deleteBubble(bubbleId) {
    return await apiFetch(`/api/bubbles/${bubbleId}`, { method: 'DELETE' });
  },
};

// ─────────────────────────────────────────────
// Characters API
// ─────────────────────────────────────────────
const CharactersAPI = {
  async list() {
    const data = await apiFetch('/api/characters');
    return data.characters || [];
  },

  async create(name, description, color) {
    const data = await apiFetch('/api/characters', {
      method: 'POST',
      body: JSON.stringify({ name, description, color }),
    });
    return data.character;
  },

  async update(id, updates) {
    const data = await apiFetch(`/api/characters/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
    return data.character;
  },

  async delete(id) {
    return await apiFetch(`/api/characters/${id}`, { method: 'DELETE' });
  },
};

// ─────────────────────────────────────────────
// Share Links API
// ─────────────────────────────────────────────
const ShareAPI = {
  async createOrGet(episodeId) {
    const data = await apiFetch(`/api/episodes/${episodeId}/share`, { method: 'POST' });
    return data;
  },

  async list() {
    const data = await apiFetch('/api/share-links');
    return data.shareLinks || [];
  },

  async revoke(token) {
    return await apiFetch(`/api/share-links/${token}`, { method: 'DELETE' });
  },
};

// ─────────────────────────────────────────────
// Bootstrap — called on app load
// Restores session and loads user data from API
// ─────────────────────────────────────────────
async function bootstrapApp() {
  if (!Auth.isLoggedIn()) {
    state.currentScreen = 'login';
    renderApp();
    return;
  }

  try {
    // Restore user from localStorage first for instant UI
    const cachedUser = Auth.getUser();
    if (cachedUser) {
      state.creditsUsed  = cachedUser.creditsUsed  || 0;
      state.creditsTotal = cachedUser.creditsTotal || 100;
    }

    // Load series
    const series = await SeriesAPI.list();
    if (series.length > 0) {
      // Map API format → frontend format
      seriesData.length = 0;
      series.forEach(s => seriesData.push({
        id: s.id,
        title: s.title,
        genre: s.genre,
        cover: s.cover_url,
        episodes: s.episode_count || 0,
        lastEdited: s.updated_at ? new Date(s.updated_at).toLocaleDateString() : 'Recently',
      }));
    }

    // Load characters
    const chars = await CharactersAPI.list();
    if (chars.length > 0) {
      characters.length = 0;
      chars.forEach(ch => characters.push({
        id: ch.id,
        name: ch.name,
        desc: ch.description,
        color: ch.color,
        refs: ch.refs_count || 1,
        usedIn: ch.used_in || 0,
      }));
    }

    state.currentScreen = 'dashboard';
    renderApp();
  } catch (err) {
    console.warn('Bootstrap failed, using local data:', err.message);
    // Stay on dashboard with in-memory data — graceful degradation
    state.currentScreen = 'dashboard';
    renderApp();
  }
}
