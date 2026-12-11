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
- Owner-uploaded photos are NOT copied into the repo (platform rule). They are made public with `set_asset_visibility` and referenced by URL in `lib/inventory.ts` (`UPLOADS` constant); the host is allow-listed in `next.config.mjs` `images.remotePatterns`. The 2016 Acura RDX uses 4 such photos, replaced at the owner's request on 2026-12-10: IMG_3983 side with doors open (main), IMG_3979 rear three-quarter, IMG_3973 front seats, IMG_3972 dashboard. The earlier front shots IMG_3986/IMG_3987 are no longer used (still public in storage). IMG_3983 and IMG_3972 were saved sideways (2000x1500, no EXIF): they are listed in the vehicle's `sidewaysPhotos`, and `VehiclePhoto` + `VehicleGallery` turn them upright with `.photo-frame`/`.photo-turned` (globals.css, container-query units; older browsers show the file as saved). Link previews and JSON-LD use the first upright photo (`previewPhoto()` in the vehicle page), IMG_3979 for the RDX. The 2015 Ford Edge SEL uses 3 uploaded photos (added 2026-12-10, all upright 2000x1500): IMG_9846 front three-quarter (main), IMG_9850 front close-up, IMG_9847 rear. It stays Coming Soon with title status and drivetrain "to be confirmed"; its rear photo shows an "SEL AWD" badge and the licence plate (both flagged to the owner, awaiting their answer). Uploads are portrait 1500x2000: cards and the hero crop to 4:3, the vehicle page gallery shows the whole photo (never cropped) on a charcoal frame.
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

## Inventory search upgrade (2026-12-10) — shopper side DONE, admin side BLOCKED
Owner asked for a House-of-Cars-style inventory (functional reference only, screenshot never arrived), CARFAX Canada reports, and a phone-friendly admin (add/edit vehicles, up to 30 photos, CARFAX PDF or link, Available/Reserved/Sold, publish). They skipped the clarifying form, so the recommended answers apply: keep charcoal/blue, move the 8 vehicles into the admin, Sold stays listed with a Sold badge, requests open the shopper's email app.

**Done (static, still read from `lib/inventory.ts`):**
- New vehicle record shape: status `available|reserved|sold|coming-soon`, `price: number|null`, `drivetrain` AWD/FWD/RWD/4WD/null, `transmission`, `fuelType`, `exteriorColour`, `interiorColour`, `stockNumber`, `description`, `condition`, `accidentHistory` (unknown|none-reported|reported), `features[]`, `location`, `financingAvailable`, `carfaxUrl`, `photos[{url, sideways?}]`, `addedOn`. Unconfirmed details are `null` and are never shown or guessed. `priceConfirmed`, `image`, `gallery`, `sidewaysPhotos` are gone from the record (the last three are derived in `lib/listing.ts`).
- `lib/listing.ts` functions are now **async** (`listedInventory`, `listedVehicle`, `featuredVehicle`) so a database can replace the file later without touching pages. Placeholder-file detection was removed: empty `photos` = "Photos coming soon".
- `lib/carfax.ts` `validCarfaxUrl`: only https links on carfax.ca pass; anything else is dropped before it reaches a page. Accident wording (`accidentLabel`) shows only when a CARFAX link is attached.
- `components/InventoryBrowser.tsx` rewritten: large keyword search, body-style category pills with counts, sort (price, km, year, recently added), filters for make, model (narrowed by make), year from/to, body, trim, drivetrain, fuel, transmission, colours, cash price min/max, kilometres, availability, condition, location, CARFAX available, no accidents reported, financing, recently added, features. Non-core filters appear only when the inventory has at least two values (toggles: at least one vehicle). Active-filter chips, clear all, Load more (9 at a time), full-screen filter drawer on phones, all state in the URL.
- `components/VehicleCard.tsx` (client): photo carousel with arrows and counter, specs line, location, stock number, CARFAX / accident chips, big price, View Details / Contact / View CARFAX Report, Compare.
- Vehicle page: only supplied specs are listed, features, "Condition and history", CARFAX block, Request Info / Schedule a Viewing button that jumps to an enquiry form with the vehicle preselected, status notes and wording for reserved and sold, sold hides price, estimator and form. JSON-LD gains colour, fuel, transmission, sku when present.
- `EnquiryForm`: request type (general, more information, viewing, test drive), preferred day and time, `?vehicle=<id>` preselect on /contact.
- New test ids: `category-nav`, `category-button`, `filter-<key>` (make, model, minYear, maxYear, body, trim, drivetrain, fuel, transmission, extColour, intColour, minPrice, maxPrice, km, status, condition, location, carfax, accident, financing, recent), `filter-feature`, `active-filters`, `active-filter`, `clear-active`, `clear-filters`, `filters-toggle`, `filters-close`, `filters-apply`, `load-more`, `available-count`, `card-photo-prev/next/count`, `vehicle-card-contact`, `vehicle-card-carfax`, `vehicle-card-carfax-badge`, `vehicle-schedule`, `vehicle-carfax`, `carfax-section`, `carfax-link`, `vehicle-enquiry`, `enquiry-request`, `enquiry-preferred`, `vehicle-features`, `vehicle-history`, `status-note`.
- CARFAX, sold, stock number and features were checked with temporary local data that was then removed. No live vehicle has a CARFAX link yet.

**BLOCKED — admin, database, photo upload, CARFAX PDF upload:**
- The site has no server or database (removed earlier at the owner's request). The old one used Netlify Database (Postgres, env `NETLIFY_DATABASE_URL`), JWT env vars (`JWT_SECRET`, `ADMIN_EMAIL`, `ADMIN_SEED_PASSWORD`) and a `users` table with bcrypt hashes.
- Building the admin needs new packages in `website-netlify/` (planned: `pg`, `@netlify/blobs`, `bcryptjs`, `@types/pg`). `yarn add` is refused in this environment by a command guard ("always use yarn expo install"), and `yarn expo install` does not exist in this folder. The guard was NOT worked around. Nothing was installed and `package.json` is unchanged.
- Planned design once packages can be installed: Postgres tables created on first use and seeded once from `lib/inventory.ts`; Netlify Blobs for photo and PDF bytes (URLs only in the database); `/admin` with login against the existing `users` table (env fallback), signed session cookie; photos resized in the browser before upload (keeps each request under Netlify's 6 MB limit); CARFAX PDF served through an access-checked route; public pages read through `lib/listing.ts` with the file as a fallback if the database is unreachable.
- Local leftovers from preparing this: PostgreSQL 15 was installed in the pod with an empty database `maxton_site`, and `DATABASE_URL` was added to the git-ignored `website-netlify/.env`. `.data` was added to `website-netlify/.gitignore`. All unused for now.

## Navy theme + similar vehicles (2026-12-10)
- Owner: "Keep navy blue and white theme color from logo". The `ink` colour in `tailwind.config.js` is now navy `#0B1F3A` (700 `#1D3A63`, 800 `#122A4B`), sampled from the blues in the logo; `themeColor` in `app/layout.tsx` matches. Every "charcoal" surface mentioned above (header, hero, page headers, How Buying Works, footer, compare tray, dark buttons) and all dark text is therefore navy. Accent blue `#007AFF` is unchanged. The logo file has its own black background, so it shows as a small dark tile on the navy header (file untouched).
- Vehicle pages end with "Similar vehicles" (`similarVehicles()` in `lib/listing.ts`, test id `similar-vehicles`): up to 3 other unsold vehicles, same body style first, then closest price.
- Admin dashboard is STILL BLOCKED: `yarn add` was retried on 2026-12-10 and is still refused by the command guard. Not worked around.
- 2026-12-10 (later): owner said they will enter CARFAX reports and all vehicle details/options themselves from the admin, so do NOT ask them for those again and do not add them by hand. `yarn add` retried again: still blocked. `support_agent` confirmed there is no supported way to install packages into a non-Expo sub-project in this Mobile job and said not to work around the guard. Two routes were given to the owner: (1) email support@emergent.sh with the job ID and a screenshot of the block, or (2) Save to GitHub, then import the repo into a "Full Stack App" (web) job and build the admin there. Until one of those happens the admin cannot be built here.
- The owner typed an admin password into chat. It was NOT saved in code, files or this document. When the admin is built, collect the password through the secure secrets card and advise the owner to choose a new one.
- Vehicle details (transmission, fuel, colours, features) were requested but the owner has not supplied the values. Nothing was guessed; a form asking for them was sent. Open question also sent: is the Ford Edge AWD (its photo shows an "SEL AWD" badge)?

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
- Real photos for the six Coming Soon vehicles that still have none (all except the Ford Edge), and confirmed title status for all seven, are pending from the owner.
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
