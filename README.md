# Knowledge Base UI — React + TypeScript + Tailwind CSS

A pixel-accurate Knowledge Base frontend application built with React, TypeScript, and Tailwind CSS.

---

## Tech Stack

| Layer     | Technology                         |
|-----------|------------------------------------|
| Framework | React 18 (functional + hooks)      |
| Language  | TypeScript 5 (strict mode)         |
| Styling   | Tailwind CSS 3                     |
| Bundler   | Vite 5                             |
| Linting   | ESLint + TypeScript ESLint         |

---

## Project Structure

```
src/
├── components/
│   ├── Header.tsx          # Top bar — search, Create New button, avatar
│   ├── Sidebar.tsx         # Dark navy sidebar — nav + category filter
│   ├── KnowledgeCard.tsx   # Article card — grid & list variants
│   ├── CreateNewModal.tsx  # Create New popup with form validation
│   └── StatsBar.tsx        # Summary metrics strip
├── pages/
│   └── Home.tsx            # Main page — orchestrates state & layout
├── data/
│   └── mockData.ts         # 9 mock articles, category colour map
├── types/
│   └── index.ts            # Shared TypeScript types
├── App.tsx
├── main.tsx
└── index.css               # Tailwind directives + animations
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+ (or pnpm / yarn)

### Install & Run

```bash
cd knowledge-base-ui
npm install
npm run dev
```

App opens at **http://localhost:5173**

### Build for Production

```bash
npm run build
npm run preview   # preview the production build locally
```

---

## Features

### Screen 1 — Home / Knowledge Base
- **Dark navy sidebar** (`#1E1B4B`) with navigation links and live category filtering
- **Category counts** computed dynamically from articles
- **Search** across title, description, tags, and category — real-time
- **Sort** by most recent, most viewed, or title A–Z
- **Grid / List view toggle** with smooth switching
- **Pinned articles** section shown at the top
- **Stats bar** showing total articles, filtered count, and cumulative views

### Screen 2 — Create New Modal
- Triggered by the **"Create New"** button in the header
- **Form fields**: Title, Category (dropdown), Description, Tags (pill input)
- **Validation**: required fields, max title length, duplicate tag prevention
- **Loading spinner** during simulated async create
- **Keyboard**: `Escape` closes, `Enter`/`,` adds tags
- Newly created articles appear **instantly** at the top of the list

### Design Tokens
| Token          | Value     |
|----------------|-----------|
| Primary colour | `#4F46E5` |
| Secondary / sidebar | `#1E1B4B` |
| Font           | Inter     |

---

## API Integration (with Backend)

The `vite.config.ts` proxies `/auth` and `/github` to `http://localhost:5000` in development,
so you can call the .NET backend directly from the UI without CORS issues.

To wire up live data, replace the mock articles in `src/data/mockData.ts` with calls to:

```ts
// Example: fetch repos after OAuth login
const res = await fetch("/github/repos");
const { data } = await res.json();
```
