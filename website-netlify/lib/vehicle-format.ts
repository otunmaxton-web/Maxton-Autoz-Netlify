/**
 * Labels and formatting for vehicle information.
 *
 * This file holds no vehicle data of its own. All of that lives in
 * lib/inventory.ts. Because it has no data, it is safe to use in the parts of
 * the site that run in the visitor's browser.
 */
import type { Drivetrain, ListedVehicle, TitleStatus, VehicleStatus } from "./inventory";

export const STATUS_LABELS: Record<VehicleStatus, string> = {
  available: "Available",
  "coming-soon": "Coming Soon",
};

export const TITLE_STATUS_LABELS: Record<TitleStatus, string> = {
  active: "Active",
  rebuilt: "Rebuilt (previously salvage branded)",
  unconfirmed: "To be confirmed",
};

const DRIVETRAIN_LABELS: Record<Drivetrain, string> = {
  FWD: "Front-wheel drive (FWD)",
  AWD: "All-wheel drive (AWD)",
  "To be confirmed": "To be confirmed",
};

const DRIVETRAIN_PHRASES: Record<Drivetrain, string> = {
  FWD: " with front-wheel drive",
  AWD: " with all-wheel drive",
  "To be confirmed": "",
};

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

/** "$11,000", or "Price to be confirmed" when the price is not final. */
export function priceLabel(vehicle: Pick<ListedVehicle, "price">): string {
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
  return DRIVETRAIN_LABELS[vehicle.drivetrain];
}

/** Plain-language description built only from the facts in the vehicle's record. */
export function vehicleDescription(vehicle: ListedVehicle): string[] {
  const body = vehicle.bodyType === "SUV" ? "an SUV" : `a ${vehicle.bodyType.toLowerCase()}`;
  const odometer = `${vehicle.kilometresApproximate ? "approximately " : ""}${formatNumber(vehicle.kilometres)} km`;
  const facts = `This ${vehicleTitle(vehicle)} is ${body}${DRIVETRAIN_PHRASES[vehicle.drivetrain]}, showing ${odometer}.`;

  if (vehicle.status === "available") {
    const price =
      vehicle.price === null
        ? "The price is still to be confirmed."
        : `The asking price is ${formatCad(vehicle.price)} CAD.`;
    return [
      `${facts} It is available now. ${price}`,
      "Call or email us with your questions. We will share the vehicle information and history we have, and we can arrange a time for you to see it in person.",
    ];
  }

  const price = vehicle.price === null ? " Its price has not been confirmed yet." : "";
  return [
    `${facts} It is coming soon and is not yet available for sale.${price}`,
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

export const MIN_PRICE_OPTIONS = [3000, 5000, 7500, 10000];
export const MAX_PRICE_OPTIONS = [5000, 7500, 10000, 12500];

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
] as const;
