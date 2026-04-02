# Finance Dashboard

A clean, interactive personal finance dashboard built with **React + Recharts**. Designed as part of a frontend developer internship assignment.

---

## Live Demo

Run locally using the steps below — no backend or API keys required.

---

## Features

### Dashboard Overview
- Four summary cards: **Net Balance**, **Total Income**, **Total Expenses**, **Savings Rate**
- **Monthly Trends** line chart — income, expense, and savings plotted over 6 months
- **Spending Breakdown** donut chart with a top-5 category legend
- Recent transactions feed with quick navigation to the full list

### Transactions
- Paginated table of all 58 mock transactions (Oct 2024 – Mar 2025)
- **Search** by description or category name
- **Filter** by type (income / expense) and by category
- **Sort** by date or amount, ascending or descending
- Result count indicator with graceful empty state
- **Admin**: inline Edit and Delete buttons per row; Add button in filter bar and header

### Insights
- Top spending category with total amount
- Average monthly spend and savings across all months
- Month-over-month expense change percentage
- Grouped bar chart — income vs expense per month
- Category breakdown with animated progress bars and percentage share

### Role-Based UI
Switch between roles via the dropdown in the header — no page reload needed.

| Feature | Admin | Viewer |
|---|---|---|
| View all data | ✅ | ✅ |
| Add transaction | ✅ | ❌ |
| Edit transaction | ✅ | ❌ |
| Delete transaction | ✅ | ❌ |
| Add/Edit modal | ✅ | ❌ |

### UX Details
- **Dark / Light mode** toggle — persists for the session
- Responsive layout — sidebar collapses on small screens
- Hover states on cards, rows, and buttons
- Empty state messaging when no transactions match filters
- Monospaced font for all currency values
- Colour-coded categories with consistent colour mapping

---

## Tech Stack

| Layer | Choice | Reason |
|---|---|---|
| Framework | React 18 | Component model, hooks for state |
| Build tool | Vite 5 | Fast HMR, lean config |
| Charts | Recharts 2 | Composable, React-native chart primitives |
| Styling | Inline styles + CSS | Zero-dependency, theme tokens via JS objects |
| Fonts | DM Sans + DM Mono | Clean UI font pair via Google Fonts |
| Icons | Custom inline SVG | No external icon bundle — 13 paths, ~1 KB |
| Linting | ESLint + react-hooks | Standard React rules |

---

## Project Structure

```
finflow/
├── public/
│   └── favicon.svg             # App icon
├── src/
│   ├── components/
│   │   ├── ChartTooltip.jsx    # Shared Recharts tooltip
│   │   ├── Dashboard.jsx       # Overview page
│   │   ├── Icon.jsx            # Inline SVG icon system
│   │   ├── Insights.jsx        # Analytics page
│   │   ├── Modal.jsx           # Add / Edit transaction modal
│   │   ├── SummaryCard.jsx     # Metric card widget
│   │   └── Transactions.jsx    # Filterable transaction table
│   ├── constants/
│   │   └── index.js            # Category lists, colour map, sort options
│   ├── data/
│   │   └── mockData.js         # 58 seed transactions (Oct 2024 – Mar 2025)
│   ├── theme/
│   │   └── index.js            # DARK and LIGHT token objects
│   ├── utils/
│   │   └── formatters.js       # fmt, fmtShort, fmtDate, sumByType, todayISO
│   ├── App.jsx                 # Root: state, routing, CRUD handlers
│   ├── index.css               # Global reset, scrollbar, transition classes
│   └── main.jsx                # React DOM entry point
├── index.html
├── .eslintrc.cjs
├── .gitignore
├── package.json
├── vite.config.js
└── README.md
```

---

## Getting Started

### Prerequisites
- **Node.js** v18 or later
- **npm** v9 or later (comes with Node)

### Installation

```bash
# 1. Clone or unzip the project
cd FINANCE_DASHBOARD

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

The app opens automatically at **http://localhost:3000**

### Other Commands

```bash
# Production build (output → dist/)
npm run build

# Preview the production build locally
npm run preview

# Lint the source files
npm run lint
```

---

## State Management

All application state lives in `App.jsx` and is passed down as props. No external state library is used — React's built-in `useState` and `useMemo` are sufficient for this scope.

| State slice | Hook | Description |
|---|---|---|
| `txns` | useState | Master list of all transactions |
| `dark` | useState | Current theme (dark / light) |
| `role` | useState | Active role (admin / viewer) |
| `view` | useState | Current page (dashboard / transactions / insights) |
| `search` | useState | Search query string |
| `filterType` | useState | Type filter value |
| `filterCat` | useState | Category filter value |
| `sortBy` | useState | Active sort option |
| `showModal` | useState | Modal open/close |
| `editTarget` | useState | ID of transaction being edited (null = add mode) |
| `form` | useState | Controlled form field values |
| `summary` | useMemo | Derived totals from txns |
| `monthlyData` | useMemo | Aggregated monthly chart data |
| `catData` | useMemo | Category expense totals |
| `insights` | useMemo | Derived analytics metrics |
| `filtered` | useMemo | Search + filter + sort result |

---

## Design Decisions

**Inline styles over CSS modules** — Theme tokens (colours, borders, backgrounds) are plain JS objects (`DARK` / `LIGHT` in `src/theme/index.js`). Switching themes is a single state toggle with zero CSS variable overhead.

**No routing library** — With three views and no URL requirements, a `view` string in state is simpler and avoids adding React Router as a dependency.

**No icon library** — All 13 icons are hardcoded SVG `<path>` strings in `Icon.jsx`. The total weight is under 1 KB, compared to 40–200 KB for a typical icon package.

**useMemo for derived data** — `summary`, `monthlyData`, `catData`, `insights`, and `filtered` are all memoised. They only recompute when `txns` (or the relevant filter state) changes, avoiding unnecessary recalculations on every render.

**Mock data scope** — 58 transactions spread across 6 calendar months (Oct 2024 – Mar 2025) provide enough variety to make all charts meaningful — monthly comparisons, category breakdowns, and trend lines all have real data to display.

---

## Assumptions Made

- Currency is Indian Rupee (₹). Amounts are stored as plain integers (paise not tracked).
- Roles are frontend-only — there is no authentication. The role dropdown is a simulation for demo purposes.
- Data is not persisted between sessions (no localStorage or API). Each page load resets to seed data.
- The app targets modern browsers (Chrome, Firefox, Safari, Edge) with no IE11 support needed.

---

## Optional Enhancements (not implemented — scope for future)

- [ ] Dark mode preference saved to `localStorage`
- [ ] CSV / JSON export of filtered transactions
- [ ] Mock API layer with simulated network delay
- [ ] Animated page transitions
- [ ] Budget target per category with overspend alerts
- [ ] Date range picker for filtering by custom period


