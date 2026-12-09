import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  CITY_DIRECTORY,
  DIRECTORY_COLUMNS,
  INDIA_DIRECTORY_LINKS,
  MORE_DROPDOWN_LINKS,
  NAV_ITEMS,
  STORY_MEGA_LEFT_RAILS,
  TRENDING_SEARCHES,
} from '../../data/portalData';
import { slugifyClient, usePortal } from '../../context/PortalContext';
import { api } from '../../utils/api';
import {
  BookmarkIcon,
  ChevronDownIcon,
  CloseIcon,
  FlagIcon,
  GalleryMiniIcon,
  GoogleGColorIcon,
  HamburgerIcon,
  LiveTvIcon,
  SearchIcon,
  SocialCircleIcon,
  SquarePlayOutlineIcon,
  WeatherSunCloudIcon,
} from '../common/Icons';

function formatLiveTimestamp(date) {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const dayName = days[date.getDay()];
  const monName = months[date.getMonth()];
  const dd = String(date.getDate()).padStart(2, '0');
  const yyyy = date.getFullYear();
  let hours = date.getHours();
  const mins = String(date.getMinutes()).padStart(2, '0');
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12 || 12;
  const hh = String(hours).padStart(2, '0');
  return `${dayName}, ${monName} ${dd}, ${yyyy} | Updated ${hh}.${mins}${ampm} IST`;
}

function getCityTargetPath(label) {
  const s = slugifyClient(label);
  if (s === 'city') return '/section/city';
  if (s === 'crime-news') return '/section/crime';
  if (s === 'flight-price-tracker') return '/section/travel';
  if (s === 'photos') return '/section/photos';
  if (s === 'web-stories') return '/section/web-stories';
  return `/city/${s}`;
}

function getLinkTargetPath(category, label) {
  const s = slugifyClient(label);
  if (s === 'world-news') return '/section/world';
  if (s === 'city-news') return '/section/city';
  if (s === 'india-news') return '/section/india';
  if (s === 'education') return '/section/education';
  if (s === 'travel-destinations') return '/section/travel';
  if (s === 'videos') return '/section/videos';
  if (s === 'photos') return '/section/photos';
  if (s === 'gadgets-now') return '/section/gadgets-now';
  if (s === 'live-cricket-score' || s === 'cricket' || s === 'cricket-live-scores') return '/section/cricket';
  if (s === 'web-stories' || s === 'visual-stories') return '/section/web-stories';
  if (s === 'read-epaper' || s === 'epaper') return '/epaper';
  if (s === 'saved-articles') return '/saved';
  if (s === 'weather-forecast') return '/city/chennai';
  if (s === 'flight-price-tracker') return '/section/travel';
  if (s === 'daily-audio-briefing' || s === 'interactive-polls' || s === 'community-forum') return '/';
  if (s === 'product-comparisons') return '/section/tech?sub=Product+Comparisons';
  if (category === 'more' || category === 'services') return `/section/${s}`;
  if (s === category) return `/section/${category}`;
  return `/section/${category}?sub=${encodeURIComponent(label)}`;
}

export default function PortalHeader() {
  const navigate = useNavigate();
  const {
    editions,
    edition,
    languages,
    language,
    preferredSource,
    inTheNews,
    breakingNews,
    user,
    bookmarks,
    selectEdition,
    selectLanguage,
    togglePreferredSource,
    getMegaMenu,
    openModal,
    logout,
  } = usePortal();

  const [editionOpen, setEditionOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [hoveredNav, setHoveredNav] = useState(null);
  const [hoveredSub, setHoveredSub] = useState('');
  const [megaData, setMegaData] = useState(null);
  const [megaLoading, setMegaLoading] = useState(false);
  const [directoryOpen, setDirectoryOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [liveResults, setLiveResults] = useState([]);
  const [breakingVisible, setBreakingVisible] = useState(true);
  const [isStuck, setIsStuck] = useState(false);
  const [nowDate, setNowDate] = useState(() => new Date());
  const [prefFrame, setPrefFrame] = useState(0);

  const navSentinelRef = useRef(null);
  const searchInputRef = useRef(null);
  const closeHoverTimerRef = useRef(null);

  useEffect(() => {
    const id = setInterval(() => setNowDate(new Date()), 30000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (preferredSource) return undefined;
    const id = setInterval(() => setPrefFrame((f) => (f === 0 ? 1 : 0)), 2800);
    return () => clearInterval(id);
  }, [preferredSource]);

  useEffect(() => {
    const onScroll = () => {
      if (!navSentinelRef.current) return;
      const rect = navSentinelRef.current.getBoundingClientRect();
      setIsStuck(rect.top <= 0 && window.scrollY > 110);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setDirectoryOpen(false);
        setHoveredNav(null);
        setEditionOpen(false);
        setLangOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchOpen]);

  // Live backend search suggestions when typing in search overlay
  useEffect(() => {
    if (!searchOpen) return undefined;
    const q = searchQuery.trim();
    if (!q) {
      setLiveResults([]);
      return undefined;
    }
    const timer = setTimeout(async () => {
      try {
        const res = await api.search(q);
        setLiveResults((res.results || []).slice(0, 6));
      } catch {
        setLiveResults([]);
      }
    }, 180);
    return () => clearTimeout(timer);
  }, [searchQuery, searchOpen]);

  // Load dynamic stories when hovering story mega-menus or their left-rail items
  const activeStoryCategories = new Set([
    'world',
    'business',
    'tech',
    'cricket',
    'sports',
    'entertainment',
    'tv',
  ]);

  useEffect(() => {
    const t = setTimeout(() => {
      for (const cat of ['world', 'business', 'tech', 'cricket', 'sports', 'entertainment', 'tv']) {
        const firstSub = STORY_MEGA_LEFT_RAILS[cat]?.links?.[0] || '';
        getMegaMenu(cat, firstSub).catch(() => {});
      }
    }, 500);
    return () => clearTimeout(t);
  }, [getMegaMenu]);

  useEffect(() => {
    if (!hoveredNav || !activeStoryCategories.has(hoveredNav)) return;
    let cancelled = false;
    setMegaLoading(true);
    getMegaMenu(hoveredNav, hoveredSub)
      .then((data) => {
        if (!cancelled) {
          setMegaData(data);
          setMegaLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) setMegaLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [hoveredNav, hoveredSub, getMegaMenu]);

  const cancelHoverClose = () => {
    if (closeHoverTimerRef.current) {
      clearTimeout(closeHoverTimerRef.current);
      closeHoverTimerRef.current = null;
    }
  };

  const scheduleHoverClose = () => {
    cancelHoverClose();
    closeHoverTimerRef.current = setTimeout(() => {
      setHoveredNav(null);
      setHoveredSub('');
    }, 90);
  };

  const handleNavHover = (item) => {
    if (typeof window !== 'undefined' && window.innerWidth <= 767) return;
    cancelHoverClose();
    if (item.hoverType === 'none') {
      setHoveredNav(null);
      setHoveredSub('');
      return;
    }
    setDirectoryOpen(false);
    setHoveredNav(item.id);
    if (STORY_MEGA_LEFT_RAILS[item.id]?.links?.length) {
      setHoveredSub(STORY_MEGA_LEFT_RAILS[item.id].links[0]);
    } else {
      setHoveredSub('');
    }
  };

  const handleMoreHover = () => {
    if (typeof window !== 'undefined' && window.innerWidth <= 767) return;
    cancelHoverClose();
    setDirectoryOpen(false);
    setHoveredNav('more');
    setHoveredSub('');
  };

  const closeAllMenus = () => {
    setHoveredNav(null);
    setHoveredSub('');
    setDirectoryOpen(false);
    setEditionOpen(false);
    setLangOpen(false);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const q = searchQuery.trim() || TRENDING_SEARCHES[0];
    setSearchOpen(false);
    navigate(`/search?q=${encodeURIComponent(q)}`);
  };

  const activeNavObj = NAV_ITEMS.find((n) => n.id === hoveredNav);
  const leftRailConfig = hoveredNav ? STORY_MEGA_LEFT_RAILS[hoveredNav] : null;
  const isTwoColLeft = leftRailConfig?.columns === 2;

  return (
    <>
      {/* Mobile Compact Header (<768px) */}
      <div className="mobile-top-header">
        <div className="mobile-top-header__left">
          <button
            type="button"
            className="icon-btn-30"
            aria-label="Open directory menu"
            aria-expanded={directoryOpen}
            onClick={() => setDirectoryOpen((v) => !v)}
          >
            {directoryOpen ? <CloseIcon size={18} /> : <HamburgerIcon />}
          </button>
          <Link to="/" className="mobile-top-header__title" onClick={closeAllMenus}>
            TIMES OF NEW INDIA
          </Link>
        </div>
        <div className="mobile-top-header__right">
          <button
            type="button"
            className="mobile-download-btn"
            onClick={() => openModal('subscribe', 'Subscribe to Times+')}
          >
            Times+
          </button>
          <button
            type="button"
            className="icon-btn-30"
            aria-label="Open search"
            onClick={() => setSearchOpen(true)}
          >
            <SearchIcon size={17} />
          </button>
        </div>
      </div>

      {/* Desktop Top Utility Bar */}
      <div className="top-utility-bar" id="top">
        <div className="top-utility-left">
          {/* Edition (hover + click) */}
          <div
            className="utility-dropdown utility-dropdown--edition"
            onMouseEnter={() => {
              setEditionOpen(true);
              setLangOpen(false);
            }}
            onMouseLeave={() => setEditionOpen(false)}
          >
            <button
              type="button"
              className="utility-dropdown__btn"
              onClick={() => {
                setEditionOpen((v) => !v);
                setLangOpen(false);
              }}
              aria-expanded={editionOpen}
              aria-label={`Edition ${edition.code}`}
            >
              <span>Edition</span>
              <FlagIcon code={edition.code} />
              <strong>{edition.code}</strong>
              <ChevronDownIcon />
            </button>
            {editionOpen && (
              <div className="utility-dropdown__menu utility-dropdown__menu--edition" role="menu">
                {editions.map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    role="menuitem"
                    className={`utility-dropdown__item ${
                      item.code === edition.code ? 'utility-dropdown__item--active' : ''
                    }`}
                    onClick={() => {
                      selectEdition(item);
                      setEditionOpen(false);
                    }}
                  >
                    <FlagIcon code={item.code} />
                    <span>{item.code}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <span className="utility-divider">|</span>

          {/* Language (hover + click) */}
          <div
            className="utility-dropdown utility-dropdown--lang"
            onMouseEnter={() => {
              setLangOpen(true);
              setEditionOpen(false);
            }}
            onMouseLeave={() => setLangOpen(false)}
          >
            <button
              type="button"
              className="utility-dropdown__btn"
              onClick={() => {
                setLangOpen((v) => !v);
                setEditionOpen(false);
              }}
              aria-expanded={langOpen}
              aria-label={`Language ${language}`}
            >
              <span>{language}</span>
              <ChevronDownIcon />
            </button>
            {langOpen && (
              <div className="utility-dropdown__menu utility-dropdown__menu--lang" role="menu">
                {languages.map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    role="menuitem"
                    className={`utility-dropdown__item ${
                      lang === language ? 'utility-dropdown__item--active' : ''
                    }`}
                    onClick={() => {
                      selectLanguage(lang);
                      setLangOpen(false);
                    }}
                  >
                    <span>{lang}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <span className="utility-divider">|</span>
          <span>{formatLiveTimestamp(nowDate)}</span>
          <span className="utility-divider">|</span>

          <Link
            to={`/city/${slugifyClient(edition.city)}`}
            className="utility-weather"
            title={`${edition.city}: ${edition.condition || 'Partly Cloudy'}`}
          >
            <span>
              {edition.city} {edition.temp}
            </span>
            <WeatherSunCloudIcon code={edition.weatherCode} />
          </Link>
        </div>

        <div className="top-utility-right">
          <Link to="/epaper" className="cta-epaper" onClick={closeAllMenus}>
            Read ePaper
          </Link>
          <button
            type="button"
            className="cta-subscribe"
            onClick={() => openModal('subscribe', 'Subscribe to Times+')}
          >
            {user?.plan === 'plus' ? 'Times+ Active' : 'Subscribe To Times+'}
          </button>

          {user ? (
            <div className="utility-user-chip">
              <Link to="/saved" className="cta-signin" title="Saved articles & preferences">
                {user.displayName} ({bookmarks.length})
              </Link>
              <button
                type="button"
                className="utility-logout-btn"
                onClick={logout}
                aria-label="Sign out"
              >
                Out
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="cta-signin"
              onClick={() => openModal('signin', 'Sign In to Your Account')}
            >
              Sign In
            </button>
          )}

          {bookmarks.length > 0 && !user && (
            <Link to="/saved" className="utility-saved-link" aria-label={`Saved stories (${bookmarks.length})`}>
              <BookmarkIcon filled size={13} />
              <span>{bookmarks.length}</span>
            </Link>
          )}

          <div className="utility-socials" aria-label="Social channels">
            {['fb', 'x', 'rss', 'yt', 'ig', 'in', 'tg'].map((s) => (
              <Link
                key={s}
                to="/section/videos"
                aria-label={`Channel ${s}`}
                onClick={closeAllMenus}
              >
                <SocialCircleIcon type={s} />
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Centered Masthead */}
      <header className="masthead">
        <Link to="/" className="masthead-wordmark" onClick={closeAllMenus}>
          TIMES OF NEW INDIA
        </Link>
      </header>

      {/* Sticky Primary Navigation */}
      <div
        ref={navSentinelRef}
        className={`primary-nav-sentinel ${isStuck ? 'primary-nav-sentinel--stuck' : ''}`}
        onMouseEnter={cancelHoverClose}
        onMouseLeave={scheduleHoverClose}
      >
        <nav className="primary-nav" aria-label="Primary categories">
          <div className="primary-nav-list">
            <Link
              to="/section/toni-plus"
              className="nav-plus-brand"
              onMouseEnter={() => handleNavHover({ hoverType: 'none' })}
              onClick={closeAllMenus}
            >
              <span>TONI</span>
              <span className="nav-plus-brand__plus">+</span>
            </Link>

            {NAV_ITEMS.map((item) => {
              const isHovered = hoveredNav === item.id;
              return (
                <div
                  key={item.id}
                  className="nav-item-wrapper"
                  onMouseEnter={() => handleNavHover(item)}
                >
                  <Link
                    to={item.path}
                    className={`nav-link ${isHovered ? 'nav-link--active' : ''} ${
                      isHovered && item.hasCaret ? 'nav-link--has-caret' : ''
                    }`}
                    onClick={closeAllMenus}
                  >
                    {item.label}
                  </Link>
                </div>
              );
            })}

            {/* ••• More (Hover reveals 180px single-column dropdown, NO caret) */}
            <div
              className="nav-item-wrapper nav-item-wrapper--more"
              onMouseEnter={handleMoreHover}
            >
              <button
                type="button"
                className={`nav-link nav-link--more ${
                  hoveredNav === 'more' ? 'nav-link--active' : ''
                }`}
                aria-label="More categories"
                aria-expanded={hoveredNav === 'more'}
                onClick={() => setHoveredNav((prev) => (prev === 'more' ? null : 'more'))}
              >
                •••
              </button>

              {hoveredNav === 'more' && (
                <div className="more-dropdown" role="menu" aria-label="More categories">
                  <ul>
                    {MORE_DROPDOWN_LINKS.map((label) => (
                      <li key={label}>
                        <Link
                          to={getLinkTargetPath('more', label)}
                          className="more-dropdown__link"
                          onClick={closeAllMenus}
                        >
                          {label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          <div
            className="primary-nav-controls"
            onMouseEnter={() => handleNavHover({ hoverType: 'none' })}
          >
            <Link to="/live-tv" className="live-pill-btn" onClick={closeAllMenus}>
              <LiveTvIcon size={18} />
              <span>Live</span>
            </Link>
            <button
              type="button"
              className="icon-btn-30"
              aria-label="Search news"
              onClick={() => {
                setDirectoryOpen(false);
                setHoveredNav(null);
                setSearchOpen(true);
              }}
            >
              <SearchIcon size={18} />
            </button>
            <button
              type="button"
              className="icon-btn-30"
              aria-label="All sections menu"
              aria-expanded={directoryOpen}
              onClick={() => {
                setHoveredNav(null);
                setDirectoryOpen((v) => !v);
              }}
            >
              {directoryOpen ? <CloseIcon size={18} /> : <HamburgerIcon />}
            </button>
          </div>

          {/* 1. CITY HOVER DIRECTORY (2-Pane: 140px Metro Cities + 5-col 69 Other Cities) */}
          {hoveredNav === 'city' && (
            <div className="mega-dir-panel" role="region" aria-label="City directory">
              <div className="mega-dir-left">
                <h4 className="mega-dir-heading">{CITY_DIRECTORY.leftTitle}</h4>
                <ul className="mega-dir-left-list">
                  {CITY_DIRECTORY.leftLinks.map((city) => (
                    <li key={city}>
                      <Link
                        to={getCityTargetPath(city)}
                        className="mega-dir-link"
                        onClick={closeAllMenus}
                      >
                        {city}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mega-dir-right">
                <h4 className="mega-dir-heading">{CITY_DIRECTORY.rightTitle}</h4>
                <ul className="mega-dir-five-cols">
                  {CITY_DIRECTORY.rightLinks.map((city) => (
                    <li key={city}>
                      <Link
                        to={getCityTargetPath(city)}
                        className="mega-dir-link"
                        onClick={closeAllMenus}
                      >
                        {city}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* 2. INDIA HOVER DIRECTORY (1-Pane 5-Column Text Directory, 38 links, no headings) */}
          {hoveredNav === 'india' && (
            <div className="mega-dir-panel mega-dir-panel--india" role="region" aria-label="India directory">
              <ul className="mega-dir-five-cols mega-dir-five-cols--india">
                {INDIA_DIRECTORY_LINKS.map((item) => (
                  <li key={item}>
                    <Link
                      to={getLinkTargetPath('india', item)}
                      className="mega-dir-link"
                      onClick={closeAllMenus}
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* 3. STORY MEGA-MENUS: World, Business, Tech, Sports, Entertainment, TV & Full-Width Cricket */}
          {activeNavObj && activeStoryCategories.has(activeNavObj.id) && (
            <div
              className={`mega-story-panel ${
                activeNavObj.id === 'cricket' ? 'mega-story-panel--cricket' : ''
              }`}
              role="region"
              aria-label={`${activeNavObj.label} stories`}
            >
              {activeNavObj.id !== 'cricket' && leftRailConfig && (
                <div
                  className={`mega-story-left ${
                    isTwoColLeft ? 'mega-story-left--two-col' : 'mega-story-left--one-col'
                  }`}
                >
                  {leftRailConfig.links.map((linkLabel) => {
                    const isSubActive =
                      (hoveredSub || leftRailConfig.links[0]).toLowerCase() ===
                      linkLabel.toLowerCase();
                    return (
                      <Link
                        key={linkLabel}
                        to={getLinkTargetPath(activeNavObj.id, linkLabel)}
                        className={`mega-story-left__link ${
                          isSubActive ? 'mega-story-left__link--active' : ''
                        }`}
                        onMouseEnter={() => setHoveredSub(linkLabel)}
                        onClick={closeAllMenus}
                      >
                        {linkLabel}
                      </Link>
                    );
                  })}
                </div>
              )}

              <div
                className={`mega-story-right ${
                  activeNavObj.id === 'cricket' ? 'mega-story-right--full' : ''
                } ${isTwoColLeft ? 'mega-story-right--narrow' : ''}`}
              >
                {megaData?.columns?.length && megaData.category === activeNavObj.id ? (
                  megaData.columns.map((col, colIdx) => (
                    <div key={`${megaData.category}-${colIdx}`} className="mega-story-col">
                      <figure className="mega-story-lead">
                        <Link
                          to={`/article/${col.lead.slug || col.lead.id}`}
                          className="mega-story-lead__link"
                          onClick={closeAllMenus}
                        >
                          <div className="mega-story-lead__thumb-wrap">
                            <img
                              src={col.lead.image}
                              alt={col.lead.title}
                              onError={(e) => {
                                e.currentTarget.onerror = null;
                                e.currentTarget.src = '/images/hero-civic-dome.jpg';
                              }}
                            />
                            {col.lead.badgeType === 'video' && (
                              <span className="mega-media-badge" aria-label="Video story">
                                <SquarePlayOutlineIcon size={13} />
                              </span>
                            )}
                            {col.lead.badgeType === 'gallery' && (
                              <span className="mega-media-badge" aria-label="Photo gallery">
                                <GalleryMiniIcon size={13} />
                              </span>
                            )}
                          </div>
                          <figcaption className="mega-story-lead__caption">
                            {col.lead.title}
                          </figcaption>
                        </Link>
                      </figure>

                      {col.links.map((story) => (
                        <div key={story.id} className="mega-story-sub">
                          <Link
                            to={`/article/${story.slug || story.id}`}
                            className={`mega-story-sub__link ${
                              story.icon ? 'mega-story-sub__link--has-icon' : ''
                            }`}
                            onClick={closeAllMenus}
                          >
                            <span>{story.title}</span>
                            {story.icon === 'video' && (
                              <span className="mega-inline-icon mega-inline-icon--video" aria-hidden="true">
                                ▶
                              </span>
                            )}
                            {story.icon === 'gallery' && (
                              <span className="mega-inline-icon mega-inline-icon--gallery" aria-hidden="true">
                                <GalleryMiniIcon size={12} />
                              </span>
                            )}
                            {story.icon === 'plus' && (
                              <span className="mega-inline-icon mega-inline-icon--plus" aria-hidden="true">
                                +
                              </span>
                            )}
                          </Link>
                        </div>
                      ))}
                    </div>
                  ))
                ) : (
                  <div className="mega-story-loading">
                    {megaLoading ? 'Loading latest stories...' : 'Updating stories...'}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* 5-Column Full Directory Overlay (Hamburger click) */}
          {directoryOpen && (
            <div className="directory-overlay" role="dialog" aria-label="All sections directory">
              {DIRECTORY_COLUMNS.map((col, idx) => (
                <div key={idx}>
                  {col.map((group) => (
                    <div key={group.title} className="directory-col__group">
                      <h3 className="directory-col__title">{group.title}</h3>
                      {group.links.map((link) => (
                        <Link
                          key={link}
                          to={getLinkTargetPath(group.category || 'india', link)}
                          className="directory-col__link"
                          onClick={closeAllMenus}
                        >
                          {link}
                        </Link>
                      ))}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          )}
        </nav>
      </div>

      {/* Mobile Top Banner Ad Slot */}
      <div className="mobile-top-ad">
        <div className="ad-slot__box ad-slot__box--mobile-top">
          <span className="ad-slot__label">Ad Slot 320×50</span>
          <strong style={{ fontSize: '12px' }}>Sponsored Placement Placeholder</strong>
        </div>
      </div>

      {/* In The News L2 Sub-Nav + Right-Pinned Animated Select / Preferred on G Badge */}
      <div className="in-the-news-bar">
        <div className="in-the-news-list">
          <span className="in-the-news-label">In The News</span>
          {inTheNews.map((item) => (
            <Link
              key={item.label}
              to={`/section/${item.slug}?sub=${encodeURIComponent(item.label)}`}
              className="in-the-news-link"
              onClick={closeAllMenus}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <button
          type="button"
          className={`preferred-g-btn ${preferredSource ? 'preferred-g-btn--saved' : ''}`}
          onClick={togglePreferredSource}
          aria-pressed={preferredSource}
          title="Save Times of New India as your Preferred News Source"
        >
          {preferredSource ? (
            <>
              <span>Preferred on</span>
              <GoogleGColorIcon size={13} />
              <span className="preferred-g-check">✓</span>
            </>
          ) : prefFrame === 0 ? (
            <>
              <span>Select</span>
              <span className="preferred-g-red-badge" aria-hidden="true">
                G
              </span>
            </>
          ) : (
            <>
              <span>Preferred on</span>
              <GoogleGColorIcon size={13} />
            </>
          )}
        </button>
      </div>

      {/* Dismissible Red Breaking Strip */}
      {breakingVisible && (
        <div className="breaking-bar" role="region" aria-label="Breaking news">
          <div className="breaking-bar__left">
            <Link to="/live-tv" className="now-playing-badge" onClick={closeAllMenus}>
              <span>▶</span>
              <span>{breakingNews.badge || 'Now Playing'}</span>
            </Link>
            <Link
              to={`/article/${breakingNews.slug || breakingNews.id || 'lead-1'}`}
              className="breaking-bar__headline"
              onClick={closeAllMenus}
            >
              {breakingNews.headline}
            </Link>
          </div>
          <button
            type="button"
            className="breaking-bar__close"
            aria-label="Dismiss breaking news strip"
            onClick={() => setBreakingVisible(false)}
          >
            <CloseIcon size={16} />
          </button>
        </div>
      )}

      {/* Frosted Search Overlay */}
      {searchOpen && (
        <div className="search-overlay" role="dialog" aria-modal="true" aria-label="Search portal">
          <div className="search-overlay__inner">
            <div className="search-overlay__form-wrap">
              <form className="search-overlay__form" onSubmit={handleSearchSubmit}>
                <input
                  ref={searchInputRef}
                  id="portal-search-input"
                  name="portalSearch"
                  type="search"
                  className="search-overlay__input"
                  placeholder="Latest News, Videos, Photos"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button type="submit" className="search-overlay__submit">
                  SEARCH
                </button>
              </form>
              <div className="search-overlay__dropdown">
                <div className="search-overlay__trending-head">
                  {searchQuery.trim() && liveResults.length > 0 ? 'MATCHING STORIES' : 'TRENDING'}
                </div>
                {searchQuery.trim() && liveResults.length > 0
                  ? liveResults.map((art) => (
                      <button
                        key={art.id}
                        type="button"
                        className="search-overlay__item"
                        onClick={() => {
                          setSearchOpen(false);
                          navigate(`/article/${art.slug || art.id}`);
                        }}
                      >
                        <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', paddingRight: '8px' }}>
                          {art.title}
                        </span>
                        <span style={{ color: '#e21b22', fontSize: '11px', fontWeight: 700, flexShrink: 0 }}>
                          {art.category.toUpperCase()}
                        </span>
                      </button>
                    ))
                  : TRENDING_SEARCHES.map((item) => (
                      <button
                        key={item}
                        type="button"
                        className="search-overlay__item"
                        onClick={() => {
                          setSearchQuery(item);
                          setSearchOpen(false);
                          navigate(`/search?q=${encodeURIComponent(item)}`);
                        }}
                      >
                        <span>{item}</span>
                        <span style={{ color: '#9ca3af', fontSize: '12px' }}>↗</span>
                      </button>
                    ))}
              </div>
            </div>
            <button
              type="button"
              className="icon-btn-30"
              aria-label="Close search"
              onClick={() => setSearchOpen(false)}
            >
              <CloseIcon size={20} />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
