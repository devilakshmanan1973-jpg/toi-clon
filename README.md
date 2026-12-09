# TONI — Times Of New India

Full-stack dynamic editorial news portal built with **React 19**, **Vite 6**, **React Router**, **Express 5**, and **SQLite (`node:sqlite`)**.

**Author:** Sahana Shruthi

## Key Features
- **Full Editorial Layout & Hover Mega-Menus:** Responsive `1000px` / `1168px` (`>=1511px`) layout with sticky navigation, hover directories (`City`, `India`), 5×3 story mega-menus (`World`, `Business`, `Tech`, `Cricket`, `Sports`, `Entertainment`, `TV`), `•••` dropdown, `In The News` L2 strip, and mobile sticky drawer/navigation.
- **Dynamic Backend & Persistence:** Express 5 API (`/api/bootstrap`, `/api/home`, `/api/megamenu/:category`, `/api/section/:slug`, `/api/articles/:idOrSlug`, `/api/search`, `/api/poll/vote`, `/api/community`, `/api/bookmarks`, `/api/auth/session`, `/api/preferences`) backed by SQLite (`portal.db`).
- **Live Feeds & Weather:** Server-side RSS aggregation with 10-minute cache and `HEAD` image health checks, plus live Open-Meteo edition weather.

## Local Setup

```bash
npm install
npm run dev
```

- Frontend: `http://localhost:5173/`
- API Server: `http://localhost:3001/`

## Production Build & Run

```bash
npm run build
NODE_ENV=production node server/index.js
```

## Tests

```bash
npm test
```

## Render Deployment
Pre-configured via `render.yaml` and `.node-version` (`Node 22.16.0`).
