import crypto from 'node:crypto';
import { EDITIONS, slugify } from './seedData.js';

const RSS_SOURCES = {
  top: 'https://timesofindia.indiatimes.com/rssfeedstopstories.cms',
  india: 'https://timesofindia.indiatimes.com/rssfeeds/-2128936835.cms',
  world: 'https://timesofindia.indiatimes.com/rssfeeds/296589292.cms',
  business: 'https://timesofindia.indiatimes.com/rssfeeds/1898055.cms',
  tech: 'https://timesofindia.indiatimes.com/rssfeeds/66949542.cms',
  'gadgets-now': 'https://timesofindia.indiatimes.com/rssfeeds/66949542.cms',
  cricket: 'https://timesofindia.indiatimes.com/rssfeeds/54829575.cms',
  sports: 'https://timesofindia.indiatimes.com/rssfeeds/4719148.cms',
  entertainment: 'https://timesofindia.indiatimes.com/rssfeeds/1081479906.cms',
  tv: 'https://timesofindia.indiatimes.com/rssfeeds/17781976.cms',
  auto: 'https://timesofindia.indiatimes.com/rssfeeds/74317216.cms',
  lifestyle: 'https://timesofindia.indiatimes.com/rssfeeds/2886704.cms',
  science: 'https://timesofindia.indiatimes.com/rssfeeds/-2128672765.cms',
  education: 'https://timesofindia.indiatimes.com/rssfeeds/913168846.cms',
  travel: 'https://timesofindia.indiatimes.com/rssfeeds/2886704.cms',
  mumbai: 'https://timesofindia.indiatimes.com/rssfeeds/-2128838597.cms',
  delhi: 'https://timesofindia.indiatimes.com/rssfeeds/-2128839596.cms',
  bengaluru: 'https://timesofindia.indiatimes.com/rssfeeds/-2128833038.cms',
  hyderabad: 'https://timesofindia.indiatimes.com/rssfeeds/-2128816011.cms',
  kolkata: 'https://timesofindia.indiatimes.com/rssfeeds/-2128830821.cms',
  chennai: 'https://timesofindia.indiatimes.com/rssfeeds/2950623.cms',
  pune: 'https://timesofindia.indiatimes.com/rssfeeds/-2128821991.cms',
  ahmedabad: 'https://timesofindia.indiatimes.com/rssfeeds/-2128821153.cms',
  jaipur: 'https://timesofindia.indiatimes.com/rssfeeds/3012535.cms',
  lucknow: 'https://timesofindia.indiatimes.com/rssfeeds/-2128819658.cms',
  chandigarh: 'https://timesofindia.indiatimes.com/rssfeeds/-2128816762.cms',
  kochi: 'https://timesofindia.indiatimes.com/rssfeeds/671314.cms',
};

const FALLBACK_IMAGES = {
  top: '/images/hero-civic-dome.jpg',
  india: '/images/hero-civic-dome.jpg',
  world: '/images/thumb-diplomacy.jpg',
  business: '/images/thumb-bullion.jpg',
  tech: '/images/thumb-tech-npu.jpg',
  'gadgets-now': '/images/thumb-tech-npu.jpg',
  cricket: '/images/thumb-cricket.jpg',
  sports: '/images/thumb-cricket.jpg',
  entertainment: '/images/community-group.jpg',
  tv: '/images/community-group.jpg',
  auto: '/images/thumb-auto-ev.jpg',
  travel: '/images/select-observatory.jpg',
  lifestyle: '/images/thumb-lifestyle-wellness.jpg',
  science: '/images/thumb-science-fossil.jpg',
  city: '/images/select-water-cities.jpg',
};

const FALLBACK_POOLS = {
  cricket: [
    '/images/thumb-cricket.jpg',
    '/images/hero-civic-dome.jpg',
    '/images/thumb-aviation.jpg',
    '/images/promo-ai-leaders.jpg',
    '/images/thumb-lifestyle-wellness.jpg',
  ],
  sports: [
    '/images/thumb-cricket.jpg',
    '/images/thumb-auto-ev.jpg',
    '/images/thumb-aviation.jpg',
    '/images/promo-ai-leaders.jpg',
    '/images/hero-civic-dome.jpg',
  ],
  default: [
    '/images/hero-civic-dome.jpg',
    '/images/thumb-diplomacy.jpg',
    '/images/thumb-bullion.jpg',
    '/images/thumb-tech-npu.jpg',
    '/images/thumb-aviation.jpg',
  ],
};

function getPooledFallback(category, idx = 0) {
  const pool = FALLBACK_POOLS[category];
  if (pool && pool.length) return pool[idx % pool.length];
  const primary = FALLBACK_IMAGES[category];
  if (primary && idx % 5 === 0) return primary;
  if (primary) return idx % 2 === 0 ? primary : FALLBACK_POOLS.default[idx % FALLBACK_POOLS.default.length];
  return FALLBACK_POOLS.default[idx % FALLBACK_POOLS.default.length];
}

const FEED_TTL_MS = 10 * 60 * 1000;
const WEATHER_TTL_MS = 15 * 60 * 1000;

function decodeEntities(str) {
  return String(str || '')
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, dec) => String.fromCharCode(Number(dec)))
    .trim();
}

function stripHtml(str) {
  return decodeEntities(str)
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function sanitizeEditorialCopy(str) {
  return String(str || '')
    .replace(/\bThe Times of India\b/gi, 'Times of New India')
    .replace(/\bTimes of India\b/gi, 'Times of New India')
    .replace(/\bTOI\+/gi, 'TONI+')
    .replace(/\bTOI\b/g, 'TONI')
    .trim();
}

function parseRssXml(xml, category, city = null) {
  const items = [];
  const itemMatches = xml.match(/<item>([\s\S]*?)<\/item>/gi) || [];
  const fallbackImg = FALLBACK_IMAGES[category] || FALLBACK_IMAGES[city ? 'city' : 'top'] || '/images/hero-civic-dome.jpg';

  for (let i = 0; i < itemMatches.length; i++) {
    const raw = itemMatches[i];
    const titleRaw = raw.match(/<title>([\s\S]*?)<\/title>/i)?.[1] || '';
    const descRaw = raw.match(/<description>([\s\S]*?)<\/description>/i)?.[1] || '';
    const linkRaw = raw.match(/<link>([\s\S]*?)<\/link>/i)?.[1] || '';
    const pubRaw = raw.match(/<pubDate>([\s\S]*?)<\/pubDate>/i)?.[1] || '';
    const encUrl =
      raw.match(/<enclosure[^>]*url=["']([^"']+)["']/i)?.[1] ||
      raw.match(/<media:content[^>]*url=["']([^"']+)["']/i)?.[1] ||
      raw.match(/<media:thumbnail[^>]*url=["']([^"']+)["']/i)?.[1] ||
      descRaw.match(/<img[^>]*src=["']([^"']+)["']/i)?.[1] ||
      '';

    const title = sanitizeEditorialCopy(stripHtml(titleRaw));
    if (!title) continue;

    let synopsis = sanitizeEditorialCopy(stripHtml(descRaw));
    if (!synopsis || synopsis.length < 18) {
      synopsis = `${title}. Full regional updates, data context, and live developments from our ${category.toUpperCase()} desk.`;
    }

    const link = decodeEntities(linkRaw);
    const idHash = crypto.createHash('md5').update(link || title).digest('hex').slice(0, 10);
    const id = `rss-${category}-${idHash}`;
    const slug = `${slugify(title)}-${idHash.slice(0, 6)}`;

    let badgeType = null;
    let badgeText = null;
    const lowerUrl = link.toLowerCase();
    const lowerTitle = title.toLowerCase();
    if (lowerUrl.includes('videoshow') || lowerTitle.startsWith('watch:') || lowerTitle.includes('video')) {
      badgeType = 'video';
      badgeText = `0${(i % 5) + 1}:${String(12 + ((i * 11) % 45)).padStart(2, '0')}`;
    } else if (lowerUrl.includes('photostory') || lowerUrl.includes('photoshow') || lowerTitle.includes('photos')) {
      badgeType = 'gallery';
      badgeText = String(5 + (i % 7));
    } else if (i % 5 !== 0 && i < 5) {
      badgeType = 'video';
      badgeText = `0${(i % 4) + 2}:${String(15 + ((i * 7) % 40)).padStart(2, '0')}`;
    } else if (i === 13) {
      badgeType = 'plus';
    }

    let publishedAt;
    try {
      const d = pubRaw ? new Date(decodeEntities(pubRaw)) : new Date(Date.now() - i * 900 * 1000);
      publishedAt = Number.isNaN(d.getTime()) ? new Date().toISOString() : d.toISOString();
    } catch {
      publishedAt = new Date().toISOString();
    }

    const paragraphs = [
      synopsis,
      `Reporting across the ${city || category.replace(/-/g, ' ')} desk highlights steady follow-through from policy, market, and civic stakeholders closely monitoring this development.`,
      `Bookmark this report or join the reader discussion below for verified updates as additional official briefings are released.`,
    ];

    let imgUrl = encUrl && encUrl.startsWith('http') ? encUrl : getPooledFallback(category, i);
    const msidMatch = imgUrl.match(/static\.toiimg\.com\/photo\/msid-(\d+)/i);
    if (msidMatch) {
      imgUrl = `https://static.toiimg.com/thumb/msid-${msidMatch[1]},width-400,resizemode-4/${msidMatch[1]}.jpg`;
    }
    if (imgUrl.includes('136596724')) {
      imgUrl = getPooledFallback(category, i);
    }

    items.push({
      id,
      slug,
      category: city ? 'city' : category,
      sub_category: city || category,
      title,
      synopsis,
      body_json: JSON.stringify(paragraphs),
      image_url: imgUrl,
      badge_type: badgeType,
      badge_text: badgeText,
      author: 'TONI Live Wire',
      city: city || null,
      edition: 'IN',
      published_at: publishedAt,
      source_type: 'rss',
      source_url: link || null,
      is_breaking: i === 0 && category === 'top' ? 1 : 0,
      is_lead: i === 0 ? 1 : 0,
    });
  }

  return items;
}

function upsertArticles(db, articles) {
  if (!articles.length) return;
  const stmt = db.prepare(`
    INSERT INTO articles (
      id, slug, category, sub_category, title, synopsis, body_json,
      image_url, badge_type, badge_text, author, city, edition,
      published_at, source_type, source_url, is_breaking, is_lead
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(id) DO UPDATE SET
      title = excluded.title,
      synopsis = excluded.synopsis,
      image_url = CASE WHEN excluded.image_url != '' THEN excluded.image_url ELSE articles.image_url END,
      published_at = excluded.published_at,
      badge_type = excluded.badge_type,
      badge_text = excluded.badge_text
  `);

  db.exec('BEGIN;');
  try {
    for (const a of articles) {
      stmt.run(
        a.id,
        a.slug,
        a.category,
        a.sub_category || '',
        a.title,
        a.synopsis || '',
        a.body_json || '[]',
        a.image_url || '',
        a.badge_type || null,
        a.badge_text || null,
        a.author || 'TONI Live Wire',
        a.city || null,
        a.edition || 'IN',
        a.published_at,
        a.source_type || 'rss',
        a.source_url || null,
        a.is_breaking ? 1 : 0,
        a.is_lead ? 1 : 0
      );
    }
    db.exec('COMMIT;');
  } catch (err) {
    db.exec('ROLLBACK;');
    throw err;
  }
}

async function sanitizeBrokenImageUrls(articles, category) {
  if (process.env.TONI_OFFLINE === '1') return articles;
  const externalUrls = [...new Set(articles.map((a) => a.image_url).filter((u) => typeof u === 'string' && u.startsWith('http')))];
  if (externalUrls.length === 0) return articles;

  const statusMap = new Map();
  await Promise.all(
    externalUrls.slice(0, 30).map(async (url) => {
      try {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 1800);
        const r = await fetch(url, { method: 'HEAD', signal: controller.signal });
        clearTimeout(timer);
        statusMap.set(url, r.ok);
      } catch {
        statusMap.set(url, false);
      }
    })
  );

  return articles.map((a, idx) => {
    if (a.image_url?.startsWith('http') && statusMap.get(a.image_url) === false) {
      return { ...a, image_url: getPooledFallback(category, idx) };
    }
    return a;
  });
}

export async function fetchCategoryFeed(db, key, { limit = 25, forceRefresh = false } = {}) {
  const normalized = slugify(key) || 'top';
  const isCityKey = !['top', 'india', 'world', 'business', 'tech', 'gadgets-now', 'cricket', 'sports', 'entertainment', 'tv', 'auto', 'travel', 'lifestyle', 'science', 'education', 'toni-plus', 'videos'].includes(normalized);
  const rssKey = RSS_SOURCES[normalized] ? normalized : isCityKey ? 'city' : 'top';
  const rssUrl = RSS_SOURCES[normalized] || RSS_SOURCES[rssKey];

  const cached = db.prepare(`SELECT payload_json, fetched_at FROM feed_cache WHERE feed_key = ?`).get(normalized);
  const now = Date.now();
  const offline = process.env.TONI_OFFLINE === '1';

  if (!forceRefresh && cached && now - cached.fetched_at < FEED_TTL_MS) {
    try {
      const parsed = JSON.parse(cached.payload_json);
      if (parsed.length > 0) {
        const hasDead = parsed.some((item) => item.image_url?.includes('136596724'));
        if (!hasDead) return parsed.slice(0, limit);
      }
    } catch {
      // fall through to refresh
    }
  }

  if (!offline && rssUrl) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 6500);
      const res = await fetch(rssUrl, {
        headers: { 'User-Agent': 'Mozilla/5.0 (compatible; TONINewsBot/1.0)' },
        signal: controller.signal,
      });
      clearTimeout(timeout);
      if (res.ok) {
        const xml = await res.text();
        const cityLabel = isCityKey ? key.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()) : null;
        const parsedRaw = parseRssXml(xml, normalized, cityLabel);
        const parsed = await sanitizeBrokenImageUrls(parsedRaw, normalized);
        if (parsed.length > 0) {
          upsertArticles(db, parsed);
          db.prepare(`
            INSERT INTO feed_cache (feed_key, payload_json, fetched_at)
            VALUES (?, ?, ?)
            ON CONFLICT(feed_key) DO UPDATE SET payload_json = excluded.payload_json, fetched_at = excluded.fetched_at
          `).run(normalized, JSON.stringify(parsed), now);
          return parsed.slice(0, limit);
        }
      }
    } catch {
      // fallback to cache or DB seeds
    }
  }

  if (cached) {
    try {
      const parsed = JSON.parse(cached.payload_json);
      if (parsed.length > 0) return parsed.slice(0, limit);
    } catch {
      // ignore
    }
  }

  let rows = [];
  if (isCityKey) {
    rows = db
      .prepare(`SELECT * FROM articles WHERE lower(city) = lower(?) OR category = 'city' ORDER BY CASE WHEN lower(city) = lower(?) THEN 0 ELSE 1 END, published_at DESC LIMIT ?`)
      .all(key.replace(/-/g, ' '), key.replace(/-/g, ' '), limit);
  } else {
    rows = db
      .prepare(`SELECT * FROM articles WHERE category = ? OR lower(sub_category) = lower(?) ORDER BY CASE WHEN source_type = 'rss' THEN 0 ELSE 1 END, published_at DESC LIMIT ?`)
      .all(normalized, normalized, limit);
  }

  if (rows.length < Math.min(limit, 8)) {
    const existingIds = new Set(rows.map((r) => r.id));
    const extra = db.prepare(`SELECT * FROM articles ORDER BY published_at DESC LIMIT ?`).all(limit);
    for (const row of extra) {
      if (!existingIds.has(row.id)) rows.push(row);
      if (rows.length >= limit) break;
    }
  }

  return rows;
}

export async function fetchMegaMenuStories(db, category, subCategory = '') {
  const cat = slugify(category) || 'world';
  const items = await fetchCategoryFeed(db, cat, { limit: 30 });

  let filtered = items;
  const subNorm = String(subCategory || '').trim().toLowerCase();
  const primaryAliases = new Set([cat, 'technology', 'india business', 'tv news']);
  if (subNorm && !primaryAliases.has(subNorm) && subNorm !== 'videos' && subNorm !== 'photos') {
    const words = subNorm.split(/[\s,&]+/).filter((w) => w.length > 2);
    const matching = items.filter((item) => {
      const hay = `${item.title} ${item.synopsis} ${item.sub_category}`.toLowerCase();
      return hay.includes(subNorm) || words.some((w) => hay.includes(w));
    });
    if (matching.length > 0) {
      const matchIds = new Set(matching.map((m) => m.id));
      filtered = [...matching, ...items.filter((i) => !matchIds.has(i.id))];
    } else {
      const offset = Math.abs(subNorm.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0)) % Math.max(1, items.length);
      filtered = [...items.slice(offset), ...items.slice(0, offset)];
    }
  }

  // Deduplicate and guarantee 15 items (5 columns x 3 rows)
  const seen = new Set();
  const deduped = [];
  for (const item of filtered) {
    if (!seen.has(item.id)) {
      seen.add(item.id);
      deduped.push(item);
    }
    if (deduped.length >= 15) break;
  }

  if (deduped.length < 15) {
    const fallbackRows = db.prepare(`SELECT * FROM articles ORDER BY published_at DESC LIMIT 30`).all();
    for (const r of fallbackRows) {
      if (!seen.has(r.id)) {
        seen.add(r.id);
        deduped.push(r);
      }
      if (deduped.length >= 15) break;
    }
  }

  // Group column-major: 5 columns, each with [leadCard, link2, link3]
  const columns = [];
  const usedLeadImages = new Set();
  for (let colIdx = 0; colIdx < 5; colIdx++) {
    const lead = deduped[colIdx];
    const second = deduped[5 + colIdx];
    const third = deduped[10 + colIdx];
    let leadImg = lead.image_url || getPooledFallback(cat, colIdx);
    if (usedLeadImages.has(leadImg)) {
      leadImg = getPooledFallback(cat, colIdx);
      if (usedLeadImages.has(leadImg)) {
        leadImg = FALLBACK_POOLS.default[(colIdx + 1) % FALLBACK_POOLS.default.length];
      }
    }
    usedLeadImages.add(leadImg);

    columns.push({
      lead: {
        id: lead.id,
        slug: lead.slug,
        title: lead.title,
        image: leadImg,
        badgeType: lead.badge_type || (colIdx === 0 && cat === 'world' ? null : 'video'),
      },
      links: [second, third].filter(Boolean).map((s, rowIdx) => ({
        id: s.id,
        slug: s.slug,
        title: s.title,
        icon: s.badge_type === 'gallery' ? 'gallery' : s.badge_type === 'plus' ? 'plus' : (colIdx + rowIdx) % 4 === 2 ? 'video' : null,
      })),
    });
  }

  return { category: cat, subCategory: subCategory || cat, columns };
}

function weatherCodeToCondition(code) {
  if (code === 0) return 'Clear Sky';
  if (code <= 3) return 'Partly Cloudy';
  if (code <= 48) return 'Misty / Fog';
  if (code <= 67) return 'Light Rain';
  if (code <= 77) return 'Snow Showers';
  if (code <= 82) return 'Rain Showers';
  return 'Thunderstorm';
}

export async function getEditionWeather(db, editionCode = 'IN') {
  const ed = EDITIONS.find((e) => e.code === String(editionCode).toUpperCase()) || EDITIONS[0];
  const cached = db.prepare(`SELECT * FROM weather_cache WHERE edition_code = ?`).get(ed.code);
  const now = Date.now();

  if (cached && now - cached.fetched_at < WEATHER_TTL_MS) {
    return {
      edition: ed.code,
      city: cached.city,
      tempC: cached.temp_c,
      tempFormatted: `${Number(cached.temp_c).toFixed(1)}°C`,
      weatherCode: cached.weather_code,
      condition: cached.condition_text,
    };
  }

  if (process.env.TONI_OFFLINE !== '1') {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 3500);
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${ed.lat}&longitude=${ed.lon}&current=temperature_2m,weather_code`;
      const res = await fetch(url, { signal: controller.signal });
      clearTimeout(timeout);
      if (res.ok) {
        const json = await res.json();
        const tempC = Number(json?.current?.temperature_2m);
        const wCode = Number(json?.current?.weather_code ?? 2);
        if (!Number.isNaN(tempC)) {
          const cond = weatherCodeToCondition(wCode);
          db.prepare(`
            INSERT INTO weather_cache (edition_code, city, temp_c, weather_code, condition_text, fetched_at)
            VALUES (?, ?, ?, ?, ?, ?)
            ON CONFLICT(edition_code) DO UPDATE SET
              temp_c = excluded.temp_c,
              weather_code = excluded.weather_code,
              condition_text = excluded.condition_text,
              fetched_at = excluded.fetched_at
          `).run(ed.code, ed.city, tempC, wCode, cond, now);
          return {
            edition: ed.code,
            city: ed.city,
            tempC,
            tempFormatted: `${tempC.toFixed(1)}°C`,
            weatherCode: wCode,
            condition: cond,
          };
        }
      }
    } catch {
      // fall through
    }
  }

  return {
    edition: ed.code,
    city: ed.city,
    tempC: cached?.temp_c ?? ed.fallbackTemp,
    tempFormatted: `${Number(cached?.temp_c ?? ed.fallbackTemp).toFixed(1)}°C`,
    weatherCode: cached?.weather_code ?? 2,
    condition: cached?.condition_text ?? 'Partly Cloudy',
  };
}
