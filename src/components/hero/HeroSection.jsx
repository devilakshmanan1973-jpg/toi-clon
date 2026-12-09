import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FEATURED_VIDEOS,
  HERO_CENTER_SECONDARY,
  HERO_LEFT_ITEMS,
  HERO_LEFT_LEAD,
  HERO_PRIMARY_STORIES,
  PROMO_SLIDES,
} from '../../data/portalData';
import { usePortal } from '../../context/PortalContext';
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  Forward10Icon,
  GalleryOverlayIcon,
  LiveTvIcon,
  PlayPauseTriangle,
  RedVideoCircleIcon,
  Replay10Icon,
  VolumeIcon,
} from '../common/Icons';

function formatTime(totalSeconds) {
  const mins = Math.floor(totalSeconds / 60);
  const secs = Math.floor(totalSeconds % 60);
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

function getStoryLink(item) {
  if (item?.slug || item?.id) return `/article/${item.slug || item.id}`;
  return `/search?q=${encodeURIComponent(item?.title || '')}`;
}

export default function HeroSection({ audioRef }) {
  const { homeData, poll, votePoll } = usePortal();
  const [leadIdx, setLeadIdx] = useState(0);
  const [promoIdx, setPromoIdx] = useState(0);

  // Audio briefing state (286 seconds = 4:46)
  const totalDuration = 286;
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [audioTime, setAudioTime] = useState(0);
  const [audioMuted, setAudioMuted] = useState(false);

  useEffect(() => {
    if (!audioPlaying) return undefined;
    const timer = setInterval(() => {
      setAudioTime((prev) => {
        if (prev + 1 >= totalDuration) {
          setAudioPlaying(false);
          return 0;
        }
        return prev + 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [audioPlaying]);

  const primaryStories =
    homeData?.hero?.primaryStories?.length >= 2
      ? homeData.hero.primaryStories.map((s, idx) => ({
          ...s,
          duration: s.badgeText || HERO_PRIMARY_STORIES[idx]?.duration || '05:10',
          image: s.image || HERO_PRIMARY_STORIES[idx]?.image || '/images/hero-civic-dome.jpg',
        }))
      : HERO_PRIMARY_STORIES;

  const centerSecondary =
    homeData?.hero?.centerSecondary?.length >= 5
      ? homeData.hero.centerSecondary.map((s, idx) => {
          const fallback = HERO_CENTER_SECONDARY[idx % HERO_CENTER_SECONDARY.length];
          return {
            id: s.id,
            slug: s.slug,
            title: s.title,
            synopsis: s.synopsis || fallback.synopsis,
            image: s.image || fallback.image,
            badge: s.badgeType
              ? { type: s.badgeType, text: s.badgeText || '03:10' }
              : fallback.badge,
          };
        })
      : HERO_CENTER_SECONDARY;

  const leftLead = homeData?.hero?.leftLead
    ? {
        ...homeData.hero.leftLead,
        duration: homeData.hero.leftLead.badgeText || HERO_LEFT_LEAD.duration,
        image: homeData.hero.leftLead.image || HERO_LEFT_LEAD.image,
      }
    : HERO_LEFT_LEAD;

  const leftItems =
    homeData?.hero?.leftItems?.length >= 6
      ? homeData.hero.leftItems.map((s, idx) => ({
          id: s.id,
          slug: s.slug,
          cat: (s.subCategory || s.category || HERO_LEFT_ITEMS[idx % HERO_LEFT_ITEMS.length].cat).replace(/-/g, ' '),
          isVideo: s.badgeType === 'video' || idx % 3 !== 2,
          title: s.title,
        }))
      : HERO_LEFT_ITEMS;

  const currentLead = primaryStories[leadIdx % primaryStories.length];
  const currentPromo = PROMO_SLIDES[promoIdx];
  const pollOptions = poll?.options || [];
  const totalVotes = pollOptions.reduce((sum, o) => sum + Number(o.votes || 0), 0) || 1;
  const selectedVote = poll?.userVote || null;

  return (
    <section className="hero-grid" aria-label="Top Stories">
      {/* LEFT RAIL (178px) */}
      <aside className="hero-col-left" aria-label="Left headline rail">
        <article className="left-rail-item">
          <Link to={getStoryLink(leftLead)} className="left-rail-item__title">
            {leftLead.title}
          </Link>
          <Link to={getStoryLink(leftLead)} className="left-rail-lead-thumb">
            <img
              src={leftLead.image}
              alt={leftLead.title}
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = HERO_LEFT_LEAD.image;
              }}
            />
            <span className="badge-video-dark">
              <RedVideoCircleIcon size={14} />
              <span>{leftLead.duration}</span>
            </span>
          </Link>
        </article>

        {leftItems.map((item) => (
          <article key={item.id} className="left-rail-item">
            <div className="left-rail-item__cat-row">
              <span className="left-rail-item__cat">{item.cat}</span>
              {item.isVideo && <RedVideoCircleIcon size={14} />}
            </div>
            <Link to={getStoryLink(item)} className="left-rail-item__title">
              {item.title}
            </Link>
          </article>
        ))}

        <div className="watch-now-card">
          <div className="watch-now-card__top">
            <LiveTvIcon size={28} />
            <span className="watch-now-card__text">Stay Updated on Latest News</span>
          </div>
          <Link to="/live-tv" className="watch-now-card__btn">
            Watch Now
          </Link>
        </div>
      </aside>

      {/* CENTER LEAD COLUMN (458px) */}
      <main className="hero-col-center">
        <article className="hero-lead-card">
          <Link to={getStoryLink(currentLead)} className="hero-lead-title">
            {currentLead.title}
          </Link>
          <div className="hero-lead-media">
            <Link to={getStoryLink(currentLead)} style={{ display: 'block', width: '100%', height: '100%' }}>
              <img
                src={currentLead.image}
                alt={currentLead.title}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = '/images/hero-civic-dome.jpg';
                }}
              />
            </Link>
            <button
              type="button"
              className="new-story-pill"
              onClick={() => setLeadIdx((idx) => (idx + 1) % primaryStories.length)}
              title="Toggle updated lead story"
            >
              <span>1 New Story</span>
              <span>⟳</span>
            </button>
            <span className="badge-video-dark">
              <RedVideoCircleIcon size={16} />
              <span>{currentLead.duration}</span>
            </span>
          </div>
        </article>

        {centerSecondary.map((item) => (
          <article key={item.id} className="hero-secondary-item">
            <div className="hero-secondary-item__copy">
              <Link to={getStoryLink(item)} className="hero-secondary-item__title">
                {item.title}
              </Link>
              <p className="hero-secondary-item__synopsis">{item.synopsis}</p>
            </div>
            <Link to={getStoryLink(item)} className="hero-secondary-item__thumb">
              <img
                src={item.image}
                alt={item.title}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = '/images/thumb-diplomacy.jpg';
                }}
              />
              {item.badge?.type === 'video' && (
                <span className="badge-video-dark">
                  <RedVideoCircleIcon size={14} />
                  <span>{item.badge.text}</span>
                </span>
              )}
              {item.badge?.type === 'plus' && <span className="badge-plus-corner">+</span>}
              {item.badge?.type === 'gallery' && (
                <span className="badge-gallery-corner">
                  <GalleryOverlayIcon size={22} />
                </span>
              )}
              {item.badge?.type === 'live' && (
                <span className="badge-live-card">
                  <span className="badge-live-dot" />
                  <span>Live</span>
                </span>
              )}
            </Link>
          </article>
        ))}

        {/* Top News Audio Briefing Inline Player */}
        <div
          ref={audioRef}
          className="audio-briefing-bar"
          role="region"
          aria-label="Top News Audio Briefing"
        >
          <div className="audio-briefing-bar__title">
            Top News Audio Briefing - Evening Bulletin {audioMuted ? '(Muted)' : ''}
          </div>
          <div className="audio-briefing-bar__controls">
            <button
              type="button"
              className="audio-skip-btn"
              aria-label="Rewind 10 seconds"
              onClick={() => setAudioTime((t) => Math.max(0, t - 10))}
            >
              <Replay10Icon />
            </button>
            <button
              type="button"
              className="audio-play-btn"
              aria-label={audioPlaying ? 'Pause audio briefing' : 'Play audio briefing'}
              onClick={() => setAudioPlaying((p) => !p)}
            >
              <PlayPauseTriangle playing={audioPlaying} />
            </button>
            <button
              type="button"
              className="audio-skip-btn"
              aria-label="Forward 10 seconds"
              onClick={() => setAudioTime((t) => Math.min(totalDuration, t + 10))}
            >
              <Forward10Icon />
            </button>
            <button
              type="button"
              className="audio-skip-btn"
              aria-label={audioMuted ? 'Unmute audio briefing' : 'Mute audio briefing'}
              onClick={() => setAudioMuted((m) => !m)}
            >
              <VolumeIcon muted={audioMuted} />
            </button>
            <span className="audio-time">{formatTime(audioTime)}</span>
            <input
              id="audio-briefing-scrubber"
              name="audioScrubber"
              type="range"
              min={0}
              max={totalDuration}
              value={audioTime}
              onChange={(e) => setAudioTime(Number(e.target.value))}
              className="audio-scrubber"
              aria-label="Audio briefing timeline"
            />
            <span className="audio-time" style={{ textAlign: 'right' }}>
              {formatTime(totalDuration)}
            </span>
          </div>
        </div>
      </main>

      {/* RIGHT RAIL (300px) */}
      <aside className="hero-col-right" aria-label="Right sidebar widgets">
        <div className="ad-slot">
          <span className="ad-slot__label">Advertisement</span>
          <div className="ad-slot__box ad-slot__box--mrec">
            <span className="gutter-ad-placeholder__badge">300 × 250 MREC Slot</span>
            <strong style={{ fontSize: '15px', color: '#1a1a1a' }}>
              Seasonal Travel Deals Placeholder
            </strong>
            <span style={{ fontSize: '12px', color: '#595959' }}>
              Clean container matching top right-rail display placement.
            </span>
          </div>
        </div>

        {/* Promo Carousel */}
        <div className="promo-carousel-card">
          <div className="promo-carousel-box">
            <img src={currentPromo.image} alt={currentPromo.title} />
            <div className="promo-carousel-box__content">
              <div className="promo-carousel-box__eyebrow">{currentPromo.eyebrow}</div>
              <div className="promo-carousel-box__title">{currentPromo.title}</div>
              <Link
                to={`/search?q=${encodeURIComponent(currentPromo.eyebrow)}`}
                className="promo-carousel-box__cta"
              >
                {currentPromo.cta} →
              </Link>
            </div>
          </div>
          <div className="carousel-controls-row">
            <div className="carousel-dots" role="tablist" aria-label="Promo slides">
              {PROMO_SLIDES.map((s, idx) => (
                <button
                  key={s.eyebrow}
                  type="button"
                  aria-label={`Promo slide ${idx + 1}`}
                  className={`carousel-dot ${idx === promoIdx ? 'carousel-dot--active' : ''}`}
                  onClick={() => setPromoIdx(idx)}
                />
              ))}
            </div>
            <div className="carousel-arrows">
              <button
                type="button"
                className="circle-arrow-btn"
                aria-label="Previous slide"
                onClick={() =>
                  setPromoIdx((i) => (i - 1 + PROMO_SLIDES.length) % PROMO_SLIDES.length)
                }
              >
                <ChevronLeftIcon size={14} />
              </button>
              <button
                type="button"
                className="circle-arrow-btn"
                aria-label="Next slide"
                onClick={() => setPromoIdx((i) => (i + 1) % PROMO_SLIDES.length)}
              >
                <ChevronRightIcon size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* Featured Videos */}
        <div className="featured-videos-widget">
          <Link to="/section/videos" className="section-heading section-heading--sub">
            <span>Featured Videos</span>
            <ChevronRightIcon size={16} />
          </Link>

          <Link
            to={`/search?q=${encodeURIComponent(FEATURED_VIDEOS.lead.title)}`}
            className="featured-video-hero"
            style={{ display: 'block' }}
          >
            <div className="featured-video-hero__media">
              <img src={FEATURED_VIDEOS.lead.image} alt={FEATURED_VIDEOS.lead.title} />
              <span className="badge-video-dark">
                <RedVideoCircleIcon size={14} />
                <span>{FEATURED_VIDEOS.lead.duration}</span>
              </span>
            </div>
            <div className="featured-video-hero__title">{FEATURED_VIDEOS.lead.title}</div>
          </Link>

          {FEATURED_VIDEOS.items.map((vid) => (
            <Link
              key={vid.id}
              to={`/search?q=${encodeURIComponent(vid.title)}`}
              className="featured-video-mini"
            >
              <div className="featured-video-mini__thumb">
                <img src={vid.image} alt={vid.title} />
                <span className="badge-video-dark" style={{ fontSize: '10px', padding: '2px 5px' }}>
                  <span>{vid.duration}</span>
                </span>
              </div>
              <div className="featured-video-mini__title">{vid.title}</div>
            </Link>
          ))}
        </div>

        <div className="ad-slot">
          <span className="ad-slot__label">Advertisement</span>
          <div className="ad-slot__box ad-slot__box--mrec">
            <span className="gutter-ad-placeholder__badge">300 × 250 MREC Slot</span>
            <strong style={{ fontSize: '15px', color: '#1a1a1a' }}>
              Events &amp; Summit Showcase
            </strong>
            <span style={{ fontSize: '12px', color: '#595959' }}>
              Placeholder matching lower right-rail sponsor unit.
            </span>
          </div>
        </div>

        {/* Interactive Persistent Poll Widget */}
        <div className="poll-card" aria-live="polite">
          <div className="poll-card__header">
            <span className="poll-badge">Poll</span>
            <span className="poll-card__subtitle">
              Vote &amp; Share Your View <ChevronRightIcon size={14} />
            </span>
          </div>
          <h3 className="poll-card__question">{poll?.question}</h3>
          {pollOptions.map((opt) => {
            const count = Number(opt.votes || 0);
            const pct = Math.round((count / totalVotes) * 100);
            const active = selectedVote === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                className={`poll-option ${active ? 'poll-option--selected' : ''}`}
                onClick={() => votePoll(opt.id)}
              >
                {selectedVote && (
                  <span className="poll-option__fill" style={{ width: `${pct}%` }} />
                )}
                <span className="poll-option__left">
                  <input id={`poll-opt-${opt.id}`} name="pollVote" type="radio" checked={active} readOnly tabIndex={-1} />
                  <span>{opt.label}</span>
                </span>
                {selectedVote && <span className="poll-option__pct">{pct}%</span>}
              </button>
            );
          })}
          <div className="poll-card__footer">
            <span>{(totalVotes / 1000).toFixed(1)}k+ users shared opinion today</span>
            <Link to="/section/india" className="poll-card__share-link">
              <span>Share Opinion</span>
              <ChevronRightIcon size={13} />
            </Link>
          </div>
        </div>
      </aside>
    </section>
  );
}
