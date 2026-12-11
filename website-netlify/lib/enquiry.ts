import { business, mailtoHref, whatsappHref } from "./business";
import type { ListedVehicle } from "./inventory";
import { askingPrice, kilometresLabel, priceLabel, vehicleTitle } from "./vehicle-format";

export function vehicleUrl(vehicle: ListedVehicle): string {
  return `${business.url}/inventory/${vehicle.id}`;
}

/** "185,556 km" or "approx. 120,000 km", worded for the middle of a sentence. */
function kilometres(vehicle: ListedVehicle): string {
  return kilometresLabel(vehicle).replace("Approx.", "approx.");
}

/** "2016 Acura RDX Elite, 185,556 km, $11,000 CAD" */
function vehicleSummary(vehicle: ListedVehicle): string {
  const price = askingPrice(vehicle) === null ? priceLabel(vehicle).toLowerCase() : `${priceLabel(vehicle)} CAD`;
  return `${vehicleTitle(vehicle)}, ${kilometres(vehicle)}, ${price}`;
}

/**
 * Email link for a vehicle. The subject line carries the vehicle details.
 * Only an Available vehicle is asked about as something that can be bought
 * today. Any other status asks about availability instead.
 */
export function vehicleEmailHref(vehicle: ListedVehicle): string {
  const name = `${vehicleTitle(vehicle)} (${kilometres(vehicle)})`;
  const wording: Record<ListedVehicle["status"], [string, string]> = {
    available: ["Enquiry", `I would like to ask about the ${name} listed on your website.`],
    reserved: ["Reserved vehicle", `I would like to ask whether the ${name}, shown as reserved, may become available again.`],
    "coming-soon": ["Expected availability", `I would like to ask when the ${name} is expected to be available.`],
    sold: ["Similar vehicles", `I saw that the ${name} has been sold. I would like to ask about similar vehicles.`],
  };
  const [topic, opening] = wording[vehicle.status];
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
  return mailtoHref(`${topic}: ${vehicleSummary(vehicle)} (${vehicle.id})`, body);
}

export function vehicleWhatsappHref(vehicle: ListedVehicle): string {
  const name = `${vehicleTitle(vehicle)} (${kilometres(vehicle)})`;
  const wording: Record<ListedVehicle["status"], string> = {
    available: `Hello, I would like to ask about the ${name} listed on your website:`,
    reserved: `Hello, may the ${name}, shown as reserved, become available again?`,
    "coming-soon": `Hello, when is the ${name} expected to be available?`,
    sold: `Hello, I saw the ${name} has been sold. Do you have similar vehicles?`,
  };
  return whatsappHref(`${wording[vehicle.status]} ${vehicleUrl(vehicle)}`);
}
