/**
 * Business details for Maxton Autoz and Services Inc.
 * Every page reads its contact information from here, so a change in this
 * file updates the whole website.
 */
export const business = {
  name: "Maxton Autoz and Services Inc.",
  shortName: "Maxton Autoz and Services",
  url: "https://www.maxtonautoz.com",
  phone: "(825) 962-6710",
  phoneE164: "+18259626710",
  email: "otunmaxton@gmail.com",
  instagramHandle: "@maxtonautozandservices",
  instagramUrl: "https://www.instagram.com/maxtonautozandservices/",
  street: "459 Homestead Drive NE",
  city: "Calgary",
  region: "AB",
  postalCode: "T3J 5W3",
  country: "Canada",
  // No opening hours have been supplied, so none are shown.
  hours: "Contact us for current availability and viewing arrangements.",
} as const;

export const fullAddress = `${business.street}, ${business.city}, ${business.region} ${business.postalCode}, ${business.country}`;

const mapsQuery = encodeURIComponent(fullAddress);

export const contactLinks = {
  phone: `tel:${business.phoneE164}`,
  email: `mailto:${business.email}`,
  whatsapp: `https://wa.me/${business.phoneE164.replace("+", "")}`,
  instagram: business.instagramUrl,
  maps: `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`,
  directions: `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`,
} as const;

/** Builds a properly encoded mailto link addressed to the business. */
export function mailtoHref(subject: string, body = ""): string {
  const params = [`subject=${encodeURIComponent(subject)}`];
  if (body) params.push(`body=${encodeURIComponent(body.replace(/\r?\n/g, "\r\n"))}`);
  return `mailto:${business.email}?${params.join("&")}`;
}

/** Builds a WhatsApp link to the business with a pre-filled message. */
export function whatsappHref(text: string): string {
  return `${contactLinks.whatsapp}?text=${encodeURIComponent(text)}`;
}

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/inventory", label: "Inventory" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About Us" },
  { href: "/financing", label: "Financing" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
] as const;
