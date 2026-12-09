import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { getDb } from './db.js';
import {
  EDITIONS,
  IN_THE_NEWS_ITEMS,
  LANGUAGES,
  NAV_LEFT_RAILS,
  SEED_POLL,
  slugify,
} from './seedData.js';
import { fetchCategoryFeed, fetchMegaMenuStories, getEditionWeather } from './feeds.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.resolve(__dirname, '..', 'dist');

function parseCookies(req) {
  const header = req.headers.cookie || '';
  const map = {};
  for (const part of header.split(';')) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    const k = part.slice(0, idx).trim();
    const v = part.slice(idx + 1).trim();
    if (k) {
      try {
        map[k] = decodeURIComponent(v);
      } catch {
        map[k] = v;
      }
    }
  }
  return map;
}

function getOrCreateClientToken(req, res) {
  const cookies = parseCookies(req);
  if (cookies.toni_cid && /^[a-zA-Z0-9_-]{12,64}$/.test(cookies.toni_cid)) {
    return cookies.toni_cid;
  }
  const token = crypto.randomBytes(16).toString('hex');
  res.setHeader(
    'Set-Cookie',
    `toni_cid=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${60 * 60 * 24 * 365}`
  );
  return token;
}

function getSessionUser(db, req) {
  const cookies = parseCookies(req);
  const token = cookies.toni_session;
  if (!token) return null;
  const row = db
    .prepare(
      `SELECT a.id, a.email, a.display_name, a.plan, a.preferred_edition, a.preferred_language, a.preferred_source
       FROM sessions s
       JOIN reader_accounts a ON a.id = s.account_id
       WHERE s.token = ? AND s.expires_at > datetime('now')`
    )
    .get(token);
  return row || null;
}

function getClientPrefs(req, user) {
  const cookies = parseCookies(req);
  let cookiePrefs = {};
  if (cookies.toni_prefs) {
    try {
      cookiePrefs = JSON.parse(cookies.toni_prefs);
    } catch {
      cookiePrefs = {};
    }
  }
  const edition = user?.preferred_edition || cookiePrefs.edition || 'IN';
  const language = user?.preferred_language || cookiePrefs.language || 'English';
  const preferredSource =
    user !== null
      ? Boolean(user.preferred_source)
      : Boolean(cookiePrefs.preferredSource);
  return { edition, language, preferredSource };
}

function formatArticleRow(row) {
  if (!row) return null;
  let body = [];
  try {
    body = JSON.parse(row.body_json || '[]');
  } catch {
    body = row.synopsis ? [row.synopsis] : [];
  }
  return {
    id: row.id,
    slug: row.slug,
    category: row.category,
    subCategory: row.sub_category || row.category,
    title: row.title,
    synopsis: row.synopsis,
    body,
    image: row.image_url || '/images/hero-civic-dome.jpg',
    badgeType: row.badge_type || null,
    badgeText: row.badge_text || null,
    author: row.author || 'TONI Editorial Desk',
    city: row.city || null,
    edition: row.edition || 'IN',
    publishedAt: row.published_at,
    sourceType: row.source_type || 'seed',
    sourceUrl: row.source_url || null,
    views: Number(row.views || 0),
    isBreaking: Boolean(row.is_breaking),
    isLead: Boolean(row.is_lead),
  };
}

function getPollState(db, clientToken) {
  const poll = db.prepare(`SELECT * FROM polls WHERE is_active = 1 LIMIT 1`).get();
  if (!poll) return null;
  const options = db
    .prepare(`SELECT id, label, votes FROM poll_options WHERE poll_id = ? ORDER BY sort_order ASC`)
    .all(poll.id);
  const existingVote = clientToken
    ? db
        .prepare(`SELECT option_id FROM poll_votes WHERE poll_id = ? AND voter_token = ?`)
        .get(poll.id, clientToken)
    : null;
  return {
    id: poll.id,
    question: poll.question,
    options,
    userVote: existingVote?.option_id || null,
  };
}

export function createApp(db = getDb()) {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '256kb' }));

  app.use((req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'SAMEORIGIN');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  app.get('/api/health', (req, res) => {
    const count = db.prepare(`SELECT COUNT(*) AS cnt FROM articles`).get().cnt;
    res.json({ ok: true, articles: count, timestamp: new Date().toISOString() });
  });

  app.get('/api/bootstrap', async (req, res, next) => {
    try {
      const clientToken = getOrCreateClientToken(req, res);
      const user = getSessionUser(db, req);
      const prefs = getClientPrefs(req, user);
      const editionCode = (req.query.edition || prefs.edition || 'IN').toUpperCase();

      const [weatherList, topArticles] = await Promise.all([
        Promise.all(EDITIONS.map((ed) => getEditionWeather(db, ed.code))),
        fetchCategoryFeed(db, 'top', { limit: 6 }),
      ]);

      const activeWeather =
        weatherList.find((w) => w.edition === editionCode) || weatherList[0];

      const poll = getPollState(db, clientToken);
      const communityPosts = db
        .prepare(`SELECT id, author_name AS authorName, topic, content, likes, created_at AS createdAt FROM community_posts ORDER BY id DESC LIMIT 12`)
        .all();

      const breakingArticle = topArticles[0]
        ? formatArticleRow(topArticles[0])
        : null;

      res.json({
        editions: EDITIONS.map((ed) => {
          const w = weatherList.find((item) => item.edition === ed.code);
          return {
            code: ed.code,
            label: ed.label,
            city: ed.city,
            temp: w ? w.tempFormatted : `${ed.fallbackTemp}°C`,
            condition: w?.condition || 'Partly Cloudy',
            weatherCode: w?.weatherCode ?? 2,
          };
        }),
        languages: LANGUAGES,
        navLeftRails: NAV_LEFT_RAILS,
        inTheNews: IN_THE_NEWS_ITEMS,
        activeWeather,
        breakingNews: {
          badge: 'Now Playing',
          id: breakingArticle?.id || 'lead-1',
          slug: breakingArticle?.slug || 'lead-1',
          headline:
            breakingArticle?.title ||
            'Constitutional Bench reviews reservation ceiling rules; states submit compliance timelines',
        },
        tickers: [
          { label: 'SENSEX', value: '81,420', delta: '+0.42%' },
          { label: 'NIFTY 50', value: '24,890', delta: '+0.38%' },
        ],
        cricketLiveBadge: 'IND 284/4 · Day 2 Live',
        poll,
        communityPosts,
        preferences: prefs,
        user: user
          ? {
              id: user.id,
              email: user.email,
              displayName: user.display_name,
              plan: user.plan,
            }
          : null,
      });
    } catch (err) {
      next(err);
    }
  });

  app.get('/api/weather', async (req, res, next) => {
    try {
      const edition = String(req.query.edition || 'IN').toUpperCase();
      const weather = await getEditionWeather(db, edition);
      res.json(weather);
    } catch (err) {
      next(err);
    }
  });

  app.get('/api/home', async (req, res, next) => {
    try {
      const [
        topRaw,
        worldRaw,
        businessRaw,
        techRaw,
        cricketRaw,
        sportsRaw,
        entertainmentRaw,
        autoRaw,
        lifestyleRaw,
        scienceRaw,
        cityRaw,
        toniPlusRaw,
      ] = await Promise.all([
        fetchCategoryFeed(db, 'top', { limit: 24 }),
        fetchCategoryFeed(db, 'world', { limit: 12 }),
        fetchCategoryFeed(db, 'business', { limit: 12 }),
        fetchCategoryFeed(db, 'tech', { limit: 12 }),
        fetchCategoryFeed(db, 'cricket', { limit: 10 }),
        fetchCategoryFeed(db, 'sports', { limit: 10 }),
        fetchCategoryFeed(db, 'entertainment', { limit: 10 }),
        fetchCategoryFeed(db, 'auto', { limit: 10 }),
        fetchCategoryFeed(db, 'lifestyle', { limit: 12 }),
        fetchCategoryFeed(db, 'science', { limit: 8 }),
        fetchCategoryFeed(db, 'city', { limit: 8 }),
        fetchCategoryFeed(db, 'toni-plus', { limit: 8 }),
      ]);

      const formatList = (list) => list.map(formatArticleRow);
      const top = formatList(topRaw);

      res.json({
        generatedAt: new Date().toISOString(),
        hero: {
          primaryStories: top.slice(0, 2),
          centerSecondary: top.slice(2, 11),
          leftLead: worldRaw[0] ? formatArticleRow(worldRaw[0]) : top[11] || top[0],
          leftItems: top.slice(11, 23).length >= 6 ? top.slice(11, 23) : [...top.slice(11), ...worldRaw.slice(1, 7).map(formatArticleRow)].slice(0, 12),
        },
        sections: {
          world: formatList(worldRaw),
          business: formatList(businessRaw),
          tech: formatList(techRaw),
          cricket: formatList(cricketRaw),
          sports: formatList(sportsRaw),
          entertainment: formatList(entertainmentRaw),
          auto: formatList(autoRaw),
          lifestyle: formatList(lifestyleRaw),
          science: formatList(scienceRaw),
          city: formatList(cityRaw),
          toniPlus: formatList(toniPlusRaw),
        },
      });
    } catch (err) {
      next(err);
    }
  });

  app.get('/api/megamenu/:category', async (req, res, next) => {
    try {
      const category = slugify(req.params.category);
      const sub = String(req.query.sub || '');
      const allowed = new Set(['world', 'business', 'tech', 'cricket', 'sports', 'entertainment', 'tv']);
      if (!allowed.has(category)) {
        return res.status(404).json({ error: 'Unknown mega-menu category' });
      }
      const data = await fetchMegaMenuStories(db, category, sub);
      res.json(data);
    } catch (err) {
      next(err);
    }
  });

  app.get('/api/section/:slug', async (req, res, next) => {
    try {
      const slug = slugify(req.params.slug) || 'india';
      const sub = String(req.query.sub || '').trim();
      const page = Math.max(1, Number(req.query.page || 1));
      const limit = Math.min(40, Math.max(6, Number(req.query.limit || 18)));

      const all = await fetchCategoryFeed(db, slug, { limit: 40 });
      let items = all.map(formatArticleRow);
      if (sub) {
        const subLower = sub.toLowerCase();
        const filtered = items.filter(
          (i) =>
            i.title.toLowerCase().includes(subLower) ||
            i.synopsis.toLowerCase().includes(subLower) ||
            i.subCategory.toLowerCase().includes(subLower)
        );
        if (filtered.length > 0) items = filtered;
      }

      const start = (page - 1) * limit;
      const paged = items.slice(start, start + limit);

      res.json({
        slug,
        sub,
        page,
        total: items.length,
        hasMore: start + limit < items.length,
        items: paged,
      });
    } catch (err) {
      next(err);
    }
  });

  app.get('/api/articles/:idOrSlug', async (req, res, next) => {
    try {
      const key = String(req.params.idOrSlug || '').trim();
      if (!key) return res.status(400).json({ error: 'Missing article identifier' });

      const clientToken = getOrCreateClientToken(req, res);
      let row = db
        .prepare(`SELECT * FROM articles WHERE id = ? OR slug = ? LIMIT 1`)
        .get(key, key);

      if (!row) {
        return res.status(404).json({ error: 'Article not found' });
      }

      db.prepare(`UPDATE articles SET views = views + 1 WHERE id = ?`).run(row.id);
      row = db.prepare(`SELECT * FROM articles WHERE id = ?`).get(row.id);

      const relatedRows = db
        .prepare(
          `SELECT * FROM articles WHERE category = ? AND id != ? ORDER BY published_at DESC LIMIT 6`
        )
        .all(row.category, row.id);

      const comments = db
        .prepare(
          `SELECT id, author_name AS authorName, content, created_at AS createdAt
           FROM article_comments
           WHERE article_id = ?
           ORDER BY id DESC LIMIT 50`
        )
        .all(row.id);

      const bookmarked = Boolean(
        db
          .prepare(`SELECT 1 FROM bookmarks WHERE client_token = ? AND article_id = ?`)
          .get(clientToken, row.id)
      );

      res.json({
        article: formatArticleRow(row),
        related: relatedRows.map(formatArticleRow),
        comments,
        bookmarked,
      });
    } catch (err) {
      next(err);
    }
  });

  app.post('/api/articles/:idOrSlug/comments', (req, res) => {
    const key = String(req.params.idOrSlug || '').trim();
    const row = db
      .prepare(`SELECT id FROM articles WHERE id = ? OR slug = ? LIMIT 1`)
      .get(key, key);
    if (!row) return res.status(404).json({ error: 'Article not found' });

    const authorName = String(req.body?.authorName || 'Reader').trim().slice(0, 40) || 'Reader';
    const content = String(req.body?.content || '').trim();
    if (content.length < 2 || content.length > 500) {
      return res.status(400).json({ error: 'Comment must be between 2 and 500 characters.' });
    }

    db.prepare(`INSERT INTO article_comments (article_id, author_name, content) VALUES (?, ?, ?)`).run(
      row.id,
      authorName,
      content
    );

    const comments = db
      .prepare(
        `SELECT id, author_name AS authorName, content, created_at AS createdAt
         FROM article_comments
         WHERE article_id = ?
         ORDER BY id DESC LIMIT 50`
      )
      .all(row.id);

    res.status(201).json({ comments });
  });

  app.get('/api/search', async (req, res, next) => {
    try {
      const q = String(req.query.q || '').trim();
      const cat = slugify(req.query.category || '');
      const limit = Math.min(40, Math.max(5, Number(req.query.limit || 20)));

      if (!q) {
        const recent = cat
          ? db.prepare(`SELECT * FROM articles WHERE category = ? ORDER BY published_at DESC LIMIT ?`).all(cat, limit)
          : db.prepare(`SELECT * FROM articles ORDER BY published_at DESC LIMIT ?`).all(limit);
        return res.json({ query: q, results: recent.map(formatArticleRow), total: recent.length });
      }

      const likePattern = `%${q}%`;
      const rows = cat
        ? db
            .prepare(
              `SELECT * FROM articles
               WHERE category = ? AND (title LIKE ? OR synopsis LIKE ? OR sub_category LIKE ? OR city LIKE ?)
               ORDER BY published_at DESC LIMIT ?`
            )
            .all(cat, likePattern, likePattern, likePattern, likePattern, limit)
        : db
            .prepare(
              `SELECT * FROM articles
               WHERE title LIKE ? OR synopsis LIKE ? OR sub_category LIKE ? OR category LIKE ? OR city LIKE ?
               ORDER BY published_at DESC LIMIT ?`
            )
            .all(likePattern, likePattern, likePattern, likePattern, likePattern, limit);

      res.json({
        query: q,
        results: rows.map(formatArticleRow),
        total: rows.length,
      });
    } catch (err) {
      next(err);
    }
  });

  app.post('/api/poll/vote', (req, res) => {
    const clientToken = getOrCreateClientToken(req, res);
    const pollId = String(req.body?.pollId || SEED_POLL.id).trim();
    const optionId = String(req.body?.optionId || '').trim();

    const option = db
      .prepare(`SELECT * FROM poll_options WHERE poll_id = ? AND id = ?`)
      .get(pollId, optionId);
    if (!option) {
      return res.status(400).json({ error: 'Invalid poll option.' });
    }

    const existing = db
      .prepare(`SELECT option_id FROM poll_votes WHERE poll_id = ? AND voter_token = ?`)
      .get(pollId, clientToken);

    db.exec('BEGIN;');
    try {
      if (existing) {
        if (existing.option_id !== optionId) {
          db.prepare(
            `UPDATE poll_options SET votes = MAX(0, votes - 1) WHERE poll_id = ? AND id = ?`
          ).run(pollId, existing.option_id);
          db.prepare(
            `UPDATE poll_options SET votes = votes + 1 WHERE poll_id = ? AND id = ?`
          ).run(pollId, optionId);
          db.prepare(
            `UPDATE poll_votes SET option_id = ? WHERE poll_id = ? AND voter_token = ?`
          ).run(optionId, pollId, clientToken);
        }
      } else {
        db.prepare(
          `UPDATE poll_options SET votes = votes + 1 WHERE poll_id = ? AND id = ?`
        ).run(pollId, optionId);
        db.prepare(
          `INSERT INTO poll_votes (poll_id, option_id, voter_token) VALUES (?, ?, ?)`
        ).run(pollId, optionId, clientToken);
      }
      db.exec('COMMIT;');
    } catch (err) {
      db.exec('ROLLBACK;');
      throw err;
    }

    res.json({ poll: getPollState(db, clientToken) });
  });

  app.get('/api/community', (req, res) => {
    const posts = db
      .prepare(
        `SELECT id, author_name AS authorName, topic, content, likes, created_at AS createdAt
         FROM community_posts ORDER BY id DESC LIMIT 30`
      )
      .all();
    res.json({ posts });
  });

  app.post('/api/community', (req, res) => {
    const content = String(req.body?.content || '').trim();
    const authorName = String(req.body?.authorName || 'Community Reader').trim().slice(0, 40) || 'Community Reader';
    const topic = String(req.body?.topic || 'Open Desk').trim().slice(0, 40) || 'Open Desk';
    if (content.length < 2 || content.length > 280) {
      return res.status(400).json({ error: 'Post must be between 2 and 280 characters.' });
    }
    const info = db
      .prepare(`INSERT INTO community_posts (author_name, topic, content) VALUES (?, ?, ?)`)
      .run(authorName, topic, content);
    const created = db
      .prepare(
        `SELECT id, author_name AS authorName, topic, content, likes, created_at AS createdAt
         FROM community_posts WHERE id = ?`
      )
      .get(info.lastInsertRowid);
    res.status(201).json({ post: created });
  });

  app.post('/api/community/:id/like', (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ error: 'Invalid post id' });
    }
    const existing = db.prepare(`SELECT id FROM community_posts WHERE id = ?`).get(id);
    if (!existing) return res.status(404).json({ error: 'Post not found' });
    db.prepare(`UPDATE community_posts SET likes = likes + 1 WHERE id = ?`).run(id);
    const updated = db
      .prepare(
        `SELECT id, author_name AS authorName, topic, content, likes, created_at AS createdAt
         FROM community_posts WHERE id = ?`
      )
      .get(id);
    res.json({ post: updated });
  });

  app.get('/api/bookmarks', (req, res) => {
    const clientToken = getOrCreateClientToken(req, res);
    const rows = db
      .prepare(
        `SELECT a.* FROM bookmarks b
         JOIN articles a ON a.id = b.article_id
         WHERE b.client_token = ?
         ORDER BY b.id DESC`
      )
      .all(clientToken);
    res.json({ bookmarks: rows.map(formatArticleRow) });
  });

  app.post('/api/bookmarks/toggle', (req, res) => {
    const clientToken = getOrCreateClientToken(req, res);
    const articleId = String(req.body?.articleId || '').trim();
    const article = db.prepare(`SELECT id FROM articles WHERE id = ? OR slug = ?`).get(articleId, articleId);
    if (!article) return res.status(404).json({ error: 'Article not found' });

    const existing = db
      .prepare(`SELECT id FROM bookmarks WHERE client_token = ? AND article_id = ?`)
      .get(clientToken, article.id);

    let bookmarked;
    if (existing) {
      db.prepare(`DELETE FROM bookmarks WHERE id = ?`).run(existing.id);
      bookmarked = false;
    } else {
      db.prepare(`INSERT INTO bookmarks (client_token, article_id) VALUES (?, ?)`).run(
        clientToken,
        article.id
      );
      bookmarked = true;
    }

    const rows = db
      .prepare(
        `SELECT a.* FROM bookmarks b
         JOIN articles a ON a.id = b.article_id
         WHERE b.client_token = ?
         ORDER BY b.id DESC`
      )
      .all(clientToken);
    res.json({ bookmarked, bookmarks: rows.map(formatArticleRow) });
  });

  app.post('/api/auth/session', (req, res) => {
    const email = String(req.body?.email || '').trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ error: 'Please enter a valid email address.' });
    }
    const displayName =
      String(req.body?.displayName || email.split('@')[0]).trim().slice(0, 50) || 'Reader';
    const plan = ['free', 'plus', 'epaper'].includes(req.body?.plan) ? req.body.plan : 'free';

    const existing = db.prepare(`SELECT * FROM reader_accounts WHERE email = ?`).get(email);
    const anonPrefs = getClientPrefs(req, null);
    let accountId;
    if (existing) {
      accountId = existing.id;
      const nextPlan = plan === 'free' ? existing.plan : plan;
      db.prepare(
        `UPDATE reader_accounts SET display_name = ?, plan = ?, updated_at = datetime('now') WHERE id = ?`
      ).run(displayName, nextPlan, accountId);
    } else {
      accountId = `usr_${crypto.randomBytes(8).toString('hex')}`;
      db.prepare(
        `INSERT INTO reader_accounts (id, email, display_name, plan, preferred_edition, preferred_language, preferred_source)
         VALUES (?, ?, ?, ?, ?, ?, ?)`
      ).run(
        accountId,
        email,
        displayName,
        plan,
        anonPrefs.edition,
        anonPrefs.language,
        anonPrefs.preferredSource ? 1 : 0
      );
    }

    const sessionToken = crypto.randomBytes(24).toString('hex');
    const expiresAt = new Date(Date.now() + 30 * 24 * 3600 * 1000)
      .toISOString()
      .replace('T', ' ')
      .slice(0, 19);

    db.prepare(`INSERT INTO sessions (token, account_id, expires_at) VALUES (?, ?, ?)`).run(
      sessionToken,
      accountId,
      expiresAt
    );

    const user = db.prepare(`SELECT * FROM reader_accounts WHERE id = ?`).get(accountId);
    res.setHeader(
      'Set-Cookie',
      `toni_session=${sessionToken}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${60 * 60 * 24 * 30}`
    );
    res.json({
      user: {
        id: user.id,
        email: user.email,
        displayName: user.display_name,
        plan: user.plan,
      },
      preferences: {
        edition: user.preferred_edition,
        language: user.preferred_language,
        preferredSource: Boolean(user.preferred_source),
      },
    });
  });

  app.post('/api/auth/logout', (req, res) => {
    const cookies = parseCookies(req);
    if (cookies.toni_session) {
      db.prepare(`DELETE FROM sessions WHERE token = ?`).run(cookies.toni_session);
    }
    res.setHeader('Set-Cookie', `toni_session=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`);
    res.json({ ok: true });
  });

  app.put('/api/preferences', async (req, res, next) => {
    try {
      const user = getSessionUser(db, req);
      const current = getClientPrefs(req, user);

      const edition = req.body?.edition
        ? String(req.body.edition).toUpperCase()
        : current.edition;
      if (!EDITIONS.some((e) => e.code === edition)) {
        return res.status(400).json({ error: 'Unsupported edition.' });
      }

      const language = req.body?.language
        ? String(req.body.language)
        : current.language;
      if (!LANGUAGES.includes(language)) {
        return res.status(400).json({ error: 'Unsupported language.' });
      }

      const preferredSource =
        typeof req.body?.preferredSource === 'boolean'
          ? req.body.preferredSource
          : current.preferredSource;

      if (user) {
        db.prepare(
          `UPDATE reader_accounts
           SET preferred_edition = ?, preferred_language = ?, preferred_source = ?, updated_at = datetime('now')
           WHERE id = ?`
        ).run(edition, language, preferredSource ? 1 : 0, user.id);
      }

      const nextPrefs = { edition, language, preferredSource };
      res.setHeader(
        'Set-Cookie',
        `toni_prefs=${encodeURIComponent(JSON.stringify(nextPrefs))}; Path=/; SameSite=Lax; Max-Age=${
          60 * 60 * 24 * 365
        }`
      );
      const weather = await getEditionWeather(db, edition);
      res.json({ preferences: nextPrefs, weather });
    } catch (err) {
      next(err);
    }
  });

  // Error handler
  app.use((err, req, res, _next) => {
    console.error('[API Error]', err);
    res.status(500).json({ error: 'Internal server error' });
  });

  if (process.env.NODE_ENV === 'production' && fs.existsSync(DIST_DIR)) {
    app.use(express.static(DIST_DIR));
    app.get(/^(?!\/api).*/, (req, res) => {
      res.sendFile(path.join(DIST_DIR, 'index.html'));
    });
  }

  return app;
}

const isMainModule =
  process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isMainModule) {
  const PORT = Number(process.env.PORT || 3001);
  const db = getDb();
  const app = createApp(db);
  app.listen(PORT, () => {
    console.log(`[TONI API] Listening on http://localhost:${PORT}`);
    if (process.env.TONI_OFFLINE !== '1') {
      // Pre-warm primary mega-menu & homepage feeds in background so first hover is instant
      Promise.allSettled(
        ['top', 'world', 'business', 'tech', 'cricket', 'sports', 'entertainment', 'tv'].map((k) =>
          fetchCategoryFeed(db, k, { limit: 25 })
        )
      ).catch(() => {});
    }
  });
}
