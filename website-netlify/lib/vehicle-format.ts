/**
 * Labels and formatting for vehicle information.
 *
 * This file holds no vehicle data of its own. All of that lives in
 * lib/inventory.ts. Because it has no data, it is safe to use in the parts of
 * the site that run in the visitor's browser.
 */
import type { AccidentHistory, Drivetrain, ListedVehicle, TitleStatus, VehicleStatus } from "./inventory";

export const STATUS_LABELS: Record<VehicleStatus, string> = {
  available: "Available",
  reserved: "Reserved",
  "coming-soon": "Coming Soon",
  sold: "Sold",
};

export const TITLE_STATUS_LABELS: Record<TitleStatus, string> = {
  active: "Active",
  rebuilt: "Rebuilt (previously salvage branded)",
  unconfirmed: "To be confirmed",
};

const DRIVETRAIN_LABELS: Record<Drivetrain, string> = {
  FWD: "Front-wheel drive (FWD)",
  AWD: "All-wheel drive (AWD)",
  RWD: "Rear-wheel drive (RWD)",
  "4WD": "Four-wheel drive (4WD)",
};

const DRIVETRAIN_PHRASES: Record<Drivetrain, string> = {
  FWD: " with front-wheel drive",
  AWD: " with all-wheel drive",
  RWD: " with rear-wheel drive",
  "4WD": " with four-wheel drive",
};

/** Wording for accident history. Only shown when the vehicle's CARFAX report supports it. */
export const ACCIDENT_LABELS: Record<Exclude<AccidentHistory, "unknown">, string> = {
  "none-reported": "No accidents reported on CARFAX",
  reported: "Accident reported on CARFAX",
};

/**
 * The accident wording for a vehicle, or null when nothing may be said:
 * the history is unknown, or no CARFAX report is attached to back it up.
 */
export function accidentLabel(vehicle: Pick<ListedVehicle, "accidentHistory" | "carfaxUrl">): string | null {
  if (vehicle.accidentHistory === "unknown" || !vehicle.carfaxUrl) return null;
  return ACCIDENT_LABELS[vehicle.accidentHistory];
}

export const PRICE_TO_BE_CONFIRMED = "Price to be confirmed";

const numberFormat = new Intl.NumberFormat("en-CA");

/** 185556 → "185,556" */
export function formatNumber(value: number): string {
  return numberFormat.format(value);
}

/** 11000 → "$11,000" (Canadian dollars) */
export function formatCad(value: number): string {
  return `$${formatNumber(value)}`;
}

/** The price shoppers may be shown: none for a sold vehicle or while the price is not set. */
export function askingPrice(vehicle: Pick<ListedVehicle, "price" | "status">): number | null {
  return vehicle.status === "sold" ? null : vehicle.price;
}

/** "$11,000", "Sold", or "Price to be confirmed" when the price is not final. */
export function priceLabel(vehicle: Pick<ListedVehicle, "price" | "status">): string {
  if (vehicle.status === "sold") return "Sold";
  return vehicle.price === null ? PRICE_TO_BE_CONFIRMED : formatCad(vehicle.price);
}

/** "185,556 km", or "Approx. 120,000 km" for an estimated reading. */
export function kilometresLabel(vehicle: Pick<ListedVehicle, "kilometres" | "kilometresApproximate">): string {
  const km = `${formatNumber(vehicle.kilometres)} km`;
  return vehicle.kilometresApproximate ? `Approx. ${km}` : km;
}

/** "2016 Acura RDX" */
export function vehicleName(vehicle: Pick<ListedVehicle, "year" | "make" | "model">): string {
  return `${vehicle.year} ${vehicle.make} ${vehicle.model}`;
}

/** "2016 Acura RDX Elite" */
export function vehicleTitle(vehicle: Pick<ListedVehicle, "year" | "make" | "model" | "trim">): string {
  return vehicle.trim ? `${vehicleName(vehicle)} ${vehicle.trim}` : vehicleName(vehicle);
}

export function drivetrainLabel(vehicle: Pick<ListedVehicle, "drivetrain">): string {
  return vehicle.drivetrain ? DRIVETRAIN_LABELS[vehicle.drivetrain] : "To be confirmed";
}

/** The short facts shown under a vehicle's name: kilometres first, then whatever else is known. */
export function specSummary(vehicle: ListedVehicle): string[] {
  return [kilometresLabel(vehicle), vehicle.transmission, vehicle.drivetrain, vehicle.fuelType].filter(
    (item): item is string => Boolean(item),
  );
}

/** The owner's description when there is one, otherwise a plain one built only from the facts in the record. */
export function vehicleDescription(vehicle: ListedVehicle): string[] {
  if (vehicle.description) return vehicle.description.split(/\n\s*\n/).map((part) => part.trim()).filter(Boolean);

  const body = vehicle.bodyType === "SUV" ? "an SUV" : `a ${vehicle.bodyType.toLowerCase()}`;
  const odometer = `${vehicle.kilometresApproximate ? "approximately " : ""}${formatNumber(vehicle.kilometres)} km`;
  const drive = vehicle.drivetrain ? DRIVETRAIN_PHRASES[vehicle.drivetrain] : "";
  const facts = `This ${vehicleTitle(vehicle)} is ${body}${drive}, showing ${odometer}.`;
  const price =
    vehicle.price === null ? "The price is still to be confirmed." : `The asking price is ${formatCad(vehicle.price)} CAD.`;

  if (vehicle.status === "available") {
    return [
      `${facts} It is available now. ${price}`,
      "Call or email us with your questions. We will share the vehicle information and history we have, and we can arrange a time for you to see it in person.",
    ];
  }
  if (vehicle.status === "reserved") {
    return [
      `${facts} It is currently reserved. ${price}`,
      "Contact us if you would like to know whether it becomes available again, or to ask about similar vehicles.",
    ];
  }
  if (vehicle.status === "sold") {
    return [`${facts} This vehicle has been sold.`, "Contact us to ask about similar vehicles."];
  }
  return [
    `${facts} It is coming soon and is not yet available for sale.${vehicle.price === null ? " Its price has not been confirmed yet." : ""}`,
    "Details on this listing may change before the vehicle becomes available. Contact us to ask about expected availability.",
  ];
}

/** Choices for the "Vehicle of interest" field of the enquiry form. */
export function vehicleOptions(list: ListedVehicle[]): { id: string; label: string }[] {
  return list.map((vehicle) => ({
    id: vehicle.id,
    label: `${vehicleTitle(vehicle)} (${STATUS_LABELS[vehicle.status]})`,
  }));
}

/* ─────────────────────────── Filter option lists ────────────────────────── */

export const MAX_PRICE_OPTIONS = [5000, 7500, 10000, 12500, 15000, 20000];

export const KILOMETRE_RANGES = [
  { value: "under-150000", label: "Under 150,000 km", min: 0, max: 149999 },
  { value: "150000-200000", label: "150,000 – 200,000 km", min: 150000, max: 200000 },
  { value: "200000-250000", label: "200,000 – 250,000 km", min: 200001, max: 250000 },
  { value: "over-250000", label: "Over 250,000 km", min: 250001, max: Number.POSITIVE_INFINITY },
] as const;

export const SORT_OPTIONS = [
  { value: "featured", label: "Available first" },
  { value: "price-asc", label: "Price: lowest first" },
  { value: "price-desc", label: "Price: highest first" },
  { value: "km-asc", label: "Kilometres: lowest first" },
  { value: "year-desc", label: "Year: newest first" },
  { value: "newest", label: "Recently added first" },
] as const;

/** A vehicle counts as recently added for this many days after it was listed. */
export const RECENT_DAYS = 30;
