import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { usePortal } from '../context/PortalContext';
import { api } from '../utils/api';
import {
  BookmarkIcon,
  ChevronRightIcon,
  RedVideoCircleIcon,
  ShareIcon,
} from '../components/common/Icons';

export default function ArticlePage() {
  const { idOrSlug } = useParams();
  const { user, toggleBookmark } = usePortal();

  const [article, setArticle] = useState(null);
  const [related, setRelated] = useState([]);
  const [comments, setComments] = useState([]);
  const [bookmarked, setBookmarked] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [authorName, setAuthorName] = useState(user?.displayName || '');
  const [commentText, setCommentText] = useState('');
  const [commentErr, setCommentErr] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError('');
    window.scrollTo({ top: 0, behavior: 'smooth' });

    api
      .article(idOrSlug)
      .then((res) => {
        if (cancelled) return;
        setArticle(res.article);
        setRelated(res.related || []);
        setComments(res.comments || []);
        setBookmarked(Boolean(res.bookmarked));
        setLoading(false);
      })
      .catch((err) => {
        if (cancelled) return;
        setError(err.message || 'Story not found');
        setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [idOrSlug]);

  const handleBookmark = async () => {
    if (!article) return;
    try {
      const next = await toggleBookmark(article.id);
      setBookmarked(next);
    } catch {
      // ignore
    }
  };

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
    }
  };

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    const content = commentText.trim();
    if (content.length < 2) {
      setCommentErr('Please write at least 2 characters.');
      return;
    }
    setSubmitting(true);
    setCommentErr('');
    try {
      const res = await api.postComment(article.id, {
        authorName: authorName.trim() || user?.displayName || 'Reader',
        content,
      });
      setComments(res.comments || []);
      setCommentText('');
    } catch (err) {
      setCommentErr(err.message || 'Could not save comment.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <main className="dynamic-page">
        <div className="dynamic-state-box">Loading full report...</div>
      </main>
    );
  }

  if (error || !article) {
    return (
      <main className="dynamic-page">
        <div className="dynamic-state-box dynamic-state-box--error">
          <h2>Article Not Found</h2>
          <p>{error || 'The requested article may have been archived.'}</p>
          <Link to="/" className="modal-primary-btn" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', maxWidth: '200px', marginTop: '12px' }}>
            Back to Homepage
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="dynamic-page article-layout">
      <div className="article-main">
        <div className="dynamic-breadcrumb">
          <Link to="/">Home</Link>
          <ChevronRightIcon size={12} />
          <Link to={`/section/${article.category}`}>{article.category.toUpperCase()}</Link>
          {article.subCategory && article.subCategory !== article.category && (
            <>
              <ChevronRightIcon size={12} />
              <span>{article.subCategory}</span>
            </>
          )}
        </div>

        <h1 className="article-headline">{article.title}</h1>
        <p className="article-synopsis">{article.synopsis}</p>

        <div className="article-meta-bar">
          <div className="article-meta-info">
            <strong>{article.author}</strong>
            <span>·</span>
            <time dateTime={article.publishedAt}>
              {new Date(article.publishedAt).toLocaleString()}
            </time>
            <span>·</span>
            <span>{article.views} reads</span>
          </div>

          <div className="article-actions">
            <button
              type="button"
              className={`article-action-btn ${bookmarked ? 'article-action-btn--active' : ''}`}
              onClick={handleBookmark}
              aria-pressed={bookmarked}
            >
              <BookmarkIcon filled={bookmarked} size={15} />
              <span>{bookmarked ? 'Saved' : 'Save'}</span>
            </button>
            <button type="button" className="article-action-btn" onClick={handleShare}>
              <ShareIcon size={15} />
              <span>{copied ? 'Link Copied' : 'Share'}</span>
            </button>
          </div>
        </div>

        <figure className="article-hero-figure">
          <img
            src={article.image}
            alt={article.title}
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = '/images/hero-civic-dome.jpg';
            }}
          />
          {article.badgeType === 'video' && (
            <span className="badge-video-dark">
              <RedVideoCircleIcon size={15} />
              <span>{article.badgeText || '03:20'}</span>
            </span>
          )}
        </figure>

        <div className="article-body">
          {(() => {
            const rawBody = article.body?.length ? article.body : [article.synopsis];
            const filteredBody =
              rawBody.length > 1 &&
              article.synopsis &&
              rawBody[0]?.trim() === article.synopsis.trim()
                ? rawBody.slice(1)
                : rawBody;
            return filteredBody.map((para, i) => <p key={i}>{para}</p>);
          })()}
        </div>

        {/* Reader Comments (Persisted in SQLite) */}
        <section className="article-comments" aria-label="Reader Comments">
          <h2 className="section-heading section-heading--sub">
            Reader Discussion ({comments.length})
          </h2>

          <form className="article-comment-form" onSubmit={handleCommentSubmit}>
            <input
              type="text"
              className="modal-field"
              placeholder="Your name (optional)"
              value={authorName}
              maxLength={40}
              onChange={(e) => setAuthorName(e.target.value)}
            />
            <textarea
              className="article-comment-textarea"
              placeholder="Share a thoughtful perspective on this story..."
              maxLength={500}
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
            />
            {commentErr && <p className="community-error">{commentErr}</p>}
            <button
              type="submit"
              disabled={submitting || !commentText.trim()}
              className="modal-primary-btn"
              style={{ maxWidth: '180px' }}
            >
              {submitting ? 'Submitting...' : 'Post Comment'}
            </button>
          </form>

          <div className="article-comments-list">
            {comments.length === 0 ? (
              <p style={{ color: '#595959', fontSize: '13.5px' }}>
                No comments yet. Start the conversation above.
              </p>
            ) : (
              comments.map((c) => (
                <div key={c.id} className="article-comment-item">
                  <div className="article-comment-item__head">
                    <strong>{c.authorName}</strong>
                    <span>{new Date(c.createdAt).toLocaleString()}</span>
                  </div>
                  <p>{c.content}</p>
                </div>
              ))
            )}
          </div>
        </section>
      </div>

      <aside className="article-sidebar" aria-label="Related stories">
        <h3 className="section-heading section-heading--sub">More in {article.category}</h3>
        <div className="article-related-list">
          {related.map((rel) => (
            <Link
              key={rel.id}
              to={`/article/${rel.slug || rel.id}`}
              className="section-side-card"
            >
              <div className="section-side-card__thumb">
                <img
                  src={rel.image}
                  alt={rel.title}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = '/images/hero-civic-dome.jpg';
                  }}
                />
              </div>
              <div className="section-side-card__title">{rel.title}</div>
            </Link>
          ))}
        </div>
      </aside>
    </main>
  );
}
