import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import {
  BREAKING_NEWS,
  EDITIONS,
  IN_THE_NEWS_LINKS,
  LANGUAGES,
  POLL_DATA,
} from '../data/portalData';
import { api } from '../utils/api';

const PortalContext = createContext(null);

export function slugifyClient(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/['’"]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function PortalProvider({ children }) {
  const [editions, setEditions] = useState(EDITIONS);
  const [editionCode, setEditionCode] = useState('IN');
  const [language, setLanguage] = useState('English');
  const [preferredSource, setPreferredSource] = useState(false);
  const [inTheNews, setInTheNews] = useState(IN_THE_NEWS_LINKS);
  const [breakingNews, setBreakingNews] = useState(BREAKING_NEWS);
  const [poll, setPoll] = useState({ ...POLL_DATA, userVote: null });
  const [communityPosts, setCommunityPosts] = useState([]);
  const [tickers, setTickers] = useState([
    { label: 'SENSEX', value: '81,420', delta: '+0.42%' },
    { label: 'NIFTY 50', value: '24,890', delta: '+0.38%' },
  ]);
  const [cricketLiveBadge, setCricketLiveBadge] = useState('IND 284/4 · Day 2 Live');
  const [user, setUser] = useState(null);
  const [bookmarks, setBookmarks] = useState([]);
  const [homeData, setHomeData] = useState(null);
  const [homeLoading, setHomeLoading] = useState(true);
  const [modalState, setModalState] = useState(null);
  const [toast, setToast] = useState(null);

  const megaCacheRef = useRef(new Map());
  const megaPendingRef = useRef(new Map());

  const showToast = useCallback((msg) => {
    setToast(msg);
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const t = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(t);
  }, [toast]);

  const loadBootstrap = useCallback(async () => {
    try {
      const data = await api.bootstrap();
      if (data.editions?.length) setEditions(data.editions);
      if (data.inTheNews?.length) setInTheNews(data.inTheNews);
      if (data.breakingNews) setBreakingNews(data.breakingNews);
      if (data.poll) setPoll(data.poll);
      if (data.communityPosts) setCommunityPosts(data.communityPosts);
      if (data.tickers) setTickers(data.tickers);
      if (data.cricketLiveBadge) setCricketLiveBadge(data.cricketLiveBadge);
      if (data.preferences) {
        if (data.preferences.edition) setEditionCode(data.preferences.edition);
        if (data.preferences.language) setLanguage(data.preferences.language);
        setPreferredSource(Boolean(data.preferences.preferredSource));
      }
      setUser(data.user || null);
    } catch {
      // Keep fallback seed state
    }
  }, []);

  const loadHome = useCallback(async () => {
    setHomeLoading(true);
    try {
      const data = await api.home();
      setHomeData(data);
    } catch {
      // Keep fallback seed state
    } finally {
      setHomeLoading(false);
    }
  }, []);

  const loadBookmarks = useCallback(async () => {
    try {
      const res = await api.bookmarks();
      setBookmarks(res.bookmarks || []);
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    loadBootstrap();
    loadHome();
    loadBookmarks();
  }, [loadBootstrap, loadHome, loadBookmarks]);

  const edition = editions.find((e) => e.code === editionCode) || editions[0];

  const selectEdition = useCallback(
    async (nextEdition) => {
      const code = typeof nextEdition === 'string' ? nextEdition : nextEdition.code;
      setEditionCode(code);
      try {
        const res = await api.updatePreferences({ edition: code });
        if (res.weather) {
          setEditions((prev) =>
            prev.map((ed) =>
              ed.code === res.weather.edition
                ? { ...ed, temp: res.weather.tempFormatted, condition: res.weather.condition }
                : ed
            )
          );
        }
        showToast(`Edition switched to ${code}`);
      } catch {
        // local state kept
      }
    },
    [showToast]
  );

  const selectLanguage = useCallback(
    async (nextLang) => {
      setLanguage(nextLang);
      try {
        await api.updatePreferences({ language: nextLang });
        showToast(`Language preference: ${nextLang}`);
      } catch {
        // local state kept
      }
    },
    [showToast]
  );

  const togglePreferredSource = useCallback(async () => {
    const next = !preferredSource;
    setPreferredSource(next);
    try {
      await api.updatePreferences({ preferredSource: next });
      showToast(
        next
          ? 'Times of New India saved as your Preferred News Source'
          : 'Removed Preferred Source pin'
      );
    } catch {
      // local state kept
    }
  }, [preferredSource, showToast]);

  const getMegaMenu = useCallback(async (category, sub = '') => {
    const key = `${category}::${sub || category}`.toLowerCase();
    if (megaCacheRef.current.has(key)) {
      return megaCacheRef.current.get(key);
    }
    if (megaPendingRef.current.has(key)) {
      return megaPendingRef.current.get(key);
    }
    const promise = api
      .megaMenu(category, sub)
      .then((data) => {
        megaCacheRef.current.set(key, data);
        megaPendingRef.current.delete(key);
        return data;
      })
      .catch((err) => {
        megaPendingRef.current.delete(key);
        throw err;
      });
    megaPendingRef.current.set(key, promise);
    return promise;
  }, []);

  const votePoll = useCallback(
    async (optionId) => {
      if (!poll?.id) return;
      try {
        const res = await api.votePoll(poll.id, optionId);
        if (res.poll) setPoll(res.poll);
      } catch {
        // fallback local increment
        setPoll((prev) => {
          if (!prev || prev.userVote === optionId) return prev;
          return {
            ...prev,
            userVote: optionId,
            options: prev.options.map((opt) => {
              if (opt.id === optionId) return { ...opt, votes: opt.votes + 1 };
              if (opt.id === prev.userVote) return { ...opt, votes: Math.max(0, opt.votes - 1) };
              return opt;
            }),
          };
        });
      }
    },
    [poll?.id]
  );

  const addCommunityPost = useCallback(
    async (content, topic = 'Open Desk') => {
      const res = await api.postCommunity({
        authorName: user?.displayName || 'Community Reader',
        topic,
        content,
      });
      if (res.post) {
        setCommunityPosts((prev) => [res.post, ...prev]);
      }
      return res.post;
    },
    [user?.displayName]
  );

  const likeCommunityPost = useCallback(async (id) => {
    const res = await api.likeCommunity(id);
    if (res.post) {
      setCommunityPosts((prev) => prev.map((p) => (p.id === id ? res.post : p)));
    }
  }, []);

  const toggleBookmark = useCallback(
    async (articleId) => {
      const res = await api.toggleBookmark(articleId);
      setBookmarks(res.bookmarks || []);
      showToast(res.bookmarked ? 'Saved to your reading list' : 'Removed from saved list');
      return res.bookmarked;
    },
    [showToast]
  );

  const signIn = useCallback(
    async ({ email, displayName, plan }) => {
      const res = await api.signIn({ email, displayName, plan });
      setUser(res.user);
      if (res.preferences) {
        if (res.preferences.edition) setEditionCode(res.preferences.edition);
        if (res.preferences.language) setLanguage(res.preferences.language);
        setPreferredSource(Boolean(res.preferences.preferredSource));
      }
      showToast(`Signed in as ${res.user.displayName}`);
      return res.user;
    },
    [showToast]
  );

  const logout = useCallback(async () => {
    await api.logout();
    setUser(null);
    showToast('Signed out');
  }, [showToast]);

  const openModal = useCallback((kind, title) => {
    setModalState({ kind, title });
  }, []);

  const closeModal = useCallback(() => {
    setModalState(null);
  }, []);

  return (
    <PortalContext.Provider
      value={{
        editions,
        edition,
        languages: LANGUAGES,
        language,
        preferredSource,
        inTheNews,
        breakingNews,
        poll,
        communityPosts,
        tickers,
        cricketLiveBadge,
        user,
        bookmarks,
        homeData,
        homeLoading,
        modalState,
        toast,
        selectEdition,
        selectLanguage,
        togglePreferredSource,
        getMegaMenu,
        votePoll,
        addCommunityPost,
        likeCommunityPost,
        toggleBookmark,
        signIn,
        logout,
        openModal,
        closeModal,
        refreshHome: loadHome,
      }}
    >
      {children}
    </PortalContext.Provider>
  );
}

export function usePortal() {
  const ctx = useContext(PortalContext);
  if (!ctx) throw new Error('usePortal must be used inside PortalProvider');
  return ctx;
}
