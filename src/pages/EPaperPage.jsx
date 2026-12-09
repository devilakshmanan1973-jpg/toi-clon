import React from 'react';
import { Link } from 'react-router-dom';
import { usePortal } from '../context/PortalContext';

export default function EPaperPage() {
  const { editions, edition, selectEdition, homeData } = usePortal();
  const leadStories = homeData?.hero?.primaryStories || [];
  const subStories = (homeData?.hero?.centerSecondary || []).slice(0, 6);

  return (
    <main className="dynamic-page">
      <div className="dynamic-page__header">
        <div>
          <h1 className="dynamic-page__title">Digital ePaper — {edition.city} Edition</h1>
          <p className="dynamic-page__subtitle">
            Interactive print-edition front page. Click any story column to open the full digital report.
          </p>
        </div>
        <div className="dynamic-chip-bar" style={{ margin: 0 }}>
          {editions.map((ed) => (
            <button
              key={ed.code}
              type="button"
              className={`capsule-pill ${ed.code === edition.code ? 'capsule-pill--active' : ''}`}
              onClick={() => selectEdition(ed)}
            >
              {ed.label}
            </button>
          ))}
        </div>
      </div>

      <section className="epaper-sheet" aria-label="ePaper Broadsheet Preview">
        <div className="epaper-sheet__masthead">
          <span>VOL. CLXXXVIII · {edition.code} EDITION</span>
          <h2>TIMES OF NEW INDIA</h2>
          <span>{edition.city} · {edition.temp}</span>
        </div>

        <div className="epaper-sheet__grid">
          <div className="epaper-sheet__main">
            {leadStories.map((story) => (
              <Link
                key={story.id}
                to={`/article/${story.slug || story.id}`}
                className="epaper-lead-story"
              >
                <h3>{story.title}</h3>
                <img src={story.image} alt={story.title} />
                <p>{story.synopsis}</p>
              </Link>
            ))}
          </div>
          <div className="epaper-sheet__side">
            {subStories.map((story) => (
              <Link
                key={story.id}
                to={`/article/${story.slug || story.id}`}
                className="epaper-brief-story"
              >
                <h4>{story.title}</h4>
                <p>{story.synopsis}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
