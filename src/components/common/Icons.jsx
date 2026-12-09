import React from 'react';

export function FlagIcon({ code = 'IN' }) {
  if (code === 'US') {
    return (
      <svg width="16" height="11" viewBox="0 0 16 11" aria-hidden="true" style={{ borderRadius: '1px', flexShrink: 0 }}>
        <rect width="16" height="11" fill="#B22234" />
        <rect y="1.57" width="16" height="1.57" fill="#FFFFFF" />
        <rect y="4.71" width="16" height="1.57" fill="#FFFFFF" />
        <rect y="7.85" width="16" height="1.57" fill="#FFFFFF" />
        <rect width="7" height="6" fill="#3C3B6E" />
      </svg>
    );
  }
  if (code === 'UK') {
    return (
      <svg width="16" height="11" viewBox="0 0 16 11" aria-hidden="true" style={{ borderRadius: '1px', flexShrink: 0 }}>
        <rect width="16" height="11" fill="#012169" />
        <path d="M0 0L16 11M16 0L0 11" stroke="#FFFFFF" strokeWidth="2.2" />
        <path d="M0 0L16 11M16 0L0 11" stroke="#C8102E" strokeWidth="1.1" />
        <path d="M8 0V11M0 5.5H16" stroke="#FFFFFF" strokeWidth="3" />
        <path d="M8 0V11M0 5.5H16" stroke="#C8102E" strokeWidth="1.7" />
      </svg>
    );
  }
  if (code === 'GCC') {
    return (
      <svg width="16" height="11" viewBox="0 0 16 11" aria-hidden="true" style={{ borderRadius: '1px', flexShrink: 0 }}>
        <rect width="16" height="3.67" fill="#00732F" />
        <rect y="3.67" width="16" height="3.67" fill="#FFFFFF" />
        <rect y="7.33" width="16" height="3.67" fill="#000000" />
        <rect width="4.2" height="11" fill="#FF0000" />
      </svg>
    );
  }
  return (
    <svg width="16" height="11" viewBox="0 0 16 11" aria-hidden="true" style={{ borderRadius: '1px', flexShrink: 0 }}>
      <rect width="16" height="3.67" fill="#FF9933" />
      <rect y="3.67" width="16" height="3.67" fill="#FFFFFF" />
      <rect y="7.33" width="16" height="3.67" fill="#138808" />
      <circle cx="8" cy="5.5" r="1.2" fill="none" stroke="#000080" strokeWidth="0.6" />
    </svg>
  );
}

export function IndiaFlagIcon() {
  return <FlagIcon code="IN" />;
}

export function WeatherSunCloudIcon({ code = 2 }) {
  if (code >= 51) {
    return (
      <svg width="18" height="16" viewBox="0 0 24 20" fill="none" aria-hidden="true">
        <path d="M7 13h9.5a3.5 3.5 0 0 0 .4-6.98A4.8 4.8 0 0 0 7.6 4.6 3.7 3.7 0 0 0 7 13Z" fill="#CBD5E1" stroke="#64748B" strokeWidth="1.2" />
        <path d="M8 15l-1 3M12 15l-1 3M16 15l-1 3" stroke="#2563EB" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }
  if (code === 0) {
    return (
      <svg width="18" height="16" viewBox="0 0 24 20" fill="none" aria-hidden="true">
        <circle cx="12" cy="10" r="5" fill="#F59E0B" />
        <path d="M12 2v2M12 16v2M4 10h2M18 10h2M6.3 4.3l1.4 1.4M16.3 14.3l1.4 1.4M17.7 4.3l-1.4 1.4M7.7 14.3l-1.4 1.4" stroke="#F59E0B" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg width="18" height="16" viewBox="0 0 24 20" fill="none" aria-hidden="true">
      <circle cx="15" cy="7" r="4" fill="#F59E0B" />
      <path
        d="M7 17h9.5a3.5 3.5 0 0 0 .4-6.98A4.8 4.8 0 0 0 7.6 8.6 3.7 3.7 0 0 0 7 17Z"
        fill="#E5E7EB"
        stroke="#9CA3AF"
        strokeWidth="1.2"
      />
    </svg>
  );
}

export function ChevronDownIcon({ size = 10 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M2.5 4.5L6 8L9.5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ChevronRightIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M6 3.5L10.5 8L6 12.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ChevronLeftIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M10 3.5L5.5 8L10 12.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function SearchIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="1.8" />
      <path d="M15.5 15.5L21 21" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function HamburgerIcon() {
  return (
    <span className="hamburger-lines" aria-hidden="true">
      <span />
      <span />
      <span />
    </span>
  );
}

export function CloseIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M6 6L18 18M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function LiveTvIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="2.5" y="5" width="16" height="12" rx="2" stroke="#1a1a1a" strokeWidth="1.6" />
      <path d="M7 20h7M10.5 17v3" stroke="#1a1a1a" strokeWidth="1.6" strokeLinecap="round" />
      <rect x="11" y="2.5" width="11" height="7" rx="1.5" fill="#e21b22" />
      <text x="16.5" y="7.5" textAnchor="middle" fill="#ffffff" fontSize="4.6" fontWeight="800" fontFamily="sans-serif">
        LIVE
      </text>
    </svg>
  );
}

export function RedVideoCircleIcon({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="8" fill="#e21b22" />
      <path d="M6.4 4.8L11.4 8L6.4 11.2V4.8Z" fill="#ffffff" />
    </svg>
  );
}

export function SquarePlayOutlineIcon({ size = 12 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <rect x="1" y="2" width="12" height="10" rx="1.8" stroke="currentColor" strokeWidth="1.3" />
      <path d="M5.6 4.7L9.5 7L5.6 9.3V4.7Z" fill="currentColor" />
    </svg>
  );
}

export function GalleryOverlayIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 26 22" fill="none" aria-hidden="true">
      <rect x="6" y="2" width="17" height="13" rx="2.5" stroke="#ffffff" strokeWidth="1.8" />
      <rect x="2.5" y="6.5" width="17" height="13" rx="2.5" fill="rgba(26,26,26,0.45)" stroke="#ffffff" strokeWidth="1.8" />
      <circle cx="7.5" cy="11" r="1.5" fill="#ffffff" />
      <path d="M4.5 17.5L9 13l3 2.5 3-3.5 3 5.5" stroke="#ffffff" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function GalleryMiniIcon({ size = 12 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="4" y="2" width="10" height="8" rx="1.2" stroke="currentColor" strokeWidth="1.3" />
      <rect x="2" y="5" width="10" height="8" rx="1.2" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

export function GoogleGColorIcon({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#4285F4" d="M23.5 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.45a5.52 5.52 0 0 1-2.39 3.62v3.01h3.87c2.26-2.08 3.57-5.15 3.57-8.66z" />
      <path fill="#34A853" d="M12 24c3.24 0 5.95-1.07 7.94-2.91l-3.87-3.01c-1.07.72-2.44 1.15-4.07 1.15-3.13 0-5.78-2.11-6.73-4.96H1.27v3.1A12 12 0 0 0 12 24z" />
      <path fill="#FBBC05" d="M5.27 14.27A7.2 7.2 0 0 1 4.9 12c0-.79.14-1.56.37-2.27V6.63H1.27A12 12 0 0 0 0 12c0 1.94.46 3.77 1.27 5.37l4-3.1z" />
      <path fill="#EA4335" d="M12 4.77c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.27 6.63l4 3.1C6.22 6.88 8.87 4.77 12 4.77z" />
    </svg>
  );
}

export function BookmarkIcon({ filled = false, size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} aria-hidden="true">
      <path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}

export function ShareIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="18" cy="5" r="3" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="6" cy="12" r="3" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="18" cy="19" r="3" stroke="currentColor" strokeWidth="1.8" />
      <path d="M8.7 10.7l6.6-3.4M8.7 13.3l6.6 3.4" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

export function Replay10Icon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 5V2L7.5 6l4.5 4V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z" />
      <text x="12" y="15.5" textAnchor="middle" fontSize="6.8" fontWeight="700" fontFamily="sans-serif">10</text>
    </svg>
  );
}

export function Forward10Icon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 5V2l4.5 4L12 10V7c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6h2c0 4.42-3.58 8-8 8s-8-3.58-8-8 3.58-8 8-8z" />
      <text x="12" y="15.5" textAnchor="middle" fontSize="6.8" fontWeight="700" fontFamily="sans-serif">10</text>
    </svg>
  );
}

export function VolumeIcon({ muted }) {
  return muted ? (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z" />
    </svg>
  ) : (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
    </svg>
  );
}

export function PlayPauseTriangle({ playing }) {
  return playing ? (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="#ffffff" aria-hidden="true">
      <rect x="6" y="4" width="4" height="16" rx="1" />
      <rect x="14" y="4" width="4" height="16" rx="1" />
    </svg>
  ) : (
    <svg width="16" height="16" viewBox="0 0 36 36" fill="#ffffff" aria-hidden="true">
      <path d="M12 7.5v21l17-10.5L12 7.5Z" />
    </svg>
  );
}

export function SocialCircleIcon({ type }) {
  const labels = {
    fb: 'f',
    x: '𝕏',
    rss: 'R',
    yt: '▶',
    ig: '◎',
    in: 'in',
    tg: '✈',
    wiki: 'W',
  };
  const colors = {
    yt: '#e21b22',
    x: '#1a1a1a',
    fb: '#1877f2',
    ig: '#c13584',
    in: '#0a66c2',
    tg: '#0088cc',
    rss: '#f97316',
    wiki: '#1a1a1a',
  };

  return (
    <span
      className="social-circle-badge"
      style={{ '--badge-color': colors[type] || '#1a1a1a' }}
      aria-hidden="true"
    >
      {labels[type] || '•'}
    </span>
  );
}
