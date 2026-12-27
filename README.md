# Coding Coach — Developer Analytics & AI Coaching Workspace

A clean, Apple Store-inspired developer analytics workspace unifying **LeetCode**, **Codeforces**, **CodeChef**, **GeeksforGeeks**, and **GitHub** with **dedicated Supabase Auth & Postgres persistence**.

## What Changed

- **Apple Store-inspired UI Redesign**: Light `#f5f5f7` canvas, frosted-glass navigation, pure-white `rounded-[26px]` bento cards, signature accent cards (`#f9e076`, `#7ad4ff`, `#4a0057`, `#d6c2f0`), crisp `Inter` / SF typography, Apple Blue (`#0071e3`) controls, and refined Recharts visualizations.
- **Fixed Sign-In Redirect Bug**: Removed the hardcoded shared Supabase project URL/key (`znynzlweuwtehigifoqy.supabase.co`) that redirected sign-ins into another project.
- **Dedicated Supabase Auth & Database**:
  - Supports **Email/Password Sign In**, **Sign Up**, **Magic Link**, **Google OAuth**, and **Local Guest** mode.
  - Auto-syncs `profiles`, `daily_goal`, `platform_handles`, and `platform_snapshots` when authenticated.
  - Configure via `.env` (`VITE_SUPABASE_URL` & `VITE_SUPABASE_ANON_KEY`) or directly inside **Dashboard → Settings → Supabase Auth & User Database**.

## Dedicated Supabase Setup (Stop Redirecting to Other Projects)

1. Create a **new** project at [supabase.com](https://supabase.com) specifically for Coding Coach.
2. Open **SQL Editor** in that Supabase project and run [`supabase/schema.sql`](supabase/schema.sql).
3. In **Authentication → URL Configuration**:
   - Set **Site URL** to your Coding Coach URL (e.g. `http://localhost:5173` for local dev or your Vercel domain in production).
   - Add the same URL(s) to **Redirect URLs**.
4. (Optional) Enable **Google** under **Authentication → Providers**.
5. Add your credentials to `.env` (or paste them in **Settings** inside the app):
   ```env
   VITE_SUPABASE_URL=https://your-project-ref.supabase.co
   VITE_SUPABASE_ANON_KEY=your_anon_public_key
   ```

## Local Development

```bash
npm install
npm run start      # Express API backend (http://localhost:3000)
npm run dev:ui     # Vite React frontend (http://localhost:5173)
```

## Build & Smoke Tests

```bash
npm run build      # Builds frontend/dist
npm test           # Runs backend smoke tests
```
