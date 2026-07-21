# Hidden Nepal — Discover Beyond the Himalayas

An enterprise tourism platform for Nepal built on the MERN stack (MongoDB, Express, React, Node).

## Structure

```
hidden-nepal/
├── client/    React 19 + Vite + TypeScript + Tailwind frontend
├── server/    Node.js + Express + MongoDB backend
├── database/  seed data and migration notes
└── docs/      design system notes + static HTML previews of every page
```

## Getting started

### Server
```
cd server
cp .env.example .env   # fill in MONGO_URI, JWT secrets, SMTP creds
npm install
npm run dev
```

### Client
```
cd client
npm install
npm run dev
```

## Design system

See `docs/design-system.md` for the color palette, type scale, and the "Ridgeline"
signature element used throughout the site.

## What's built and working

- **Landing page** — cinematic hero, the Ridgeline signature divider (real
  8,000m peak elevations, draws on scroll), famous/hidden destination rows
- **Destination detail page** — overview, history/culture/myths, live Leaflet
  map, day-by-day itinerary, stay & do, nearby attractions, travel essentials,
  reviews, FAQ accordion (worked example: Upper Dolpo)
- **Search & filters** — category, province, difficulty, budget slider, text
  search, sort, all reactive; backend query endpoint accepts the same filter shape
- **Auth** — register, login, forgot/reset password, email verification, JWT
  access + httpOnly-cookie refresh tokens, role field on the user model
  (Google OAuth button is present but not wired to a real provider yet)
- **Booking flow** — package tiers (self-guided/guided/guide+porter/full-service)
  with server-computed pricing, live price summary, confirmation screen with a
  confirmation code and QR placeholder, "My bookings" history with cancellation
- **Admin panel** — dashboard stats, destinations CRUD, booking status
  overrides, user role management — guarded by `requireRole('admin','super_admin')`
  on both the routes and the client-side layout

Every one of the above has a matching static preview in `docs/*-preview.html`
you can open directly in a browser without running the Vite/Node projects.

## Honestly out of scope so far

The original brief describes a genuinely enterprise-scale product — hundreds
of fully detailed destinations, real payment processing, an AI trip planner,
live weather/transportation data, socket-based notifications, a content/CMS
layer for blogs and festivals, SEO plumbing, and full accessibility/i18n
passes. None of that is faked here — what's listed above is real, working
code; what isn't listed hasn't been built yet. Natural next slices, in roughly
descending order of how central they are:

1. Real payment integration (Stripe/eSewa/Khalti) in the booking flow
2. AI trip planner (budget/days/interests → itinerary)
3. Provinces/districts as real data models instead of strings, with a map view
4. Content layer: blogs, festivals, gallery, community stories
5. Notifications (the Socket.io server is wired up but has no events yet)
6. SEO metadata, sitemap, accessibility audit

