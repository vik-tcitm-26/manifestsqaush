-- ============================================================
--  Manifest Squash — Seed Data
--  Populates the database with the platform's default content.
--  Run AFTER schema.sql:
--    psql -U postgres -d manifest_squash < seed-data.sql
-- ============================================================

-- ── People ───────────────────────────────────────────────────
INSERT INTO people (id, section, name, role, loc, bio, rating, achievement, tags, visible, sort_order) VALUES
('varish',   'founding',   'Varish Gahlot',       'Co-Founder & Initiator',    'New Jersey & Pennsylvania', 'Varish Gahlot is a nationally-ranked squash player and co-founder of Manifest Squash. A lifelong athlete and community builder, Varish brings a deep commitment to youth development and access to sport.', '4.7',  NULL,            ARRAY['Co-Founder','Initiator','Rating 4.7'], true, 1),
('darshika', 'founding',   'Darshika Gahlot',     'Co-Founder & Initiator',    'New Jersey & Pennsylvania', 'Darshika Gahlot is a nationally-ranked squash player and co-founder of Manifest Squash. A passionate athlete and mentor, Darshika is committed to creating pathways for underserved youth through sport.', NULL, '2026 National Runner-Up', ARRAY['Co-Founder','Initiator','National Runner-Up'], true, 2),
('lefika',   'coaches',    'Lefika Ragontse',     'Mentor & Coach',            'New York',                  'Lefika Ragontse is a four-time NCAA Champion and world-ranked professional squash player. He brings elite-level coaching and mentorship to every session, inspiring the next generation of champions.', NULL, '4× NCAA Champion',      ARRAY['4x NCAA Champion','Professional Player','Mentor'], true, 1),
('asif',     'coaches',    'Asif Khan',           'Mentor & Coach',            'Maryland',                  'Asif Khan is a former professional squash player and experienced coach who has worked with top juniors and collegiate players. His technical expertise and passion for development make him an invaluable mentor.', NULL, NULL, ARRAY['Professional Coach','Technical Expert','Mentor'], true, 2),
('faheem',   'coaches',    'Faheem Khan',         'Mentor & Coach',            'Maryland',                  'Faheem Khan brings years of competitive and coaching experience to Manifest Squash. Known for his patient teaching style and deep understanding of the game, Faheem works closely with players at all levels.', NULL, NULL, ARRAY['Experienced Coach','Player Development','Mentor'], true, 3),
('azam',     'coaches',    'Azam Khan',           'Coach',                     'Maryland',                  'Azam Khan is a dedicated squash coach with extensive experience working with youth players. He focuses on foundational skills, court movement, and building confidence in young athletes.', NULL, NULL, ARRAY['Youth Coach','Foundation Skills'], true, 4),
('tavneet',  'volunteers', 'Tavneet Singh Mundra','Coach & Volunteer',         'New Jersey',                'Tavneet Singh Mundra is a competitive squash player and dedicated volunteer who supports youth sessions across the Manifest Squash network. His enthusiasm for the sport and commitment to community make him a vital part of the team.', '6.6', NULL, ARRAY['Volunteer','Rating 6.6','Community Support'], true, 1),
('akif',     'volunteers', 'Akif Atif Kabir',     'Volunteer',                 'New Jersey',                'Akif Atif Kabir is a passionate squash player and community volunteer who supports youth sessions, mentorship, and community engagement — helping create a welcoming environment for the next generation.', '4.47', NULL, ARRAY['Youth Development','Community Volunteer','Rating 4.47'], true, 2),
('kshitij',  'volunteers', 'Kshitij Minhas',      'Volunteer',                 'New Jersey & Pennsylvania', 'Kshitij Minhas is a passionate squash player and community volunteer who supports youth sessions, mentorship, and community engagement — helping create a welcoming environment for the next generation.', '4.37', NULL, ARRAY['Youth Development','Community Volunteer','Rating 4.37'], true, 3)
ON CONFLICT (id) DO NOTHING;

-- ── Partner Clubs ─────────────────────────────────────────────
INSERT INTO clubs (id, name, abbr, addr, phone, courts, desc, badge, visible, sort_order) VALUES
('coppermine',  'Coppermine Racquet & Fitness', 'CPR', '1420 Clarkview Rd, Baltimore MD 21209',   '410-484-1234', '8 Courts',  'A premier racquet sports facility in Baltimore offering world-class squash courts and fitness amenities.',                                                       'Partner Club', true, 1),
('dreadsports', 'DreadSports Squash & Fitness', 'DRD', '40 W Timonium Rd, Timonium MD 21093',     '410-561-5678', '6 Courts',  'DreadSports is a leading squash and fitness facility in the Greater Baltimore area, known for its welcoming community and high-quality instruction.',           'Partner Club', true, 2),
('njsquash',    'New Jersey Squash Club',       'NJS', '100 Canal Pointe Blvd, Lawrence Township NJ 08648', '609-987-1234', '10 Courts', 'The New Jersey Squash Club is one of the premier squash facilities in the tri-state area, offering competitive play, coaching, and junior development programs.', 'Partner Club', true, 3),
('genesis',     'Genesis Health Saw Mill',      'GEN', '199 Main St, Mt Kisco NY 10549',          '914-241-1234', '4 Courts',  'Genesis Health Saw Mill provides a full-service fitness and racquet sports facility with a strong squash program for players of all levels.',                   'Partner Club', true, 4),
('psamclean',   'PSA McLean',                   'PSM', '1313 Dolley Madison Blvd, McLean VA 22101', '703-356-1234', '6 Courts', 'Play Squash Academy McLean offers elite coaching and competitive play opportunities in the heart of Northern Virginia.',                                     'PSA Partner',  true, 5),
('psatysons',   'PSA Tysons',                   'PST', '8027 Leesburg Pike, Vienna VA 22182',      '703-734-5678', '8 Courts',  'Play Squash Academy Tysons is a state-of-the-art squash facility offering programs for all ages and skill levels.',                                           'PSA Partner',  true, 6),
('psaregency',  'PSA Regency',                  'PSR', '9712 Traville Gateway Dr, Rockville MD 20850', '301-738-9012', '6 Courts', 'Play Squash Academy Regency provides excellent squash facilities and coaching programs serving the greater Washington DC area.',                           'PSA Partner',  true, 7)
ON CONFLICT (id) DO NOTHING;

-- ── Events ────────────────────────────────────────────────────
INSERT INTO events (id, title, venue, day_label, time_label, status, btn_text, meta, freq_label, loc_short, visible, sort_order) VALUES
('ev01', 'Open Training Session',          'Partner Facility TBC',             'Open · Ages 12–22',        'Training · 10–18 · Free',          'register', 'Register',  'Free · All Skill Levels · Equipment Provided · Registration Required',         'Session',  'TBC', true, 1),
('ev02', 'Leadership & Mentorship Clinic', 'Coppermine Racquet & Fitness',     'Limited · Ages 14–21',     'Clinic · 12–17 · Free',            'register', 'Register',  'Free · Application Required · Small Group · Limited Places',                   'Clinic',   'Baltimore MD', true, 2),
('ev03', 'Junior Championship Qualifier',  'New Jersey Squash Club',           'Competitive · Ages 12–18', 'Tournament · All Day · Free Entry', 'register', 'Register',  'Free · Competitive Players · Junior Rankings · Registration Required',          'Tournament','Lawrence Township NJ', true, 3),
('ev04', 'Winter Development Camp',        'Genesis Health Saw Mill',          'Camp · Ages 10–16',        'Camp · Dec 26–29 · Free',          'notify',   'Notify Me', 'Free · All Levels · Equipment Provided · Limited Places · Registration Opens Soon', 'Camp',  'Mt Kisco NY', true, 4),
('ev05', 'Community Squash Day',           'DreadSports Squash & Fitness',     'Open · All Ages',          'Event · 10–16 · Free',             'register', 'Register',  'Free · All Ages · Family Welcome · Equipment Available · Registration Required', 'Event',   'Timonium MD', true, 5)
ON CONFLICT (id) DO NOTHING;

-- ── Programs ──────────────────────────────────────────────────
INSERT INTO programs (id, num, title, eyebrow, description, pills, visible, sort_order) VALUES
('p1', '01', 'Foundation Programme',      'Introduction · All Levels · Free',   'Introduction to squash — grip, swing, movement, discipline, and the joy of the game.',                            ARRAY['Ages 8+','Free','Equipment Provided','Registration Required'], true, 1),
('p2', '02', 'Skills Development',        'Technical · Structured · Progressive','Technical refinement, structured training, and competitive introduction.',                                         ARRAY['Ages 10+','Free','Structured Training','Registration Required'], true, 2),
('p3', '03', 'Mentorship & Guidance',     'One-on-One · Long-Term · Life Skills','Structured one-on-one and group mentorship by world-class coaches.',                                              ARRAY['Ages 10–21','Ongoing','Application Required'], true, 3),
('p4', '04', 'Elite Coaching Clinics',    'Elite · Small Groups · Limited Places','Championship-level training in small groups. Advanced technique and tactics.',                                   ARRAY['Small Groups','Free','Limited Places','Registration Required'], true, 4),
('p5', '05', 'Tournament Exposure',       'Competitive · Real Tournaments',      'Structured pathways to attend and compete in real squash tournaments.',                                            ARRAY['Competitive','Tournament Entry','Application Required'], true, 5),
('p6', '06', 'Competitive Skills Clinic', 'Match Play · Tactical',               'Match play focus, tactical development, and tournament preparation.',                                             ARRAY['Match Play','Tactics','Registration Required'], true, 6),
('p7', '07', 'Performance Programme',     'Advanced · College Pathways',         'Advanced training, college pathway conversations, and elite coaching access.',                                    ARRAY['Advanced Level','College Pathways','Application Required'], true, 7),
('p8', '08', 'Ambassador Programme',      'Give Back · Lead · Community',        'Advanced players who give back — mentoring the next cohort, building community.',                                 ARRAY['Ages 16–21','Leadership','Community'], true, 8)
ON CONFLICT (id) DO NOTHING;

-- ── Blog Articles ─────────────────────────────────────────────
-- (Titles and teasers only — full body content managed via admin panel)
INSERT INTO blog (id, cat, icon, title, teaser, read_min, visible, featured, sort_order) VALUES
('b01', 'technique', '🎯', 'The Foundation First: What Every Beginner Needs to Know',           'Squash rewards those who learn it properly from day one.',                                                  6, true, true,  1),
('b02', 'mindset',   '🧠', 'Why Discipline Is the Real Unlock in Youth Sport',                  'The most talented young athletes are rarely the most successful ones later.',                               5, true, true,  2),
('b03', 'community', '🌍', 'Building Access: Why Geography Should Not Determine Destiny',       'Where you grow up should never determine whether you get access to world-class sport.',                     4, true, true,  3),
('b04', 'coaching',  '🏆', 'What World-Class Coaches Actually Teach',                           'The best coaches in squash do not just teach technique. They teach how to think.',                         7, true, false, 4),
('b05', 'fitness',   '💪', 'The Fitness Foundation: Building Athletes Who Last',                'Elite squash players are among the fittest athletes in the world.',                                        5, true, false, 5),
('b06', 'gear',      '🎒', 'Gear Guide: What You Actually Need to Start Playing Squash',        'One of the biggest misconceptions about squash is that it is an expensive sport.',                         4, true, false, 6),
('b07', 'technique', '📐', 'Reading the Game: Court Awareness and Tactical Thinking',           'The physical game of squash is only half the battle.',                                                      6, true, false, 7),
('b08', 'mindset',   '🔥', 'Pressure and Performance: How to Compete When It Matters',         'Every serious squash player faces moments of high pressure.',                                               5, true, false, 8),
('b09', 'community', '🤝', 'The Role of Mentorship in Long-Term Athletic Development',         'Mentorship is the invisible engine behind most long-term athletic success stories.',                        5, true, false, 9),
('b10', 'events',    '📅', 'How Tournament Play Accelerates Development',                       'There is no substitute for competitive match experience.',                                                  4, true, false, 10),
('b11', 'coaching',  '📖', 'The Manifest Philosophy: Access, Opportunity, Transformation',     'Manifest Squash was founded on a simple but powerful belief.',                                              6, true, false, 11),
('b12', 'technique', '🎾', 'Movement Mastery: The Ghost Drill and Why Every Player Needs It',  'If there is one drill that separates serious players from casual ones, it is the ghost drill.',            7, true, false, 12),
('b13', 'fitness',   '🏃', 'Recovery and Resilience: Training Smart for Long-Term Performance','Training hard is only one part of athletic development.',                                                    5, true, false, 13),
('b14', 'mindset',   '🌟', 'From Beginner to Competitive: The Manifest Development Pathway',   'Every elite squash player was once a beginner.',                                                            6, true, false, 14),
('b15', 'community', '🏙️', 'Partner Clubs: How the Network Makes the Mission Possible',        'Manifest Squash does not operate in a single location.',                                                    4, true, false, 15)
ON CONFLICT (id) DO NOTHING;

-- ── Videos ────────────────────────────────────────────────────
INSERT INTO videos (id, ytid, title, description, cat, visible, sort_order) VALUES
('v01', '7gtkwDIxO6A', 'Manifest Squash — Origin Story',         'The story behind Manifest Squash and why we started this initiative.',    'Community', true, 1),
('v02', 'U52zeGOXJvw', 'Youth Development in Action',            'Watch our youth sessions and see the impact of accessible squash.',       'Training',  true, 2),
('v03', 'WXNJNci6hfo', 'Coaching Masterclass — Foundation Skills','World-class coaches breaking down the fundamentals of squash.',          'Coaching',  true, 3),
('v04', 'j5CypiAZpoc', 'Community Squash Day Highlights',        'Highlights from our community squash day event.',                        'Events',    true, 4)
ON CONFLICT (id) DO NOTHING;

-- ── Gallery ───────────────────────────────────────────────────
INSERT INTO gallery (id, title, caption, cat, visible, sort_order) VALUES
('ph1', 'Youth Session at Partner Club',  'Community coaching session',              'Sessions',   true, 1),
('ph2', 'Young Players in Action',        'First-time players discovering squash',   'Youth',      true, 2),
('ph3', 'Coach & Mentor Meeting',         'One-on-one mentorship in progress',       'Mentorship', true, 3),
('ph4', 'Equipment Distribution',         'Providing free gear to every participant','Community',  true, 4),
('ph5', 'Group Training Session',         'Pop-up camp participants training',       'Sessions',   true, 5),
('ph6', 'Community Squash Day',           'Quarterly community gathering',           'Events',     true, 6),
('ph7', 'One-on-One Coaching',            'Personalised coaching in action',         'Coaches',    true, 7),
('ph8', 'Tournament Preparation',         'Players getting ready to compete',        'Youth',      true, 8)
ON CONFLICT (id) DO NOTHING;

-- ── Default admin user ────────────────────────────────────────
-- Password hash is for: manifest2026
-- Generated with: bcrypt(manifest2026, 12 rounds)
-- CHANGE THIS PASSWORD IMMEDIATELY after first login
INSERT INTO admin_users (username, password_hash, email, role) VALUES
('admin', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TiGniCg7dT3bvFdRiV3gD0YbYpEy', 'admin@manifestsquash.org', 'admin')
ON CONFLICT (username) DO NOTHING;
