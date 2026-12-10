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

All vehicle information lives in one file: **`lib/inventory.ts`**. Nothing about
a vehicle is repeated anywhere else, so one edit there updates the homepage, the
inventory page, the vehicle's own page, the sitemap and the search metadata.

- `status` is `"available"` or `"coming-soon"`.
- `priceConfirmed: false` makes the site show "Price to be confirmed" instead of
  the price. Set it to `true` once the price is final.
- `kilometresApproximate: true` shows the reading as "Approx. 120,000 km".
- `titleStatus` is `"active"`, `"rebuilt"` or `"unconfirmed"`. Set `conditionNote`
  to the matching line from `TITLE_DISCLOSURES` at the top of the same file.
- `drivetrain` is `"FWD"`, `"AWD"` or `"To be confirmed"`.
- `featured: true` puts that vehicle in the homepage hero. Use it on one vehicle.

To add a vehicle, copy an existing record, give it a new `id` and add its photo.
To remove one, delete its record.

### Replace a vehicle photo

Photos are in **`public/inventory/`**, one per vehicle, named after the vehicle's
`id`:

```
forte5-2013.jpg   escape-2014.jpg   qx60-2016.jpg   compass-2018.jpg
elantra-2017.jpg  edge-2015.jpg     rdx-2016.jpg    b250-2013.jpg
```

To replace a photo, overwrite the file with a new JPEG of the same name. No code
change is needed. Landscape photos in a 4:3 shape work best.

The eight starter images are placeholders and are never shown to visitors.
While a vehicle still has its placeholder, the site shows a plain "Photos coming
soon" panel in place of a picture. The real photo appears by itself on the next
deploy after the file has been replaced.

To show more than one photo of a vehicle, save the extra files in the same folder
(for example `rdx-2016-2.jpg`) and add their paths to that vehicle's `gallery`
list in `lib/inventory.ts`.

A photo can also be a full web address (starting with `https://`) instead of a
file in this folder. The 2016 Acura RDX uses four uploaded photos this way; its
old placeholder file is no longer used. If photos are ever hosted on a different
website, add that website to `images.remotePatterns` in `next.config.mjs`.

Photos of any shape work. Inventory cards crop to the middle of the photo, and
the vehicle's own page shows the whole photo.

If a photo was saved lying on its side, add its path to that vehicle's
`sidewaysPhotos` list in `lib/inventory.ts` and the website will turn it
upright. Link previews (WhatsApp, Facebook) and search results cannot turn a
photo, so they use the vehicle's first photo that is not in that list.

### Change the phone number, email, address or Instagram

Edit **`lib/business.ts`**. The whole site reads its contact details from there.

### Add customer testimonials

The Testimonials section is built but hidden. It appears on the homepage once
genuine testimonials are added to **`lib/testimonials.ts`**. Only add real
reviews from real customers.

### Edit the FAQ

Edit **`lib/faqs.ts`**.

## The enquiry form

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
