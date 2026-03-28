# Content Monitor Prototype Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a lightweight Next.js frontend prototype for a content monitoring workspace with category management, content browsing, AI reports, and monitoring settings.

**Architecture:** Create a small App Router Next.js app with a single page that renders from local mock data. Keep state local in the page-level client component, split UI into focused presentational components, and style with a single global stylesheet plus CSS variables.

**Tech Stack:** Next.js, React, TypeScript, CSS

---

### Task 1: Scaffold the minimal app

**Files:**
- Create: `app/layout.tsx`
- Create: `app/page.tsx`
- Create: `app/globals.css`
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `next-env.d.ts`
- Create: `next.config.js`

- [ ] **Step 1: Create package manifest**

```json
{
  "name": "content-monitor-prototype",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  },
  "dependencies": {
    "next": "^15.0.0",
    "react": "^19.0.0",
    "react-dom": "^19.0.0"
  },
  "devDependencies": {
    "typescript": "^5.6.0",
    "@types/node": "^22.0.0",
    "@types/react": "^19.0.0",
    "@types/react-dom": "^19.0.0"
  }
}
```

- [ ] **Step 2: Create Next.js app shell**

```tsx
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
```

- [ ] **Step 3: Add placeholder page**

```tsx
export default function Home() {
  return <main>Content monitor prototype</main>;
}
```

- [ ] **Step 4: Add global stylesheet and config files**

```css
html, body { margin: 0; padding: 0; }
* { box-sizing: border-box; }
```

- [ ] **Step 5: Verify the scaffold can install and build**

Run: `npm install`
Expected: dependency install completes

Run: `npm run build`
Expected: Next.js production build succeeds

### Task 2: Model the demo data and page state

**Files:**
- Modify: `app/page.tsx`

- [ ] **Step 1: Define mock data types and seed data**

```tsx
type Platform = "全部" | "抖音" | "小红书" | "微博" | "B站" | "YouTube" | "X";

type TopicIdea = {
  id: string;
  title: string;
  summary: string;
  sourceDate: string;
  platforms: string[];
};
```

- [ ] **Step 2: Add local state for selected category, tab, platform, date, and report view**

```tsx
const [activeCategoryId, setActiveCategoryId] = useState(seedCategories[0].id);
const [activeTab, setActiveTab] = useState<"content" | "report" | "settings">("content");
```

- [ ] **Step 3: Derive active category and active date from selected state**

```tsx
const activeCategory = seedCategories.find((item) => item.id === activeCategoryId) ?? seedCategories[0];
const activeDay = activeCategory.contentDays.find((day) => day.date === selectedDate) ?? activeCategory.contentDays[0];
```

- [ ] **Step 4: Verify the page renders seeded values**

Run: `npm run build`
Expected: build succeeds with typed mock data

### Task 3: Implement the workspace UI

**Files:**
- Modify: `app/page.tsx`
- Modify: `app/globals.css`

- [ ] **Step 1: Build the page shell**

```tsx
<main className="app-shell">
  <aside className="sidebar">{/* category cards */}</aside>
  <section className="workspace">{/* header + tabs + content */}</section>
</main>
```

- [ ] **Step 2: Implement Content tab**

```tsx
<div className="platform-strip">{/* platform chips */}</div>
<div className="date-rail">{/* day cards */}</div>
<div className="content-layout">{/* content list + daily insight */}</div>
```

- [ ] **Step 3: Implement Report tab with two views**

```tsx
<div className="report-view-toggle">{/* by date / by topic */}</div>
<div className="report-layout">{/* date summary list + report body */}</div>
```

- [ ] **Step 4: Implement Settings tab**

```tsx
<div className="settings-grid">{/* platforms / keywords / creators / schedule */}</div>
```

- [ ] **Step 5: Add polished responsive styling**

```css
:root {
  --bg: #f4efe7;
  --panel: rgba(255,255,255,0.78);
  --text: #1e2430;
}
```

- [ ] **Step 6: Verify the prototype compiles**

Run: `npm run build`
Expected: build succeeds with final UI

### Task 4: Final verification

**Files:**
- Modify: `app/page.tsx`
- Modify: `app/globals.css`

- [ ] **Step 1: Review mobile and desktop layout logic**

Check that the sidebar stacks under the header on narrow screens and the tab content remains readable.

- [ ] **Step 2: Run final build**

Run: `npm run build`
Expected: PASS

- [ ] **Step 3: Summarize any verification gaps**

If dependencies cannot be installed or build cannot run in the environment, record that explicitly in the handoff.
