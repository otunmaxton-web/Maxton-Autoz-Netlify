/**
 * CENTRAL INVENTORY FILE
 *
 * Every vehicle shown on the website comes from the `vehicles` list below.
 * Prices, kilometres, status and notes are never repeated in page components,
 * so editing a record here updates the homepage, the inventory page, the
 * vehicle's own page, the sitemap and the search metadata together.
 *
 * Photos live in /public/inventory/. To replace a photo, overwrite the file
 * with the same name (for example /public/inventory/rdx-2016.jpg). The
 * "Photos Coming Soon" label disappears by itself once the placeholder file
 * has been replaced. To add more photos of a vehicle, save them in the same
 * folder and add their paths to that vehicle's `gallery` list.
 *
 * This file is only read while the site is being built. Pages receive their
 * vehicles through lib/listing.ts, and labels and formatting ("$11,000",
 * "185,556 km") live in lib/vehicle-format.ts.
 */

export type VehicleStatus = "available" | "coming-soon";
export type TitleStatus = "active" | "rebuilt" | "unconfirmed";
export type BodyType = "SUV" | "Sedan" | "Hatchback";
/** "To be confirmed" is used where the drivetrain has not been verified. */
export type Drivetrain = "FWD" | "AWD" | "To be confirmed";

/** The disclosure shown on a vehicle's page for each title status. */
export const TITLE_DISCLOSURES: Record<TitleStatus, string> = {
  active: "Active title status. Contact us for further vehicle information and history.",
  rebuilt:
    "Rebuilt status — previously salvage branded. Please contact us for available vehicle history and details.",
  unconfirmed:
    "Title status to be confirmed. Please contact us for available vehicle history and details.",
};

export interface Vehicle {
  id: string;
  year: number;
  make: string;
  model: string;
  /** null when no trim has been supplied. */
  trim: string | null;
  kilometres: number;
  /** true when the odometer reading is an estimate rather than an exact figure. */
  kilometresApproximate?: boolean;
  /** Price in Canadian dollars. Only shown to customers when priceConfirmed is true. */
  price: number;
  /** false = the website shows "Price to be confirmed" instead of the price. */
  priceConfirmed: boolean;
  status: VehicleStatus;
  bodyType: BodyType;
  drivetrain: Drivetrain;
  titleStatus: TitleStatus;
  conditionNote: string;
  /** Main photo. */
  image: string;
  /** All photos for the vehicle's page, main photo first. */
  gallery: string[];
  /** The featured vehicle is shown in the homepage hero. */
  featured?: boolean;
}

/**
 * A vehicle as the website's pages receive it (see lib/listing.ts):
 *  - `price` is null whenever the price is not confirmed, so a provisional
 *    figure can never be shown or sent to a visitor's browser;
 *  - `photosComingSoon` is true while the main photo is still the placeholder.
 */
export type ListedVehicle = Omit<Vehicle, "price"> & {
  price: number | null;
  photosComingSoon: boolean;
};

export const vehicles: Vehicle[] = [
  {
    id: "forte5-2013",
    year: 2013,
    make: "Kia",
    model: "Forte5",
    trim: "EX",
    kilometres: 240519,
    price: 3500,
    priceConfirmed: true,
    status: "coming-soon",
    bodyType: "Hatchback",
    drivetrain: "FWD",
    titleStatus: "unconfirmed",
    conditionNote: TITLE_DISCLOSURES.unconfirmed,
    image: "/inventory/forte5-2013.jpg",
    gallery: ["/inventory/forte5-2013.jpg"],
  },
  {
    id: "escape-2014",
    year: 2014,
    make: "Ford",
    model: "Escape",
    trim: "SE FWD",
    kilometres: 158146,
    price: 6000,
    priceConfirmed: true,
    status: "coming-soon",
    bodyType: "SUV",
    drivetrain: "FWD",
    titleStatus: "unconfirmed",
    conditionNote: TITLE_DISCLOSURES.unconfirmed,
    image: "/inventory/escape-2014.jpg",
    gallery: ["/inventory/escape-2014.jpg"],
  },
  {
    id: "qx60-2016",
    year: 2016,
    make: "Infiniti",
    model: "QX60",
    trim: "AWD",
    kilometres: 157325,
    price: 11000,
    priceConfirmed: true,
    status: "coming-soon",
    bodyType: "SUV",
    drivetrain: "AWD",
    titleStatus: "unconfirmed",
    conditionNote: TITLE_DISCLOSURES.unconfirmed,
    image: "/inventory/qx60-2016.jpg",
    gallery: ["/inventory/qx60-2016.jpg"],
  },
  {
    id: "compass-2018",
    year: 2018,
    make: "Jeep",
    model: "Compass",
    trim: "Limited",
    kilometres: 276800,
    price: 7000,
    priceConfirmed: true,
    status: "coming-soon",
    bodyType: "SUV",
    drivetrain: "To be confirmed",
    titleStatus: "unconfirmed",
    conditionNote: TITLE_DISCLOSURES.unconfirmed,
    image: "/inventory/compass-2018.jpg",
    gallery: ["/inventory/compass-2018.jpg"],
  },
  {
    id: "elantra-2017",
    year: 2017,
    make: "Hyundai",
    model: "Elantra",
    trim: "GLS",
    kilometres: 120000,
    kilometresApproximate: true,
    price: 7000,
    priceConfirmed: true,
    status: "coming-soon",
    bodyType: "Sedan",
    drivetrain: "FWD",
    titleStatus: "unconfirmed",
    conditionNote: TITLE_DISCLOSURES.unconfirmed,
    image: "/inventory/elantra-2017.jpg",
    gallery: ["/inventory/elantra-2017.jpg"],
  },
  {
    id: "edge-2015",
    year: 2015,
    make: "Ford",
    model: "Edge",
    trim: "SEL",
    kilometres: 257088,
    price: 7500,
    priceConfirmed: true,
    status: "coming-soon",
    bodyType: "SUV",
    drivetrain: "To be confirmed",
    titleStatus: "unconfirmed",
    conditionNote: TITLE_DISCLOSURES.unconfirmed,
    image: "/inventory/edge-2015.jpg",
    gallery: ["/inventory/edge-2015.jpg"],
  },
  {
    id: "rdx-2016",
    year: 2016,
    make: "Acura",
    model: "RDX",
    trim: "Elite",
    kilometres: 185556,
    price: 11000,
    priceConfirmed: true,
    status: "available",
    bodyType: "SUV",
    drivetrain: "AWD",
    titleStatus: "active",
    conditionNote: TITLE_DISCLOSURES.active,
    image: "/inventory/rdx-2016.jpg",
    gallery: ["/inventory/rdx-2016.jpg"],
    featured: true,
  },
  {
    id: "b250-2013",
    year: 2013,
    make: "Mercedes-Benz",
    model: "B250",
    trim: null,
    kilometres: 157382,
    // Provisional figure. Not shown on the website until priceConfirmed is true.
    price: 8500,
    priceConfirmed: false,
    status: "coming-soon",
    bodyType: "Hatchback",
    drivetrain: "FWD",
    titleStatus: "unconfirmed",
    conditionNote: TITLE_DISCLOSURES.unconfirmed,
    image: "/inventory/b250-2013.jpg",
    gallery: ["/inventory/b250-2013.jpg"],
  },
];

/* ─────────────────────────────── Lookups ──────────────────────────────── */

/** The vehicle shown in the homepage hero. */
export function getFeaturedVehicle(): Vehicle {
  return (
    vehicles.find((vehicle) => vehicle.featured) ??
    vehicles.find((vehicle) => vehicle.status === "available") ??
    vehicles[0]
  );
}

/** Available vehicles first, then Coming Soon, keeping the order above. */
export function displayOrder<T extends { status: VehicleStatus }>(list: T[]): T[] {
  return [...list].sort(
    (a, b) => Number(b.status === "available") - Number(a.status === "available"),
  );
}
