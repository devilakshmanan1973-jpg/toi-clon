import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { usePortal } from '../context/PortalContext';
import { PlayPauseTriangle, VolumeIcon } from '../components/common/Icons';

const CHANNELS = [
  {
    id: 'breaking',
    name: 'TONI Now — Breaking Desk',
    badge: 'LIVE',
    program: 'Evening Newsroom Briefing & Constitutional Bench Coverage',
    image: '/images/hero-civic-dome.jpg',
  },
  {
    id: 'markets',
    name: 'ET Markets Live',
    badge: 'MARKETS',
    program: 'Closing Bell Analysis: Banking, Bond Yields & Bullion Flows',
    image: '/images/thumb-bullion.jpg',
  },
  {
    id: 'cricket',
    name: 'Cricket Match Center',
    badge: 'MATCH DAY',
    program: 'Ball-by-Ball Studio Commentary & Pitch Telemetry',
    image: '/images/thumb-cricket.jpg',
  },
  {
    id: 'tech',
    name: 'Tech & AI Summit Stream',
    badge: 'TECH',
    program: 'Edge NPU Hardware Benchmarks & Enterprise AI Panel',
    image: '/images/thumb-tech-npu.jpg',
  },
];

export default function LiveTvPage() {
  const { homeData, breakingNews } = usePortal();
  const [channelIdx, setChannelIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(false);

  const activeChannel = CHANNELS[channelIdx];
  const liveTickerItems = (homeData?.hero?.centerSecondary || []).slice(0, 6);

  return (
    <main className="dynamic-page">
      <div className="dynamic-page__header">
        <div>
          <h1 className="dynamic-page__title">TONI Live Broadcast Desk</h1>
          <p className="dynamic-page__subtitle">{breakingNews.headline}</p>
        </div>
      </div>

      <div className="live-studio-grid">
        <div className="live-player-frame">
          <div className="live-player-screen">
            <img src={activeChannel.image} alt={activeChannel.program} />
            <div className="live-player-overlay">
              <div className="live-player-status">
                <span className="badge-live-card" style={{ position: 'static' }}>
                  <span className="badge-live-dot" />
                  <span>{activeChannel.badge}</span>
                </span>
                <span>{activeChannel.name}</span>
              </div>
              <h2 className="live-player-headline">{activeChannel.program}</h2>
              <div className="live-player-controls">
                <button
                  type="button"
                  className="audio-play-btn"
                  onClick={() => setPlaying((p) => !p)}
                  aria-label={playing ? 'Pause broadcast' : 'Play broadcast'}
                >
                  <PlayPauseTriangle playing={playing} />
                </button>
                <button
                  type="button"
                  className="audio-skip-btn"
                  style={{ color: '#fff' }}
                  onClick={() => setMuted((m) => !m)}
                  aria-label={muted ? 'Unmute' : 'Mute'}
                >
                  <VolumeIcon muted={muted} />
                </button>
                <span style={{ fontSize: '12px', color: '#e5e7eb' }}>
                  {playing ? 'Streaming Live · 1080p HD' : 'Stream Paused'} {muted ? '· Muted' : ''}
                </span>
              </div>
            </div>
          </div>

          <div className="live-channels-bar">
            {CHANNELS.map((ch, idx) => (
              <button
                key={ch.id}
                type="button"
                className={`live-channel-pill ${idx === channelIdx ? 'live-channel-pill--active' : ''}`}
                onClick={() => setChannelIdx(idx)}
              >
                <strong>{ch.badge}</strong>
                <span>{ch.name}</span>
              </button>
            ))}
          </div>
        </div>

        <aside className="live-updates-rail">
          <h3 className="section-heading section-heading--sub">Live Bulletin Feed</h3>
          {liveTickerItems.map((story) => (
            <Link
              key={story.id}
              to={`/article/${story.slug || story.id}`}
              className="live-update-card"
            >
              <span className="live-update-card__time">
                {new Date(story.publishedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
              <div className="live-update-card__title">{story.title}</div>
            </Link>
          ))}
        </aside>
      </div>
    </main>
  );
}
