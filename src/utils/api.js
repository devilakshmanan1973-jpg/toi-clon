async function request(url, options = {}) {
  const res = await fetch(url, {
    credentials: 'same-origin',
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

export const api = {
  bootstrap: (edition = '') =>
    request(`/api/bootstrap${edition ? `?edition=${encodeURIComponent(edition)}` : ''}`),
  home: () => request('/api/home'),
  megaMenu: (category, sub = '') =>
    request(
      `/api/megamenu/${encodeURIComponent(category)}${
        sub ? `?sub=${encodeURIComponent(sub)}` : ''
      }`
    ),
  section: (slug, { sub = '', page = 1, limit = 18 } = {}) =>
    request(
      `/api/section/${encodeURIComponent(slug)}?page=${page}&limit=${limit}${
        sub ? `&sub=${encodeURIComponent(sub)}` : ''
      }`
    ),
  article: (idOrSlug) => request(`/api/articles/${encodeURIComponent(idOrSlug)}`),
  postComment: (idOrSlug, payload) =>
    request(`/api/articles/${encodeURIComponent(idOrSlug)}/comments`, {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  search: (q, category = '') =>
    request(
      `/api/search?q=${encodeURIComponent(q || '')}${
        category ? `&category=${encodeURIComponent(category)}` : ''
      }`
    ),
  votePoll: (pollId, optionId) =>
    request('/api/poll/vote', {
      method: 'POST',
      body: JSON.stringify({ pollId, optionId }),
    }),
  postCommunity: (payload) =>
    request('/api/community', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  likeCommunity: (id) =>
    request(`/api/community/${id}/like`, { method: 'POST' }),
  bookmarks: () => request('/api/bookmarks'),
  toggleBookmark: (articleId) =>
    request('/api/bookmarks/toggle', {
      method: 'POST',
      body: JSON.stringify({ articleId }),
    }),
  signIn: (payload) =>
    request('/api/auth/session', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  logout: () => request('/api/auth/logout', { method: 'POST' }),
  updatePreferences: (payload) =>
    request('/api/preferences', {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),
};
