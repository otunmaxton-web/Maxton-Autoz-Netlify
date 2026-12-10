# CURRENT STATE (2026-12) — `website-netlify/` is now a Canadian used-car dealership site

The sections further down describe the older roadside-assistance product and are kept only as history.

## What the website is now
Public website for **Maxton Autoz and Services Inc.**, 459 Homestead Drive NE, Calgary, AB T3J 5W3. Phone (825) 962-6710, email otunmaxton@gmail.com, Instagram @maxtonautozandservices, canonical https://www.maxtonautoz.com.

- Next.js 14 App Router + TypeScript + Tailwind, Yarn 1, deployed on Netlify. Every page is static. No database, no server code, no sign-in, no payments, no environment variables.
- Routes: `/`, `/inventory`, `/inventory/[id]` (8 vehicles), `/services`, `/about`, `/financing`, `/faq`, `/contact`, `/privacy-policy`, `/sitemap.xml`, `/robots.txt`. All old marketplace/admin/login/booking routes return 404.
- Single source of truth for vehicles: `website-netlify/lib/inventory.ts`. Business details: `lib/business.ts`. FAQ: `lib/faqs.ts`. Testimonials (hidden until real ones are added): `lib/testimonials.ts`.
- `lib/listing.ts` withholds any price with `priceConfirmed: false` (page shows "Price to be confirmed") and detects placeholder photos by a hidden tag in the JPEG.
- Photos: `website-netlify/public/inventory/<id>.jpg`. Overwriting a file with a real photo removes the "Photos Coming Soon" label on the next build.
- Enquiries are `mailto:` links only. Contact options: phone, email, WhatsApp, Google Maps, Instagram.

## Owner's rules (do not break)
- Work on `main` only. Change only `website-netlify/`. Do not touch `frontend/`, `backend/`, the Nigeria branch or the root `netlify.toml`.
- `website-netlify/public/logo.png` must stay exactly as supplied.
- Only the 2016 Acura RDX is Available; the other seven are Coming Soon with title status "to be confirmed". The Mercedes B250 price ($8,500) is provisional and must not be shown.
- Never invent specs, inspections, CARFAX, reviews, warranties, licences or financing approval.

## Decisions and consequences
- The owner chose to remove the old website server completely (Netlify functions, Postgres schema, `/api/*` redirects). The Expo app in `frontend/` still calls those endpoints, so its sign-in, bookings and jobs stop working once this `main` is deployed. `frontend/` was intentionally left untouched.
- `website-netlify/netlify.toml` is the effective Netlify config (root `netlify.toml` only sets `base`). `netlify/functions/.gitkeep` exists because the root file points at that folder.

## Verification done (2026-12-10)
- `yarn build` passes (21 static pages). Testing agent iteration 25: 57/57 browser checks passed at 1440px and 390px.
- Production security headers (CSP) simulated locally: no violations, fonts/images/interactions work.
- Photo replacement flow tested by swapping one placeholder, rebuilding, and restoring it.
- Local preview: `cd website-netlify && yarn build && yarn start` (port 4000). The supervisor `website` program points at a missing `/app/website` folder and is not used.

## Not done / open
- Not deployed to Netlify from this session; live-site checks (real headers, image CDN, DNS/SSL) are pending the owner's deploy.
- Real vehicle photos, confirmed title status for the seven Coming Soon vehicles, and the final Mercedes price are pending from the owner.
- `next build` prints a non-fatal "ESLint must be installed" notice (ESLint was never a dependency of this folder).

---


# Maxton Autoz – Product Requirements

## Overview
Premium roadside assistance + on-demand mechanic mobile app (Expo React Native + FastAPI + MongoDB). Two roles: Customer & Service Provider. Inspired by Uber + AAA. Optimized for emergencies (one-tap rescue).

## MVP Features
**Customer**
- Auth: JWT (email/password) + Emergent Google sign-in
- Vehicle registry (CRUD)
- Home: nearby providers strip, services grid, big "Request Help Now" emergency CTA
- Booking flow: service detail → vehicle → location → confirm (auto-assigns nearest online provider)
- Live tracking: ETA countdown, provider info, call/cancel/pay buttons
- AI Mechanic chat: Claude Sonnet 4.5 via Emergent LLM key for symptom diagnosis
- Stripe Checkout payment (test mode)
- Service history with status pills

**Provider**
- Availability toggle (online/offline)
- Job feed (accept/decline/arrive/complete)
- Earnings dashboard with weekly bar chart
- Verified Pro profile

## Tech
- Backend: FastAPI + Motor (MongoDB) at /api
- Auth: JWT + Emergent session token (dual)
- AI: emergentintegrations LlmChat (anthropic/claude-sonnet-4-5-20250929)
- Payments: Stripe Checkout (sk_test_emergent)
- Frontend: Expo Router (file-based), file-based routes `(auth)`, `(customer)`, `(provider)`
- Map: ImageBackground mock (no Google Maps key provided)

## Notable Endpoints
`/api/auth/{register,login,me-secure,google/session}`, `/api/vehicles`, `/api/services`, `/api/bookings`, `/api/providers/nearby`, `/api/provider/{availability,jobs,job-action,earnings}`, `/api/ai/diagnose`, `/api/payments/{create-checkout,status/:id}`, `/api/ratings`, `/api/seed`.

## Business Enhancement
**Maxton Premium subscription** upsell on customer Account screen ($14.99/mo) → unlocks priority dispatch & 20% off. Increases LTV vs pay-per-rescue.

## 2026-06 — CRITICAL PRODUCTION FIXES (20-point directive) — COMPLETE (pending user deploy)
- Dispatch: mobile bookings now write ONLY to Netlify/Postgres (POST /api/booking). Claim is a Postgres transaction with SELECT..FOR UPDATE (Open→Reserved→Assigned), duplicate assignment impossible. Broadcast rounds: 60s window (admin-tunable), radius grows per round (10km base +10km/round, 50km cap). Priority score (distance/rating/acceptance/completion/activity, admin weights) logged to admin_audit_log on every assignment. Pro feed polls 5s + countdown chips.
- Validation: past date/time blocked at frontend + booking.mts + DB trigger (Africa/Lagos). Coming-soon services (car_rental_fleet, maxton_premium) blocked at UI + API (setting: coming_soon_services).
- Customer: Garage Postgres-only CRUD (+Edit, +VIN), booking vehicle select fixed, history timeline + cancel w/ 30% fee (fee only when pro assigned; stored on booking + audit log), Cash-on-Completion REMOVED (card/transfer only, MOCKED processing), Become-a-Pro removed from customer surfaces, Maxton Premium = COMING SOON.
- Pro: KYC upload bug fixed (was writing to FastAPI/Mongo, now Netlify accepts image_base64+doc_number+expires_at), Delete Account flow added (docs deleted, mechanic marked status=deleted, financial records preserved).
- Branding: Maxton logo now app icon/adaptive/splash/favicon (was Emergent logo!), onboarding hero local asset, share screen + URLs → https://www.maxtonautoz.com (vercel refs removed).
- DB migration 20260712040000: bookings +payment_method/reserved_*/cancelled_*/cancellation_*; indexes bookings/jobs/contacts/users/mechanics; booking_not_in_past trigger.
- REMAINING FastAPI use: /ai/max + /ai/diagnose chat only (preview env). All other mobile flows are Netlify/Postgres.
- BLOCKED/MOCKED: Paystack/Flutterwave (no keys), WebSockets (polling), push notifications (need google-services.json + build).
- ⚠ Requires Netlify deploy for: bookings-cancel, new booking validations, dispatch countdown fields, image_base64 doc upload, admin settings dispatch section, migration.
