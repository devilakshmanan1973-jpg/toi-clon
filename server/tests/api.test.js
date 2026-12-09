import { after, before, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { createDatabase } from '../db.js';
import { createApp } from '../index.js';

let server;
let baseUrl;
let db;

before(async () => {
  process.env.TONI_OFFLINE = '1';
  db = createDatabase(':memory:');
  const app = createApp(db);
  server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  baseUrl = `http://127.0.0.1:${port}`;
});

after(async () => {
  await new Promise((resolve) => server.close(resolve));
  db.close();
});

async function api(path, opts = {}) {
  const res = await fetch(`${baseUrl}${path}`, {
    ...opts,
    headers: {
      'Content-Type': 'application/json',
      ...(opts.headers || {}),
    },
  });
  const text = await res.text();
  let json = null;
  try {
    json = JSON.parse(text);
  } catch {
    // ignore
  }
  return { status: res.status, headers: res.headers, json, text };
}

describe('TONI Dynamic Portal API', () => {
  it('returns health and bootstrap payloads with all nav rails', async () => {
    const health = await api('/api/health');
    assert.equal(health.status, 200);
    assert.equal(health.json.ok, true);
    assert.ok(health.json.articles > 50);

    const boot = await api('/api/bootstrap');
    assert.equal(boot.status, 200);
    assert.equal(boot.json.editions.length, 4);
    assert.equal(boot.json.languages.length, 9);
    assert.equal(boot.json.navLeftRails.city.leftLinks.length, 6);
    assert.equal(boot.json.navLeftRails.city.rightLinks.length, 69);
    assert.equal(boot.json.navLeftRails.india.links.length, 38);
    assert.equal(boot.json.navLeftRails.world.links.length, 15);
    assert.equal(boot.json.navLeftRails.business.links.length, 21);
    assert.equal(boot.json.navLeftRails.tech.links.length, 15);
    assert.equal(boot.json.navLeftRails.sports.links.length, 51);
    assert.equal(boot.json.navLeftRails.entertainment.links.length, 16);
    assert.equal(boot.json.navLeftRails.tv.links.length, 12);
    assert.equal(boot.json.navLeftRails.more.length, 15);
    assert.equal(boot.json.inTheNews.length, 7);
  });

  it('serves 5x3 stories (15 items) for every story mega-menu category and sub-category', async () => {
    for (const cat of ['world', 'business', 'tech', 'cricket', 'sports', 'entertainment', 'tv']) {
      const res = await api(`/api/megamenu/${cat}`);
      assert.equal(res.status, 200, `${cat} failed`);
      assert.equal(res.json.columns.length, 5, `${cat} columns`);
      for (const col of res.json.columns) {
        assert.ok(col.lead.id && col.lead.title && col.lead.image);
        assert.equal(col.links.length, 2);
      }
    }
    const subRes = await api('/api/megamenu/tech?sub=AI%20News');
    assert.equal(subRes.status, 200);
    assert.equal(subRes.json.columns.length, 5);

    const invalid = await api('/api/megamenu/nonexistent');
    assert.equal(invalid.status, 404);
  });

  it('serves dynamic home, section, city, and search endpoints', async () => {
    const home = await api('/api/home');
    assert.equal(home.status, 200);
    assert.ok(home.json.hero.primaryStories.length >= 2);
    assert.ok(home.json.hero.centerSecondary.length >= 6);

    const sec = await api('/api/section/business');
    assert.equal(sec.status, 200);
    assert.ok(sec.json.items.length >= 10);

    const city = await api('/api/section/mumbai');
    assert.equal(city.status, 200);
    assert.ok(city.json.items.length >= 5);

    const search = await api('/api/search?q=Parliament');
    assert.equal(search.status, 200);
    assert.ok(search.json.results.length >= 1);
  });

  it('persists article views, comments, bookmarks, polls, community posts, auth and preferences', async () => {
    const art1 = await api('/api/articles/lead-1');
    assert.equal(art1.status, 200);
    assert.equal(art1.json.article.views, 1);
    const cookie = art1.headers.get('set-cookie')?.split(';')[0] || '';

    const badComment = await api('/api/articles/lead-1/comments', {
      method: 'POST',
      body: JSON.stringify({ content: 'a' }),
    });
    assert.equal(badComment.status, 400);

    const goodComment = await api('/api/articles/lead-1/comments', {
      method: 'POST',
      body: JSON.stringify({ authorName: 'Tester', content: 'Insightful constitutional breakdown!' }),
    });
    assert.equal(goodComment.status, 201);
    assert.equal(goodComment.json.comments[0].content, 'Insightful constitutional breakdown!');

    const bm1 = await api('/api/bookmarks/toggle', {
      method: 'POST',
      headers: { Cookie: cookie },
      body: JSON.stringify({ articleId: 'lead-1' }),
    });
    assert.equal(bm1.status, 200);
    assert.equal(bm1.json.bookmarked, true);
    assert.equal(bm1.json.bookmarks.length, 1);

    const vote1 = await api('/api/poll/vote', {
      method: 'POST',
      headers: { Cookie: cookie },
      body: JSON.stringify({ optionId: 'yes' }),
    });
    assert.equal(vote1.status, 200);
    assert.equal(vote1.json.poll.userVote, 'yes');
    const yesAfter = vote1.json.poll.options.find((o) => o.id === 'yes').votes;

    // Switching vote decrements yes and increments no instead of double counting
    const vote2 = await api('/api/poll/vote', {
      method: 'POST',
      headers: { Cookie: cookie },
      body: JSON.stringify({ optionId: 'no' }),
    });
    assert.equal(vote2.status, 200);
    assert.equal(vote2.json.poll.userVote, 'no');
    assert.equal(vote2.json.poll.options.find((o) => o.id === 'yes').votes, yesAfter - 1);

    const post = await api('/api/community', {
      method: 'POST',
      body: JSON.stringify({ authorName: 'Priya', content: 'Metro pass rollout is super helpful!' }),
    });
    assert.equal(post.status, 201);
    const like = await api(`/api/community/${post.json.post.id}/like`, { method: 'POST' });
    assert.equal(like.status, 200);
    assert.equal(like.json.post.likes, 1);

    const prefAnon = await api('/api/preferences', {
      method: 'PUT',
      body: JSON.stringify({ edition: 'US', language: 'हिन्दी', preferredSource: true }),
    });
    assert.equal(prefAnon.status, 200);
    const anonPrefsCookie = prefAnon.headers.get('set-cookie')?.split(';')[0] || '';

    const auth = await api('/api/auth/session', {
      method: 'POST',
      headers: { Cookie: anonPrefsCookie },
      body: JSON.stringify({ email: 'reader@example.com', displayName: 'Reader One', plan: 'plus' }),
    });
    assert.equal(auth.status, 200);
    assert.equal(auth.json.user.plan, 'plus');
    assert.equal(auth.json.preferences.edition, 'US');
    assert.equal(auth.json.preferences.preferredSource, true);
    const sessionCookie = auth.headers.get('set-cookie')?.split(';')[0] || '';

    const pref = await api('/api/preferences', {
      method: 'PUT',
      headers: { Cookie: sessionCookie },
      body: JSON.stringify({ edition: 'UK', language: 'தமிழ்', preferredSource: true }),
    });
    assert.equal(pref.status, 200);
    assert.equal(pref.json.preferences.edition, 'UK');
    assert.equal(pref.json.preferences.language, 'தமிழ்');
    assert.equal(pref.json.preferences.preferredSource, true);
    assert.equal(pref.json.weather.city, 'London');
  });
});
