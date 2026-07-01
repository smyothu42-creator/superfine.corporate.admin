# Superfine Kitchen — Corporate Admin

Production-ready frontend for the **Corporate Admin** experience of the Superfine
Kitchen / Honey Cart corporate meal-ordering platform.

Built with **Next.js (App Router) · TypeScript · Tailwind CSS · shadcn-style UI ·
Lucide React · Zustand**. Responsive across mobile, tablet, and desktop.

**Design system** is matched 1:1 to [superfinekitchen.com](https://superfinekitchen.com):
Fraunces (display serif) + Hanken Grotesk (UI sans); deep petrol **teal**
(`#007078`/`#004045`) as the structural brand, lemon **yellow** (`#F5E516`) pops,
**coral** (`#F0875A`) CTAs, warm cream surfaces, generously rounded cards and pill
buttons. All brand tokens live in `tailwind.config.ts`; fonts wired in `app/layout.tsx`.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000  → redirects to /login
npm run build    # production build
npm run typecheck
```

Demo login is pre-filled — click **Log In** to enter the dashboard.

## Architecture

Feature-driven + atomic components. Global, reusable primitives live in
`src/components/ui`; each product area owns its views under `src/features`.

```
src/
├── app/                          # Next.js App Router
│   ├── layout.tsx                # Root layout (Inter font, metadata)
│   ├── page.tsx                  # → redirects to /login
│   ├── globals.css               # Brand tokens (CSS variables)
│   ├── login/page.tsx            # Company sign-in
│   └── (admin)/                  # Authenticated app (wrapped in AdminShell)
│       ├── layout.tsx
│       ├── dashboard/page.tsx
│       ├── meal-program/page.tsx
│       ├── employees/
│       │   ├── page.tsx          # roster
│       │   ├── [id]/page.tsx     # employee detail (tabs)
│       │   ├── add/page.tsx
│       │   └── ooo/page.tsx
│       ├── orders/
│       │   ├── page.tsx          # all company orders
│       │   └── new/page.tsx      # place large order (wizard)
│       ├── spend/page.tsx
│       └── notifications/page.tsx
├── components/
│   ├── ui/                       # Atoms: button, badge, card, input, select,
│   │                             #   table, tabs, toggle-switch, stat-card,
│   │                             #   notice, avatar, checkbox, page-header…
│   ├── layout/                   # AdminShell, Sidebar, Topbar, MobileNav
│   ├── brand/logo.tsx            # Superfine Kitchen wordmark
│   └── restaurant-card.tsx       # Reusable menu-item card (see note below)
├── features/                     # Feature-driven views
│   ├── dashboard/  meal-program/  employees/
│   ├── orders/  spend/  notifications/
├── store/                        # Zustand global state
│   ├── use-ui-store.ts           # chrome (mobile nav)
│   ├── use-employee-store.ts     # roster + search/filter + status actions
│   └── use-cart-store.ts         # Place Large Order draft cart
├── data/                         # Typed mock data (company, employees, menu, orders)
└── lib/                          # cn(), formatters, nav config
```

### Information architecture

The seven primary destinations map 1:1 to the Corporate Admin IA:
**Dashboard · Meal Program · Employee Management · Order Management (Place Large
Order + All Orders) · Orders & Spend · Notifications.**

### UX & accessibility

- **Feedback:** global toast system (`store/use-toast-store` + `ui/toaster`) in an
  `aria-live` region; every form/destructive action confirms non-blockingly.
- **Fail-safe:** promise-based confirm dialog (`store/use-confirm-store` +
  `ui/confirm-dialog`) gates irreversible actions (deactivate, cancel order, OOO,
  logout) — `await confirm({...})`. Accessible (`alertdialog`, focus, Escape).
- **Wayfinding:** breadcrumbs on sub-pages; result counts + "clear filters" and
  friendly empty states on Employees / Orders.
- **A11y:** skip-to-content link, semantic landmarks, `aria-current` nav,
  visible keyboard focus, `prefers-reduced-motion` support, AA-minded contrast,
  required-field markers, route-level loading skeletons (`(admin)/loading.tsx`).

### Conventions

- **Function declarations** (`function Foo() {}`) for all components — no arrow-fn
  component definitions.
- **Brand theme** in `globals.css` via CSS variables (warm ink, off-white page,
  honey-gold accent, dark charcoal rail) consumed through Tailwind tokens.
- **shadcn UI** patterns (`cva` variants, `cn()` merge, `components.json`).
- All data is mocked in `src/data` — swap these modules for API calls to wire a
  backend without touching the views.

> **Note on `restaurant-card.tsx`:** the original brief used a generic
> food-discovery template. This product is an enterprise admin dashboard, so the
> file is kept at the requested path but implements the real domain object — a
> **menu item card** used by Meal Program and Place Large Order.
