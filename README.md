# Launch Room — Website Launch OS

> Mission-control platform for building high-converting websites for local service businesses.

---

## Quick Start

```bash
cd "Launch Room"
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## How It Works

Launch Room is a **Website Launch Operating System**. Each client project is a **Launch** that moves through 8 sequential stages:

```
Intake → Research → Brand Direction → Copywriting → Website Build → SEO → QA → Launch
```

### Core Concepts

**Mission Control** (Dashboard)
The home screen. Shows all active launches, readiness scores, recent AI Crew activity, and priority missions for today.

**Launch**
A client project. Contains intake info, stage checklist, activity timeline, and a readiness score (0–100) calculated from completed checklist items across all stages.

**Stage Checklist**
Each stage has a checklist of tasks. Check them off to advance readiness. When all items in a stage are complete, you can advance to the next stage.

**AI Crew**
8 specialized agents (Commander, Scout, Brand Architect, Copy Chief, Designer, Builder, SEO Engineer, QA Inspector). Currently wired up for mock interactions — real Claude API calls plug in next.

**Blueprint Library**
A catalog of reusable website sections, CTAs, color systems, and layout patterns. Filterable by category, saveable with ⭐.

---

## Project Structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout (sidebar + global styles)
│   ├── page.tsx                # Mission Control (Dashboard)
│   ├── globals.css             # Global styles + Tailwind
│   ├── launches/
│   │   ├── new/page.tsx        # New Launch intake form (2-step)
│   │   └── [id]/page.tsx       # Launch Detail page
│   ├── crew/page.tsx           # AI Crew page
│   └── blueprints/page.tsx     # Blueprint Library
├── components/
│   ├── Sidebar.tsx             # Navigation sidebar
│   ├── LaunchCard.tsx          # Launch card for dashboard grid
│   ├── StatusBadge.tsx         # Launch/Agent status badges
│   ├── ProgressBar.tsx         # Progress bar + radial readiness score
│   ├── StageTrack.tsx          # 8-stage visual progress track
│   └── ActivityFeed.tsx        # Timestamped activity timeline
└── lib/
    ├── types.ts                # All TypeScript types & constants
    ├── data.ts                 # Mock launches, agents, blueprints
    └── store.ts                # Local state hook (localStorage-backed)
```

---

## Data Architecture

All data is stored in `localStorage` under the key `launch-room-launches`. On first load, mock data is seeded. The `useLaunches()` hook exposes:

- `launches` — array of all Launch objects
- `createLaunch(formData)` — creates a new launch and saves it
- `toggleChecklistItem(launchId, stage, itemId)` — checks/unchecks a task and recalculates readiness
- `advanceStage(launchId)` — moves a launch to the next stage

To add a real database (Supabase recommended), replace the `localStorage` read/write in `store.ts` with API calls. The hook interface stays the same.

---

## Next Build Phase (TODO)

### P0 — Core functionality
- [ ] Connect Commander to Claude API — generate launch roadmap from intake
- [ ] Connect Scout to Claude API — run competitor + keyword research
- [ ] Connect Copy Chief to Claude API — generate homepage copy draft
- [ ] Save AI crew outputs back to the launch activity feed

### P1 — Data persistence
- [ ] Add Supabase (launches, checklist state, activity log)
- [ ] Auth (single-user to start, multi-user later)
- [ ] File/asset storage for brand materials (logos, color palettes)

### P2 — Builder integration
- [ ] GitHub repo creation per launch
- [ ] Vercel deployment trigger from QA stage
- [ ] Live site URL tracking on launch record

### P3 — Polish & Scale
- [ ] Blueprint "Use in Launch" — attach blueprint to launch record
- [ ] Drag-to-reorder checklist items
- [ ] Notes/comments per stage
- [ ] Client-facing status page (shareable link)
- [ ] Mobile nav (hamburger menu)
- [ ] Dark/light mode toggle (currently dark only)
- [ ] Export launch summary as PDF

---

## Design System

| Token | Value |
|---|---|
| Base background | `#080b12` |
| Surface | `#111827` |
| Border | `#1f2937` |
| Accent cyan | `#06b6d4` |
| Accent blue | `#3b82f6` |
| Success green | `#10b981` |
| Warning amber | `#f59e0b` |

Font: Inter (loaded from Google Fonts). All UI uses Tailwind utility classes.

---

*Launch Room v0.1.0 — Built for operators who ship.*
