/**
 * Manifest Squash — API Server
 * ==============================
 * Node.js + Express + PostgreSQL
 *
 * Endpoints replace localStorage when storageMode = "api"
 * Frontend service layer (cms-service.js) calls these URLs.
 *
 * Start: node api-server.js
 * Port:  3001 (configurable via PORT env var)
 */

'use strict';

const express    = require('express');
const cors       = require('cors');
const helmet     = require('helmet');
const rateLimit  = require('express-rate-limit');
const bcrypt     = require('bcrypt');
const jwt        = require('jsonwebtoken');
const { Pool }   = require('pg');
const sanitizeHtml = require('sanitize-html');

const app  = express();
const pool = new Pool({
  connectionString: process.env.DATABASE_URL ||
    'postgresql://postgres:password@localhost:5432/manifest_squash',
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
});

/* ── Security middleware ──────────────────────────────────────── */
app.use(helmet());
app.use(cors({
  origin: process.env.ALLOWED_ORIGINS
    ? process.env.ALLOWED_ORIGINS.split(',')
    : ['http://localhost:3000', 'http://127.0.0.1:5500'],
  methods: ['GET','POST','PUT','DELETE'],
  allowedHeaders: ['Content-Type','Authorization'],
}));
app.use(express.json({ limit: '10mb' }));  /* 10MB for base64 images */

/* ── Rate limiting ───────────────────────────────────────────── */
const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 200 });
const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 10,
  message: { error: 'Too many login attempts. Try again in 15 minutes.' }
});
app.use('/api', limiter);
app.use('/api/auth', authLimiter);

/* ── Input sanitization ──────────────────────────────────────── */
const sanitizeOpts = {
  allowedTags: sanitizeHtml.defaults.allowedTags.concat(['h1','h2','h3']),
  allowedAttributes: { '*': ['class','style'] },
};
function clean(val) {
  if (typeof val === 'string') return sanitizeHtml(val, sanitizeOpts);
  if (Array.isArray(val)) return val.map(v => typeof v === 'string' ? sanitizeHtml(v) : v);
  return val;
}
function cleanBody(obj) {
  const out = {};
  for (const [k, v] of Object.entries(obj)) out[k] = clean(v);
  return out;
}

/* ── JWT auth middleware ─────────────────────────────────────── */
const JWT_SECRET = process.env.JWT_SECRET || 'change-this-secret-in-production-env';

function requireAuth(req, res, next) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Authentication required' });
  }
  try {
    req.user = jwt.verify(header.split(' ')[1], JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: 'Invalid or expired token' });
  }
}

/* ── Generic CRUD factory ────────────────────────────────────── */
/* Builds all REST endpoints for a table with minimal repetition  */
function makeCrud(router, table, colMap) {
  /* colMap: { jsKey: 'sql_column' } for fields that need renaming */
  const cols = Object.values(colMap || {});

  /* GET /api/:table — all rows */
  router.get('/', async (req, res) => {
    try {
      const { rows } = await pool.query(
        `SELECT * FROM ${table} ORDER BY sort_order, created_at`
      );
      res.json(rows);
    } catch (e) {
      res.status(500).json({ error: e.message });
    }
  });

  /* GET /api/:table/:id */
  router.get('/:id', async (req, res) => {
    try {
      const { rows } = await pool.query(
        `SELECT * FROM ${table} WHERE id = $1`, [req.params.id]
      );
      if (!rows.length) return res.status(404).json({ error: 'Not found' });
      res.json(rows[0]);
    } catch (e) {
      res.status(500).json({ error: e.message });
    }
  });

  /* POST /api/:table — create */
  router.post('/', requireAuth, async (req, res) => {
    try {
      const data = cleanBody(req.body);
      const keys = Object.keys(data).filter(k => k !== 'id');
      const sqlCols = keys.map(k => colMap?.[k] || k).join(', ');
      const placeholders = keys.map((_, i) => `$${i + 1}`).join(', ');
      const values = keys.map(k => data[k]);
      const { rows } = await pool.query(
        `INSERT INTO ${table} (${sqlCols}) VALUES (${placeholders})
         RETURNING *`,
        values
      );
      res.status(201).json(rows[0]);
    } catch (e) {
      res.status(500).json({ error: e.message });
    }
  });

  /* PUT /api/:table/:id — update */
  router.put('/:id', requireAuth, async (req, res) => {
    try {
      const data = cleanBody(req.body);
      const keys = Object.keys(data).filter(k => k !== 'id');
      const sets = keys.map((k, i) => `${colMap?.[k] || k} = $${i + 1}`).join(', ');
      const values = [...keys.map(k => data[k]), req.params.id];
      const { rows } = await pool.query(
        `UPDATE ${table} SET ${sets}, updated_at = NOW()
         WHERE id = $${values.length} RETURNING *`,
        values
      );
      if (!rows.length) return res.status(404).json({ error: 'Not found' });
      res.json(rows[0]);
    } catch (e) {
      res.status(500).json({ error: e.message });
    }
  });

  /* DELETE /api/:table/:id */
  router.delete('/:id', requireAuth, async (req, res) => {
    try {
      const { rowCount } = await pool.query(
        `DELETE FROM ${table} WHERE id = $1`, [req.params.id]
      );
      if (!rowCount) return res.status(404).json({ error: 'Not found' });
      res.json({ deleted: req.params.id });
    } catch (e) {
      res.status(500).json({ error: e.message });
    }
  });
}

/* ── Mount CRUD routes ───────────────────────────────────────── */
const tables = {
  people:   { colMap: { photoSrc: 'photo_src', photoKey: 'photo_key', sortOrder: 'sort_order' } },
  clubs:    { colMap: { sortOrder: 'sort_order' } },
  events:   { colMap: { dayLabel: 'day_label', timeLabel: 'time_label', btnText: 'btn_text',
                        freqLabel: 'freq_label', locShort: 'loc_short', eventDate: 'event_date',
                        sortOrder: 'sort_order' } },
  blog:     { colMap: { headerImg: 'header_img', readMin: 'read_min', publishDate: 'publish_date',
                        sortOrder: 'sort_order' } },
  videos:   { colMap: { sortOrder: 'sort_order' } },
  gallery:  { colMap: { sortOrder: 'sort_order' } },
  programs: { colMap: { sortOrder: 'sort_order' } },
  sponsors: { colMap: { showRibbon: 'show_ribbon', sortOrder: 'sort_order' } },
};

for (const [name, opts] of Object.entries(tables)) {
  const router = express.Router();
  makeCrud(router, name, opts.colMap);

  /* PATCH /api/:table/:id/toggle-visibility */
  router.patch('/:id/toggle-visibility', requireAuth, async (req, res) => {
    try {
      const { rows } = await pool.query(
        `UPDATE ${name} SET visible = NOT visible, updated_at = NOW()
         WHERE id = $1 RETURNING *`,
        [req.params.id]
      );
      if (!rows.length) return res.status(404).json({ error: 'Not found' });
      res.json(rows[0]);
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  /* PATCH /api/:table/reorder */
  router.patch('/reorder', requireAuth, async (req, res) => {
    const { id, direction } = req.body;
    try {
      const { rows } = await pool.query(
        `SELECT id, sort_order FROM ${name} ORDER BY sort_order`
      );
      const idx = rows.findIndex(r => r.id === id);
      const newIdx = direction === 'up' ? idx - 1 : idx + 1;
      if (idx < 0 || newIdx < 0 || newIdx >= rows.length) {
        return res.status(400).json({ error: 'Cannot reorder' });
      }
      const client = await pool.connect();
      try {
        await client.query('BEGIN');
        await client.query(`UPDATE ${name} SET sort_order=$1 WHERE id=$2`, [rows[newIdx].sort_order, rows[idx].id]);
        await client.query(`UPDATE ${name} SET sort_order=$1 WHERE id=$2`, [rows[idx].sort_order,   rows[newIdx].id]);
        await client.query('COMMIT');
        res.json({ reordered: true });
      } catch (e) {
        await client.query('ROLLBACK');
        throw e;
      } finally {
        client.release();
      }
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.use(`/api/v1/${name}`, router);
}

/* ── Auth endpoints ──────────────────────────────────────────── */
app.post('/api/auth/login', async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password required' });
  }
  try {
    const { rows } = await pool.query(
      `SELECT * FROM admin_users WHERE username = $1`, [username.trim()]
    );
    if (!rows.length) return res.status(401).json({ error: 'Invalid credentials' });
    const valid = await bcrypt.compare(password, rows[0].password_hash);
    if (!valid) return res.status(401).json({ error: 'Invalid credentials' });

    await pool.query(`UPDATE admin_users SET last_login = NOW() WHERE id = $1`, [rows[0].id]);

    const token = jwt.sign(
      { id: rows[0].id, username: rows[0].username, role: rows[0].role },
      JWT_SECRET,
      { expiresIn: '8h' }
    );
    res.json({ token, role: rows[0].role, username: rows[0].username });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.post('/api/auth/change-password', requireAuth, async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  if (!newPassword || newPassword.length < 8) {
    return res.status(400).json({ error: 'New password must be at least 8 characters' });
  }
  try {
    const { rows } = await pool.query(
      `SELECT password_hash FROM admin_users WHERE id = $1`, [req.user.id]
    );
    const valid = await bcrypt.compare(currentPassword, rows[0].password_hash);
    if (!valid) return res.status(401).json({ error: 'Current password incorrect' });

    const newHash = await bcrypt.hash(newPassword, 12);
    await pool.query(
      `UPDATE admin_users SET password_hash = $1 WHERE id = $2`,
      [newHash, req.user.id]
    );
    res.json({ success: true });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

/* ── Email routing ───────────────────────────────────────────── */
app.get('/api/v1/settings/email-routes', requireAuth, async (req, res) => {
  const { rows } = await pool.query(`SELECT * FROM email_routes`);
  const out = {};
  rows.forEach(r => { out[r.form_id] = r.email; });
  res.json(out);
});

app.put('/api/v1/settings/email-routes/:formId', requireAuth, async (req, res) => {
  const { email } = req.body;
  await pool.query(
    `INSERT INTO email_routes (form_id, email) VALUES ($1, $2)
     ON CONFLICT (form_id) DO UPDATE SET email = $2, updated_at = NOW()`,
    [req.params.formId, email]
  );
  res.json({ updated: true });
});

/* ── Health check ────────────────────────────────────────────── */
app.get('/api/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ status: 'ok', db: 'connected', version: '1.0.0' });
  } catch (e) {
    res.status(503).json({ status: 'error', db: 'disconnected' });
  }
});

/* ── Start ───────────────────────────────────────────────────── */
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Manifest Squash API running on port ${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/api/health`);
});

module.exports = app;
