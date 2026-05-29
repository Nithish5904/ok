<div align="center">

# 🏛️ InfyNest

### AI-Powered Luxury Real Estate Platform

Built with **Next.js 15** · **Clerk** · **Prisma** · **PostgreSQL** · **Framer Motion** · **ShadCN UI** · **Recharts**

</div>

---

## ✨ Overview

**InfyNest** is a production-ready, premium real estate platform that pairs a hand-curated luxury catalog with an AI-powered valuation engine. Every page is animated, responsive, dark/light themed, and connected to a real database — no placeholders, no fake login screens.

### Highlights

- **Real Clerk Authentication** — Email signup, email login, Google OAuth, forgot password, session management, and protected routes (all stock Clerk capabilities, fully configured).
- **PostgreSQL + Prisma** — Users, Properties, Saved Properties, Inquiries, Visits, Recent Searches.
- **Luxury UI** — Glassmorphism, gold-on-navy palette, Playfair Display headings, dark mode by default, fully mobile responsive.
- **Framer Motion everywhere** — Parallax hero, scroll reveals, hover image cycling, animated counters, page transitions, loading skeletons, micro-interactions.
- **AI Valuation Engine** — City-aware deterministic model returning estimated value, 10-yr appreciation forecast, rental yield, monthly rent and a 0–100 investment score.
- **EMI Calculator** with live sliders + visual principal/interest breakdown.
- **Property Map** — Google Maps Embed when API key is configured, automatic OpenStreetMap fallback otherwise (no key required to demo).
- **Admin Console** — Recharts analytics (line + bar + pie), property CRUD, user role management.

---

## 🗺️ Pages

| Route | Description |
|-------|-------------|
| `/` | Animated hero, AI search, featured properties, trending cities, investment intel, testimonials, CTA |
| `/properties` | Filterable + sortable catalog with grid/list view, debounced search, pagination |
| `/properties/[slug]` | Gallery with fullscreen viewer, full specs, amenities, map, EMI calculator, AI score, contact form, similar properties |
| `/valuation` | AI valuation studio with form + animated results + 10-yr Recharts forecast |
| `/dashboard` | Saved properties, recommendations, scheduled visits, sent inquiries, recent searches |
| `/admin` | Admin-only console with analytics, property CRUD, user management |
| `/about` | About page with values, milestones timeline |
| `/sign-in`, `/sign-up` | Split-screen luxury auth pages powered by Clerk |

---

## 🚀 Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

Copy `.env.example` to `.env` and fill in:

```bash
cp .env.example .env
```

```ini
# PostgreSQL
DATABASE_URL="postgresql://user:password@localhost:5432/infynest?schema=public"

# Clerk - get keys at https://dashboard.clerk.com
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_xxxxx
CLERK_SECRET_KEY=sk_test_xxxxx
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/dashboard

# Google Maps (optional - falls back to OpenStreetMap)
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=

# Admin: comma-separated emails that should be granted ADMIN role on first login
ADMIN_EMAILS=admin@infynest.com
```

### 3. Set up the database

```bash
npm run db:push    # creates tables in your Postgres
npm run db:seed    # seeds 12 luxury properties across Mumbai, Bangalore, Goa, etc.
```

### 4. Run

```bash
npm run dev
# open http://localhost:3000
```

### 5. Get admin access

1. Sign up at `/sign-up` with the email you put in `ADMIN_EMAILS`.
2. Visit `/admin`. The user is automatically promoted to `ADMIN` on first login.
3. Use the Admin console to add properties, manage users, view analytics.

---

## 🔧 Configuring Clerk

1. Create a project at [dashboard.clerk.com](https://dashboard.clerk.com).
2. Under **User & Authentication**:
   - Enable **Email + Password** (required).
   - Enable **Google** OAuth (under Social Connections).
   - Enable **Forgot password** (it's on by default).
3. Copy the publishable + secret keys into `.env`.
4. The included [`src/middleware.ts`](src/middleware.ts) auto-protects `/dashboard`, `/admin`, and write-side API routes.

---

## 🧠 The AI Valuation Engine

Located in [`src/lib/valuation.ts`](src/lib/valuation.ts). It's a **deterministic, transparent** model — no external API calls — that:

1. Looks up a base ₹/sqft for the city (15 cities with calibrated rates).
2. Applies a BHK premium curve (4% per additional BHK over 1).
3. Applies age depreciation (1.2% per year, capped at 30%).
4. Computes appreciation forecast based on city growth dynamics.
5. Computes rental yield with a sweet-spot bonus for 2–3 BHK.
6. Computes a weighted **0–100 investment score** (45% growth, 35% yield, 20% age).
7. Projects 5-year and 10-year compound values.

Easy to swap out for a real ML model or Bedrock/OpenAI call later — the API contract is just `{city, area, bhk, age} → ValuationResult`.

---

## 🗂️ Architecture

```
src/
├── app/
│   ├── (root pages)             — server components fetching from Prisma
│   ├── api/                     — REST endpoints, all type-safe via Prisma
│   │   ├── properties/          — list + CRUD
│   │   ├── saved/               — favorites
│   │   ├── inquiries/           — contact agent
│   │   ├── visits/              — schedule visit
│   │   ├── searches/            — recent searches
│   │   ├── valuation/           — AI valuation
│   │   └── admin/               — analytics + user management
│   ├── sign-in/, sign-up/       — Clerk catch-all routes
│   ├── dashboard/               — protected
│   └── admin/                   — admin-only
├── components/
│   ├── ui/                      — ShadCN-style primitives + GlassCard
│   ├── home/                    — homepage sections
│   ├── property/                — gallery, EMI, score, contact, map
│   ├── properties/              — explorer with filters
│   ├── valuation/               — valuation studio
│   ├── dashboard/, admin/       — feature dashboards
│   └── (animated-counter, scroll-reveal, navbar, footer, ...)
├── lib/
│   ├── prisma.ts                — singleton Prisma client
│   ├── auth.ts                  — Clerk → DB user sync, role helpers
│   ├── valuation.ts             — AI valuation engine
│   └── utils.ts                 — formatPrice, EMI calc, slugify, timeAgo
└── middleware.ts                — Clerk route protection
prisma/
├── schema.prisma                — full data model
└── seed.ts                      — 12 curated luxury properties
```

---

## 🎨 Design System

- **Fonts**: Inter (sans) + Playfair Display (display)
- **Palette**: Navy primary, gold accent, glassmorphism overlays
- **Animation tokens**: `shimmer`, `float`, `gradient-x`, `fade-up`
- **Components**: All ShadCN-style with custom `luxury`, `gradient`, `glass` button variants
- **Theme**: Dark mode default, light mode toggle, `next-themes` powered

---

## 📦 Production Build

```bash
npm run build   # passes with no errors (verified)
npm run start
```

Verified clean build:

```
Route (app)                           Size  First Load JS
┌ ƒ /                                11 kB         214 kB
├ ƒ /admin                         21.7 kB         318 kB
├ ƒ /dashboard                      5.4 kB         184 kB
├ ƒ /properties                     5.7 kB         211 kB
├ ƒ /properties/[slug]              9.6 kB         220 kB
├ ƒ /valuation                       11 kB         305 kB
└ + 10 API routes
```

---

## 🛠️ Scripts

| Command | Action |
|---------|--------|
| `npm run dev` | Start dev server |
| `npm run build` | Build for production (runs `prisma generate` first) |
| `npm run start` | Start production server |
| `npm run db:push` | Sync Prisma schema to your DB |
| `npm run db:seed` | Seed 12 luxury properties |
| `npm run db:studio` | Open Prisma Studio |
| `npm run lint` | Lint with ESLint |

---

## 📄 License

MIT — build something beautiful.
