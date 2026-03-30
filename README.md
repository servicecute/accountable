# Accountable

A habit tracking and accountability app. Built with TanStack Start, Convex, Shadcn UI, and Tailwind CSS.

## Stack

- **Frontend**: TanStack Start (React, file-based routing)
- **Backend**: Convex (real-time database + serverless functions)
- **UI**: Shadcn UI + Tailwind CSS v4
- **Font**: DM Sans

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Start Convex (in one terminal)

```bash
npx convex dev
```

This will prompt you to log in and create a Convex project on first run. It also keeps the generated types in sync as you edit `convex/`.

### 3. Start the dev server (in another terminal)

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
accountable/
├── convex/                  # Backend (Convex functions + schema)
│   ├── schema.ts            # Database schema
│   ├── commitments.ts       # Commitment CRUD
│   ├── checkIns.ts          # Daily check-in toggle
│   ├── reflections.ts       # Daily reflections
│   ├── weeklyReviews.ts     # Weekly review entries
│   └── partners.ts          # Accountability partners
└── src/
    ├── routes/
    │   ├── _app.tsx             # App shell (sidebar layout)
    │   ├── _app.index.tsx       # Today — stats, check-ins, add form
    │   ├── _app.commitments.tsx # All commitments with category filter
    │   ├── _app.weekly.tsx      # Weekly review + performance
    │   ├── _app.insights.tsx    # 90-day heatmap, sparkline, streaks
    │   ├── _app.reflect.tsx     # Daily reflection journal
    │   ├── _app.partners.tsx    # Accountability partners
    │   └── _app.settings.tsx    # Reminders, nudge, export
    ├── components/
    │   ├── Sidebar.tsx          # Navigation sidebar
    │   └── ui-kit.tsx           # Shared UI primitives
    ├── lib/
    │   └── utils.ts             # Helpers, constants, templates
    └── styles.css               # Theme (dark, violet accent)
```

## Features

- **Today** — check off daily commitments, track progress, add from templates
- **All commitments** — filter by category, manage all habits
- **Weekly review** — day-by-day grid, per-commitment performance bars, reflection prompt
- **Insights** — 90-day activity heatmap, category breakdown, daily sparkline, streak leaderboard
- **Reflect** — rotating daily prompts, saved reflection log
- **Partners** — invite accountability partners by email, shareable progress link
- **Settings** — reminder list, daily nudge time, data export

## Build

```bash
npm run build
```

## What's Next

1. **Connect Convex** — run `npx convex dev`, log in, and create the deployment. This generates real `_generated/api` types and deploys the schema + functions.

2. **Test the app** — run `npm run dev` alongside Convex and verify all 7 pages work with live data.

3. **Auth** — no user identity yet, all data is global. Add Clerk or similar (`npx @tanstack/cli add clerk`) and scope Convex queries by `ctx.auth.getUserIdentity()`.

4. **Export functionality** — Settings page export buttons are wired visually but need Convex data access to generate downloads.

5. **Mobile responsiveness** — sidebar needs to collapse/hide on small screens.
