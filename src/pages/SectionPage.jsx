import React, { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import {
  CITY_DIRECTORY,
  INDIA_DIRECTORY_LINKS,
  STORY_MEGA_LEFT_RAILS,
} from '../data/portalData';
import { slugifyClient } from '../context/PortalContext';
import { api } from '../utils/api';
import { ChevronRightIcon, GalleryMiniIcon, RedVideoCircleIcon } from '../components/common/Icons';

function formatHeading(slug) {
  return String(slug || 'India')
    .split('-')
    .map((w) => (w === 'tv' || w === 'toni' ? w.toUpperCase() : w.charAt(0).toUpperCase() + w.slice(1)))
    .join(' ');
}

export default function SectionPage({ isCity = false }) {
  const { slug, citySlug } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const activeKey = isCity ? citySlug : slug || 'india';
  const activeSub = searchParams.get('sub') || '';

  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError('');
    setPage(1);

    api
      .section(activeKey, { sub: activeSub, page: 1, limit: 18 })
      .then((res) => {
        if (cancelled) return;
        setItems(res.items || []);
        setHasMore(Boolean(res.hasMore));
        setLoading(false);
      })
      .catch((err) => {
        if (cancelled) return;
        setError(err.message || 'Unable to load stories.');
        setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [activeKey, activeSub]);

  const loadMore = async () => {
    const nextPage = page + 1;
    try {
      const res = await api.section(activeKey, { sub: activeSub, page: nextPage, limit: 18 });
      setItems((prev) => [...prev, ...(res.items || [])]);
      setPage(nextPage);
      setHasMore(Boolean(res.hasMore));
    } catch {
      // ignore
    }
  };

  const railLinks = isCity
    ? CITY_DIRECTORY.leftLinks
    : activeKey === 'india'
      ? INDIA_DIRECTORY_LINKS.slice(0, 10)
      : STORY_MEGA_LEFT_RAILS[activeKey]?.links?.slice(0, 12) || [];

  const lead = items[0];
  const secondary = items.slice(1, 5);
  const rest = items.slice(5);

  return (
    <main className="dynamic-page" aria-label={formatHeading(activeKey)}>
      <div className="dynamic-breadcrumb">
        <Link to="/">Home</Link>
        <ChevronRightIcon size={12} />
        {isCity && (
          <>
            <Link to="/section/city">City</Link>
            <ChevronRightIcon size={12} />
          </>
        )}
        <span>{formatHeading(activeKey)}</span>
        {activeSub && (
          <>
            <ChevronRightIcon size={12} />
            <span>{activeSub}</span>
          </>
        )}
      </div>

      <div className="dynamic-page__header">
        <div>
          <h1 className="dynamic-page__title">
            {isCity ? `${formatHeading(activeKey)} News` : formatHeading(activeKey)}
          </h1>
          <p className="dynamic-page__subtitle">
            Live dispatches, verified local coverage, and interactive updates for{' '}
            {formatHeading(activeKey)}.
          </p>
        </div>
        {activeSub && (
          <button
            type="button"
            className="capsule-pill"
            onClick={() => setSearchParams({})}
          >
            Clear filter: {activeSub} ✕
          </button>
        )}
      </div>

      {railLinks.length > 0 && (
        <div className="dynamic-chip-bar">
          {railLinks.map((label) =>
            isCity ? (
              <Link
                key={label}
                to={`/city/${slugifyClient(label)}`}
                className={`capsule-pill ${
                  slugifyClient(label) === slugifyClient(activeKey) ? 'capsule-pill--active' : ''
                }`}
              >
                {label}
              </Link>
            ) : (
              <button
                key={label}
                type="button"
                className={`capsule-pill ${
                  activeSub.toLowerCase() === label.toLowerCase() ? 'capsule-pill--active' : ''
                }`}
                onClick={() => setSearchParams({ sub: label })}
              >
                {label}
              </button>
            )
          )}
        </div>
      )}

      {loading ? (
        <div className="dynamic-state-box">Loading latest stories for {formatHeading(activeKey)}...</div>
      ) : error ? (
        <div className="dynamic-state-box dynamic-state-box--error">
          <p>{error}</p>
          <button type="button" className="modal-primary-btn" style={{ maxWidth: '180px' }} onClick={() => window.location.reload()}>
            Retry
          </button>
        </div>
      ) : items.length === 0 ? (
        <div className="dynamic-state-box">
          No stories found right now. <Link to="/" style={{ color: '#e21b22', fontWeight: 700 }}>Return to Homepage</Link>
        </div>
      ) : (
        <>
          {lead && (
            <section className="section-hero-split">
              <Link to={`/article/${lead.slug || lead.id}`} className="section-hero-lead">
                <div className="section-hero-lead__media">
                  <img
                    src={lead.image}
                    alt={lead.title}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = '/images/hero-civic-dome.jpg';
                    }}
                  />
                  {lead.badgeType === 'video' && (
                    <span className="badge-video-dark">
                      <RedVideoCircleIcon size={14} />
                      <span>{lead.badgeText || '03:15'}</span>
                    </span>
                  )}
                </div>
                <div className="section-hero-lead__body">
                  <span className="world-lead-card__kicker">{lead.subCategory || lead.category}</span>
                  <h2 className="section-hero-lead__title">{lead.title}</h2>
                  <p className="hero-secondary-item__synopsis">{lead.synopsis}</p>
                </div>
              </Link>

              <div className="section-hero-side">
                {secondary.map((story) => (
                  <Link
                    key={story.id}
                    to={`/article/${story.slug || story.id}`}
                    className="section-side-card"
                  >
                    <div className="section-side-card__thumb">
                      <img
                        src={story.image}
                        alt={story.title}
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = '/images/thumb-diplomacy.jpg';
                        }}
                      />
                    </div>
                    <div>
                      <div className="section-side-card__title">{story.title}</div>
                      <div className="section-side-card__meta">
                        {story.author} · {new Date(story.publishedAt).toLocaleDateString()}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {rest.length > 0 && (
            <section className="section-grid-cards">
              {rest.map((item) => (
                <Link
                  key={item.id}
                  to={`/article/${item.slug || item.id}`}
                  className="section-grid-card"
                >
                  <div className="rail-card__media">
                    <img
                      src={item.image}
                      alt={item.title}
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = '/images/hero-civic-dome.jpg';
                      }}
                    />
                    {item.badgeType === 'gallery' && (
                      <span className="badge-video-red">
                        <GalleryMiniIcon size={12} />
                        <span>{item.badgeText || '6'}</span>
                      </span>
                    )}
                    {item.badgeType === 'video' && (
                      <span className="badge-video-dark">
                        <RedVideoCircleIcon size={12} />
                        <span>{item.badgeText || '02:40'}</span>
                      </span>
                    )}
                  </div>
                  <h3 className="section-grid-card__title">{item.title}</h3>
                  <p className="section-grid-card__desc">{item.synopsis}</p>
                </Link>
              ))}
            </section>
          )}

          {hasMore && (
            <div style={{ textAlign: 'center', marginTop: '28px' }}>
              <button type="button" className="membership-promo-band__cta" onClick={loadMore}>
                Load More Stories
              </button>
            </div>
          )}
        </>
      )}
    </main>
  );
}
