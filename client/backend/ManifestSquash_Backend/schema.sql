-- ============================================================
--  Manifest Squash — PostgreSQL Database Schema
--  Version: 1.0.0
--  Compatible with: Node.js API server (api-server.js)
-- ============================================================
--  Run this ONCE before first deployment:
--    psql -U postgres -d manifest_squash < schema.sql
-- ============================================================

-- Create database (run as superuser, skip if already exists)
-- CREATE DATABASE manifest_squash;
-- \c manifest_squash

-- ── Extensions ──────────────────────────────────────────────
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";  -- full-text search

-- ── People (coaches, volunteers, co-founders) ───────────────
CREATE TABLE IF NOT EXISTS people (
    id            VARCHAR(64)  PRIMARY KEY DEFAULT 'p_' || replace(gen_random_uuid()::text, '-', ''),
    section       VARCHAR(32)  NOT NULL CHECK (section IN ('founding','coaches','volunteers')),
    name          VARCHAR(128) NOT NULL,
    role          VARCHAR(128),
    loc           VARCHAR(128),
    bio           TEXT,
    photo_src     TEXT,          -- base64 data URI or future URL
    photo_key     VARCHAR(256),  -- original photo filename key
    rating        VARCHAR(16),
    achievement   VARCHAR(256),
    tags          TEXT[],        -- array of tag strings
    visible       BOOLEAN      NOT NULL DEFAULT TRUE,
    sort_order    INTEGER      NOT NULL DEFAULT 0,
    created_at    TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
    updated_at    TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

-- ── Partner Clubs ────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS clubs (
    id            VARCHAR(64)  PRIMARY KEY DEFAULT 'club_' || replace(gen_random_uuid()::text, '-', ''),
    name          VARCHAR(128) NOT NULL,
    abbr          VARCHAR(16)  NOT NULL,
    addr          VARCHAR(256),
    phone         VARCHAR(32),
    courts        VARCHAR(64),
    desc          TEXT,
    badge         VARCHAR(64),
    website       VARCHAR(256),
    visible       BOOLEAN      NOT NULL DEFAULT TRUE,
    sort_order    INTEGER      NOT NULL DEFAULT 0,
    created_at    TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
    updated_at    TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

-- ── Events ───────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS events (
    id            VARCHAR(64)  PRIMARY KEY DEFAULT 'ev_' || replace(gen_random_uuid()::text, '-', ''),
    title         VARCHAR(256) NOT NULL,
    venue         VARCHAR(256),
    day_label     VARCHAR(128),
    time_label    VARCHAR(128),
    status        VARCHAR(32)  NOT NULL DEFAULT 'register'
                               CHECK (status IN ('register','notify','closed','past')),
    btn_text      VARCHAR(64)  DEFAULT 'Register',
    meta          TEXT,
    freq_label    VARCHAR(64),
    loc_short     VARCHAR(64),
    visible       BOOLEAN      NOT NULL DEFAULT TRUE,
    sort_order    INTEGER      NOT NULL DEFAULT 0,
    event_date    TIMESTAMPTZ,
    created_at    TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
    updated_at    TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

-- ── Blog Articles ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS blog (
    id            VARCHAR(64)  PRIMARY KEY DEFAULT 'blog_' || replace(gen_random_uuid()::text, '-', ''),
    cat           VARCHAR(64)  NOT NULL DEFAULT 'technique',
    icon          VARCHAR(8),
    title         VARCHAR(512) NOT NULL,
    teaser        TEXT,
    body          TEXT,
    header_img    TEXT,         -- base64 data URI or future URL
    read_min      INTEGER      NOT NULL DEFAULT 5,
    visible       BOOLEAN      NOT NULL DEFAULT TRUE,
    featured      BOOLEAN      NOT NULL DEFAULT FALSE,
    publish_date  VARCHAR(16)  DEFAULT '2026',
    sort_order    INTEGER      NOT NULL DEFAULT 0,
    created_at    TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
    updated_at    TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

-- ── Videos ───────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS videos (
    id            VARCHAR(64)  PRIMARY KEY DEFAULT 'vid_' || replace(gen_random_uuid()::text, '-', ''),
    ytid          VARCHAR(32)  NOT NULL,
    title         VARCHAR(512) NOT NULL,
    description   TEXT,
    cat           VARCHAR(64)  DEFAULT 'Training',
    credits       VARCHAR(128),
    visible       BOOLEAN      NOT NULL DEFAULT TRUE,
    sort_order    INTEGER      NOT NULL DEFAULT 0,
    created_at    TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
    updated_at    TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

-- ── Gallery ───────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS gallery (
    id            VARCHAR(64)  PRIMARY KEY DEFAULT 'ph_' || replace(gen_random_uuid()::text, '-', ''),
    title         VARCHAR(256) NOT NULL DEFAULT 'Photo',
    caption       TEXT,
    cat           VARCHAR(64)  DEFAULT 'Sessions',
    src           TEXT,         -- base64 data URI or future cloud URL
    visible       BOOLEAN      NOT NULL DEFAULT TRUE,
    sort_order    INTEGER      NOT NULL DEFAULT 0,
    created_at    TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
    updated_at    TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

-- ── Programs ─────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS programs (
    id            VARCHAR(64)  PRIMARY KEY DEFAULT 'prog_' || replace(gen_random_uuid()::text, '-', ''),
    num           VARCHAR(8)   NOT NULL,
    title         VARCHAR(256) NOT NULL,
    eyebrow       VARCHAR(256),
    description   TEXT,
    pills         TEXT[],
    visible       BOOLEAN      NOT NULL DEFAULT TRUE,
    sort_order    INTEGER      NOT NULL DEFAULT 0,
    created_at    TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
    updated_at    TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

-- ── Sponsors ─────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS sponsors (
    id            VARCHAR(64)  PRIMARY KEY DEFAULT 'sp_' || replace(gen_random_uuid()::text, '-', ''),
    name          VARCHAR(256) NOT NULL,
    tier          VARCHAR(128) DEFAULT 'General Sponsor',
    url           VARCHAR(512),
    logo          TEXT,         -- base64 data URI or future URL
    visible       BOOLEAN      NOT NULL DEFAULT TRUE,
    show_ribbon   BOOLEAN      NOT NULL DEFAULT TRUE,
    sort_order    INTEGER      NOT NULL DEFAULT 0,
    created_at    TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
    updated_at    TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

-- ── Admin Users ───────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS admin_users (
    id            SERIAL       PRIMARY KEY,
    username      VARCHAR(64)  NOT NULL UNIQUE,
    password_hash VARCHAR(256) NOT NULL,   -- bcrypt hash, never plain text
    email         VARCHAR(256),
    role          VARCHAR(32)  NOT NULL DEFAULT 'admin'
                               CHECK (role IN ('admin','editor','viewer')),
    last_login    TIMESTAMPTZ,
    created_at    TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

-- ── Email Routes ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS email_routes (
    form_id       VARCHAR(64)  PRIMARY KEY,
    email         VARCHAR(256) NOT NULL,
    updated_at    TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

-- ── Settings ─────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS settings (
    key           VARCHAR(128) PRIMARY KEY,
    value         TEXT,
    updated_at    TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

-- ── Indexes ───────────────────────────────────────────────────
CREATE INDEX IF NOT EXISTS idx_people_section    ON people (section);
CREATE INDEX IF NOT EXISTS idx_people_visible    ON people (visible);
CREATE INDEX IF NOT EXISTS idx_blog_cat          ON blog (cat);
CREATE INDEX IF NOT EXISTS idx_blog_visible      ON blog (visible);
CREATE INDEX IF NOT EXISTS idx_blog_featured     ON blog (featured);
CREATE INDEX IF NOT EXISTS idx_events_visible    ON events (visible);
CREATE INDEX IF NOT EXISTS idx_events_status     ON events (status);
CREATE INDEX IF NOT EXISTS idx_gallery_cat       ON gallery (cat);
CREATE INDEX IF NOT EXISTS idx_videos_cat        ON videos (cat);

-- ── Auto-update updated_at trigger ────────────────────────────
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DO $$ DECLARE
  tbl TEXT;
BEGIN
  FOREACH tbl IN ARRAY ARRAY['people','clubs','events','blog','videos','gallery','programs','sponsors']
  LOOP
    EXECUTE format('
      DROP TRIGGER IF EXISTS trg_%1$s_updated ON %1$s;
      CREATE TRIGGER trg_%1$s_updated
        BEFORE UPDATE ON %1$s
        FOR EACH ROW EXECUTE FUNCTION update_updated_at();
    ', tbl);
  END LOOP;
END $$;

-- ── Seed default email routes ─────────────────────────────────
INSERT INTO email_routes (form_id, email) VALUES
    ('events',      'contact@manifestsquash.org'),
    ('player',      'contact@manifestsquash.org'),
    ('coach',       'contact@manifestsquash.org'),
    ('club',        'contact@manifestsquash.org'),
    ('volunteer',   'contact@manifestsquash.org'),
    ('equipment',   'contact@manifestsquash.org'),
    ('sponsorship', 'contact@manifestsquash.org'),
    ('general',     'contact@manifestsquash.org')
ON CONFLICT (form_id) DO NOTHING;

-- ── Done ──────────────────────────────────────────────────────
-- Tables created: people, clubs, events, blog, videos, gallery,
--                 programs, sponsors, admin_users, email_routes, settings
