import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CITY_CRIME_RAIL,
  ENTERTAINMENT_RAIL,
  EVENT_CAROUSEL,
  LIFESTYLE_GRID,
  MANTRA_VIDEOS_RAIL,
  SCIENCE_RAIL,
  SELECT_VISUAL_STORIES,
  TECH_THREE_COL,
  TRENDING_PILLS,
  VIDEO_TABS,
} from '../../data/portalData';
import { usePortal } from '../../context/PortalContext';
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  GalleryMiniIcon,
  RedVideoCircleIcon,
  SquarePlayOutlineIcon,
} from '../common/Icons';

function RailMediaBadge({ badge }) {
  if (!badge) return null;
  if (badge.kind === 'gallery') {
    return (
      <span className="badge-video-red">
        <GalleryMiniIcon size={12} />
        <span>{badge.text}</span>
      </span>
    );
  }
  return (
    <span className="badge-video-red">
      <SquarePlayOutlineIcon size={12} />
      <span>{badge.text}</span>
    </span>
  );
}

function storyRoute(item, fallbackSearch) {
  if (item?.slug || item?.id) return `/article/${item.slug || item.id}`;
  return `/search?q=${encodeURIComponent(fallbackSearch || item?.title || '')}`;
}

export default function PortalSections() {
  const { homeData, communityPosts, addCommunityPost, likeCommunityPost, openModal } = usePortal();

  const pillsRef = useRef(null);
  const [eventPage, setEventPage] = useState(0);
  const [communityDraft, setCommunityDraft] = useState('');
  const [submittingPost, setSubmittingPost] = useState(false);
  const [postError, setPostError] = useState('');
  const [activeVideoTab, setActiveVideoTab] = useState('Top News');
  const [featuredOverride, setFeaturedOverride] = useState(null);

  const scrollPills = (dir) => {
    if (!pillsRef.current) return;
    pillsRef.current.scrollBy({ left: dir * 220, behavior: 'smooth' });
  };

  const visibleEvents = EVENT_CAROUSEL.slice(eventPage * 3, eventPage * 3 + 3);
  const currentTabData = VIDEO_TABS[activeVideoTab];
  const activeFeaturedVideo = featuredOverride || currentTabData.featured;

  const handleCommunitySubmit = async (e) => {
    e.preventDefault();
    const trimmed = communityDraft.trim();
    if (trimmed.length < 2) {
      setPostError('Please enter at least 2 characters.');
      return;
    }
    setSubmittingPost(true);
    setPostError('');
    try {
      await addCommunityPost(trimmed, 'Community');
      setCommunityDraft('');
    } catch (err) {
      setPostError(err.message || 'Could not publish post.');
    } finally {
      setSubmittingPost(false);
    }
  };

  // Merge live backend tech/city/entertainment/science stories when available
  const liveTech = homeData?.sections?.tech || [];
  const techCols = TECH_THREE_COL.map((col, idx) => {
    const start = idx * 4;
    const liveSlice = liveTech.slice(start, start + 4);
    if (idx === 0 && liveSlice.length >= 4) {
      return {
        ...col,
        leadItem: liveSlice[0],
        leadTitle: liveSlice[0].title,
        image: liveSlice[0].image || col.image,
        linkItems: liveSlice.slice(1, 4),
      };
    }
    return {
      ...col,
      leadItem: null,
      linkItems: col.links.map((t) => ({ title: t })),
    };
  });

  const cityRail = (homeData?.sections?.city?.length >= 6
    ? homeData.sections.city.slice(0, 6).map((s, idx) => ({
        id: s.id,
        slug: s.slug,
        title: s.title,
        badge: null,
        image: s.image || CITY_CRIME_RAIL[idx].image,
      }))
    : CITY_CRIME_RAIL);

  const entRail = (homeData?.sections?.entertainment?.length >= 6
    ? homeData.sections.entertainment.slice(0, 6).map((s, idx) => ({
        id: s.id,
        slug: s.slug,
        title: s.title,
        badge: ENTERTAINMENT_RAIL[idx]?.badge || { kind: 'video', text: '02:30' },
        image: s.image || ENTERTAINMENT_RAIL[idx].image,
      }))
    : ENTERTAINMENT_RAIL);

  const sciRail = (homeData?.sections?.science?.length >= 6
    ? homeData.sections.science.slice(0, 6).map((s, idx) => ({
        id: s.id,
        slug: s.slug,
        title: s.title,
        duration: s.badgeText || SCIENCE_RAIL[idx].duration,
        image: s.image || SCIENCE_RAIL[idx].image,
      }))
    : SCIENCE_RAIL);

  return (
    <>
      {/* Trending News Capsule Strip */}
      <div className="capsule-strip" aria-label="Trending News Topics">
        <span className="capsule-strip__label">Trending News</span>
        <div ref={pillsRef} className="capsule-strip__track">
          {TRENDING_PILLS.map((pill) => (
            <Link
              key={pill}
              to={`/search?q=${encodeURIComponent(pill)}`}
              className="capsule-pill"
            >
              {pill}
            </Link>
          ))}
        </div>
        <div className="carousel-arrows">
          <button
            type="button"
            className="circle-arrow-btn"
            aria-label="Scroll trending left"
            onClick={() => scrollPills(-1)}
          >
            <ChevronLeftIcon size={14} />
          </button>
          <button
            type="button"
            className="circle-arrow-btn"
            aria-label="Scroll trending right"
            onClick={() => scrollPills(1)}
          >
            <ChevronRightIcon size={14} />
          </button>
        </div>
      </div>

      <div className="double-dotted-divider" />

      {/* 3-Column Event / Promo Carousel */}
      <section aria-label="Special Initiatives & Events">
        <div className="three-col-grid">
          {visibleEvents.map((ev) => (
            <article key={ev.id} className="event-card">
              <Link to={`/search?q=${encodeURIComponent(ev.title)}`}>
                <div className="event-card__media">
                  <img src={ev.image} alt={ev.title} />
                </div>
                <div className="event-card__body">
                  <div className="event-card__tag">{ev.tag}</div>
                  <h3 className="event-card__title">{ev.title}</h3>
                </div>
              </Link>
            </article>
          ))}
        </div>
        <div className="carousel-controls-row">
          <div className="carousel-dots">
            {[0, 1].map((idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Events page ${idx + 1}`}
                className={`carousel-dot ${eventPage === idx ? 'carousel-dot--active' : ''}`}
                onClick={() => setEventPage(idx)}
              />
            ))}
          </div>
          <div className="carousel-arrows">
            <button
              type="button"
              className="circle-arrow-btn"
              aria-label="Previous events"
              onClick={() => setEventPage((p) => (p === 0 ? 1 : 0))}
            >
              <ChevronLeftIcon size={14} />
            </button>
            <button
              type="button"
              className="circle-arrow-btn"
              aria-label="Next events"
              onClick={() => setEventPage((p) => (p === 1 ? 0 : 1))}
            >
              <ChevronRightIcon size={14} />
            </button>
          </div>
        </div>
      </section>

      <div className="double-dotted-divider" />

      {/* 3-Column Tech / Gadgets / Also in News */}
      <section id="tech" className="three-col-grid" aria-label="Technology and Gadgets">
        {techCols.map((col) => (
          <div key={col.heading}>
            <Link
              to={`/section/${col.slug}`}
              className="section-heading"
              style={{ marginBottom: '14px' }}
            >
              <span>{col.heading}</span>
              <ChevronRightIcon size={16} />
            </Link>
            <Link
              to={storyRoute(col.leadItem, col.leadTitle)}
              className="cat-col-list__lead"
              style={{ display: 'block' }}
            >
              <div className="cat-col-list__thumb">
                <img
                  src={col.image}
                  alt={col.leadTitle}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = '/images/thumb-tech-npu.jpg';
                  }}
                />
              </div>
              <div className="cat-col-list__lead-title">{col.leadTitle}</div>
            </Link>
            {col.linkItems.map((item) => (
              <Link
                key={item.id || item.title}
                to={storyRoute(item.id ? item : null, item.title)}
                className="cat-col-list__item"
              >
                {item.title}
              </Link>
            ))}
          </div>
        ))}
      </section>

      <div className="double-dotted-divider" />

      {/* Community Conversation Box (Persisted in SQLite) */}
      <section className="community-box" aria-label="Community Discussion">
        <div className="community-box__art">
          <img src="/images/community-group.jpg" alt="Community discussion group" />
        </div>
        <div className="community-box__main">
          <div className="community-box__eyebrow">
            <span className="community-box__badge">TONI</span>
            <span>Community | Start a conversation</span>
          </div>
          <h2 className="community-box__heading">
            Got something to ask or share? Start a conversation with the community
          </h2>
          <form onSubmit={handleCommunitySubmit}>
            <div className="community-composer">
              <textarea
                id="community-post-textarea"
                name="communityPost"
                className="community-composer__textarea"
                maxLength={100}
                placeholder="What would you like to ask or share?"
                value={communityDraft}
                onChange={(e) => setCommunityDraft(e.target.value)}
                aria-label="Community message"
              />
              <div className="community-composer__counter">{communityDraft.length}/100</div>
            </div>
            {postError && <p className="community-error">{postError}</p>}
            <div className="community-box__actions">
              <span className="community-box__guidelines">
                Be respectful · Community guidelines
              </span>
              <button
                type="submit"
                disabled={!communityDraft.trim() || submittingPost}
                className={`community-post-btn ${
                  communityDraft.trim() ? 'community-post-btn--ready' : ''
                }`}
              >
                {submittingPost ? 'Posting...' : 'Post'}
              </button>
            </div>
          </form>
          {communityPosts.length > 0 && (
            <div className="community-feed-list">
              {communityPosts.slice(0, 2).map((post) => (
                <div key={post.id} className="community-posted-note">
                  <div className="community-posted-note__meta">
                    <strong>{post.authorName}</strong>
                    <span>· {post.topic}</span>
                    <button
                      type="button"
                      className="community-like-btn"
                      onClick={() => likeCommunityPost(post.id)}
                      aria-label={`Upvote post (${post.likes})`}
                    >
                      ▲ {post.likes}
                    </button>
                  </div>
                  <div>“{post.content}”</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <div className="double-dotted-divider" />

      {/* 6-Column Rail: City Crime */}
      <section id="city" aria-label="City Crime">
        <div className="section-header-row">
          <Link to="/section/city" className="section-heading">
            <span>City News &amp; Crime</span>
            <ChevronRightIcon size={18} />
          </Link>
        </div>
        <div className="six-col-rail">
          {cityRail.map((item) => (
            <Link key={item.id} to={storyRoute(item, item.title)}>
              <div className="rail-card__media">
                <img
                  src={item.image}
                  alt={item.title}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = '/images/select-water-cities.jpg';
                  }}
                />
              </div>
              <div className="rail-card__title">{item.title}</div>
            </Link>
          ))}
        </div>
      </section>

      <div className="double-dotted-divider" />

      {/* 6-Column Rail: Entertainment & Culture */}
      <section id="entertainment" aria-label="Entertainment & Culture">
        <div className="section-header-row">
          <Link to="/section/entertainment" className="section-heading">
            <span>Entertainment &amp; Culture</span>
            <ChevronRightIcon size={18} />
          </Link>
        </div>
        <div className="six-col-rail">
          {entRail.map((item) => (
            <Link key={item.id} to={storyRoute(item, item.title)}>
              <div className="rail-card__media">
                <img
                  src={item.image}
                  alt={item.title}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = '/images/community-group.jpg';
                  }}
                />
                <RailMediaBadge badge={item.badge} />
              </div>
              <div className="rail-card__title">{item.title}</div>
            </Link>
          ))}
        </div>
      </section>

      <div className="double-dotted-divider" />

      {/* Lifestyle 3x3 Sub-Category Grid */}
      <section id="lifestyle" aria-label="Lifestyle">
        <div className="section-header-row">
          <Link to="/section/lifestyle" className="section-heading">
            <span>Lifestyle</span>
            <ChevronRightIcon size={18} />
          </Link>
        </div>
        <div className="lifestyle-grid">
          {LIFESTYLE_GRID.map((block) => (
            <div key={block.category}>
              <Link
                to={`/section/lifestyle?sub=${encodeURIComponent(block.category)}`}
                className="section-heading section-heading--sub"
              >
                <span>{block.category}</span>
                <ChevronRightIcon size={14} />
              </Link>

              <Link
                to={`/search?q=${encodeURIComponent(block.heroTitle)}`}
                className="lifestyle-card__hero"
              >
                <img src={block.image} alt={block.heroTitle} />
                <div className="lifestyle-card__gradient">
                  <span className="lifestyle-inline-badge">
                    {block.badge.kind === 'gallery' ? (
                      <GalleryMiniIcon size={12} />
                    ) : (
                      <SquarePlayOutlineIcon size={12} />
                    )}
                    <span>{block.badge.text}</span>
                  </span>
                  <div className="lifestyle-card__hero-title">{block.heroTitle}</div>
                </div>
              </Link>

              <div className="lifestyle-sub-split">
                {block.subLinks.map((sub) => (
                  <Link
                    key={sub.text}
                    to={`/search?q=${encodeURIComponent(sub.text)}`}
                    className="lifestyle-sub-item"
                  >
                    <span>{sub.text}</span>
                    <span className="lifestyle-sub-item__icon">
                      {sub.icon === 'gallery' ? (
                        <GalleryMiniIcon size={12} />
                      ) : (
                        <RedVideoCircleIcon size={12} />
                      )}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="double-dotted-divider" />

      {/* Tabbed Videos Showcase */}
      <section id="videos" aria-label="Videos Showcase">
        <div className="videos-tabs-header">
          <Link to="/section/videos" className="section-heading">
            <span>Videos</span>
            <ChevronRightIcon size={18} />
          </Link>

          <div className="videos-tabs-list" role="tablist" aria-label="Video categories">
            {Object.keys(VIDEO_TABS).map((tabName) => (
              <button
                key={tabName}
                type="button"
                role="tab"
                aria-selected={activeVideoTab === tabName}
                className={`videos-tab-btn ${
                  activeVideoTab === tabName ? 'videos-tab-btn--active' : ''
                }`}
                onClick={() => {
                  setActiveVideoTab(tabName);
                  setFeaturedOverride(null);
                }}
              >
                {tabName}
              </button>
            ))}
          </div>
        </div>

        <div className="videos-showcase-grid">
          <div className="videos-showcase-main">
            <Link
              to="/live-tv"
              className="videos-showcase-main__card"
            >
              <img src={activeFeaturedVideo.image} alt={activeFeaturedVideo.title} />
              <div className="videos-showcase-play-center" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="#ffffff">
                  <path d="M8 5v14l11-7-11-7Z" />
                </svg>
              </div>
              <div className="videos-showcase-main__overlay">
                <h3 className="videos-showcase-main__title">{activeFeaturedVideo.title}</h3>
                <div className="videos-showcase-main__meta">{activeFeaturedVideo.meta}</div>
              </div>
              <span className="badge-video-dark">
                <RedVideoCircleIcon size={16} />
                <span>{activeFeaturedVideo.duration}</span>
              </span>
            </Link>
          </div>

          <div className="videos-showcase-side">
            {currentTabData.playlist.map((vid) => (
              <button
                key={vid.id}
                type="button"
                className="videos-side-item"
                style={{ textAlign: 'left' }}
                onClick={() => setFeaturedOverride(vid)}
              >
                <div className="videos-side-item__thumb">
                  <img src={vid.image} alt={vid.title} />
                  <span className="badge-video-dark" style={{ fontSize: '11px', padding: '3px 6px' }}>
                    <RedVideoCircleIcon size={12} />
                    <span>{vid.duration}</span>
                  </span>
                </div>
                <div>
                  <div className="videos-side-item__title">{vid.title}</div>
                  <div className="videos-side-item__meta">{vid.meta}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="double-dotted-divider" />

      {/* 6-Column Rail: Science */}
      <section aria-label="Science">
        <div className="section-header-row">
          <Link to="/section/science" className="section-heading">
            <span>Science</span>
            <ChevronRightIcon size={18} />
          </Link>
        </div>
        <div className="six-col-rail">
          {sciRail.map((item) => (
            <Link key={item.id} to={storyRoute(item, item.title)}>
              <div className="rail-card__media">
                <img
                  src={item.image}
                  alt={item.title}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = '/images/thumb-science-fossil.jpg';
                  }}
                />
                <span className="badge-video-red">
                  <SquarePlayOutlineIcon size={12} />
                  <span>{item.duration}</span>
                </span>
              </div>
              <div className="rail-card__title">{item.title}</div>
            </Link>
          ))}
        </div>
      </section>

      <div className="double-dotted-divider" />

      {/* Mid-page Ad Placeholder */}
      <div className="ad-slot" style={{ margin: '24px 0' }}>
        <span className="ad-slot__label">Advertisement</span>
        <div className="ad-slot__box ad-slot__box--banner">
          <strong style={{ fontSize: '15px', color: '#1a1a1a' }}>
            Mid-Page Leaderboard / Native Ad Placeholder (1000 × 120)
          </strong>
          <span style={{ fontSize: '12px', color: '#595959' }}>
            Preserves exact mid-page sponsor container geometry without third-party trackers.
          </span>
        </div>
      </div>

      {/* Dark SELECT Visual Stories Showcase */}
      <section className="select-dark-showcase" aria-label="Visual Stories Showcase">
        <div className="select-dark-showcase__intro">
          <div>
            <div className="select-dark-showcase__brand">TIMES OF NEW INDIA</div>
            <span className="select-dark-showcase__sublabel">SELECT</span>
          </div>
          <h2 className="select-dark-showcase__heading">
            Don’t just read the story. Experience it.
          </h2>
          <p className="select-dark-showcase__copy">
            A deeper look at longform investigations and visual essays.
          </p>
          <Link to="/section/web-stories" className="select-dark-showcase__btn">
            EXPLORE ALL
          </Link>
        </div>

        <div className="select-dark-cards">
          {SELECT_VISUAL_STORIES.map((story) => (
            <Link
              key={story.id}
              to={`/search?q=${encodeURIComponent(story.title)}`}
              className="select-poster-card"
            >
              <img src={story.image} alt={story.title} />
              <div className="select-poster-card__overlay">
                <div className="select-poster-card__title">{story.title}</div>
                <span className="select-poster-card__bar" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <div className="double-dotted-divider" />

      {/* Culture & Mindfulness Videos */}
      <section aria-label="Culture & Mindfulness Videos">
        <div className="section-header-row">
          <Link to="/section/lifestyle?sub=Mindfulness" className="section-heading">
            <span>Culture &amp; Mindfulness Videos</span>
            <ChevronRightIcon size={18} />
          </Link>
        </div>
        <div className="six-col-rail">
          {MANTRA_VIDEOS_RAIL.map((item) => (
            <Link key={item.id} to={`/search?q=${encodeURIComponent(item.title)}`}>
              <div className="rail-card__media">
                <img src={item.image} alt={item.title} />
                <span className="badge-video-dark" style={{ fontSize: '11px', padding: '3px 6px' }}>
                  <RedVideoCircleIcon size={12} />
                  <span>{item.duration}</span>
                </span>
              </div>
              <div className="rail-card__title">{item.title}</div>
            </Link>
          ))}
        </div>
      </section>

      <div className="double-dotted-divider" />

      {/* Membership Promo Band */}
      <section className="membership-promo-band" aria-label="Membership">
        <div>
          <h2 className="membership-promo-band__title">
            Explore In-Depth Stories, Daily Exclusives &amp; Expert Opinions
          </h2>
          <p className="membership-promo-band__copy">
            Unlock ad-free archives, weekend briefings, and interactive data reports with Times+.
          </p>
        </div>
        <button
          type="button"
          className="membership-promo-band__cta"
          onClick={() => openModal('subscribe', 'Times+ Annual Membership')}
        >
          SUBSCRIBE
        </button>
      </section>
    </>
  );
}
