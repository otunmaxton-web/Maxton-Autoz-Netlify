# CURRENT STATE (2026-12) — `website-netlify/` is now a Canadian used-car dealership site

The sections further down describe the older roadside-assistance product and are kept only as history.

## What the website is now
Public website for **Maxton Autoz and Services Inc.**, 459 Homestead Drive NE, Calgary, AB T3J 5W3. Phone (825) 962-6710, email otunmaxton@gmail.com, Instagram @maxtonautozandservices, canonical https://www.maxtonautoz.com.

- Next.js 14 App Router + TypeScript + Tailwind, Yarn 1, deployed on Netlify. Every page is static. No database, no server code, no sign-in, no payments, no environment variables.
- Routes: `/`, `/inventory`, `/inventory/[id]` (8 vehicles), `/compare` (noindex, not in sitemap), `/services`, `/about`, `/financing`, `/faq`, `/contact`, `/privacy-policy`, `/sitemap.xml`, `/robots.txt`. All old marketplace/admin/login/booking routes return 404.
- Compare: tick boxes on inventory cards (max 3, `components/InventoryBrowser.tsx`) → `/compare?ids=a,b,c` (`components/CompareView.tsx`, `lib/compare.ts`). Selection lives only in the page address; nothing is stored in the browser.
- Single source of truth for vehicles: `website-netlify/lib/inventory.ts`. Business details: `lib/business.ts`. FAQ: `lib/faqs.ts`. Testimonials (hidden until real ones are added): `lib/testimonials.ts`.
- `lib/listing.ts` withholds any price with `priceConfirmed: false` (page shows "Price to be confirmed") and detects placeholder photos by a hidden tag in the JPEG.
- Photos: `website-netlify/public/inventory/<id>.jpg`. Overwriting a file with a real photo removes the "Photos Coming Soon" label on the next build.
- Owner-uploaded photos are NOT copied into the repo (platform rule). They are made public with `set_asset_visibility` and referenced by URL in `lib/inventory.ts` (`UPLOADS` constant); the host is allow-listed in `next.config.mjs` `images.remotePatterns`. The 2016 Acura RDX uses 4 such photos, replaced at the owner's request on 2026-12-10: IMG_3983 side with doors open (main), IMG_3979 rear three-quarter, IMG_3973 front seats, IMG_3972 dashboard. The earlier front shots IMG_3986/IMG_3987 are no longer used (still public in storage). IMG_3983 and IMG_3972 were saved sideways (2000x1500, no EXIF): they are listed in the vehicle's `sidewaysPhotos`, and `VehiclePhoto` + `VehicleGallery` turn them upright with `.photo-frame`/`.photo-turned` (globals.css, container-query units; older browsers show the file as saved). Link previews and JSON-LD use the first upright photo (`previewPhoto()` in the vehicle page), IMG_3979 for the RDX. Uploads are portrait 1500x2000: cards and the hero crop to 4:3, the vehicle page gallery shows the whole photo (never cropped) on a charcoal frame.
- Enquiries are `mailto:` links only. Contact options: phone, email, WhatsApp, Google Maps, Instagram.

## Premium design upgrade (2026-12-10, owner replied "Keep Maxton Autoz" = keep brand name and logo)
- Design system lives in `tailwind.config.js` + `app/globals.css`: charcoal `ink` #0A0A0C (700/800 lifted steps), blue `brand` #007AFF (600/700 for AA text contrast), `surface` #F8F9FA, `line` #E5E7EB, Manrope headings (`font-display`) + Inter body. Shared classes: `.btn-primary/.btn-secondary/.btn-dark/.btn-light/.btn-outline-light`, `.eyebrow`, `.eyebrow-light` (on charcoal), `.note` (disclosure box), `.marker` ("01"), `.h1/.h2/.h3/.page-title`.
- No gradients, glass, blur or decorative icon circles anywhere. Icons only on buttons/contact rows and disclosure notes. Sections are typographic with hairline rules.
- Charcoal sticky header (logo's black corners blend in), charcoal `PageHeader` on inner pages, charcoal footer. Home: charcoal hero with the featured vehicle's real photo, search card overlapping the hero, inventory cards, "Why" + "Services" as hairline lists, charcoal "How Buying Works" (01–04), FAQ preview, contact.
- `components/VehiclePhoto.tsx`: the one place a vehicle's main photo is rendered (cards, hero, compare, vehicle page). While a vehicle has no real photo it shows a plain "Photos coming soon" panel with the make name; a stand-in picture is never shown as the vehicle. (`PhotosComingSoonBadge` and `vehicleImageAlt` were removed.)
- `components/VehicleGallery.tsx`: charcoal frame, prev/next arrows, "1 / 3" counter, thumbnails, left/right arrow keys. Only used when the vehicle has real photos.
- Vehicle page: gallery left; summary (status, title, price, CTAs) is a sticky right column on desktop; details as a hairline list; title/condition disclosure; description; payment estimator; share; phone-only sticky bottom bar with price + Call (`vehicle-action-bar`). Adds `BreadcrumbList` JSON-LD next to the `Car` JSON-LD.
- Inventory compare tray is a charcoal bar. All earlier `data-testid`s were kept; new ones: `photos-coming-soon`, `gallery-prev`, `gallery-next`, `gallery-counter`, `gallery-thumb`, `vehicle-action-bar`, `vehicle-action-call`.
- Verified: `tsc` clean, `yarn build` clean (22 static pages), testing agent iteration 27: ~96 checks at 1440px and 390px, all passed, no console errors. `public/logo.png` hash unchanged.

## Owner's rules (do not break)
- Work on `main` only. Change only `website-netlify/`. Do not touch `frontend/`, `backend/`, the Nigeria branch or the root `netlify.toml`.
- `website-netlify/public/logo.png` must stay exactly as supplied.
- Only the 2016 Acura RDX is Available; the other seven are Coming Soon with title status "to be confirmed" (owner was asked for the statuses on 2026-12-10 and has not supplied them yet).
- The Mercedes B250 price was confirmed by the owner at $7,800 (2026-12-10). Use `priceConfirmed: false` for any future price that is not final.
- Testimonials stay hidden until the owner supplies real customer reviews. The owner asked for generated reviews; this was declined because published reviews must be genuine.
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
- Real photos for the seven Coming Soon vehicles and their confirmed title status are pending from the owner.
- The RDX photos show hail dents and a cracked windshield; the listing text does not mention condition. Flagged to the owner; do not write condition claims without their wording.
- `next build` prints a non-fatal "ESLint must be installed" notice (ESLint was never a dependency of this folder).
- `git status` shows `frontend/yarn.lock` as modified (file dated 2026-06-29, adds a datetimepicker entry). It predates the dealership work and was not touched; leave it alone.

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
