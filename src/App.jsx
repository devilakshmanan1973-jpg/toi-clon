import React, { useRef, useState } from 'react';
import { BrowserRouter, Link, Route, Routes, useNavigate } from 'react-router-dom';
import { PortalProvider, usePortal } from './context/PortalContext';
import PortalHeader from './components/header/PortalHeader';
import PortalFooter from './components/footer/PortalFooter';
import HomePage from './pages/HomePage';
import SectionPage from './pages/SectionPage';
import ArticlePage from './pages/ArticlePage';
import SearchPage from './pages/SearchPage';
import LiveTvPage from './pages/LiveTvPage';
import EPaperPage from './pages/EPaperPage';
import SavedPage from './pages/SavedPage';
import { CloseIcon } from './components/common/Icons';

function PortalShell() {
  const navigate = useNavigate();
  const {
    inTheNews,
    modalState,
    closeModal,
    signIn,
    toast,
  } = usePortal();

  const [emailInput, setEmailInput] = useState('');
  const [nameInput, setNameInput] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formErr, setFormErr] = useState('');
  const audioRef = useRef(null);

  const scrollToAudio = () => {
    navigate('/');
    setTimeout(() => {
      audioRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 60);
  };

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setFormErr('');
    setSubmitting(true);
    try {
      await signIn({
        email: emailInput.trim(),
        displayName: nameInput.trim(),
        plan: modalState?.kind === 'subscribe' ? 'plus' : 'free',
      });
      setEmailInput('');
      setNameInput('');
      closeModal();
    } catch (err) {
      setFormErr(err.message || 'Unable to save session.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="portal-shell">
      <div className="portal-frame">
        {/* Left Desktop Gutter Skyscraper Placeholder */}
        <aside className="app-gutter" aria-label="Left ad slot placeholder">
          <div className="gutter-ad-placeholder">
            <span className="gutter-ad-placeholder__badge">160 × 600 Gutter</span>
            <div className="gutter-ad-placeholder__body">
              <div className="gutter-ad-placeholder__title">Winter Cultural Summit 2026</div>
              <p className="gutter-ad-placeholder__copy">
                Sticky left skyscraper container matching wide desktop layout framing.
              </p>
            </div>
            <Link to="/section/india" className="gutter-ad-placeholder__cta">
              Learn More
            </Link>
          </div>
        </aside>

        {/* Main Responsive Editorial Wrapper (1000px / 1168px at >=1511px) */}
        <div className="contentwrapper">
          <PortalHeader />

          <Routes>
            <Route path="/" element={<HomePage audioRef={audioRef} />} />
            <Route path="/section/:slug" element={<SectionPage />} />
            <Route path="/city/:citySlug" element={<SectionPage isCity />} />
            <Route path="/article/:idOrSlug" element={<ArticlePage />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/live-tv" element={<LiveTvPage />} />
            <Route path="/epaper" element={<EPaperPage />} />
            <Route path="/saved" element={<SavedPage />} />
            <Route path="*" element={<HomePage audioRef={audioRef} />} />
          </Routes>

          <PortalFooter />
        </div>

        {/* Right Desktop Gutter Skyscraper Placeholder */}
        <aside className="app-gutter" aria-label="Right ad slot placeholder">
          <div className="gutter-ad-placeholder">
            <span className="gutter-ad-placeholder__badge">160 × 600 Gutter</span>
            <div className="gutter-ad-placeholder__body">
              <div className="gutter-ad-placeholder__title">Analytics &amp; Cloud Growth</div>
              <p className="gutter-ad-placeholder__copy">
                Sticky right skyscraper container preserving symmetrical desktop viewport gutters.
              </p>
            </div>
            <Link to="/section/tech" className="gutter-ad-placeholder__cta">
              Explore
            </Link>
          </div>
        </aside>
      </div>

      {/* Mobile Floating Audio Trigger, Sticky Topic Chips & Bottom 320x50 Banner */}
      <button
        type="button"
        className="mobile-floating-listen"
        onClick={scrollToAudio}
        aria-label="Listen Top News Audio Briefing"
      >
        <span className="mobile-floating-listen__icon" aria-hidden="true">
          ▶
        </span>
        <span className="mobile-floating-listen__text">Listen Top News</span>
      </button>

      <div className="mobile-sticky-bottom" aria-label="Mobile quick topics">
        {inTheNews.slice(0, 4).map((topic) => (
          <Link
            key={topic.label}
            to={`/section/${topic.slug}?sub=${encodeURIComponent(topic.label)}`}
            className="mobile-bottom-chip"
          >
            {topic.label}
          </Link>
        ))}
      </div>

      <div className="mobile-bottom-ad" aria-label="Mobile bottom sponsor placeholder">
        <span className="ad-slot__label">Ad Slot 320×50</span>
        <span style={{ fontSize: '11.5px', fontWeight: 600, color: '#1a1a1a' }}>
          Sticky Mobile Anchor Placeholder
        </span>
      </div>

      {/* Interactive Sign In / Subscribe Modal backed by SQLite */}
      {modalState && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={modalState.title}
          onClick={closeModal}
        >
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div className="modal-panel__head">
              <h3 className="modal-panel__title">{modalState.title}</h3>
              <button
                type="button"
                className="icon-btn-30"
                aria-label="Close dialog"
                onClick={closeModal}
              >
                <CloseIcon size={18} />
              </button>
            </div>

            <form onSubmit={handleAuthSubmit}>
              <p style={{ fontSize: '13px', color: '#595959', marginBottom: '12px', lineHeight: 1.5 }}>
                {modalState.kind === 'subscribe'
                  ? 'Activate your Times+ membership session to unlock saved articles, personalized editions, and ad-light reading.'
                  : 'Sign in with your email to sync your edition, language, and saved reading list across reloads.'}
              </p>
              <input
                id="modal-name-input"
                name="modalName"
                type="text"
                className="modal-field"
                placeholder="Display name (optional)"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
              />
              <input
                id="modal-email-input"
                name="modalEmail"
                type="email"
                required
                className="modal-field"
                placeholder="Enter email address"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
              />
              {formErr && <p className="community-error">{formErr}</p>}
              <button type="submit" disabled={submitting} className="modal-primary-btn">
                {submitting
                  ? 'Saving...'
                  : modalState.kind === 'subscribe'
                    ? 'Activate Times+ Membership'
                    : 'Continue Sign In'}
              </button>
            </form>
          </div>
        </div>
      )}

      {toast && (
        <div className="portal-toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <PortalProvider>
        <PortalShell />
      </PortalProvider>
    </BrowserRouter>
  );
}
