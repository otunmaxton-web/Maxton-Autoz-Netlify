/**
 * Prepares vehicles from lib/inventory.ts for display. This runs only while
 * the site is being built, never in the visitor's browser.
 *
 * Two things happen here:
 *
 * 1. A price that is not confirmed is withheld. The page receives `null`
 *    instead of the provisional figure, so it cannot be displayed and is not
 *    sent to the browser at all.
 *
 * 2. Placeholder photos are detected. The eight starter images in
 *    /public/inventory/ carry a hidden tag. While a vehicle's main photo still
 *    has that tag, the site shows a "Photos Coming Soon" label on it.
 *    Overwriting the file with a real photo removes the tag, so the label goes
 *    away on the next deploy without any code change.
 */
import fs from "node:fs";
import path from "node:path";
import { displayOrder, getFeaturedVehicle, vehicles, type ListedVehicle, type Vehicle } from "./inventory";

const PLACEHOLDER_TAG = "maxton-autoz-placeholder";

function isPlaceholder(publicPath: string): boolean {
  // A photo given as a full web address is one of the owner's uploaded photos.
  if (/^https?:\/\//.test(publicPath)) return false;
  try {
    const file = path.join(process.cwd(), "public", publicPath);
    const handle = fs.openSync(file, "r");
    const head = Buffer.alloc(2048);
    fs.readSync(handle, head, 0, head.length, 0);
    fs.closeSync(handle);
    return head.includes(PLACEHOLDER_TAG);
  } catch {
    // A missing photo is treated the same way as a placeholder.
    return true;
  }
}

function toListed(vehicle: Vehicle): ListedVehicle {
  return {
    ...vehicle,
    price: vehicle.priceConfirmed ? vehicle.price : null,
    photosComingSoon: isPlaceholder(vehicle.image),
  };
}

/** Every vehicle, Available first. */
export function listedInventory(): ListedVehicle[] {
  return displayOrder(vehicles).map(toListed);
}

export function listedVehicle(id: string): ListedVehicle | undefined {
  const vehicle = vehicles.find((item) => item.id === id);
  return vehicle ? toListed(vehicle) : undefined;
}

/** The vehicle shown in the homepage hero. */
export function featuredVehicle(): ListedVehicle {
  return toListed(getFeaturedVehicle());
}
