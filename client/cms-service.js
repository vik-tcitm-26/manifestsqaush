/**
 * Manifest Squash — CMS Service Layer v2.0
 * ==========================================
 * Single source of truth for ALL data operations.
 *
 * HYBRID STORAGE ARCHITECTURE
 * ─────────────────────────────
 * storageMode = "local"  →  localStorage (current default)
 * storageMode = "api"    →  Backend REST API (future production)
 *
 * HOW TO SWITCH TO API MODE (zero frontend changes needed):
 *   ManifestCMS.config.storageMode = "api";
 *   ManifestCMS.config.apiBase     = "https://api.manifestsquash.org/v1";
 *
 * ARCHITECTURE PRINCIPLE:
 *   ALL pages and components call ManifestCMS.[service].[method]()
 *   NO page may call localStorage directly
 *   NO page may call fetch/API directly
 *   The service layer is the ONLY data gateway
 *
 * FUTURE API ENDPOINTS (ready when backend is live):
 *   GET/POST   /api/v1/people
 *   GET/POST   /api/v1/clubs
 *   GET/POST   /api/v1/events
 *   GET/POST   /api/v1/blog
 *   GET/POST   /api/v1/videos
 *   GET/POST   /api/v1/gallery
 *   GET/POST   /api/v1/programs
 *   GET/POST   /api/v1/sponsors
 */

var ManifestCMS = (function () {
  "use strict";

  /* ══════════════════════════════════════════════════
     CONFIGURATION — change storageMode here to switch
  ══════════════════════════════════════════════════ */
  var config = {
    storageMode: "local", // 'local' | 'api'
    apiBase: "https://api.manifestsquash.org/v1",
    version: "2.0.0",
    defaultEmail: "contact@manifestsquash.org",
  };

  /* ══════════════════════════════════════════════════
     STORAGE KEYS
  ══════════════════════════════════════════════════ */
  var KEYS = {
    people: "ms_people_v1",
    clubs: "ms_clubs_v1",
    events: "ms_events_v1",
    blog: "ms_blog_v1",
    videos: "ms_videos_v1",
    sponsors: "ms_sponsors_v1",
    gallery: "ms_gallery_v1",
    programs: "ms_programs_v1",
  };

  /* ══════════════════════════════════════════════════
     DEFAULT SEEDS — embedded so admin & pages work on
     first load without any prior localStorage data
  ══════════════════════════════════════════════════ */
  var _seeds = {}; /* populated by _loadSeeds() below */

  /* ══════════════════════════════════════════════════
     LOW-LEVEL STORAGE ADAPTER
     This is the ONLY place that touches localStorage.
     Swap these two functions for fetch() calls to
     enable API mode — nothing else changes.
  ══════════════════════════════════════════════════ */
  var _store = {
    get: function (key) {
      if (config.storageMode === "api") {
        /* ─ Future API mode ────────────────────────────
           return fetch(config.apiBase + '/' + key)
                  .then(function(r){ return r.json(); });
           ─────────────────────────────────────────── */
        console.warn(
          "[ManifestCMS] API mode not connected — using local fallback",
        );
      }
      try {
        var raw = localStorage.getItem(KEYS[key]);
        if (raw) return JSON.parse(raw);
      } catch (e) {
        console.error("[ManifestCMS] read error:", key, e);
      }
      return _seeds[key] ? JSON.parse(JSON.stringify(_seeds[key])) : [];
    },

    set: function (key, data) {
      if (config.storageMode === "api") {
        /* ─ Future API mode ────────────────────────────
           return fetch(config.apiBase + '/' + key, {
             method: 'PUT',
             headers: {'Content-Type':'application/json'},
             body: JSON.stringify(data)
           });
           ─────────────────────────────────────────── */
        console.warn("[ManifestCMS] API mode not connected");
        return false;
      }
      try {
        localStorage.setItem(KEYS[key], JSON.stringify(data));
        return true;
      } catch (e) {
        console.error("[ManifestCMS] write error:", key, e);
        return false;
      }
    },

    remove: function (key) {
      try {
        localStorage.removeItem(KEYS[key]);
        return true;
      } catch (e) {
        return false;
      }
    },

    getEmailRoute: function (formId) {
      return localStorage.getItem("fml_" + formId) || config.defaultEmail;
    },

    setEmailRoute: function (formId, email) {
      localStorage.setItem("fml_" + formId, email || config.defaultEmail);
    },
  };

  /* ══════════════════════════════════════════════════
     UTILITY
  ══════════════════════════════════════════════════ */
  function _id(prefix) {
    return (
      (prefix || "id") +
      "_" +
      Date.now() +
      "_" +
      Math.random().toString(36).slice(2, 7)
    );
  }

  /* ══════════════════════════════════════════════════
     BASE SERVICE FACTORY — full CRUD for any entity
  ══════════════════════════════════════════════════ */
  function _makeService(key, opts) {
    opts = opts || {};
    return {
      /** All items (admin view) */
      getAll: function () {
        return _store.get(key);
      },

      /** Visible items only (public page view) */
      getVisible: function () {
        return _store.get(key).filter(function (item) {
          return item.visible !== false;
        });
      },

      /** Find by ID */
      getById: function (id) {
        return (
          _store.get(key).find(function (item) {
            return item.id === id;
          }) || null
        );
      },

      /** Filter by any field value */
      getBy: function (field, value) {
        return _store.get(key).filter(function (item) {
          return item[field] === value;
        });
      },

      /** Create a new item */
      create: function (data) {
        var items = _store.get(key);
        var newItem = Object.assign(
          {
            id: _id(opts.prefix || key),
            visible: true,
            createdAt: new Date().toISOString(),
          },
          data,
        );
        if (opts.prepend) {
          items.unshift(newItem);
        } else {
          items.push(newItem);
        }
        _store.set(key, items);
        return newItem;
      },

      /** Update item by ID */
      update: function (id, data) {
        var items = _store.get(key);
        var idx = items.findIndex(function (x) {
          return x.id === id;
        });
        if (idx < 0) return null;
        items[idx] = Object.assign({}, items[idx], data, {
          id: id,
          updatedAt: new Date().toISOString(),
        });
        _store.set(key, items);
        return items[idx];
      },

      /** Delete by ID */
      delete: function (id) {
        _store.set(
          key,
          _store.get(key).filter(function (x) {
            return x.id !== id;
          }),
        );
        return true;
      },

      /** Toggle visible flag */
      toggleVisibility: function (id) {
        var item = this.getById(id);
        return item ? this.update(id, { visible: !item.visible }) : null;
      },

      /** Toggle featured flag */
      feature: function (id) {
        var item = this.getById(id);
        return item ? this.update(id, { featured: !item.featured }) : null;
      },

      /** Move item up or down */
      reorder: function (id, direction) {
        var items = _store.get(key);
        var idx = items.findIndex(function (x) {
          return x.id === id;
        });
        if (idx < 0) return items;
        var newIdx = direction === "up" ? idx - 1 : idx + 1;
        if (newIdx < 0 || newIdx >= items.length) return items;
        var tmp = items[idx];
        items[idx] = items[newIdx];
        items[newIdx] = tmp;
        _store.set(key, items);
        return items;
      },

      /** Bulk replace entire collection */
      replaceAll: function (data) {
        _store.set(key, data);
      },

      /** Reset to seed defaults */
      reset: function () {
        _store.remove(key);
      },

      /** Storage key accessor (for diagnostics) */
      storageKey: function () {
        return KEYS[key];
      },
    };
  }

  /* ══════════════════════════════════════════════════
     TYPED SERVICES — extend base with domain methods
  ══════════════════════════════════════════════════ */

  var blogService = Object.assign(
    _makeService("blog", { prefix: "blog", prepend: true }),
    {
      getPublished: function () {
        return _store.get("blog").filter(function (a) {
          return a.visible !== false;
        });
      },
      getFeatured: function () {
        return _store.get("blog").filter(function (a) {
          return a.featured && a.visible !== false;
        });
      },
      getByCategory: function (cat) {
        return _store.get("blog").filter(function (a) {
          return a.visible !== false && (cat === "all" || a.cat === cat);
        });
      },
      getCategories: function () {
        var cats = [];
        _store.get("blog").forEach(function (a) {
          if (a.cat && cats.indexOf(a.cat) < 0) cats.push(a.cat);
        });
        return cats.sort();
      },
    },
  );

  var peopleService = Object.assign(
    _makeService("people", { prefix: "person" }),
    {
      getCoaches: function () {
        return _store.get("people").filter(function (p) {
          return p.section !== "volunteers" && p.visible !== false;
        });
      },
      getVolunteers: function () {
        return _store.get("people").filter(function (p) {
          return p.section === "volunteers" && p.visible !== false;
        });
      },
      getFounders: function () {
        return _store.get("people").filter(function (p) {
          return p.section === "founding" && p.visible !== false;
        });
      },
      getBySection: function (sec) {
        return _store.get("people").filter(function (p) {
          return p.section === sec && p.visible !== false;
        });
      },
    },
  );

  var clubService = Object.assign(_makeService("clubs", { prefix: "club" }), {
    getPartners: function () {
      return _store.get("clubs").filter(function (c) {
        return c.visible !== false;
      });
    },
  });

  var eventService = Object.assign(
    _makeService("events", { prefix: "event" }),
    {
      getUpcoming: function () {
        return _store.get("events").filter(function (e) {
          return e.visible !== false;
        });
      },
      getOpen: function () {
        return _store.get("events").filter(function (e) {
          return (
            e.visible !== false &&
            (e.status === "register" || e.status === "open")
          );
        });
      },
    },
  );

  var sponsorService = Object.assign(
    _makeService("sponsors", { prefix: "sponsor" }),
    {
      getRibbon: function () {
        return _store.get("sponsors").filter(function (s) {
          return s.visible !== false && s.showRibbon !== false;
        });
      },
    },
  );

  var galleryService = Object.assign(
    _makeService("gallery", { prefix: "photo" }),
    {
      getByCategory: function (cat) {
        return _store.get("gallery").filter(function (p) {
          return p.visible !== false && (cat === "all" || p.cat === cat);
        });
      },
      /** Merge admin uploads (first) with static defaults */
      getWithDefaults: function (defaults) {
        var stored = _store.get("gallery");
        var uploads = stored.filter(function (p) {
          return !defaults.find(function (d) {
            return d.id === p.id;
          });
        });
        var base = defaults.map(function (d) {
          return (
            stored.find(function (s) {
              return s.id === d.id;
            }) || d
          );
        });
        return uploads.concat(base).filter(function (p) {
          return p.visible !== false;
        });
      },
    },
  );

  var videoService = Object.assign(
    _makeService("videos", { prefix: "video" }),
    {
      getByCategory: function (cat) {
        return _store.get("videos").filter(function (v) {
          return v.visible !== false && (cat === "all" || v.cat === cat);
        });
      },
      getCategories: function () {
        var cats = [];
        _store.get("videos").forEach(function (v) {
          if (v.cat && cats.indexOf(v.cat) < 0) cats.push(v.cat);
        });
        return cats.sort();
      },
    },
  );

  var programService = Object.assign(
    _makeService("programs", { prefix: "prog" }),
    {
      getVisible: function () {
        return _store.get("programs").filter(function (p) {
          return p.visible !== false;
        });
      },
    },
  );

  /* ══════════════════════════════════════════════════
     SETTINGS SERVICE
  ══════════════════════════════════════════════════ */
  var settingsService = {
    getEmailRoute: function (id) {
      return _store.getEmailRoute(id);
    },
    setEmailRoute: function (id, email) {
      _store.setEmailRoute(id, email);
    },
    getAllEmailRoutes: function () {
      var forms = [
        "events",
        "player",
        "coach",
        "club",
        "volunteer",
        "equipment",
        "sponsorship",
        "general",
      ];
      var out = {};
      forms.forEach(function (f) {
        out[f] = _store.getEmailRoute(f);
      });
      return out;
    },
    resetAllData: function () {
      Object.keys(KEYS).forEach(function (k) {
        _store.remove(k);
      });
    },
  };

  /* ══════════════════════════════════════════════════
     SEED LOADER — called once at module init.
     Pages can also call ManifestCMS.setSeed() to
     provide their embedded defaults (optional).
  ══════════════════════════════════════════════════ */
  function setSeed(key, data) {
    /* Only set if no localStorage data already saved */
    if (!data || !data.length) return;
    try {
      var saved = localStorage.getItem(KEYS[key]);
      if (!saved) _seeds[key] = data;
    } catch (e) {
      _seeds[key] = data;
    }
  }

  /* Placeholder — populated by _loadSeeds() below (after data is embedded) */
  function _loadSeeds(seeds) {
    Object.keys(seeds).forEach(function (k) {
      if (!_seeds[k]) _seeds[k] = seeds[k];
    });
  }

  /* ══════════════════════════════════════════════════
     PUBLIC API
  ══════════════════════════════════════════════════ */
  return {
    config: config,
    setSeed: setSeed,
    _loadSeeds: _loadSeeds,

    /* Services */
    blog: blogService,
    people: peopleService,
    clubs: clubService,
    events: eventService,
    sponsors: sponsorService,
    gallery: galleryService,
    videos: videoService,
    programs: programService,
    settings: settingsService,

    resetAll: function () {
      settingsService.resetAllData();
    },

    status: function () {
      return {
        mode: config.storageMode,
        version: config.version,
        keys: Object.keys(KEYS),
        seeds: Object.keys(_seeds),
      };
    },
  };
})();

/* ══════════════════════════════════════════════════
   CommonJS/Module export (for future bundler use)
══════════════════════════════════════════════════ */
if (typeof module !== "undefined" && module.exports) {
  module.exports = ManifestCMS;
}

/* ══════════════════════════════════════════════════
   EMBEDDED DEFAULT DATA
   Source of truth for first-load and admin defaults
══════════════════════════════════════════════════ */
(function () {
  if (typeof ManifestCMS === "undefined") return;
  ManifestCMS._loadSeeds({
    people: [
      {
        id: "varish",
        section: "founding",
        name: "Varish Gahlot",
        role: "Co-Founder & Initiator",
        loc: "New Jersey & Pennsylvania",
        photo: "Co-Founder • Initiator - Varish Gahlot",
        bio: "Varish Gahlot is a passionate student-athlete and competitive squash player committed to expanding access through squash. As Co-Founder and Initiator, he works closely with coaches, clubs, and volunteers to create pathways for youth from underserved communities.",
        tags: ["Co-Founder", "Initiator", "Rating 4.7"],
        rating: "4.7",
        achievement: null,
        extra: null,
        badgeCls: "lb",
        visible: true,
      },
      {
        id: "darshika",
        section: "founding",
        name: "Darshika Gahlot",
        role: "Co-Founder & Community Engagement Lead",
        loc: "New Jersey & Pennsylvania",
        photo: "Co-Founder • Initiator -Darshika Gahlot",
        bio: "Darshika Gahlot is a dedicated squash player and 2026 National Runner-Up who actively supports youth sessions, outreach, and community engagement. As Co-Founder and Engagement Lead, she fosters a welcoming environment where young players can build confidence.",
        tags: ["Co-Founder", "Community Lead", "Rating 3.32", "2026 Runner-Up"],
        rating: "3.32",
        achievement: null,
        extra: "2026 National Runner-Up",
        badgeCls: "lb",
        visible: true,
      },
      {
        id: "lefika",
        section: "coaches",
        name: "Lefika Ragontse",
        role: "Mentor & Coach",
        loc: "New Jersey & Maryland",
        photo: "Mentor & Coach Lefika Ragontse",
        bio: "A former captain of both the Botswana National Team and Trinity College Squash Team, Lefika has coached 16 U.S. Junior National Champions and founded Dread Sports — a growing network of squash facilities focused on mentorship and community engagement.",
        tags: [
          "4× NCAA Champion",
          "16 Nat. Champs Coached",
          "Dread Sports Founder",
        ],
        rating: null,
        achievement: "Four-Time NCAA Champion",
        extra: null,
        badgeCls: "",
        visible: true,
      },
      {
        id: "asif",
        section: "coaches",
        name: "Asif Khan",
        role: "Mentor & Coach",
        loc: "New York",
        photo: "Mentor & Coach Asif Khan",
        bio: "Born into the legendary Khan family of squash, Asif Khan brings decades of international playing and coaching experience. He spent 14 years coaching elite juniors and professionals in Dubai before joining the Manifest Squash network.",
        tags: [
          "Khan Family Legacy",
          "14 Yrs Dubai Coaching",
          "International Competitor",
        ],
        rating: null,
        achievement: null,
        extra: null,
        badgeCls: "",
        visible: true,
      },
      {
        id: "faheem",
        section: "coaches",
        name: "Faheem Khan",
        role: "Mentor & Coach",
        loc: "Pennsylvania & New Jersey",
        photo: "Mentor & Coach Faheem Khan",
        bio: "A highly experienced junior development specialist, Faheem has guided athletes to Top-10 U.S. rankings, Junior Championship Tour victories, and international competition through a structured long-term development approach.",
        tags: ["Top-10 U.S. Alumni", "Junior Champ Tour", "Long-Term Dev"],
        rating: null,
        achievement: null,
        extra: null,
        badgeCls: "",
        visible: true,
      },
      {
        id: "azam",
        section: "coaches",
        name: "Azam Khan",
        role: "Mentor & Coach",
        loc: "McLean, Virginia",
        photo: "Coach Azam Khan",
        bio: "With more than 20 years of international coaching experience, Azam Khan has coached across Pakistan, the Gulf region, Europe, and the United States, developing players from beginners to elite international competitors.",
        tags: ["20+ Yrs International", "Certified Coach", "Certified Coach"],
        rating: null,
        achievement: null,
        extra: null,
        badgeCls: "",
        visible: true,
      },
      {
        id: "tavneet",
        section: "volunteers",
        name: "Tavneet Singh Mundra",
        role: "Coach & Community Volunteer",
        loc: "Pennsylvania & New Jersey",
        photo: "Coach Tavneet Singh Mundra",
        bio: "Currently competing as a member of the Drexel University squash team, Tavneet has represented India in international events including the World Junior Championships and Asian Junior Championships.",
        tags: ["Drexel University", "India World Juniors", "Rating 6.6"],
        rating: "6.6",
        achievement: null,
        extra: null,
        badgeCls: "",
        visible: true,
      },
      {
        id: "akif",
        section: "volunteers",
        name: "Akif Atif Kabir",
        role: "Coach & Community Volunteer",
        loc: "New Jersey & Pennsylvania",
        photo: "Volunteer - Akif Atif Kabir",
        bio: "A passionate squash player with several years of experience, Akif actively contributes to youth sessions and community engagement. His support helps create a welcoming environment and makes the game more accessible.",
        tags: ["Youth Sessions", "Mentorship", "Rating 4.47"],
        rating: "4.47",
        achievement: null,
        extra: null,
        badgeCls: "",
        visible: true,
      },
      {
        id: "kshitij",
        section: "volunteers",
        name: "Kshitij Minhas",
        role: "Coach & Community Volunteer",
        loc: "New Jersey & Pennsylvania",
        photo: "Volunteer - Kshitij Minhas",
        bio: "Kshitij Minhas is a passionate squash player and community volunteer who supports youth sessions, mentorship, and community engagement — helping create a welcoming environment for the next generation.",
        tags: ["Youth Development", "Community Volunteer", "Rating 4.37"],
        rating: "4.37",
        achievement: null,
        extra: null,
        badgeCls: "",
        visible: true,
      },
    ],
    clubs: [
      {
        id: "coppermine",
        name: "Coppermine Racquet & Fitness",
        abbr: "CPR",
        addr: "1420 Clarkview Rd, Baltimore, MD 21209",
        phone: "410.823.2500",
        courts: "6 Singles Courts",
        desc: "Coppermine provides court access and training space that helps expand opportunities for youth from underserved and underrepresented communities to learn, train, and grow within a supportive environment.",
        badge: "Partner Club",
        visible: true,
      },
      {
        id: "dreadsports",
        name: "DreadSports Squash & Fitness",
        abbr: "DS",
        addr: "1946 Greenspring Dr, Lutherville Timonium, MD 21093",
        phone: "",
        courts: "3 Singles Courts",
        desc: "DreadSports supports Manifest Squash by providing access to courts and training space, helping create opportunities for young players to experience and grow through the sport.",
        badge: "Partner Club",
        visible: true,
      },
      {
        id: "njsquash",
        name: "New Jersey Squash Club",
        abbr: "NJS",
        addr: "11 Princess Road, Lawrence Township, NJ",
        phone: "",
        courts: "Dedicated Courts",
        desc: "New Jersey Squash Club provides court access and development support for the NJ region’s youth squash community through Manifest Squash.",
        badge: "Partner Club",
        visible: true,
      },
      {
        id: "sawmill",
        name: "Genesis Health — Saw Mill Club East",
        abbr: "SAW",
        addr: "333 N Bedford Rd, Mt Kisco, NY 10549",
        phone: "",
        courts: "Squash Courts",
        desc: "Genesis Health Saw Mill Club East supports Manifest Squash by providing access to courts and training space for young players to grow through the sport.",
        badge: "Partner Club",
        visible: true,
      },
      {
        id: "psa_mclean",
        name: "Play Squash Academy — McLean",
        abbr: "PSA",
        addr: "1472 Chain Bridge Road, McLean, VA 22101",
        phone: "",
        courts: "Squash Courts",
        desc: "Play Squash Academy supports Manifest Squash by providing access to courts and training space, helping expand opportunities for young players from underserved and underrepresented communities to learn, train, and grow within a supportive environment.",
        badge: "Partner Club",
        visible: true,
      },
      {
        id: "psa_tysons",
        name: "Play Squash Academy — Tysons",
        abbr: "PSA",
        addr: "8455-L Tyco Rd., Vienna, VA 22182",
        phone: "",
        courts: "Squash Courts",
        desc: "Play Squash Academy supports Manifest Squash by providing access to courts and training space, helping expand opportunities for young players from underserved and underrepresented communities to learn, train, and grow within a supportive environment.",
        badge: "Partner Club",
        visible: true,
      },
      {
        id: "psa_regency",
        name: "Play Squash Academy — Regency",
        abbr: "PSA",
        addr: "1800 Old Meadow Road, McLean, VA 22102",
        phone: "",
        courts: "Squash Courts",
        desc: "Play Squash Academy supports Manifest Squash by providing access to courts and training space, helping expand opportunities for young players from underserved and underrepresented communities to learn, train, and grow within a supportive environment.",
        badge: "Partner Club",
        visible: true,
      },
    ],
    events: [
      {
        id: "ev1",
        dayLabel: "Open",
        time: "Training",
        title: "Open Training Session",
        venue: "Partner Club / Facility TBC",
        meta: "Partner Club TBC · Free · All Levels · Registration Required · Equipment Provided",
        status: "register",
        btn: "Register",
        dim: false,
        locShort: "TBC",
        freqLabel: "Session",
        visible: true,
      },
      {
        id: "ev2",
        dayLabel: "Ages",
        time: "10–18",
        title: "Leadership & Mentorship Day",
        venue: "Partner Club / Facility TBC",
        meta: "Partner Facility TBC · Free · Ages 10–18 · Registration Required · Equipment Provided",
        status: "register",
        btn: "Register",
        dim: false,
        locShort: "TBC",
        freqLabel: "Session",
        visible: true,
      },
      {
        id: "ev3",
        dayLabel: "Small",
        time: "Groups",
        title: "Championship-Level Coaching Clinic",
        venue: "Partner Club / Facility TBC",
        meta: "Elite Coach TBC · Small Groups · Free · Limited Places · Registration Required",
        status: "register",
        btn: "Register",
        dim: false,
        locShort: "TBC",
        freqLabel: "Session",
        visible: true,
      },
      {
        id: "ev4",
        dayLabel: "Multi",
        time: "Day",
        title: "Winter Squash Camp",
        venue: "Partner Club / Facility TBC",
        meta: "Multi-day · Partner Club · Free · All Experience Levels · Equipment Provided",
        status: "notify",
        btn: "Notify Me",
        dim: true,
        locShort: "TBC",
        freqLabel: "Session",
        visible: true,
      },
      {
        id: "ev5",
        dayLabel: "All",
        time: "Ages",
        title: "Community Squash Day",
        venue: "Partner Club / Facility TBC",
        meta: "Quarterly · All Ages · Free · All Partner Facilities · Equipment Provided",
        status: "notify",
        btn: "Notify Me",
        dim: false,
        locShort: "TBC",
        freqLabel: "Session",
        visible: true,
      },
    ],
    blog: [
      {
        id: "b01",
        cat: "technique",
        icon: "Blog1",
        title: "The Foundation First: What Every Beginner Needs to Know",
        teaser:
          "Squash rewards those who learn it properly from day one. Before you worry about tactics, power, or fitness, there is a foundation that makes everything else possible.",
        min: "7",
        body: "<p>The first time most people pick up a squash racket, they do what feels natural — swing like tennis, like badminton, like baseball. For the first five minutes it almost works. Then the ball starts flying into unexpected walls, dying in corners, and refusing to cooperate. This is the moment beginners feel confused. It is also, if they stay, the moment the sport begins to earn their respect.</p><h2>Squash has its own physics</h2><p>The most important thing a beginner can understand is that squash has its own rules, its own demands, and its own rhythm — and almost none of it transfers from other racket sports. The ball is cold and dead when you first pick it up. The walls are part of the game, not the boundary of it. You share a tiny space with your opponent, taking turns hitting into the same front wall. The court is a puzzle solved with movement and placement, not power.</p><h2>The grip: where everything starts</h2><p>Hold the racket as if you are shaking someone's hand. Not strangling it — shaking it. The handle sits diagonally across your palm, fingers wrapped naturally, thumb along the back. This continental grip gives you flexibility to play shots on both sides without rotating your hand. Most beginners grip too tight, especially under pressure. A tight grip kills wrist snap and control. Practice loosening between shots. The racket should feel like an extension of your hand.</p><h2>Feet matter as much as racket</h2><p>Squash is a movement sport as much as a shot sport. The most gifted player struggles if they cannot move efficiently. Good squash movement is quiet, balanced, economical — you should never be crashing into shots. Arrive at the ball early, set your feet, swing with your body rather than lunging with your arm. After every shot, return to the T — the central junction of the service boxes. That is your base. Every court movement begins and ends there.</p><h2>Reading the ball</h2><p>One of the most disorienting things about squash for beginners is that the ball goes where you don't expect. It comes off the back wall. It clings to side walls. Watch the ball all the way to your racket every single time. Watch where it bounces after you hit it. Build a picture of how this ball, in this court, behaves. That understanding becomes instinctive within weeks if you pay attention.</p><h2>Stay patient</h2><p>Squash has a learning curve that feels steep at first and then suddenly opens. Every player who has stayed with it remembers a session — usually within the first few months — when something clicked. The movement, the shot, the rhythm all aligned. And from that moment the sport becomes something different: something you can actually play, not just chase. Get a coach if you can. Play with better players. Ask questions. The sport will give back everything you put in, and then some.</p>",
      },
      {
        id: "b02",
        cat: "technique",
        icon: "Blog2",
        title: "Court Movement & Ghosting: How Champions Train Without a Ball",
        teaser:
          "The best players in the world spend hours on court without ever hitting a shot. Ghosting is the secret behind elite squash movement — and anyone can use it.",
        min: "8",
        body: "<p>If you watched a serious squash player warm up, you might notice something strange. They move to the front corners, lunge, recover. Split-step, turn, reach to the back corners. Over and over, with no ball, no opponent, no swing. Just movement — clean, deliberate, technically precise movement across the court.</p><p>This is called ghosting. And if you want to understand why some players seem to arrive at every ball with time to spare while others are always rushing and scrambling, ghosting is a large part of the answer.</p><h2>What ghosting actually is</h2><p>Ghosting is the practice of moving to all four corners of the court in a structured sequence, mimicking real game movement without the distraction of a ball. You start at the T, move to a corner with full footwork and a simulated swing, then return to the T before moving to the next corner. It sounds simple. It is physically demanding in a way that surprises most players. After twenty seconds of serious ghosting, your legs are working. After a minute at full intensity, you understand why professional players have extraordinary court coverage.</p><h2>Why the T matters so much</h2><p>The T is not just a comfortable place to stand. From the T, you can reach any shot your opponent plays faster than from any other position on court. Every ghosting drill returns you to the T because that is exactly what you are training your body to do in a match. Players who linger near the back wall after a good drive, or who stay too far forward after a front-court shot, are giving their opponent the entire court to work with. Ghosting trains the habit of returning to the T until it is reflexive.</p><h2>Technical footwork details</h2><p>Good ghosting is not just running to a corner and back. There are specific footwork patterns for each corner. Front corners require a lunge — a long, low step that gets your racket under the ball while keeping your body balanced and recovery instant. Back corners require a different approach: turning into the corner, arriving side-on, and pushing off the back wall in recovery. For the front forehand, step through with your right foot. For the front backhand, step across with your left. Racket arm and lead foot move simultaneously.</p><h2>Building ghosting into training</h2><p>Start with two corners at a time. Once each movement feels comfortable, begin combining them. Work for 30-second intervals with 30 seconds of rest. The most valuable addition: a training partner calling corners randomly. This trains reaction time and forces you to read a direction signal — much closer to what actually happens in a match, where your opponent's swing is your first cue for where the ball is going.</p>",
      },
      {
        id: "b03",
        cat: "gear",
        icon: "Blog3",
        title:
          "Squash Gear Explained: What You Actually Need and What You Can Skip",
        teaser:
          "The market is full of options and the marketing is convincing. Here is an honest guide to squash equipment for players at every level.",
        min: "6",
        body: "<p>Walk into a squash pro shop and you will encounter a wall of rackets, specialty balls, court shoes, bags, dampeners, and eyewear — all presented as essential. Some of it is. Here is an honest breakdown of what actually matters.</p><h2>The racket: the most personal decision</h2><p>Squash rackets range from roughly 100 to 160 grams and come in three categories: power, control, and all-round. For beginners, all-round is almost always the right choice — it forgives mishits, rewards improving technique, and will not hold you back until you are playing at a genuinely advanced level. Resist the temptation to buy the most expensive racket available. A player with good technique and a mid-range racket will consistently beat a player with poor technique and a top-of-the-line frame. What matters is weight and balance. If a racket feels heavy after twenty minutes, it is probably too heavy for you right now.</p><h2>The ball: it matters more than most people realize</h2><p>Squash balls come in different speeds indicated by colored dots. The double yellow dot is the professional ball — it requires significant heat from the game to become playable, which means beginners can feel like they are hitting a rock. Use a single yellow, red, or blue dot ball instead. These generate less heat requirement and bounce more consistently at lower skill levels. Using the wrong ball is one of the most common ways beginners create frustrating experiences of the sport.</p><h2>Shoes: non-negotiable</h2><p>If there is one non-negotiable piece of equipment, it is proper court shoes. Running shoes have wrong soles — they can damage surfaces and do not provide the lateral support squash demands. On a squash court, you are constantly moving sideways, lunging, and changing direction at speed. Court shoes have gum rubber soles that grip without marking, reinforced lateral walls for support, and a low profile for stability in lunges. Buy the best pair you can afford and replace them when the sole wears down.</p><h2>Eyewear: required, not optional</h2><p>Squash is a sport where a ball, racket, or opponent's elbow can reach your face at high speed in a tiny space. Eye injuries in squash, while relatively rare, can be serious and permanent. Protective squash eyewear is inexpensive, not uncomfortable once you are used to it, and provides protection that ordinary glasses do not. Many facilities require eyewear for juniors as standard. Wear it. Always.</p><h2>What you can skip for now</h2><p>Specialist grips, dampeners, vibration absorbers, and specialist bags are optional — especially early on. A replacement overgrip is worth having once the original wears smooth. Beyond that, focus on developing your game before spending money on accessories that will not meaningfully affect your performance at this stage.</p>",
      },
      {
        id: "b04",
        cat: "technique",
        icon: "Blog4",
        title:
          "Understanding the Squash Court: Walls, Lines, and Why Every Inch Matters",
        teaser:
          "The squash court looks simple from outside the glass. Step inside and start playing seriously, and you discover a deeply geometric space designed to reward intelligence.",
        min: "6",
        body: '<p>A standard squash court is 6.4 metres wide and 9.75 metres long. The front wall has three horizontal lines: the tin at the bottom, the service line in the middle, and the out-of-court line at the top. The side walls and back wall have their own out-of-court lines, and the floor has service boxes and a short line that define where serves must land. That is the structure. The geometry inside it is endlessly rich.</p><h2>The tin: the squash net</h2><p>The tin sits 48cm from the floor on the front wall. It makes a distinctive sound when struck — hence the expression "going into the tin." Like the net in tennis, it is the boundary that punishes shots played too low. Unlike a tennis net, it runs along the wall rather than across the court, and the skill of squash is about playing above it while keeping the ball tight enough to the wall to be unattackable.</p><h2>The T: the most important real estate</h2><p>The T is the central junction of the service box lines on the floor. From the T, you can reach any shot played by your opponent with the fewest steps. It is the optimal recovery position after every shot, and controlling the T — positioning yourself there while forcing your opponent to move away from it — is one of the fundamental strategic objectives in squash. Good players return to the T after every shot. Elite players make their opponent work as hard as possible not to return to the T.</p><h2>The side walls: your most underused allies</h2><p>New players often ignore the side walls, treating them as obstacles. But in squash, the side walls are an integral part of the game. A ball played tight along the side wall — almost scraping it — is extremely difficult to return because your opponent cannot get their racket between the ball and the wall for a full swing. The back corners, where back wall and side wall meet, are among the hardest positions from which to play an attacking shot. Consistently driving the ball into these corners puts your opponent in one of the most difficult positions in squash.</p><h2>The geometry of angles</h2><p>Every squash shot that hits a wall at an angle will leave that wall at the same angle in the opposite direction — the angle of incidence equals the angle of reflection, just as with light off a mirror. This simple geometric principle governs where every ball goes after every shot. Developing an intuitive feel for these angles is what separates players who place the ball deliberately from those who hope for the best. Spend solo time hitting at different angles to the front wall and observing where the ball ends up. This understanding will become instinctive within months of focused practice.</p>',
      },
      {
        id: "b05",
        cat: "technique",
        icon: "Blog5",
        title:
          "Squash Rules Simplified: Everything You Need to Play Your First Match",
        teaser:
          "The rules of squash have a reputation for being complicated. But they are built on a simple foundation, and understanding them transforms your experience of the sport.",
        min: "5",
        body: "<p>Both players take turns hitting a rubber ball against the front wall, above the tin and below the out-of-court line. The ball can hit the side walls and back wall during play, but must always reach the front wall without bouncing on the floor first. You lose a point if the ball bounces twice before you reach it, if your shot hits the tin or goes out, or if you fail to return the ball to the front wall. That is the game at its essence.</p><h2>Scoring</h2><p>Modern squash uses Point-a-Rally (PAR) scoring to 11 points. Either player can score on any rally, regardless of who served — the same system used in badminton. Games are typically best of five, with players switching ends between games. If a game reaches 10-10, the receiver chooses to play to 11 or 12 — and whichever is chosen, the player must win by two clear points.</p><h2>Serving</h2><p>The player who wins the first rally chooses to serve first. To serve: have at least one foot inside the service box, hit the ball directly to the front wall between the service line and the out-of-court line, and have the ball land in the opposite back quarter of the court on its first bounce. Unlike tennis, there is only one serve in squash. A fault costs you the point immediately.</p><h2>Lets and strokes</h2><p>Because both players share the court simultaneously, the rules include provisions for interference. A let means the rally is replayed — no point awarded. A stroke means the non-offending player wins the point immediately. A let is awarded when a player is genuinely impeded but would not clearly have won the rally. A stroke is awarded when interference occurs on a ball that would have been a winner, or when the interference creates an injury risk. Both players are entitled to a full, unobstructed swing at the ball. If your opponent is in the way of your swing, you are entitled to ask for a let. Understanding your right to a full swing is essential.</p><h2>Freedom of swing</h2><p>This is the principle behind most let and stroke decisions. Players who crowd the T aggressively sometimes create interference not by blocking the ball but by blocking the swing. Your right to a full swing is protected by the rules, and enforcing that right — calmly, clearly, without frustration — is part of becoming a complete squash player.</p>",
      },
      {
        id: "b06",
        cat: "fitness",
        icon: "Blog6",
        title: "Fitness for Squash: The Training Your Body Actually Needs",
        teaser:
          "Squash is one of the most physically demanding sports on earth. Here is how to build the specific fitness foundation that lets you play it at your best.",
        min: "9",
        body: "<p>A competitive squash match can burn over 1,000 calories per hour and requires extraordinary combinations of speed, endurance, agility, strength, and coordination. The fitness demands of squash are uniquely holistic, and training specifically for them is what separates players who get better from players who just get tired.</p><h2>What squash actually demands</h2><p>Squash is an interval sport — bursts of explosive, multi-directional movement separated by short recovery periods. A rally can last from two seconds to two minutes, and you may play fifty or sixty rallies in a single game. Your cardiovascular system needs both the anaerobic capacity to explode through a long rally and the aerobic base to recover quickly between rallies. Both matter. Neglecting either limits your game significantly.</p><h2>Building your aerobic base</h2><p>The aerobic base is your engine — the foundation on which all other squash fitness sits. Players with a strong aerobic base recover faster between rallies, maintain their movement quality later in matches, and make clearer tactical decisions when tired. Three to four sessions per week of steady-state running at a conversational pace will build your aerobic base over six to eight weeks of consistent training. Cycling and swimming work equally well if you need lower-impact alternatives.</p><h2>Interval training</h2><p>Intervals train the specific demand of squash — the ability to work hard, recover briefly, and work hard again, repeatedly, without degrading your movement quality. A simple protocol: six sets of 400-metre runs at 80-85% of maximum effort, with 90 seconds of walking recovery between sets. For squash-specific intervals, court ghosting at high intensity — 40 seconds of maximum-effort ghosting followed by 20 seconds of rest, repeated eight to ten times — is one of the most effective conditioning tools available.</p><h2>Strength: the underrated foundation</h2><p>Most squash players underestimate how much strength matters. Not bodybuilder strength — functional strength in the legs, core, and shoulder girdle that allows you to execute technically correct shots from difficult positions without breaking down under fatigue. Prioritize single-leg exercises that mimic the demands of court movement: lunges, split squats, single-leg Romanian deadlifts. Add core work — planks, rotational movements — that builds the stability your swing depends on. Two strength sessions per week alongside on-court training makes a significant difference.</p><h2>A practical weekly structure</h2><p>For a developing squash player: two to three court sessions, one or two strength sessions, one interval run, and daily mobility work. Rest is as important as training — it is during recovery that adaptation happens. Sleep, hydration, and nutrition are training decisions as much as exercise choice.</p>",
      },
      {
        id: "b07",
        cat: "mindset",
        icon: "Blog7",
        title:
          "Mental Endurance: How Champions Stay Composed When Everything Goes Wrong",
        teaser:
          "The physical battle in squash is real. But the mental battle — the one happening inside your own head — is often the one that decides the match.",
        min: "8",
        body: "<p>Every squash player has had the experience of being physically capable of winning a match and losing it anyway. Not because their shots stopped working. Not because their fitness gave out. Because something invisible, internal, and impossible to point to on any training plan just wasn't there. The mental side of squash is not a secondary concern. For players who have the physical tools to compete, it is often the primary one.</p><h2>The mental demands of squash</h2><p>Squash is a game of continuous decision-making under physical pressure, compressed into a tiny shared space with nowhere to hide. Every rally demands a rapid sequence of reads: where is my opponent, where is the ball going, what is the right shot, how much space do I have? These decisions are made in fractions of a second, often while you are lunging at full extension, and the quality of those decisions under fatigue and pressure separates good players from great ones.</p><h2>The single point: the most important mental principle</h2><p>One of the most powerful mental frameworks in squash — used explicitly by coaches at the highest level — is the concept of the single point. At any moment in a match, the only point that matters is the next one. Not the game score. Not the match score. Not the point you just lost or the brilliant winner you just hit. The next point. This sounds simple. In practice, it is genuinely hard. Human beings are wired to think about context — what came before, what it means, what is at stake. Squash rewards the player who can disengage from all of that and bring full attention back to the only thing that can be influenced: the next rally.</p><h2>Dealing with momentum shifts</h2><p>Every squash match has momentum — stretches where one player seems to be winning every point. When momentum is against you, the worst thing you can do is speed up. Many players, when losing several points in a row, start rushing — serving faster, hitting before they are ready, moving reactively rather than proactively. This compounds the problem. When momentum shifts against you, slow down deliberately. Take the maximum time allowed between points. Bounce the ball before serving. Breathe. Reset. This is not stalling — it is the legitimate use of the pause between rallies to interrupt a momentum pattern that is working against you.</p><h2>Building mental toughness</h2><p>Mental toughness in squash is built the same way physical fitness is — through deliberate, consistent training. Play practice matches where you deliberately put yourself in pressure situations. Ask a training partner to simulate specific score lines. Reflect after losses on what mental patterns cost you points — not the technical shots, but the emotional decisions. Over time, this reflection builds the self-awareness that is the foundation of mental resilience.</p>",
      },
      {
        id: "b08",
        cat: "fitness",
        icon: "Blog8",
        title:
          "Recovery, Stretching, and Injury Prevention: Staying Healthy for the Long Game",
        teaser:
          "The best investment a squash player can make is staying healthy. Here is an honest guide to keeping your body capable of what the sport demands.",
        min: "7",
        body: "<p>Ask any squash player who has been sidelined by injury what they wish they had done differently, and the answer is almost always the same: stretched more, recovered better, listened to their body earlier. The gap between players who stay healthy and those who don't is almost entirely about habits outside the court.</p><h2>The most common squash injuries and why they happen</h2><p>Ankle sprains are the most common acute injury in squash. The combination of rapid directional changes, narrow spaces, and occasional wall contact creates real ankle risk. Proper court shoes, adequate ankle flexibility, and situational awareness are the three most effective preventions. Knee injuries — particularly patellar tendinopathy — develop from repetitive lunging without adequate strength and flexibility in the surrounding muscles. Shoulder injuries typically develop from overuse in players who train hard without adequate recovery or who have tight chest and shoulder muscles restricting their swing.</p><h2>Before you play: the warm-up that actually matters</h2><p>A proper squash warm-up is not static stretching — it is dynamic movement that gradually raises your heart rate and prepares your joints for the demands of the game. Ten minutes of dynamic warm-up: leg swings forward and sideways (10 each per leg), hip circles (10 each direction), arm circles, lateral shuffles across the court (5 lengths), high knees and butt kicks (2 court lengths each), and slow deliberate lunges into each corner.</p><h2>After you play: the stretching that actually helps</h2><p>Static stretching after play — when muscles are warm — is where flexibility improvements are made. Hold each stretch for 45 to 60 seconds and breathe into it. Prioritize: hip flexor stretch (lunge position, 60 seconds each side), hamstring stretch (seated, reaching toward foot), calf stretch (against wall, heel down, 45 seconds), shoulder cross-body stretch, thoracic rotation, and quad stretch.</p><h2>Sleep: the most undervalued recovery tool</h2><p>Everything your body repairs after training happens during sleep. Connective tissue regenerates. Glycogen stores refill. Neurological patterns consolidate. A player who trains consistently but sleeps five hours a night is not recovering — they are accumulating fatigue. Seven to nine hours of quality sleep per night is not a luxury for a developing athlete. It is training.</p><h2>When to stop</h2><p>The single most important injury-prevention skill in squash is knowing when to stop. Playing through sharp joint pain, a pulling muscle sensation, or discomfort that worsens during a session is not toughness — it is poor risk management. Most serious overuse injuries begin as small discomforts that were ignored. When something feels genuinely wrong, stop and seek professional advice.</p>",
      },
      {
        id: "b09",
        cat: "fitness",
        icon: "Blog9",
        title: "Nutrition for Squash: Fuelling a High-Performance Body",
        teaser:
          "What you eat before, during, and after squash directly affects how you perform, how quickly you recover, and how consistently you can train. Here is what actually matters.",
        min: "7",
        body: "<p>Squash is one of the most physically demanding sports in the world, and the body that plays it well needs genuine, thoughtful nutrition — not supplements and shortcuts, but real food, adequate hydration, and an understanding of what your body needs at each stage.</p><h2>What a squash player's body actually needs</h2><p>Squash is primarily fuelled by carbohydrates. The explosive, high-intensity efforts of a competitive match draw heavily on glycogen — the stored form of carbohydrate in your muscles and liver. A player who is glycogen-depleted will feel it clearly: heavy legs, slowing movements, decision-making that deteriorates faster than it should. Maintaining adequate carbohydrate intake is not optional for players who want to train and compete consistently.</p><p>Protein is the building block of muscle repair. After every hard session, the micro-damage in your muscles begins to repair — and it needs protein to do so efficiently. Twenty to thirty grams of quality protein within 90 minutes of finishing a session significantly accelerates this process. Eggs, chicken, fish, legumes, and dairy all serve the purpose well — no specialist supplements required.</p><h2>Before a session</h2><p>A meal 90 minutes to two hours before a session should be moderate in carbohydrates, low in fat, and moderate in protein. Grilled chicken with rice and vegetables, pasta with a light sauce, or toast with eggs. Avoid high-fat meals close to play — fat slows gastric emptying and causes discomfort during intense exercise. For sessions that fall less than an hour after eating, a small snack — banana, dates, a sports drink — provides a quick energy top-up.</p><h2>During a session: hydration above all else</h2><p>A squash court is hot and enclosed. Dehydration of as little as 2% of body weight demonstrably reduces both physical performance and cognitive function — which in squash means slower movement and worse tactical decisions. Sip water between games and throughout longer training sessions. For sessions lasting over 90 minutes, an electrolyte drink provides sodium and potassium replacement that plain water does not.</p><h2>After a session: the recovery window</h2><p>The 30 to 90 minutes after a hard session are the most critical nutritional window for recovery. Your muscles are primed to absorb nutrients and begin repair. A combination of carbohydrates (to replenish glycogen) and protein (to begin muscle repair) taken during this window speeds recovery noticeably. Rice and chicken, a protein shake with a banana, or Greek yogurt with fruit all work well.</p>",
      },
      {
        id: "b10",
        cat: "mindset",
        icon: "Blog10",
        title: "Solo Training and the Discipline of Practicing Alone",
        teaser:
          "Some of the most important progress in squash happens when there is no opponent, no coach, and no one watching. Here is how to use solo court time well.",
        min: "6",
        body: '<p>There is a particular kind of squash player who never improves beyond a certain level despite playing regularly. They hit with the same partners, run the same game patterns, make the same mistakes — and because they are competing rather than practicing, those mistakes never get fixed. Then there is the player who books court time alone, identifies specific technical issues in their game, and builds them painstakingly, one shot at a time, in the quiet of an empty court. These players improve at a different rate entirely.</p><h2>What solo training is actually for</h2><p>Solo court time serves a different purpose than match play and even coached sessions. In a match, you are making decisions under pressure and working with whatever tools you have. In a solo session, you are extending those tools — rebuilding techniques, automating patterns, and creating the physical memory of shots that you want to be able to call on automatically when the match is on the line. In a match, you cannot afford to think consciously about your swing. It needs to happen automatically. Solo training is how you build that memory.</p><h2>The boast-drive combination: the foundation of solo practice</h2><p>Hit a boast — a shot into the side wall that travels to the front wall and dies low in the front corner. Walk to the front corner. Hit a straight drive back down the wall. Walk to where the drive lands, hit another boast. Repeat. At first this feels slow and mechanical. That is exactly the point. You are ingraining the mechanics of two essential shots at a pace that allows you to focus on technique rather than reaction. Over weeks of practice, the mechanics become automatic. Then you can start varying the pace, the angle, the pace of movement between shots.</p><h2>Straight drives: the most important shot to practice</h2><p>The straight drive down the wall — keeping the ball tight to the side wall, landing just past the service box, dying in the back corner — is the bread and butter of squash. Not glamorous. The basis of everything. Practice it on both sides until your arm is tired. Then practice it some more. The player who can consistently hit a tight straight drive has a weapon that is genuinely difficult to attack under pressure.</p><h2>Setting intentions before solo sessions</h2><p>The most common mistake in solo training is aimlessness. Before every solo session, decide what you are working on. Not five things — one thing, maybe two. "Today I am working on my backhand straight drive until it consistently lands in the back quarter." That specificity, maintained for 45 minutes, creates more improvement than three hours of unfocused hitting.</p>',
      },
      {
        id: "b11",
        cat: "community",
        icon: "Blog11",
        title:
          "Youth, Squash, and the Quiet Power of a Sport That Believes in You",
        teaser:
          "What happens to a young person who is handed a racket and told this court belongs to them? More than most people realize — and it starts on the very first day.",
        min: "7",
        body: "<p>There is a moment that coaches who work with young, first-time squash players describe in remarkably similar terms. It is the moment — sometimes in the first session, sometimes after three or four — when something shifts in a young player's body language. The shoulders drop from their ears. The expression changes from defensive uncertainty to something more focused, more present. They are not thinking about what they look like, or what people think, or whether they belong here. They are thinking about the ball. This moment is what community squash initiatives like Manifest Squash are built around.</p><h2>What squash gives young people that other sports sometimes don't</h2><p>Squash is a sport of extraordinary individual accountability. You cannot hide in a team. There is no one to blame for a missed shot, no position to retreat to when pressure is on. On a squash court, you are alone with your decisions, your movement, your mental state — and those decisions have immediate, visible consequences. This accountability, in the right environment, is not frightening. It is clarifying. Many young players discover something on a squash court that they struggle to find elsewhere: a clear, honest feedback loop between effort, focus, and outcome.</p><p>The sport also builds a particular kind of social confidence — not the performance of confidence, but the quieter, more durable version that comes from knowing you can handle pressure. Players who have competed in squash have sat in the fifth game with everything on the line and found a way to play the next point. That experience does not stay on the court.</p><h2>The community dimension</h2><p>Squash has always been a sport with a strong social fabric — players who know each other, who watch each other's matches, who maintain relationships through the shared language of the game for decades. This community is genuinely warm, and when it is opened up to young people from backgrounds historically excluded from it, the impact is disproportionate. To be welcomed into a community of people who have something in common with you, who know how hard the sport is, who remember their own first sessions — that is a form of belonging that is hard to manufacture and impossible to fake.</p><h2>The leadership dimension</h2><p>The young people who develop furthest in initiatives like Manifest Squash do not just become better squash players. They become more confident communicators. More comfortable with discomfort. More capable of setting goals and working toward them with discipline over time. They learn to lose and come back. They learn to win without complacency. They learn to show up, consistently, for something they believe in. These are leadership qualities. They show up in college applications, in interviews, in the moments that define early careers.</p>",
      },
      {
        id: "b12",
        cat: "community",
        icon: "Blog12",
        title:
          "The Value of Squash as a Sport: Why This Game Is Worth Your Life",
        teaser:
          "Squash is not just a game. For the people who play it seriously, it is a framework for living. And the evidence for this runs deeper than most people know.",
        min: "8",
        body: "<p>People who play squash seriously tend to have a particular quality about them. A kind of quiet, self-directed intensity. A comfort with pressure. An ability to reset after setbacks that people who know them sometimes remark on without knowing exactly where it comes from. It comes from the court. From the thousands of hours on the court that shaped the person they became.</p><h2>Squash as a laboratory for life skills</h2><p>Every squash match is a compressed experiment in the qualities that determine success outside sport. Decision-making under pressure: you have a fraction of a second to choose a shot in every rally, and the wrong decision costs you immediately. Emotional regulation: you can be angry after losing a point or a disputed let, but anger on court is almost always counterproductive. Patience and strategy: the player who waits for the right opportunity, who does not force the game, who builds their attacks intelligently, wins more often than the one who plays brilliantly and impulsively.</p><p>These qualities do not transfer automatically from the court to other areas of life — but the experience of developing them in the high-stakes, compressed context of a squash match creates a reference point. A memory of having done it before. And memory of competence, once established, has a remarkable tendency to generalize.</p><h2>The college pathway</h2><p>Squash has a unique relationship with selective universities in the United States and internationally. Many of the country's most prestigious institutions — Ivy League schools, small liberal arts colleges, competitive universities — maintain robust squash programmes and actively recruit squash players. For a young player with genuine competitive ability, squash can open academic doors that might otherwise remain closed. This reflects the genuine alignment between the values squash develops and the values universities seek: a student who has trained consistently, competed with discipline and resilience, and demonstrated the personal organization required to balance athletics and academics at a serious level.</p><h2>The international dimension</h2><p>Squash is genuinely international in a way that most American sports are not. The PSA World Tour takes players to competitions across five continents. The culture of the sport connects players from Pakistan to Egypt, from England to the United States, from Malaysia to South Africa, through a shared language of play. For young players who engage with squash seriously, the sport offers a pathway into an international community that is both accessible and deeply enriching.</p><h2>The lifelong dimension</h2><p>Perhaps the most compelling thing about squash is that you can play it your entire life. The skills developed early — tactical thinking, court sense, movement efficiency — sustain play at an enjoyable level long after the explosive athleticism of youth has passed. A sport you can play for sixty years, in countries all over the world, with people from every background, that makes you healthier, smarter, and more resilient in the process — this is not just a game. It is a lifelong investment in who you become.</p>",
      },
      {
        id: "b13",
        cat: "mindset",
        icon: "Blog13",
        title:
          "Match Preparation and Mindset: What the Hours Before a Match Actually Decide",
        teaser:
          "The outcome of a squash match is often determined before the first serve. Here is how to approach match preparation with the intentionality it deserves.",
        min: "7",
        body: "<p>Every competitive squash player eventually learns that the hours before a match matter — not in any superstitious sense, but in the practical sense that what you do, eat, think, and feel in the lead-up to competition directly affects your physical readiness and mental state when the first serve is hit. Match preparation is a skill, and like all skills in squash, it improves with deliberate attention.</p><h2>The night before</h2><p>The night before a match, the most important things are sleep and nutrition — in that order. No tactical preparation or visualization exercise will compensate for arriving at a competition on five hours of sleep and an empty stomach. Eight hours the night before a match is more valuable than almost any other preparation you can do. Eat a normal, familiar dinner. This is not the time to experiment with new foods or try a protocol you read about online. Familiar food, adequate carbohydrates, a normal evening routine. Routine calms the nervous system, which is already primed to over-activate as competition approaches.</p><h2>On the day of a match</h2><p>Eat a real meal two to three hours before competition — something you have eaten before matches before, that you know sits well, and that provides adequate carbohydrates and protein. In the 30 to 60 minutes before a match, a small snack (banana, dates, sports drink) provides a final energy top-up without digestive risk. Hydrate consistently throughout the day. Small, regular amounts of water throughout the day are far more effective than large volumes immediately before play.</p><h2>The warm-up</h2><p>A proper physical warm-up should take 15 to 20 minutes and progress from low-intensity dynamic movement through increasing intensity. Arrive at the first rally with your heart rate elevated, joints mobile, and reflexes sharp — not exhausted before the match begins. The mental warm-up is equally important and often neglected. Find five to ten quiet minutes to do nothing but focus. Breathe slowly and deliberately. Recall matches where you played well and the specific feelings associated with that state. Remind yourself of the tactical approach you have decided on. Arrive at the court not as someone hoping for a good performance but as someone who has prepared for one.</p><h2>During the match: adjusting in real time</h2><p>Matches rarely go exactly as prepared. Be ready to adapt. If your tactical plan is not working, change one element at a time — not everything simultaneously. Between games, use the 90-second interval actively: towel off, drink water, breathe, and ask yourself one honest question: what adjustment will give me the best chance in this next game? Then commit to it fully until the last point is played.</p>",
      },
      {
        id: "b14",
        cat: "gear",
        icon: "Blog14",
        title: "Choosing Your First Squash Racket: An Honest Guide",
        teaser:
          "The market is full of options and convincing marketing. Here is what actually matters when choosing your first squash racket — and what you can safely ignore.",
        min: "5",
        body: '<p>The squash racket market has a problem that affects almost every sport: significant gap between what marketing copy describes and what actually makes a difference for most players. Lightweight frames. Aerodynamic throat designs. Power zones and sweet spots. Much of this language is real in its specifics and irrelevant in its application to players who are not competing at an elite level.</p><h2>Weight: the most important factor</h2><p>Squash rackets range from approximately 90 to 170 grams. For most developing players, a racket in the 120 to 145 gram range offers the best balance between control and maneuverability. The single most reliable test: after 20 minutes of hitting, does your wrist or forearm feel strained? If it does, the racket is likely too heavy. Discomfort is feedback. Listen to it.</p><h2>Balance: head-heavy vs head-light</h2><p>A head-heavy racket generates more power from less swing. A head-light racket gives more control and maneuverability, requiring the player to generate their own power through technique. For beginners, a slightly head-heavy or evenly balanced racket is more forgiving. For experienced players who have developed good technique and want more control, a head-light frame offers significant advantages.</p><h2>String tension</h2><p>Factory stringing on most rackets comes at around 24-28 lbs. Lower tensions (24 lbs and below) give a larger sweet spot and more power — better for beginners. Higher tensions (28+ lbs) give more control and feedback — better for advanced players with the technique to use it. Visit a stringer, explain your level, and ask for a recommendation specific to your game.</p><h2>What to ignore</h2><p>Graphite composition percentages. Aerodynamic frame geometries. Named "technologies" in the throat or beam. These are differentiators at the very highest level of competitive play. For club and developing players, the physical feel of the racket in your hand matters infinitely more than any specification. Go to a squash pro shop, not an online retailer. Hold rackets. Swing them. Ask to demo. Describe your level honestly. Buy the racket that feels like part of your arm.</p>',
      },
      {
        id: "b15",
        cat: "community",
        icon: "Blog15",
        title:
          "What It Means to Open a Door: The Real Impact of Community Squash",
        teaser:
          "Community squash initiatives change individual lives. But the impact goes further than that — and understanding why is essential to understanding what Manifest Squash is building.",
        min: "8",
        body: "<p>There is a question that gets asked about community sports initiatives: does it actually work? Does providing access to squash — a sport with an expensive history and an exclusive reputation — genuinely change things for young people from backgrounds where that sport was never offered? The answer, based on years of evidence from programmes like SquashBusters, Urban Squash, and dozens of community initiatives around the world, is unambiguous: yes. It works. And it works in ways that ripple outward in ways that are genuinely hard to fully account for.</p><h2>The direct impact: what happens to young players</h2><p>The most direct impact of community squash is on the individual young people who participate. Research consistently shows measurable improvements in academic engagement, self-reported confidence, disciplinary outcomes, and long-term educational attainment among participants in sustained community squash programmes. These are not marginal effects — they are meaningful, documented, and replicable across different populations and geographies. The combination of physical challenge, skill development, social connection, mentorship relationships, and the experience of setting and achieving goals through consistent effort creates conditions for growth that are unusually comprehensive. The court becomes a classroom, and what is learned there transfers.</p><h2>The ripple impact: what happens to the sport</h2><p>Community squash initiatives do not just change individual young people. They change the sport. Every junior player who enters squash through a community programme and goes on to compete, coach, or stay involved diversifies a sport that has historically been homogeneous. They bring new perspectives, new playing styles, and new energy. They become role models for the next wave of young players from similar backgrounds who see, for the first time, someone who looks like them playing a sport they might otherwise have written off as not for them. A sport that grows its talent base by accessing the entire population rather than a privileged fraction of it will find better players, develop better coaches, and build a more vibrant competitive culture over time.</p><h2>The vision worth building toward</h2><p>The long-term vision of community squash — the one that initiatives like Manifest Squash are building toward, one session at a time — is a squash world that looks like the world it exists within. Diverse. Dynamic. Genuinely open. Where the barriers between talent and access have been replaced by coaches who showed up, clubs that opened their doors, and young people who discovered that this sport was waiting for them all along. That is what it means to open a door. Not just for one young person, in one session. But for a generation of young players who will, in time, open more doors themselves. That is what it means to Manifest.</p>",
      },
    ],
    videos: [
      {
        id: "v1",
        ytid: "7gtkwDIxO6A",
        title: "10 Points Ghosting Drill",
        desc: "A full 10-point ghosting sequence for court coverage and movement conditioning. Used in every Manifest Squash training session.",
        cat: "Training",
        credits: "Manifest Squash / SquashGhostingX",
        visible: true,
      },
      {
        id: "v2",
        ytid: "U52zeGOXJvw",
        title: "6 Points Ghosting Drill",
        desc: "A focused 6-point ghosting drill to build T-position efficiency and recovery. Ideal for players at every level building court awareness.",
        cat: "Training",
        credits: "Manifest Squash / SquashGhostingX",
        visible: true,
      },
      {
        id: "v3",
        ytid: "WXNJNci6hfo",
        title: "10 Points Ghosting — Advanced",
        desc: "Advanced variation of the 10-point sequence. Alternate angles and footwork patterns for court coverage under match conditions.",
        cat: "Development",
        credits: "Manifest Squash / SquashGhostingX",
        visible: true,
      },
      {
        id: "v4",
        ytid: "j5CypiAZpoc",
        title: "6 Points Ghosting — Match Focus",
        desc: "Match-focused variation of the 6-point drill. Sharper turns and recovery timing that builds the precise movement used in competitive play.",
        cat: "Development",
        credits: "Manifest Squash / SquashGhostingX",
        visible: true,
      },
    ],
    gallery: [
      {
        id: "ph1",
        title: "Youth Session at Partner Club",
        caption: "Community coaching session",
        cat: "Sessions",
        visible: true,
      },
      {
        id: "ph2",
        title: "Young Players in Action",
        caption: "First-time players discovering squash",
        cat: "Youth",
        visible: true,
      },
      {
        id: "ph3",
        title: "Coach & Mentor Meeting",
        caption: "One-on-one mentorship in progress",
        cat: "Mentorship",
        visible: true,
      },
      {
        id: "ph4",
        title: "Equipment Distribution",
        caption: "Providing free gear to every participant",
        cat: "Community",
        visible: true,
      },
      {
        id: "ph5",
        title: "Group Training Session",
        caption: "Pop-up camp participants training",
        cat: "Sessions",
        visible: true,
      },
      {
        id: "ph6",
        title: "Community Squash Day",
        caption: "Quarterly community gathering",
        cat: "Events",
        visible: true,
      },
      {
        id: "ph7",
        title: "One-on-One Coaching",
        caption: "Personalised coaching in action",
        cat: "Coaches",
        visible: true,
      },
      {
        id: "ph8",
        title: "Tournament Preparation",
        caption: "Players getting ready to compete",
        cat: "Youth",
        visible: true,
      },
    ],
    programs: [
      {
        id: "p1",
        num: "01",
        title: "Foundation Programme",
        eyebrow: "Introduction · All Levels · Free",
        desc: "Introduction to squash — grip, swing, movement, discipline.",
        pills: [
          "Ages 8+",
          "Free",
          "Equipment Provided",
          "Registration Required",
        ],
        visible: true,
      },
      {
        id: "p2",
        num: "02",
        title: "Skills Development",
        eyebrow: "Technical · Structured · Progressive",
        desc: "Technical refinement, structured training, competitive introduction.",
        pills: ["Ages 10+", "Free", "Registration Required"],
        visible: true,
      },
      {
        id: "p3",
        num: "03",
        title: "Mentorship & Guidance",
        eyebrow: "One-on-One · Long-Term · Life Skills",
        desc: "Structured mentorship by world-class coaches.",
        pills: ["Ages 10–21", "Ongoing", "Application Required"],
        visible: true,
      },
      {
        id: "p4",
        num: "04",
        title: "Elite Coaching Clinics",
        eyebrow: "Elite · Small Groups · Limited Places",
        desc: "Championship-level training in small groups.",
        pills: [
          "Small Groups",
          "Free",
          "Limited Places",
          "Registration Required",
        ],
        visible: true,
      },
      {
        id: "p5",
        num: "05",
        title: "Tournament Exposure",
        eyebrow: "Competitive · Real Tournaments",
        desc: "Structured pathways to compete in real squash tournaments.",
        pills: ["Competitive", "Tournament Entry", "Application Required"],
        visible: true,
      },
      {
        id: "p6",
        num: "06",
        title: "Competitive Skills Clinic",
        eyebrow: "Match Play · Tactical",
        desc: "Match play focus, tactical development, tournament preparation.",
        pills: ["Match Play", "Tactics", "Registration Required"],
        visible: true,
      },
      {
        id: "p7",
        num: "07",
        title: "Performance Programme",
        eyebrow: "Advanced · College Pathways",
        desc: "Advanced training, college pathways, elite coaching access.",
        pills: ["Advanced Level", "Application Required"],
        visible: true,
      },
      {
        id: "p8",
        num: "08",
        title: "Ambassador Programme",
        eyebrow: "Give Back · Lead · Community",
        desc: "Advanced players who give back — mentoring the next cohort.",
        pills: ["Ages 16–21", "Leadership", "Community"],
        visible: true,
      },
    ],
    sponsors: [],
  });
})();
