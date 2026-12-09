import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';
import { SEED_ARTICLES, SEED_COMMUNITY_POSTS, SEED_POLL } from './seedData.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DEFAULT_DB_PATH = path.join(__dirname, 'data', 'portal.db');
const SCHEMA_PATH = path.join(__dirname, 'schema.sql');

export function createDatabase(dbPath = DEFAULT_DB_PATH) {
  if (dbPath !== ':memory:') {
    fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  }
  const db = new DatabaseSync(dbPath);
  db.exec('PRAGMA journal_mode = WAL;');
  db.exec('PRAGMA foreign_keys = ON;');

  const schemaSql = fs.readFileSync(SCHEMA_PATH, 'utf8');
  db.exec(schemaSql);

  seedInitialData(db);
  return db;
}

export function seedInitialData(db) {
  const insertArticle = db.prepare(`
    INSERT OR IGNORE INTO articles (
      id, slug, category, sub_category, title, synopsis, body_json,
      image_url, badge_type, badge_text, author, city, edition,
      published_at, source_type, source_url, is_breaking, is_lead
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  db.exec('BEGIN;');
  try {
    for (const a of SEED_ARTICLES) {
      insertArticle.run(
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
        a.author || 'TONI Editorial Desk',
        a.city || null,
        a.edition || 'IN',
        a.published_at,
        a.source_type || 'seed',
        a.source_url || null,
        a.is_breaking ? 1 : 0,
        a.is_lead ? 1 : 0
      );
    }

    db.prepare(`INSERT OR IGNORE INTO polls (id, question, is_active) VALUES (?, ?, 1)`).run(
      SEED_POLL.id,
      SEED_POLL.question
    );

    const insertOpt = db.prepare(
      `INSERT OR IGNORE INTO poll_options (id, poll_id, label, votes, sort_order) VALUES (?, ?, ?, ?, ?)`
    );
    for (const opt of SEED_POLL.options) {
      insertOpt.run(opt.id, SEED_POLL.id, opt.label, opt.votes, opt.sort_order);
    }

    const postCount = db.prepare(`SELECT COUNT(*) AS cnt FROM community_posts`).get().cnt;
    if (postCount === 0) {
      const insertPost = db.prepare(
        `INSERT INTO community_posts (author_name, topic, content, likes) VALUES (?, ?, ?, ?)`
      );
      for (const p of SEED_COMMUNITY_POSTS) {
        insertPost.run(p.author_name, p.topic, p.content, p.likes);
      }
    }

    db.exec('COMMIT;');

    // Purge any stale dead external image cache references so browsers never log 410s
    db.prepare(`UPDATE articles SET image_url = '/images/thumb-diplomacy.jpg' WHERE image_url LIKE '%136596724%'`).run();
    db.prepare(`DELETE FROM feed_cache WHERE payload_json LIKE '%136596724%'`).run();
  } catch (err) {
    db.exec('ROLLBACK;');
    throw err;
  }
}

let sharedDb = null;
export function getDb() {
  if (!sharedDb) {
    sharedDb = createDatabase(process.env.TONI_DB_PATH || DEFAULT_DB_PATH);
  }
  return sharedDb;
}
