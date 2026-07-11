-- ═══════════════════════════════════════════════════════════════════
--  TECHNO AI GENIUS — PostgreSQL Database Schema
--  Version: 1.0  |  Compatible with: PostgreSQL 14+
--  Created for: technoaigenius.com
--
--  HOW TO USE:
--    1. Create a new PostgreSQL database: CREATE DATABASE tag_production;
--    2. Connect: psql -U youruser -d tag_production
--    3. Run this file: \i tag-database-schema.sql
--    4. Seed initial data: \i tag-seed-data.sql  (see bottom of this file)
--
--  TABLES:
--    insights      — articles, opinions, and conversations
--    videos        — YouTube video series
--    events        — upcoming events and workshops
--    podcasts      — podcast episodes
--    gallery       — media library (images)
--    community     — member signups
--    settings      — site configuration (single row)
--    admin_users   — admin accounts
--    sessions      — admin session tokens
-- ═══════════════════════════════════════════════════════════════════

-- Extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";   -- UUID generation
CREATE EXTENSION IF NOT EXISTS "pgcrypto";    -- Password hashing

-- Clean slate (useful for re-running during development)
DROP TABLE IF EXISTS sessions      CASCADE;
DROP TABLE IF EXISTS admin_users   CASCADE;
DROP TABLE IF EXISTS settings      CASCADE;
DROP TABLE IF EXISTS community     CASCADE;
DROP TABLE IF EXISTS gallery       CASCADE;
DROP TABLE IF EXISTS podcasts      CASCADE;
DROP TABLE IF EXISTS events        CASCADE;
DROP TABLE IF EXISTS videos        CASCADE;
DROP TABLE IF EXISTS insights      CASCADE;
DROP TYPE  IF EXISTS insight_type  CASCADE;
DROP TYPE  IF EXISTS insight_status CASCADE;
DROP TYPE  IF EXISTS event_status  CASCADE;
DROP TYPE  IF EXISTS podcast_status CASCADE;
DROP TYPE  IF EXISTS media_category CASCADE;

-- ─── ENUMS ──────────────────────────────────────────────────────────

CREATE TYPE insight_type    AS ENUM ('article', 'opinion', 'conversation');
CREATE TYPE insight_status  AS ENUM ('published', 'draft');
CREATE TYPE event_status    AS ENUM ('upcoming', 'past', 'cancelled');
CREATE TYPE podcast_status  AS ENUM ('published', 'upcoming', 'draft');
CREATE TYPE media_category  AS ENUM ('general', 'events', 'editorial', 'team');


-- ═══════════════════════════════════════════════════════════════════
--  TABLE: insights
--  Stores articles, opinion pieces, and conversation posts.
-- ═══════════════════════════════════════════════════════════════════
CREATE TABLE insights (
  -- Identity
  id              UUID            PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug            VARCHAR(120)    NOT NULL UNIQUE,

  -- Content type & classification
  type            insight_type    NOT NULL DEFAULT 'article',
  subcategory     VARCHAR(80),                  -- e.g. "Thought Leadership"
  category        VARCHAR(80),                  -- e.g. "Opinion"
  tags            TEXT[]          NOT NULL DEFAULT '{}',

  -- Content
  title           VARCHAR(300)    NOT NULL,
  excerpt         TEXT,
  body            TEXT,

  -- Image: store the URL (from CDN / Cloudinary / Supabase Storage)
  -- Do NOT store base64 in the database — use object storage instead
  image_url       TEXT,                         -- e.g. https://cdn.example.com/blog-1.jpg
  image_alt       TEXT,

  -- Authorship & publication
  author          VARCHAR(100)    NOT NULL DEFAULT 'Varish Gahlot',
  status          insight_status  NOT NULL DEFAULT 'published',
  visibility      BOOLEAN         NOT NULL DEFAULT TRUE,
  featured        BOOLEAN         NOT NULL DEFAULT FALSE,
  published_date  DATE,
  read_time       VARCHAR(20),                  -- e.g. "7 min"

  -- SEO
  meta_title      VARCHAR(160),
  meta_description VARCHAR(320),
  og_image        TEXT,

  -- Timestamps
  created_at      TIMESTAMPTZ     NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ     NOT NULL DEFAULT NOW()
);

-- Indexes for common queries
CREATE INDEX idx_insights_status     ON insights(status);
CREATE INDEX idx_insights_type       ON insights(type);
CREATE INDEX idx_insights_featured   ON insights(featured) WHERE featured = TRUE;
CREATE INDEX idx_insights_date       ON insights(published_date DESC);
CREATE INDEX idx_insights_visibility ON insights(visibility) WHERE visibility = TRUE;
CREATE INDEX idx_insights_slug       ON insights(slug);

-- Auto-update updated_at on every UPDATE
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER insights_updated_at
  BEFORE UPDATE ON insights
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();


-- ═══════════════════════════════════════════════════════════════════
--  TABLE: videos
--  YouTube video metadata, organised into series.
-- ═══════════════════════════════════════════════════════════════════
CREATE TABLE videos (
  id              UUID            PRIMARY KEY DEFAULT uuid_generate_v4(),

  -- YouTube
  youtube_id      VARCHAR(20)     NOT NULL UNIQUE,
  title           VARCHAR(300)    NOT NULL,
  description     TEXT,

  -- Series organisation
  series          VARCHAR(100),               -- e.g. "Abstract Thought → Virtual Reality"
  playlist        VARCHAR(100),               -- URL-friendly slug, e.g. "abstract-thought-to-vr"
  topic           VARCHAR(80),                -- e.g. "Machine Learning"
  sort_order      INTEGER         NOT NULL DEFAULT 0,

  -- Visibility
  featured        BOOLEAN         NOT NULL DEFAULT FALSE,
  visibility      BOOLEAN         NOT NULL DEFAULT TRUE,

  -- Timestamps
  created_at      TIMESTAMPTZ     NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ     NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_videos_series     ON videos(series);
CREATE INDEX idx_videos_visibility ON videos(visibility) WHERE visibility = TRUE;
CREATE INDEX idx_videos_order      ON videos(sort_order);

CREATE TRIGGER videos_updated_at
  BEFORE UPDATE ON videos
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();


-- ═══════════════════════════════════════════════════════════════════
--  TABLE: events
--  Workshops, hackathons, and live conversations.
-- ═══════════════════════════════════════════════════════════════════
CREATE TABLE events (
  id              UUID            PRIMARY KEY DEFAULT uuid_generate_v4(),

  title           VARCHAR(300)    NOT NULL,
  description     TEXT,
  event_date      DATE            NOT NULL,
  event_time      TIME,
  timezone        VARCHAR(60)     DEFAULT 'America/New_York',

  -- Type: 'online', 'workshop', 'live', 'initiative'
  event_type      VARCHAR(40)     NOT NULL DEFAULT 'online',
  location        VARCHAR(200),               -- For in-person events
  registration_url TEXT,
  capacity        INTEGER,                    -- NULL = unlimited

  status          event_status    NOT NULL DEFAULT 'upcoming',
  visibility      BOOLEAN         NOT NULL DEFAULT TRUE,

  created_at      TIMESTAMPTZ     NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ     NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_events_status ON events(status);
CREATE INDEX idx_events_date   ON events(event_date);

CREATE TRIGGER events_updated_at
  BEFORE UPDATE ON events
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();


-- ═══════════════════════════════════════════════════════════════════
--  TABLE: event_registrations
--  People who register for a specific event.
-- ═══════════════════════════════════════════════════════════════════
CREATE TABLE event_registrations (
  id              UUID            PRIMARY KEY DEFAULT uuid_generate_v4(),
  event_id        UUID            NOT NULL REFERENCES events(id) ON DELETE CASCADE,

  first_name      VARCHAR(80),
  last_name       VARCHAR(80),
  email           VARCHAR(200)    NOT NULL,
  role            VARCHAR(120),               -- e.g. "High school student"

  created_at      TIMESTAMPTZ     NOT NULL DEFAULT NOW(),

  -- Prevent duplicate registrations for the same event
  UNIQUE (event_id, email)
);

CREATE INDEX idx_reg_event ON event_registrations(event_id);
CREATE INDEX idx_reg_email ON event_registrations(email);


-- ═══════════════════════════════════════════════════════════════════
--  TABLE: podcasts
--  Podcast episodes.
-- ═══════════════════════════════════════════════════════════════════
CREATE TABLE podcasts (
  id              UUID            PRIMARY KEY DEFAULT uuid_generate_v4(),

  title           VARCHAR(300)    NOT NULL,
  episode_label   VARCHAR(60),                -- e.g. "Episode 1"
  episode_number  INTEGER,
  description     TEXT,
  duration        VARCHAR(20),               -- e.g. "34 min"
  air_date        DATE,

  -- Embed URL (Spotify, Apple Podcasts, etc.)
  embed_url       TEXT,
  external_url    TEXT,

  status          podcast_status  NOT NULL DEFAULT 'upcoming',
  visibility      BOOLEAN         NOT NULL DEFAULT TRUE,

  created_at      TIMESTAMPTZ     NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ     NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_podcasts_status ON podcasts(status);
CREATE INDEX idx_podcasts_number ON podcasts(episode_number);

CREATE TRIGGER podcasts_updated_at
  BEFORE UPDATE ON podcasts
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();


-- ═══════════════════════════════════════════════════════════════════
--  TABLE: gallery
--  Media library — images for events, editorial, etc.
--  IMPORTANT: Store image files in object storage (Cloudinary /
--  Supabase Storage / AWS S3). Only store the URL here.
-- ═══════════════════════════════════════════════════════════════════
CREATE TABLE gallery (
  id              UUID            PRIMARY KEY DEFAULT uuid_generate_v4(),

  filename        VARCHAR(200),
  url             TEXT            NOT NULL,   -- CDN / object storage URL
  thumbnail_url   TEXT,                       -- Optional smaller version
  file_size       INTEGER,                    -- Bytes
  mime_type       VARCHAR(60),               -- e.g. "image/jpeg"
  width           INTEGER,
  height          INTEGER,

  caption         TEXT,
  alt_text        TEXT,
  category        media_category  NOT NULL DEFAULT 'general',

  uploaded_at     TIMESTAMPTZ     NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_gallery_category ON gallery(category);


-- ═══════════════════════════════════════════════════════════════════
--  TABLE: community
--  Members who sign up via the Join Free form.
-- ═══════════════════════════════════════════════════════════════════
CREATE TABLE community (
  id              UUID            PRIMARY KEY DEFAULT uuid_generate_v4(),

  first_name      VARCHAR(80),
  last_name       VARCHAR(80),
  email           VARCHAR(200)    NOT NULL UNIQUE,
  role            VARCHAR(120),               -- Self-described role
  country         VARCHAR(80),
  message         TEXT,                       -- What brings them here
  newsletter      BOOLEAN         NOT NULL DEFAULT TRUE,

  -- Source tracking
  referrer        VARCHAR(200),               -- Which page they signed up from
  ip_address      INET,                       -- For de-duplication (optional)

  created_at      TIMESTAMPTZ     NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ     NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_community_email     ON community(email);
CREATE INDEX idx_community_newsletter ON community(newsletter) WHERE newsletter = TRUE;

CREATE TRIGGER community_updated_at
  BEFORE UPDATE ON community
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();


-- ═══════════════════════════════════════════════════════════════════
--  TABLE: settings
--  Single-row site configuration table.
-- ═══════════════════════════════════════════════════════════════════
CREATE TABLE settings (
  id              INTEGER         PRIMARY KEY DEFAULT 1,       -- Always row 1
  site_name       VARCHAR(120)    NOT NULL DEFAULT 'Techno AI Genius',
  tagline         TEXT,
  contact_email   VARCHAR(200),
  youtube_channel VARCHAR(200),
  formspree_id    VARCHAR(80),
  show_podcast    BOOLEAN         NOT NULL DEFAULT TRUE,
  show_media      BOOLEAN         NOT NULL DEFAULT TRUE,
  maintenance_mode BOOLEAN        NOT NULL DEFAULT FALSE,
  updated_at      TIMESTAMPTZ     NOT NULL DEFAULT NOW(),

  -- Enforce single row
  CONSTRAINT settings_single_row CHECK (id = 1)
);

-- Insert the default settings row
INSERT INTO settings (
  site_name,
  tagline,
  contact_email,
  youtube_channel
) VALUES (
  'Techno AI Genius',
  'Open AI Education for the Next Generation',
  'info@technoaigenius.com',
  'https://www.youtube.com/@MindwareToMetaverse'
) ON CONFLICT (id) DO NOTHING;


-- ═══════════════════════════════════════════════════════════════════
--  TABLE: admin_users
--  Admin panel accounts. One row for Varish to start.
-- ═══════════════════════════════════════════════════════════════════
CREATE TABLE admin_users (
  id              UUID            PRIMARY KEY DEFAULT uuid_generate_v4(),

  username        VARCHAR(60)     NOT NULL UNIQUE,
  email           VARCHAR(200)    NOT NULL UNIQUE,

  -- Use crypt() from pgcrypto: crypt('plaintext', gen_salt('bf', 10))
  -- NEVER store plain passwords
  password_hash   TEXT            NOT NULL,

  full_name       VARCHAR(120),
  is_active       BOOLEAN         NOT NULL DEFAULT TRUE,
  last_login_at   TIMESTAMPTZ,

  created_at      TIMESTAMPTZ     NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ     NOT NULL DEFAULT NOW()
);

CREATE TRIGGER admin_users_updated_at
  BEFORE UPDATE ON admin_users
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ─── CREATE THE INITIAL ADMIN USER ──────────────────────────────────
-- Password: TAGAdmin2024  (CHANGE THIS IMMEDIATELY IN PRODUCTION)
-- The hash below was generated with bcrypt (work factor 10).
-- To generate a new hash in psql: SELECT crypt('yourpassword', gen_salt('bf', 10));
INSERT INTO admin_users (username, email, password_hash, full_name)
VALUES (
  'varish',
  'info@technoaigenius.com',
  crypt('TAGAdmin2024', gen_salt('bf', 10)),
  'Varish Gahlot'
) ON CONFLICT (username) DO NOTHING;


-- ═══════════════════════════════════════════════════════════════════
--  TABLE: sessions
--  Admin login sessions (token-based, stateless alternative: JWT).
--  If you use JWT on the backend you don't need this table.
-- ═══════════════════════════════════════════════════════════════════
CREATE TABLE sessions (
  id              UUID            PRIMARY KEY DEFAULT uuid_generate_v4(),
  admin_user_id   UUID            NOT NULL REFERENCES admin_users(id) ON DELETE CASCADE,

  token           TEXT            NOT NULL UNIQUE,  -- Random secure token
  expires_at      TIMESTAMPTZ     NOT NULL,
  created_at      TIMESTAMPTZ     NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_sessions_token      ON sessions(token);
CREATE INDEX idx_sessions_expires_at ON sessions(expires_at);

-- Cleanup helper: call this periodically to remove expired sessions
CREATE OR REPLACE FUNCTION cleanup_expired_sessions()
RETURNS INTEGER AS $$
DECLARE deleted_count INTEGER;
BEGIN
  DELETE FROM sessions WHERE expires_at < NOW();
  GET DIAGNOSTICS deleted_count = ROW_COUNT;
  RETURN deleted_count;
END;
$$ LANGUAGE plpgsql;


-- ═══════════════════════════════════════════════════════════════════
--  SEED DATA — Initial 19 insights and 17 videos
--  Run after the schema is created.
-- ═══════════════════════════════════════════════════════════════════

-- ─── INSIGHTS ───────────────────────────────────────────────────────
INSERT INTO insights (type, title, slug, subcategory, category, tags, excerpt, body, author, status, visibility, featured, published_date, read_time, meta_title, meta_description)
VALUES
  ('article','Why AI Matters More Than Any Single Subject You''re Studying','why-ai-matters-more-than-any-single-subject','Thought Leadership','Opinion',ARRAY['AI','Education'],'The most important skill of our era isn''t on any transcript — and students who figure this out early will have a lasting advantage.','<p>Let me be honest about something it took me a while to articulate: AI isn''t just for people heading into tech. It''s becoming one of the foundational literacies of our time.</p>','Varish Gahlot','published',TRUE,TRUE,'2024-01-15','7 min','Why AI Matters More Than Any Single Subject — Techno AI Genius','The most important skill of our era isn''t on any transcript.'),
  ('article','Machine Learning, Explained Like You''re Actually in High School','machine-learning-explained-high-school','AI & Technology','Explainer',ARRAY['Machine Learning','Basics'],'Forget the textbook definitions. Here''s how machine learning actually works.','<p>Machine learning is when we teach computers to learn from examples, instead of writing out every rule for them to follow.</p>','Varish Gahlot','published',TRUE,FALSE,'2024-02-12','8 min','Machine Learning Explained — Techno AI Genius','How machine learning actually works, in plain English.'),
  ('article','The Morning I Realized AI Had Been Running My Life for Years','morning-ai-running-my-life','Future of Humanity','Personal',ARRAY['Personal','AI Awareness'],'I thought AI was something coming in the future. Then I looked at my morning routine.','<p>It was a Tuesday morning when it hit me. How many things I''m looking at right now exist because an algorithm decided they should?</p>','Varish Gahlot','published',TRUE,FALSE,'2024-03-11','5 min','The Morning I Realized AI Was Running My Life — Techno AI Genius','AI was already everywhere. I just hadn''t noticed.'),
  ('article','AI in Medicine: The Quiet Revolution in Hospitals Right Now','ai-in-medicine-quiet-revolution','Industry Analysis','Healthcare',ARRAY['Healthcare','Applications'],'AI is detecting cancers earlier, accelerating drug discovery, and changing how doctors make decisions.','<p>One of the things I find most compelling about AI isn''t the chatbots — it''s what''s happening quietly in hospitals and research labs.</p>','Varish Gahlot','published',TRUE,FALSE,'2024-04-09','8 min','AI in Medicine — Techno AI Genius','The quiet revolution happening in hospitals right now.'),
  ('article','Generative AI and Creativity: My Honest Take','generative-ai-creativity-honest-take','AI & Technology','Generative AI',ARRAY['Gen AI','Creativity'],'I''ve spent months experimenting with AI tools. Here''s what I actually think.','<p>I asked DALL-E to paint my bedroom in the style of Van Gogh. It produced something genuinely beautiful. Did I make this?</p>','Varish Gahlot','published',TRUE,FALSE,'2024-05-14','6 min','Generative AI and Creativity — Techno AI Genius','My honest take after months of experimenting.'),
  ('article','The Bias Problem in AI That Nobody Talks About Enough','bias-problem-in-ai','Research & Vision','Ethics',ARRAY['Ethics','Bias'],'AI systems can inherit and amplify human biases. Here''s what that actually looks like.','<p>In 2018, a commercial facial recognition system correctly identified light-skinned males 99.7% of the time. For dark-skinned women: 65.3%.</p>','Varish Gahlot','published',TRUE,FALSE,'2024-06-11','7 min','The Bias Problem in AI — Techno AI Genius','AI bias is real, measurable, and everyone''s problem.'),
  ('article','What Is a Neural Network? The Explanation That Finally Made It Click','what-is-a-neural-network','AI & Technology','Explainer',ARRAY['Neural Networks','Deep Learning'],'I read five explanations before one finally landed. Here''s the mental model that worked.','<p>Imagine the network as lasagna. Input layer on top, hidden layers in the middle, output layer at the bottom.</p>','Varish Gahlot','published',TRUE,FALSE,'2024-07-09','7 min','What Is a Neural Network? — Techno AI Genius','The mental model that actually makes neural networks click.'),
  ('article','The Jobs That AI Will Change — and the Ones It Won''t','jobs-ai-will-change','Future of Humanity','Future of Work',ARRAY['Careers','Future'],'The honest answer is more nuanced than either side is letting on.','<p>AI will automate specific tasks within jobs — changing what those jobs look like — rather than eliminating entire professions wholesale.</p>','Varish Gahlot','published',TRUE,FALSE,'2024-08-13','8 min','Jobs AI Will Change — Techno AI Genius','The nuanced answer on AI and the future of work.'),
  ('article','ChatGPT vs. Claude vs. Gemini: An Honest Comparison','chatgpt-claude-gemini-comparison','Industry Analysis','AI Tools',ARRAY['Tools','LLMs'],'No brand loyalty. A practical comparison based on months of daily use.','<p>ChatGPT has the largest user base. Claude is my go-to for writing. Gemini wins on Google integration.</p>','Varish Gahlot','published',TRUE,FALSE,'2024-09-10','6 min','ChatGPT vs Claude vs Gemini — Techno AI Genius','An honest comparison with no brand loyalty.'),
  ('article','AI Ethics: The Conversation We Should Have Had Earlier','ai-ethics-conversation','Research & Vision','Ethics',ARRAY['Ethics','Policy'],'AI ethics isn''t a philosophy problem. It''s a right-now, affecting-real-people problem.','<p>AI ethics is not a philosophical luxury. It''s the set of questions that should have been asked before these systems were deployed.</p>','Varish Gahlot','published',TRUE,FALSE,'2024-10-08','8 min','AI Ethics — Techno AI Genius','The conversation we should have had earlier.'),
  ('article','How Machines Learned to See: Computer Vision Explained','how-machines-learned-to-see','AI & Technology','Explainer',ARRAY['Computer Vision','Deep Learning'],'Your phone unlocks with your face in under a second. Here''s the story of how that works.','<p>CNNs changed computer vision by learning features automatically — edges, then shapes, then objects.</p>','Varish Gahlot','published',TRUE,FALSE,'2024-11-12','7 min','How Machines Learned to See — Techno AI Genius','The remarkable story of computer vision.'),
  ('article','What Happens to School When Every Student Has an AI Tutor?','school-ai-tutor','Future of Humanity','Education',ARRAY['Education','AI Tutors'],'As someone currently in school, I have opinions about what AI tutors could mean.','<p>AI tutors offer personalization at scale — the same quality of support wealthy students buy with private tutors, for everyone.</p>','Varish Gahlot','published',TRUE,FALSE,'2024-12-10','7 min','AI Tutors and School — Techno AI Genius','What happens to education when every student has an AI tutor?'),
  ('article','The First Time I Built Something with AI','first-time-built-with-ai','Innovation','Personal',ARRAY['Personal','Building'],'You don''t have to be a developer to build with AI. Here''s what happened the first time I made something.','<p>A tool that took a blog draft and returned suggested section headers. Three days. Simple. But it changed how I understood the technology.</p>','Varish Gahlot','published',TRUE,FALSE,'2025-01-14','6 min','The First Time I Built Something with AI — Techno AI Genius','What building with AI actually taught me.'),
  ('article','From ELIZA to GPT-4: How Machines Learned to Read and Write','eliza-to-gpt4','Research & Vision','History',ARRAY['History','LLMs'],'The story of how machines went from pattern-matching chatbots to systems that pass professional exams.','<p>In 1966, ELIZA. In 2017, the transformer. In between: decades of work that fundamentally changed what computers can do.</p>','Varish Gahlot','published',TRUE,FALSE,'2025-02-11','8 min','From ELIZA to GPT-4 — Techno AI Genius','How machines learned to read and write.'),
  ('article','Five AI Trends That Will Define the World You Graduate Into','five-ai-trends','Future of Humanity','Future Trends',ARRAY['Future','Trends'],'Not hype, not doom — a clear-eyed look at the AI trends with real momentum.','<p>Multimodal AI. AI agents. Scientific discovery. Personalized medicine. AI governance. Five trends with real research momentum.</p>','Varish Gahlot','published',TRUE,FALSE,'2025-03-11','9 min','Five AI Trends — Techno AI Genius','The trends that will define the next five years.'),
  ('opinion','AI Doesn''t Replace Thinking — It Reveals Whether You Can','ai-doesnt-replace-thinking','Thought Leadership','Opinion',ARRAY['Opinion','Thinking'],'Every time someone says AI makes them smarter, I want to ask: or does it just hide how little thinking you were doing?','<p>Used well, AI is a thinking partner. Used badly, it''s a machine for producing the appearance of thought without the substance.</p>','Varish Gahlot','published',TRUE,FALSE,'2025-04-08','5 min','AI Doesn''t Replace Thinking — Techno AI Genius','What AI really reveals about how we think.'),
  ('opinion','The Real Problem With How Schools Teach AI','real-problem-schools-teach-ai','Thought Leadership','Opinion',ARRAY['Opinion','Education'],'It''s not that schools don''t teach AI. It''s that they teach the wrong version of it.','<p>The result: students who can run a Jupyter notebook but can''t explain why their model is wrong when it is.</p>','Varish Gahlot','published',TRUE,FALSE,'2025-05-13','4 min','The Problem With How Schools Teach AI — Techno AI Genius','Why AI education in schools is missing the point.'),
  ('conversation','What High Schoolers Actually Need to Know About LLMs','what-high-schoolers-need-to-know-llms','Deep Conversations','Interview',ARRAY['LLMs','Education'],'A conversation about what large language models can and can''t do.','<p>We''re planning a deep discussion with an AI research scientist about what every student engaging with LLMs should understand.</p>','Varish Gahlot','published',TRUE,FALSE,'2025-06-10','35 min','What High Schoolers Need to Know About LLMs — Techno AI Genius','LLMs: capabilities, limitations, and what students need to know.'),
  ('conversation','Building AI That Works for Everyone','building-ai-that-works-for-everyone','Deep Conversations','Interview',ARRAY['Ethics','Fairness'],'What algorithmic fairness actually means in practice.','<p>Fairness in AI: not an abstract concept, but a practical engineering and policy challenge. What does meaningful accountability look like at scale?</p>','Varish Gahlot','published',TRUE,FALSE,'2025-07-08','40 min','Building AI That Works for Everyone — Techno AI Genius','What algorithmic fairness means in practice.');


-- ─── VIDEOS ─────────────────────────────────────────────────────────
INSERT INTO videos (youtube_id, title, description, series, playlist, topic, featured, sort_order)
VALUES
  -- Abstract Thought → Virtual Reality (Series 1)
  ('Swq4YLvd-eU','How AI Turns Abstract Ideas Into Structured Content','From a raw idea to structured content — tracing how AI transforms unstructured thought into organized output.','Abstract Thought → Virtual Reality','abstract-thought-to-vr','NLP + ML',TRUE,1),
  ('vbDNkMQP1MM','How AI Converts Text Prompts Into Images','How diffusion models transform written descriptions into visual images.','Abstract Thought → Virtual Reality','abstract-thought-to-vr','Computer Vision',FALSE,2),
  ('UTixpZlezA4','How AI Brings Images to Life as Full Video','How AI models generate coherent video from still images and text descriptions.','Abstract Thought → Virtual Reality','abstract-thought-to-vr','Generative AI',FALSE,3),
  ('os10mbgyRGw','How AI Translates Video Into 3D Space','How neural radiance fields create spatial environments from 2D AI output.','Abstract Thought → Virtual Reality','abstract-thought-to-vr','3D AI',FALSE,4),
  ('dwjMCqacLcY','How AI Builds Interactive Virtual Worlds','Combining language models and spatial AI to build interactive virtual environments.','Abstract Thought → Virtual Reality','abstract-thought-to-vr','World Building',FALSE,5),
  ('4r4d5ojDLjQ','AI-Powered Virtual Reality: The Pipeline Complete','The complete end-to-end pipeline: from natural language to fully immersive VR.','Abstract Thought → Virtual Reality','abstract-thought-to-vr','VR + AI',FALSE,6),
  ('z5senS3pKFc','From Thought to Reality: The Full AI Journey','A capstone overview of the entire series — key lessons and what comes next.','Abstract Thought → Virtual Reality','abstract-thought-to-vr','Full Pipeline',FALSE,7),

  -- The AI Age (Series 2)
  ('N5wGAWOz0t8','What Is Machine Learning? A Real Explanation','Breaking down machine learning from first principles — no jargon, no assumed background.','The AI Age','the-ai-age','Machine Learning',TRUE,1),
  ('GkKsYsN6Ztk','Neural Networks Explained Without the Math','What neural networks are, how they learn, and why they''re so powerful.','The AI Age','the-ai-age','Deep Learning',FALSE,2),
  ('nTv18t1Jwo8','How Machines Learned to Read: NLP Explained','From ELIZA to transformers — the story of how AI learned to process human language.','The AI Age','the-ai-age','NLP',FALSE,3),
  ('v0B_llIqtJE','How Machines Learned to See: Computer Vision','From barely distinguishing shapes to detecting cancer in medical scans.','The AI Age','the-ai-age','Computer Vision',FALSE,4),
  ('Mi_R73s-VA4','AI Ethics 101 — The Questions That Actually Matter','Accountability, bias, consent — the ethical questions every person should understand.','The AI Age','the-ai-age','Ethics',FALSE,5),
  ('pgv7vYugRx0','Bias in AI: Real Examples and What They Mean','Facial recognition failures, hiring algorithms — concrete examples of bias.','The AI Age','the-ai-age','Fairness',FALSE,6),
  ('jEIVRTUIP_k','How ChatGPT Actually Works','Transformers, attention, training at scale — what''s inside large language models.','The AI Age','the-ai-age','LLMs',FALSE,7),
  ('4Cv5hz3zo5A','Prompt Engineering: The Skill Everyone Needs','What prompt engineering is and practical techniques that work.','The AI Age','the-ai-age','Prompting',FALSE,8),
  ('HIYe-i162jc','AI in Healthcare: Diagnosis to Drug Discovery','How AI is detecting diseases and changing how doctors make decisions.','The AI Age','the-ai-age','Healthcare',FALSE,9),
  ('fYFfAme0NaE','The Next Five Years in AI','Multimodal AI, agents, scientific discovery — the trends defining the next five years.','The AI Age','the-ai-age','Future Trends',FALSE,10);


-- ─── EVENTS ─────────────────────────────────────────────────────────
INSERT INTO events (title, description, event_date, event_type, capacity, status)
VALUES
  ('TAG AI Hackathon: Build for Impact','48 hours to prototype an AI solution to a real-world problem. Solo or team, any skill level.','2025-08-20','online',150,'upcoming'),
  ('Prompt Engineering Workshop: Getting Real Results','A hands-on session teaching the craft of prompt design — practical techniques for any AI tool.','2025-09-15','workshop',60,'upcoming'),
  ('AI in Everyday Life — A Live Conversation','Exploring how AI is already embedded in the apps and systems you use daily.','2025-10-05','online',NULL,'upcoming');


-- ─── PODCASTS ────────────────────────────────────────────────────────
INSERT INTO podcasts (title, episode_label, episode_number, description, duration, air_date, status)
VALUES
  ('Why AI Literacy Is the Most Important Skill of Our Generation','Episode 1',1,'The case for why understanding AI — not just using it — is the defining skill of the next decade.','28 min','2025-08-01','upcoming'),
  ('The Bias Problem Nobody Talks About','Episode 2',2,'A deep dive into algorithmic bias — what it is, where it comes from, and why students will be the ones to fix it.','34 min','2025-09-01','upcoming'),
  ('Building Something Real: Student Entrepreneurship in AI','Episode 3',3,'What it actually looks like to build a project using AI tools as a high school student.','41 min','2025-10-01','upcoming'),
  ('The Future of School in an AI World','Episode 4',4,'When every student has access to an AI tutor, what happens to traditional education?','37 min','2025-11-01','upcoming');


-- ═══════════════════════════════════════════════════════════════════
--  USEFUL QUERIES
--  Copy-paste these when you need them during development.
-- ═══════════════════════════════════════════════════════════════════

-- Get all published, visible insights ordered by date:
-- SELECT id, type, title, slug, published_date, read_time
-- FROM insights
-- WHERE status = 'published' AND visibility = TRUE
-- ORDER BY published_date DESC;

-- Get all videos by series:
-- SELECT youtube_id, title, topic, sort_order
-- FROM videos
-- WHERE series = 'The AI Age' AND visibility = TRUE
-- ORDER BY sort_order;

-- Get upcoming events:
-- SELECT title, event_date, event_type, capacity
-- FROM events
-- WHERE status = 'upcoming' AND visibility = TRUE
-- ORDER BY event_date;

-- Get all community members who subscribed to newsletter:
-- SELECT first_name, last_name, email, country, created_at
-- FROM community
-- WHERE newsletter = TRUE
-- ORDER BY created_at DESC;

-- Count registrations per event:
-- SELECT e.title, COUNT(r.id) AS registrations
-- FROM events e
-- LEFT JOIN event_registrations r ON r.event_id = e.id
-- GROUP BY e.id, e.title
-- ORDER BY registrations DESC;

-- Verify admin user was created:
-- SELECT id, username, email, full_name, is_active FROM admin_users;

-- ═══════════════════════════════════════════════════════════════════
--  SCHEMA COMPLETE
--  Next step: connect your Node.js / Express backend to this DB.
--  See services/apiService.js in your frontend — set USE_API=true
--  and point API_BASE to your server URL.
-- ═══════════════════════════════════════════════════════════════════
