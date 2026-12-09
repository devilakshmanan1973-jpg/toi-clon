const PALETTES = {
  civic: ['#1e3a5f', '#4a6fa5', '#d97706'],
  world: ['#1e293b', '#3b82f6', '#94a3b8'],
  business: ['#1c1917', '#b45309', '#f59e0b'],
  tech: ['#0f172a', '#2563eb', '#38bdf8'],
  sports: ['#14532d', '#16a34a', '#bbf7d0'],
  entertainment: ['#4c1d95', '#be185d', '#f472b6'],
  lifestyle: ['#7c2d12', '#d97706', '#fde68a'],
  science: ['#134e4a', '#0d9488', '#99f6e4'],
  crime: ['#27272a', '#dc2626', '#fca5a5'],
  auto: ['#18181b', '#e21b22', '#e4e4e7'],
  spiritual: ['#451a03', '#d97706', '#fef3c7'],
};

function hashSeed(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

/**
 * Generates an offline, aspect-ratio-safe SVG editorial placeholder image.
 * Avoids broken external URLs and keeps visual weight balanced across dark/light cards.
 */
export function makeEditorialThumb(category = 'civic', seed = '1', ratio = '16:9') {
  const [c1, c2, c3] = PALETTES[category] || PALETTES.civic;
  const h = hashSeed(`${category}-${seed}`);
  const width = ratio === '2:3' ? 240 : 356;
  const height = ratio === '2:3' ? 360 : 200;
  const cx1 = 40 + (h % 240);
  const cy1 = 30 + ((h >> 4) % 120);
  const cx2 = 100 + ((h >> 8) % 210);
  const cy2 = 70 + ((h >> 12) % 100);
  const angle = (h % 60) + 115;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
    <defs>
      <linearGradient id="g${h}" x1="0" y1="0" x2="1" y2="1" gradientTransform="rotate(${angle})">
        <stop offset="0%" stop-color="${c1}" />
        <stop offset="60%" stop-color="${c2}" />
        <stop offset="100%" stop-color="${c1}" />
      </linearGradient>
      <radialGradient id="r${h}" cx="50%" cy="50%" r="55%">
        <stop offset="0%" stop-color="${c3}" stop-opacity="0.45" />
        <stop offset="100%" stop-color="${c1}" stop-opacity="0" />
      </radialGradient>
    </defs>
    <rect width="${width}" height="${height}" fill="url(#g${h})" />
    <circle cx="${cx1}" cy="${cy1}" r="${Math.round(height * 0.52)}" fill="url(#r${h})" />
    <circle cx="${cx2}" cy="${cy2}" r="${Math.round(height * 0.34)}" fill="${c3}" fill-opacity="0.16" />
    <path d="M0 ${Math.round(height * 0.78)} Q ${Math.round(width * 0.32)} ${Math.round(height * 0.58)} ${Math.round(width * 0.62)} ${Math.round(height * 0.76)} T ${width} ${Math.round(height * 0.68)} L ${width} ${height} L 0 ${height} Z" fill="#000000" fill-opacity="0.22" />
    <rect x="${Math.round(width * 0.08)}" y="${Math.round(height * 0.14)}" width="${Math.round(width * 0.24)}" height="3" rx="1.5" fill="#ffffff" fill-opacity="0.25" />
  </svg>`;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

