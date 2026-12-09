import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { TRENDING_SEARCHES } from '../data/portalData';
import { api } from '../utils/api';

const CATEGORIES = ['', 'india', 'world', 'business', 'tech', 'cricket', 'sports', 'entertainment', 'auto'];

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const q = searchParams.get('q') || '';
  const cat = searchParams.get('cat') || '';

  const [input, setInput] = useState(q);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setInput(q);
  }, [q]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    api
      .search(q, cat)
      .then((res) => {
        if (cancelled) return;
        setResults(res.results || []);
        setLoading(false);
      })
      .catch(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [q, cat]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = {};
    if (input.trim()) next.q = input.trim();
    if (cat) next.cat = cat;
    setSearchParams(next);
  };

  return (
    <main className="dynamic-page">
      <h1 className="dynamic-page__title">Search Times of New India</h1>
      <form className="search-page-form" onSubmit={handleSubmit}>
        <input
          type="search"
          className="search-overlay__input"
          placeholder="Search headlines, cities, companies, players..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button type="submit" className="search-overlay__submit">
          SEARCH
        </button>
      </form>

      <div className="dynamic-chip-bar">
        {CATEGORIES.map((c) => (
          <button
            key={c || 'all'}
            type="button"
            className={`capsule-pill ${cat === c ? 'capsule-pill--active' : ''}`}
            onClick={() => {
              const next = {};
              if (q) next.q = q;
              if (c) next.cat = c;
              setSearchParams(next);
            }}
          >
            {c ? c.toUpperCase() : 'ALL SECTIONS'}
          </button>
        ))}
      </div>

      {!q && (
        <div className="dynamic-chip-bar" style={{ marginTop: '8px' }}>
          <span style={{ fontSize: '12px', fontWeight: 700, color: '#e21b22' }}>Trending:</span>
          {TRENDING_SEARCHES.map((term) => (
            <button
              key={term}
              type="button"
              className="capsule-pill"
              onClick={() => setSearchParams({ q: term })}
            >
              {term}
            </button>
          ))}
        </div>
      )}

      {loading ? (
        <div className="dynamic-state-box">Searching stories...</div>
      ) : results.length === 0 ? (
        <div className="dynamic-state-box">
          No stories matched <strong>“{q}”</strong>. Try another keyword or clear filters.
        </div>
      ) : (
        <div className="search-results-list">
          {results.map((item) => (
            <Link
              key={item.id}
              to={`/article/${item.slug || item.id}`}
              className="search-result-row"
            >
              <div className="search-result-row__thumb">
                <img
                  src={item.image}
                  alt={item.title}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = '/images/hero-civic-dome.jpg';
                  }}
                />
              </div>
              <div className="search-result-row__body">
                <span className="world-lead-card__kicker">{item.category}</span>
                <h2 className="search-result-row__title">{item.title}</h2>
                <p className="hero-secondary-item__synopsis">{item.synopsis}</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}
