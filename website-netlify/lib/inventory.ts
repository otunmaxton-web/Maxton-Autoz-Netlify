/**
 * CENTRAL INVENTORY FILE
 *
 * Every vehicle shown on the website comes from the `vehicles` list below.
 * Prices, kilometres, status and notes are never repeated in page components,
 * so editing a record here updates the homepage, the inventory page, the
 * vehicle's own page, the sitemap and the search metadata together.
 *
 * Leave a detail as `null` when it has not been confirmed. The website then
 * leaves it out, and the matching search filter only offers values that some
 * vehicle really has. Nothing is ever filled in with a guess.
 *
 * Photos are full web addresses of the owner's uploaded photos, main photo
 * first. The website they are hosted on must be listed under
 * `images.remotePatterns` in next.config.mjs. A vehicle with an empty `photos`
 * list shows a plain "Photos coming soon" panel.
 *
 * Pages receive their vehicles through lib/listing.ts, and labels and
 * formatting ("$11,000", "185,556 km") live in lib/vehicle-format.ts.
 */

export type VehicleStatus = "available" | "reserved" | "sold" | "coming-soon";
export type TitleStatus = "active" | "rebuilt" | "unconfirmed";
export type Drivetrain = "AWD" | "FWD" | "RWD" | "4WD";
/**
 * "none-reported" and "reported" must only be used when the vehicle's actual
 * CARFAX Canada report says so. "unknown" shows nothing to shoppers.
 */
export type AccidentHistory = "unknown" | "none-reported" | "reported";

/** The disclosure shown on a vehicle's page for each title status. */
export const TITLE_DISCLOSURES: Record<TitleStatus, string> = {
  active: "Active title status. Contact us for further vehicle information and history.",
  rebuilt:
    "Rebuilt status — previously salvage branded. Please contact us for available vehicle history and details.",
  unconfirmed:
    "Title status to be confirmed. Please contact us for available vehicle history and details.",
};

export interface VehiclePhotoFile {
  url: string;
  /** true when the photo was saved lying on its side. The website turns it upright. */
  sideways?: boolean;
}

export interface Vehicle {
  /** Used in the vehicle's web address: /inventory/<id>. Never change it once published. */
  id: string;
  year: number;
  make: string;
  model: string;
  trim: string | null;
  kilometres: number;
  /** true when the odometer reading is an estimate rather than an exact figure. */
  kilometresApproximate?: boolean;
  /** Cash price in Canadian dollars. null = the website shows "Price to be confirmed". */
  price: number | null;
  status: VehicleStatus;
  bodyType: string;
  drivetrain: Drivetrain | null;
  transmission: string | null;
  fuelType: string | null;
  exteriorColour: string | null;
  interiorColour: string | null;
  stockNumber: string | null;
  /** The owner's own wording. null = a short description is built from the facts above. */
  description: string | null;
  /** The owner's own assessment, for example "Good". null = not shown. */
  condition: string | null;
  accidentHistory: AccidentHistory;
  titleStatus: TitleStatus;
  conditionNote: string;
  /** Features and options, in the owner's own words. */
  features: string[];
  location: string;
  /** true only when financing can genuinely be discussed for this vehicle. */
  financingAvailable: boolean;
  /** The vehicle's official CARFAX Canada report link. null = no report is offered. */
  carfaxUrl: string | null;
  /** Main photo first. */
  photos: VehiclePhotoFile[];
  /** The featured vehicle is shown in the homepage hero. */
  featured?: boolean;
  /** The day the vehicle was listed, as "YYYY-MM-DD". null = not recorded. */
  addedOn: string | null;
}

/**
 * A vehicle as the website's pages receive it (see lib/listing.ts), with a few
 * values worked out from the record so components do not repeat the logic.
 */
export type ListedVehicle = Omit<Vehicle, "photos"> & {
  /** Main photo, or "" while there are none. */
  image: string;
  gallery: string[];
  sidewaysPhotos: string[];
  photosComingSoon: boolean;
};

/** Where the owner's uploaded vehicle photos are hosted. */
const UPLOADS = "https://customer-assets-4nw71qhi.emergentagent.net/job_emergency-garage/artifacts";

const LOCATION = "Calgary, AB";

/** Details that have not been supplied for any of the current vehicles. */
const NOT_SUPPLIED = {
  transmission: null,
  fuelType: null,
  exteriorColour: null,
  interiorColour: null,
  stockNumber: null,
  description: null,
  condition: null,
  accidentHistory: "unknown",
  features: [],
  location: LOCATION,
  financingAvailable: false,
  carfaxUrl: null,
  addedOn: null,
} satisfies Partial<Vehicle>;

const COMING_SOON = {
  ...NOT_SUPPLIED,
  status: "coming-soon",
  titleStatus: "unconfirmed",
  conditionNote: TITLE_DISCLOSURES.unconfirmed,
} satisfies Partial<Vehicle>;

export const vehicles: Vehicle[] = [
  {
    ...COMING_SOON,
    id: "forte5-2013",
    year: 2013,
    make: "Kia",
    model: "Forte5",
    trim: "EX",
    kilometres: 240519,
    price: 3500,
    bodyType: "Hatchback",
    drivetrain: "FWD",
    photos: [],
  },
  {
    ...COMING_SOON,
    id: "escape-2014",
    year: 2014,
    make: "Ford",
    model: "Escape",
    trim: "SE FWD",
    kilometres: 158146,
    price: 6000,
    bodyType: "SUV",
    drivetrain: "FWD",
    photos: [],
  },
  {
    ...COMING_SOON,
    id: "qx60-2016",
    year: 2016,
    make: "Infiniti",
    model: "QX60",
    trim: "AWD",
    kilometres: 157325,
    price: 11000,
    bodyType: "SUV",
    drivetrain: "AWD",
    photos: [],
  },
  {
    ...COMING_SOON,
    id: "compass-2018",
    year: 2018,
    make: "Jeep",
    model: "Compass",
    trim: "Limited",
    kilometres: 276800,
    price: 7000,
    bodyType: "SUV",
    drivetrain: null,
    photos: [],
  },
  {
    ...COMING_SOON,
    id: "elantra-2017",
    year: 2017,
    make: "Hyundai",
    model: "Elantra",
    trim: "GLS",
    kilometres: 120000,
    kilometresApproximate: true,
    price: 7000,
    bodyType: "Sedan",
    drivetrain: "FWD",
    photos: [],
  },
  {
    ...COMING_SOON,
    id: "edge-2015",
    year: 2015,
    make: "Ford",
    model: "Edge",
    trim: "SEL",
    kilometres: 257088,
    price: 7500,
    bodyType: "SUV",
    drivetrain: null,
    // The owner's own photos: front three-quarter (main), front close-up, and rear.
    photos: [
      { url: `${UPLOADS}/e6cc75ca584576c8_IMG_9846.webp` },
      { url: `${UPLOADS}/42c2816771ccd8dc_IMG_9850.webp` },
      { url: `${UPLOADS}/4c7983c5075fffd8_IMG_9847.webp` },
    ],
  },
  {
    ...NOT_SUPPLIED,
    id: "rdx-2016",
    year: 2016,
    make: "Acura",
    model: "RDX",
    trim: "Elite",
    kilometres: 185556,
    price: 11000,
    status: "available",
    bodyType: "SUV",
    drivetrain: "AWD",
    titleStatus: "active",
    conditionNote: TITLE_DISCLOSURES.active,
    // The owner's own photos: side with the doors open (main), rear
    // three-quarter, front seats, and steering wheel and dashboard.
    photos: [
      { url: `${UPLOADS}/69f6b2f2bbc000c2_IMG_3983%202.webp`, sideways: true },
      { url: `${UPLOADS}/64ecc7620faa3b44_IMG_3979.webp` },
      { url: `${UPLOADS}/5fdf5f8319c6b83f_IMG_3973.webp` },
      { url: `${UPLOADS}/ce458735af408b86_IMG_3972.webp`, sideways: true },
    ],
    featured: true,
  },
  {
    ...COMING_SOON,
    id: "b250-2013",
    year: 2013,
    make: "Mercedes-Benz",
    model: "B250",
    trim: null,
    kilometres: 157382,
    price: 7800,
    bodyType: "Hatchback",
    drivetrain: "FWD",
    photos: [],
  },
];
