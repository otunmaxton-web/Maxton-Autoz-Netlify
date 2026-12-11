/**
 * Prepares vehicles from lib/inventory.ts for display. Every page gets its
 * vehicles from the three functions at the bottom of this file, so the place
 * the inventory is stored can change without touching any page.
 */
import { validCarfaxUrl } from "./carfax";
import { vehicles, type ListedVehicle, type Vehicle, type VehicleStatus } from "./inventory";

/** Available first, then Reserved, Coming Soon, and Sold last. */
const STATUS_ORDER: Record<VehicleStatus, number> = { available: 0, reserved: 1, "coming-soon": 2, sold: 3 };

function toListed({ photos, ...vehicle }: Vehicle): ListedVehicle {
  return {
    ...vehicle,
    // A link that is not an official CARFAX Canada address is never passed on.
    carfaxUrl: validCarfaxUrl(vehicle.carfaxUrl),
    image: photos[0]?.url ?? "",
    gallery: photos.map((photo) => photo.url),
    sidewaysPhotos: photos.filter((photo) => photo.sideways).map((photo) => photo.url),
    photosComingSoon: photos.length === 0,
  };
}

/** Every vehicle in display order. */
export async function listedInventory(): Promise<ListedVehicle[]> {
  return vehicles
    .map(toListed)
    .sort((a, b) => STATUS_ORDER[a.status] - STATUS_ORDER[b.status]);
}

export async function listedVehicle(id: string): Promise<ListedVehicle | undefined> {
  return (await listedInventory()).find((vehicle) => vehicle.id === id);
}

/** The vehicle shown in the homepage hero: the featured one, else the first one still for sale. */
export async function featuredVehicle(): Promise<ListedVehicle | undefined> {
  const forSale = (await listedInventory()).filter((vehicle) => vehicle.status !== "sold");
  return forSale.find((vehicle) => vehicle.featured) ?? forSale[0];
}

/**
 * The vehicles most like the given one, for the bottom of its page: the same
 * body style first, then the closest price. Sold vehicles are left out.
 */
export function similarVehicles(vehicle: ListedVehicle, inventory: ListedVehicle[], count = 3): ListedVehicle[] {
  // A vehicle without a price cannot be compared on price, so it goes last.
  const priceGap = (other: ListedVehicle) =>
    vehicle.price === null || other.price === null ? Number.MAX_SAFE_INTEGER : Math.abs(other.price - vehicle.price);
  const otherBody = (other: ListedVehicle) => Number(other.bodyType !== vehicle.bodyType);

  return inventory
    .filter((other) => other.id !== vehicle.id && other.status !== "sold")
    .sort((a, b) => otherBody(a) - otherBody(b) || priceGap(a) - priceGap(b))
    .slice(0, count);
}
