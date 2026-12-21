# Coding Coach — Unified Developer Analytics & AI Coaching Workspace

A Raycast-inspired dark developer analytics and competitive programming workspace built with **React, Vite, Tailwind CSS, Recharts, Framer Motion, Node.js, Express, and Supabase Authentication**.

Track solved problems, contest ratings, submission velocity, and open-source contributions across **LeetCode**, **Codeforces**, **CodeChef**, **GeeksforGeeks**, and **GitHub** in one unified workspace.

---

## Key Features

### Marketing Landing & Launch Experience
- **Warrior Crest Opening & 3D Emblem**: Animated SVG crest forging sequence and cursor-reactive 3D centerpiece.
- **Interactive Workspace Preview**: Tabbed preview for Overview, AI Coach, and Coding Activity before signing in.
- **Authentication**: Google OAuth via Supabase (`@supabase/supabase-js`) plus Guest Workspace exploration.

### 7-View Analytics Workspace
- **Overview**: Total problems solved, current coding streak, contest standing, consistency score, daily submission goal progress, emerald-green 7-day velocity chart, 365-day activity heatmap, recent submissions, and upcoming contests.
- **Connected Platforms**: Live profile cards for **LeetCode**, **CodeChef**, **Codeforces**, **GeeksforGeeks**, and **GitHub** with URL-to-handle auto-extraction, sync timestamps, and connection status badges.
- **Analytics**: Weekly & 6-month submission charts, Codeforces/LeetCode/CodeChef contest rating trajectories, LeetCode difficulty split, topic skill distribution, and filterable historical contest performance.
- **Coding Activity**: Full 365-day emerald-green contribution heatmap, daily target selector (`1`, `2`, `3`, or `5/day`), recent submissions feed, and upcoming contest calendar.
- **AI Coding Coach**: Data-grounded chat assistant, suggested prompts, weak-topic detection (from real LeetCode & Codeforces tag counts), personalized 3-week roadmap, daily practice recommendations, and progress insights.
- **Leaderboard**: Side-by-side live peer & public benchmark comparison fetched directly from platform APIs.
- **Settings**: Supabase Google session controls, daily target configuration, shareable developer card modal, and workspace data reset.

### Keyboard Shortcuts
- `⌘K` / `Ctrl+K` — Open Command Palette
- `1` – `7` — Switch between Workspace sidebar views
- `Esc` — Close modals and palette

---

## Tech Stack

- **Frontend**: React 19, Vite 8, Tailwind CSS 4, Lucide Icons, Recharts, Framer Motion, Supabase JS
- **Backend**: Node.js, Express 5, `express-rate-limit`, `cors`
- **APIs**:
  - `GET /api/leetcode/:username`
  - `GET /api/codeforces/:handle`
  - `GET /api/codechef/:handle`
  - `GET /api/gfg/:username`
  - `GET /api/github/:username`
  - `GET /api/contests/upcoming`
  - `GET /api/health`

---

## Getting Started

```bash
npm install
npm run build
npm start
```

- Production server runs at `http://localhost:3000` (or `PORT=3033 npm start`).
- Development UI with hot reload: `npm run dev:ui` (proxies `/api` to `http://localhost:3000`).
- Run backend smoke tests: `npm test`.

### Environment Variables
Configure in `.env` (or Vercel Project Settings):
- `GITHUB_TOKEN` (optional): Increases GitHub API rate limits from 60/hr to 5,000/hr.

---

## License

MIT License.
