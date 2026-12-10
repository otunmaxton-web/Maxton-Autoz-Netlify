import { business, mailtoHref, whatsappHref } from "./business";
import type { ListedVehicle } from "./inventory";
import { kilometresLabel, priceLabel, vehicleTitle } from "./vehicle-format";

export function vehicleUrl(vehicle: ListedVehicle): string {
  return `${business.url}/inventory/${vehicle.id}`;
}

/** "185,556 km" or "approx. 120,000 km", worded for the middle of a sentence. */
function kilometres(vehicle: ListedVehicle): string {
  return kilometresLabel(vehicle).replace("Approx.", "approx.");
}

/** "2016 Acura RDX Elite, 185,556 km, $11,000 CAD" */
function vehicleSummary(vehicle: ListedVehicle): string {
  const price = vehicle.price === null ? "price to be confirmed" : `${priceLabel(vehicle)} CAD`;
  return `${vehicleTitle(vehicle)}, ${kilometres(vehicle)}, ${price}`;
}

/**
 * Email link for a vehicle. The subject line carries the vehicle details.
 * Coming Soon vehicles ask about expected availability instead of implying
 * the vehicle can be bought today.
 */
export function vehicleEmailHref(vehicle: ListedVehicle): string {
  const available = vehicle.status === "available";
  const subject = `${available ? "Enquiry" : "Expected availability"}: ${vehicleSummary(vehicle)} (${vehicle.id})`;
  const opening = available
    ? `I would like to ask about the ${vehicleTitle(vehicle)} (${kilometres(vehicle)}) listed on your website.`
    : `I would like to ask when the ${vehicleTitle(vehicle)} (${kilometres(vehicle)}) is expected to be available.`;
  const body = [
    "Hello Maxton Autoz,",
    "",
    opening,
    "",
    `Listing: ${vehicleUrl(vehicle)}`,
    "",
    "My name:",
    "My phone number:",
    "My question:",
    "",
  ].join("\n");
  return mailtoHref(subject, body);
}

export function vehicleWhatsappHref(vehicle: ListedVehicle): string {
  const text =
    vehicle.status === "available"
      ? `Hello, I would like to ask about the ${vehicleTitle(vehicle)} (${kilometres(vehicle)}) listed on your website: ${vehicleUrl(vehicle)}`
      : `Hello, when is the ${vehicleTitle(vehicle)} (${kilometres(vehicle)}) expected to be available? ${vehicleUrl(vehicle)}`;
  return whatsappHref(text);
}
