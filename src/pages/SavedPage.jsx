import React from 'react';
import { Link } from 'react-router-dom';
import { usePortal } from '../context/PortalContext';

export default function SavedPage() {
  const {
    editions,
    edition,
    languages,
    language,
    preferredSource,
    user,
    bookmarks,
    selectEdition,
    selectLanguage,
    togglePreferredSource,
    toggleBookmark,
    openModal,
  } = usePortal();

  return (
    <main className="dynamic-page">
      <div className="dynamic-page__header">
        <div>
          <h1 className="dynamic-page__title">Saved Reading List &amp; Preferences</h1>
          <p className="dynamic-page__subtitle">
            {user
              ? `Signed in as ${user.displayName} (${user.email}) · Plan: ${user.plan.toUpperCase()}`
              : 'Your saved articles and edition preferences are persisted across sessions.'}
          </p>
        </div>
        {!user && (
          <button
            type="button"
            className="membership-promo-band__cta"
            onClick={() => openModal('signin', 'Sign In to Sync Profile')}
          >
            Sign In
          </button>
        )}
      </div>

      <section className="saved-prefs-grid">
        <div className="footer-card">
          <h2 className="section-heading section-heading--sub">Edition</h2>
          <div className="dynamic-chip-bar">
            {editions.map((ed) => (
              <button
                key={ed.code}
                type="button"
                className={`capsule-pill ${ed.code === edition.code ? 'capsule-pill--active' : ''}`}
                onClick={() => selectEdition(ed)}
              >
                {ed.label} ({ed.temp})
              </button>
            ))}
          </div>
        </div>

        <div className="footer-card">
          <h2 className="section-heading section-heading--sub">Language &amp; Source</h2>
          <div className="dynamic-chip-bar">
            {languages.map((lang) => (
              <button
                key={lang}
                type="button"
                className={`capsule-pill ${lang === language ? 'capsule-pill--active' : ''}`}
                onClick={() => selectLanguage(lang)}
              >
                {lang}
              </button>
            ))}
          </div>
          <div style={{ marginTop: '14px' }}>
            <button
              type="button"
              className={`preferred-g-btn ${preferredSource ? 'preferred-g-btn--saved' : ''}`}
              onClick={togglePreferredSource}
            >
              {preferredSource ? 'Preferred Source Active ✓' : 'Set Times of New India as Preferred Source'}
            </button>
          </div>
        </div>
      </section>

      <section style={{ marginTop: '28px' }}>
        <h2 className="section-heading">Saved Articles ({bookmarks.length})</h2>
        {bookmarks.length === 0 ? (
          <div className="dynamic-state-box">
            You have not saved any stories yet. Open any article and click <strong>Save</strong> to bookmark it here.
          </div>
        ) : (
          <div className="search-results-list" style={{ marginTop: '14px' }}>
            {bookmarks.map((item) => (
              <div key={item.id} className="search-result-row" style={{ justifyContent: 'space-between' }}>
                <Link
                  to={`/article/${item.slug || item.id}`}
                  style={{ display: 'flex', gap: '16px', flex: 1, minWidth: 0 }}
                >
                  <div className="search-result-row__thumb">
                    <img src={item.image} alt={item.title} />
                  </div>
                  <div className="search-result-row__body">
                    <span className="world-lead-card__kicker">{item.category}</span>
                    <h3 className="search-result-row__title">{item.title}</h3>
                    <p className="hero-secondary-item__synopsis">{item.synopsis}</p>
                  </div>
                </Link>
                <button
                  type="button"
                  className="article-action-btn"
                  style={{ alignSelf: 'center', flexShrink: 0 }}
                  onClick={() => toggleBookmark(item.id)}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
