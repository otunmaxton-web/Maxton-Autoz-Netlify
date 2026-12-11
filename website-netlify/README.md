# Maxton Autoz and Services Inc. — Dealership Website

The website for Maxton Autoz and Services Inc., a used-car business in Calgary,
Alberta, Canada. Live at https://www.maxtonautoz.com.

Built with Next.js 14 (App Router), TypeScript and Tailwind CSS, and deployed on
Netlify. Every page is generated when the site is built. There is no database,
no server code, no sign-in and no online payment of any kind, so the site needs
no environment variables or secrets.

## Pages

| Address | What it is |
| --- | --- |
| `/` | Homepage |
| `/inventory` | All vehicles, with search, filters and sorting |
| `/inventory/<id>` | One page per vehicle, for example `/inventory/rdx-2016` |
| `/compare` | Two or three vehicles side by side, picked with the Compare tick boxes on the inventory page |
| `/services` | Services |
| `/about` | About us and mission |
| `/financing` | Financing information (information only) |
| `/faq` | Frequently asked questions |
| `/contact` | Contact details and enquiry form |
| `/privacy-policy` | Privacy policy |
| `/sitemap.xml`, `/robots.txt` | Generated for search engines |

## Everyday updates

### Change a vehicle, a price or a status

All vehicles are in **`lib/inventory.ts`**. Each record is one vehicle. Edit a
value there and the homepage, inventory page, vehicle page, compare page,
sitemap and search metadata all update on the next deploy.

- `status` is `"available"`, `"reserved"`, `"sold"` or `"coming-soon"`. A sold
  vehicle stays listed with a Sold label, without a price or a payment
  estimator. Delete its record to take it off the site.
- `price: null` makes the site show "Price to be confirmed".
- `kilometresApproximate: true` shows the reading as "Approx. 120,000 km".
- `titleStatus` is `"active"`, `"rebuilt"` or `"unconfirmed"`. Set `conditionNote`
  to the matching line from `TITLE_DISCLOSURES` at the top of the same file.
- `drivetrain` is `"AWD"`, `"FWD"`, `"RWD"`, `"4WD"` or `null`.
- `transmission`, `fuelType`, `exteriorColour`, `interiorColour`, `stockNumber`,
  `condition` and `description` are text, or `null` when not confirmed. A detail
  left as `null` is not shown, and its search filter only appears once at
  least two different values exist across the inventory.
- `features` is a list of features in your own words, for example
  `["Heated seats", "Backup camera"]`.
- `addedOn` is the day the vehicle was listed, as `"2026-12-10"`, or `null`.
- `featured: true` puts that vehicle in the homepage hero. Use it on one vehicle.

To add a vehicle, copy an existing record and give it a new `id`. To remove
one, delete its record.

### CARFAX Canada reports

Set a vehicle's `carfaxUrl` to its official CARFAX Canada report link. The site
then shows a "View CARFAX Report" button on the vehicle's card and page, which
opens the report on CARFAX's website in a new tab.

- The link must start with `https://` and be on a `carfax.ca` address. Any
  other link is ignored and no button is shown (`lib/carfax.ts`).
- `carfaxUrl: null` means no report is offered and nothing is shown.
- `accidentHistory` is `"unknown"`, `"none-reported"` or `"reported"`. Only use
  the last two when the vehicle's actual report says so. The wording is shown
  to shoppers only while a CARFAX link is attached to back it up.

### Vehicle photos

Each vehicle has a `photos` list, main photo first. Every entry is the web
address of an uploaded photo: `{ url: "https://…" }`. The website a photo is
hosted on must be listed under `images.remotePatterns` in `next.config.mjs`.

- A vehicle with an empty list (`photos: []`) shows a plain "Photos coming soon"
  panel, never a stand-in picture.
- With two or more photos, the vehicle's card gets arrows to flip through them
  and its page gets a gallery.
- Photos of any shape work. Cards crop to the middle of the photo, and the
  vehicle's own page shows the whole photo.
- If a photo was saved lying on its side, add `sideways: true` to it and the
  website turns it upright. Link previews (WhatsApp, Facebook) and search
  results cannot turn a photo, so they use the vehicle's first photo that is
  not marked sideways.

The eight image files in `public/inventory/` are leftover placeholders and are
no longer used by the site.

### Change the phone number, email, address or Instagram

Edit **`lib/business.ts`**. The whole site reads its contact details from there.

### Add customer testimonials

The Testimonials section is built but hidden. It appears on the homepage once
genuine testimonials are added to **`lib/testimonials.ts`**. Only add real
reviews from real customers.

### Edit the FAQ

Edit **`lib/faqs.ts`**.

## The enquiry form

The form on the homepage, the contact page and every vehicle page lets a
visitor choose a request type (general enquiry, more information, a viewing or a
test drive) and a preferred day and time.



The form on the homepage and the Contact page opens the visitor's own email app
with a message addressed to the business. The website does not store or send
anything itself, and submitting the form does not reserve a vehicle.

## The logo

`public/logo.png` is the original business logo. It is used as supplied in the
header, the footer and as the browser icon. Do not replace or edit it.

## Local development

```bash
yarn install
yarn dev      # http://localhost:4000
yarn build    # production build
yarn start    # serve the production build on http://localhost:4000
```

## Deployment

Netlify builds the site from this folder. The repository-root `netlify.toml`
sets `base = "website-netlify"`, and `netlify.toml` in this folder holds the
build command, the Next.js plugin and the security headers. Pushing to the
`main` branch triggers a deploy.

The `netlify/functions/` folder is intentionally empty. It is kept only because
the repository-root `netlify.toml` points to it.
