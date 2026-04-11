-- T-Toons Designer — Initial Schema
-- Migration 0001

-- ─────────────────────────────────────────────
-- USERS
-- ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS users (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  name        TEXT    NOT NULL,
  email       TEXT    NOT NULL UNIQUE,
  password_hash TEXT  NOT NULL,
  credits_used INTEGER NOT NULL DEFAULT 0,
  credits_total INTEGER NOT NULL DEFAULT 100,
  created_at  TEXT    NOT NULL DEFAULT (datetime('now')),
  updated_at  TEXT    NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);

-- ─────────────────────────────────────────────
-- SERIES
-- ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS series (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id     INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title       TEXT    NOT NULL,
  genre       TEXT    NOT NULL DEFAULT 'Fantasy',
  cover_url   TEXT    NOT NULL DEFAULT '/static/img/covers/1.jpg',
  description TEXT,
  created_at  TEXT    NOT NULL DEFAULT (datetime('now')),
  updated_at  TEXT    NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_series_user_id ON series(user_id);

-- ─────────────────────────────────────────────
-- EPISODES
-- ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS episodes (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  series_id   INTEGER NOT NULL REFERENCES series(id) ON DELETE CASCADE,
  user_id     INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  number      INTEGER NOT NULL DEFAULT 1,
  title       TEXT    NOT NULL DEFAULT 'New Episode',
  status      TEXT    NOT NULL DEFAULT 'draft' CHECK(status IN ('draft','editing','published')),
  synopsis    TEXT,
  created_at  TEXT    NOT NULL DEFAULT (datetime('now')),
  updated_at  TEXT    NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_episodes_series_id ON episodes(series_id);
CREATE INDEX IF NOT EXISTS idx_episodes_user_id   ON episodes(user_id);

-- ─────────────────────────────────────────────
-- PANELS
-- ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS panels (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  episode_id  INTEGER NOT NULL REFERENCES episodes(id) ON DELETE CASCADE,
  user_id     INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  position    INTEGER NOT NULL DEFAULT 1,
  image_url   TEXT    NOT NULL DEFAULT '/static/img/panels/1.jpg',
  prompt      TEXT,
  enhanced_prompt TEXT,
  model       TEXT,
  style       TEXT,
  aspect_ratio TEXT   NOT NULL DEFAULT '9:16',
  created_at  TEXT    NOT NULL DEFAULT (datetime('now')),
  updated_at  TEXT    NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_panels_episode_id ON panels(episode_id);
CREATE INDEX IF NOT EXISTS idx_panels_user_id    ON panels(user_id);

-- ─────────────────────────────────────────────
-- SPEECH BUBBLES
-- ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS bubbles (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  panel_id    INTEGER NOT NULL REFERENCES panels(id) ON DELETE CASCADE,
  text        TEXT    NOT NULL,
  type        TEXT    NOT NULL DEFAULT 'speech' CHECK(type IN ('speech','thought','shout')),
  x           REAL    NOT NULL DEFAULT 10,
  y           REAL    NOT NULL DEFAULT 10,
  created_at  TEXT    NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_bubbles_panel_id ON bubbles(panel_id);

-- ─────────────────────────────────────────────
-- CHARACTERS
-- ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS characters (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id     INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name        TEXT    NOT NULL,
  description TEXT    NOT NULL,
  color       TEXT    NOT NULL DEFAULT '#8B5CF6',
  refs_count  INTEGER NOT NULL DEFAULT 1,
  used_in     INTEGER NOT NULL DEFAULT 0,
  created_at  TEXT    NOT NULL DEFAULT (datetime('now')),
  updated_at  TEXT    NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_characters_user_id ON characters(user_id);

-- ─────────────────────────────────────────────
-- SHARE LINKS
-- ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS share_links (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id     INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  episode_id  INTEGER NOT NULL REFERENCES episodes(id) ON DELETE CASCADE,
  token       TEXT    NOT NULL UNIQUE,
  view_count  INTEGER NOT NULL DEFAULT 0,
  is_active   INTEGER NOT NULL DEFAULT 1,
  created_at  TEXT    NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_share_links_token      ON share_links(token);
CREATE INDEX IF NOT EXISTS idx_share_links_episode_id ON share_links(episode_id);
CREATE INDEX IF NOT EXISTS idx_share_links_user_id    ON share_links(user_id);
