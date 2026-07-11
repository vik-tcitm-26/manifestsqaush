# Manifest Squash — Backend & Database Setup

## Short answer first

**You do NOT need a database to host the website right now.**

The website currently runs entirely in the browser using `localStorage`. You can deploy it to Netlify, GitHub Pages, or any static host and it works immediately — no server, no database, no backend required.

**You DO need a database when:**
- You want admin changes to be visible to all visitors (not just your browser)
- You want multiple admins to log in from different devices
- You want content to survive clearing your browser cache
- You are ready to go fully live with persistent shared data

---

## What is in this folder

| File | Purpose |
|------|---------|
| `schema.sql` | Creates all database tables |
| `seed-data.sql` | Populates default data (9 people, 7 clubs, 5 events, 15 articles, etc.) |
| `api-server.js` | Node.js REST API server |
| `package.json` | Node.js dependencies |
| `.env.example` | Environment variable template |
| `README.md` | This file |

---

## Option A — Deploy as static site (no database needed)

### Steps
1. Unzip `ManifestSquash_v7_STABLE.zip`
2. Upload the `site/` folder to any of:
   - **Netlify**: drag-and-drop the folder at netlify.com/drop
   - **GitHub Pages**: push to a repo and enable Pages
   - **Vercel**: `vercel deploy`
   - **Any web host**: upload via FTP/cPanel
3. Done. The site works immediately.

**Admin panel**: Open `site/admin-panel.html`, log in with `manifest2026`, make changes. Changes are saved to your browser and visible on your device.

**Limitation**: Admin changes only appear on the device where you made them.

---

## Option B — Full backend with database (production CMS)

### Prerequisites

| Tool | Version | Install |
|------|---------|---------|
| Node.js | 18 or higher | nodejs.org |
| PostgreSQL | 14 or higher | postgresql.org |
| npm | comes with Node | — |

---

### Step 1 — Install PostgreSQL

**macOS:**
```bash
brew install postgresql@16
brew services start postgresql@16
```

**Ubuntu/Debian:**
```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
sudo systemctl start postgresql
```

**Windows:**
Download installer from postgresql.org/download/windows

---

### Step 2 — Create the database

```bash
# Open PostgreSQL prompt
psql -U postgres

# Inside psql, run:
CREATE DATABASE manifest_squash;
\q
```

---

### Step 3 — Run the schema

```bash
psql -U postgres -d manifest_squash < schema.sql
```

You should see output ending with:
```
CREATE INDEX
CREATE FUNCTION
DO
INSERT 0 8
INSERT 0 1
```

---

### Step 4 — Seed the default data

```bash
psql -U postgres -d manifest_squash < seed-data.sql
```

This inserts all 9 people, 7 clubs, 5 events, 15 blog articles, 8 programs, 4 videos, and 8 gallery placeholders.

---

### Step 5 — Install Node.js dependencies

```bash
npm install
```

---

### Step 6 — Configure environment variables

```bash
cp .env.example .env
```

Open `.env` and fill in:

```env
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/manifest_squash
JWT_SECRET=paste-a-long-random-string-here
PORT=3001
ALLOWED_ORIGINS=https://manifestsquash.org
NODE_ENV=production
```

**Generate a secure JWT secret:**
```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

---

### Step 7 — Start the API server

```bash
# Production
node api-server.js

# Development (auto-restarts on changes)
npm run dev
```

You should see:
```
Manifest Squash API running on port 3001
Health check: http://localhost:3001/api/health
```

Test it:
```bash
curl http://localhost:3001/api/health
# {"status":"ok","db":"connected","version":"1.0.0"}
```

---

### Step 8 — Switch the website to API mode

Open `site/cms-service.js` (or `site/js/services/manifest-cms.js`) and change **two lines**:

```js
// Before (localStorage mode):
storageMode:  'local',
apiBase:      'https://api.manifestsquash.org/v1',

// After (API mode):
storageMode:  'api',
apiBase:      'https://YOUR-DOMAIN.com/api/v1',   // ← your server URL
```

That is the only frontend change needed. All pages, all admin actions, all CRUD operations automatically route through the API.

---

### Step 9 — Change the admin password

Log in to the admin panel and change the password, OR run this directly:

```bash
node -e "
const bcrypt = require('bcrypt');
bcrypt.hash('your-new-password', 12).then(hash => {
  console.log('Run this SQL:');
  console.log('UPDATE admin_users SET password_hash = \'' + hash + '\' WHERE username = \'admin\';');
});
"
```

Then run the output SQL against your database.

---

## API Endpoints Reference

All write endpoints require a Bearer token from `/api/auth/login`.

### Authentication
```
POST /api/auth/login                    Log in, receive JWT token
POST /api/auth/change-password          Change password (requires token)
```

### Data endpoints (all support GET, POST, PUT, DELETE)
```
GET/POST        /api/v1/people
GET/PUT/DELETE  /api/v1/people/:id
PATCH           /api/v1/people/:id/toggle-visibility
PATCH           /api/v1/people/reorder

GET/POST        /api/v1/clubs
GET/POST        /api/v1/events
GET/POST        /api/v1/blog
GET/POST        /api/v1/videos
GET/POST        /api/v1/gallery
GET/POST        /api/v1/programs
GET/POST        /api/v1/sponsors
```

### Settings
```
GET             /api/v1/settings/email-routes
PUT             /api/v1/settings/email-routes/:formId

GET             /api/health
```

---

## Hosting the API server

### Recommended platforms

| Platform | Free tier | Notes |
|----------|-----------|-------|
| **Railway** | Yes | Best for Node.js + Postgres together |
| **Render** | Yes | Add a Postgres database service |
| **Fly.io** | Yes | Good for small apps |
| **DigitalOcean App Platform** | $5/month | Most straightforward |
| **Heroku** | $7/month | Established option |

### With Railway (recommended)

1. Push this backend folder to a GitHub repo
2. Go to railway.app → New Project → Deploy from GitHub
3. Add a PostgreSQL database service
4. Set environment variables in the Railway dashboard
5. Railway gives you a URL like `https://manifest-api.railway.app`
6. Use that URL as your `apiBase` in `cms-service.js`

---

## Database tables summary

| Table | Records | Purpose |
|-------|---------|---------|
| `people` | 9 default | Coaches, volunteers, co-founders |
| `clubs` | 7 default | Partner squash clubs |
| `events` | 5 default | Upcoming sessions and tournaments |
| `blog` | 15 default | Articles and content |
| `videos` | 4 default | YouTube video links |
| `gallery` | 8 default | Photo gallery (placeholders) |
| `programs` | 8 default | Training programmes |
| `sponsors` | 0 default | Sponsors (add via admin panel) |
| `admin_users` | 1 default | Admin login |
| `email_routes` | 8 default | Form submission routing |
| `settings` | 0 | General settings |

---

## Security checklist before go-live

- [ ] Change admin password from `manifest2026`
- [ ] Set a strong `JWT_SECRET` in `.env` (64+ random characters)
- [ ] Set `NODE_ENV=production`
- [ ] Set `ALLOWED_ORIGINS` to your actual domain only
- [ ] Enable HTTPS on your hosting platform
- [ ] Set a strong PostgreSQL password
- [ ] Do not commit `.env` to version control

---

## Quick reference

```bash
# Create database
createdb manifest_squash

# Run schema
psql manifest_squash < schema.sql

# Seed data
psql manifest_squash < seed-data.sql

# Install deps
npm install

# Start server
node api-server.js

# Test
curl http://localhost:3001/api/health
```

---

*Manifest Squash — Building Access. Creating Opportunity. Transforming Lives.*
