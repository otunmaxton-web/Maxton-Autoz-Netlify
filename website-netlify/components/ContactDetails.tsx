import { Instagram, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { business, contactLinks } from "@/lib/business";

const iconWrap = "flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line text-ink";
const row = "flex items-start gap-4";
const labelClass = "text-xs font-semibold uppercase tracking-wider text-muted";
const valueClass = "mt-0.5 block text-base font-semibold text-ink hover:text-brand-700";

/** Every direct way to reach the business: phone, email, WhatsApp, Instagram and address. */
export default function ContactDetails() {
  return (
    <ul className="space-y-6" data-testid="contact-details">
      <li className={row}>
        <span className={iconWrap}>
          <Phone size={18} aria-hidden="true" />
        </span>
        <div>
          <p className={labelClass}>Phone</p>
          <a href={contactLinks.phone} className={valueClass} data-testid="contact-phone">
            {business.phone}
          </a>
        </div>
      </li>
      <li className={row}>
        <span className={iconWrap}>
          <Mail size={18} aria-hidden="true" />
        </span>
        <div>
          <p className={labelClass}>Email</p>
          <a href={contactLinks.email} className={`${valueClass} break-all`} data-testid="contact-email">
            {business.email}
          </a>
        </div>
      </li>
      <li className={row}>
        <span className={iconWrap}>
          <MessageCircle size={18} aria-hidden="true" />
        </span>
        <div>
          <p className={labelClass}>WhatsApp</p>
          <a
            href={contactLinks.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className={valueClass}
            data-testid="contact-whatsapp"
          >
            Message us on WhatsApp
          </a>
        </div>
      </li>
      <li className={row}>
        <span className={iconWrap}>
          <Instagram size={18} aria-hidden="true" />
        </span>
        <div>
          <p className={labelClass}>Instagram</p>
          <a
            href={contactLinks.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className={`${valueClass} break-all`}
            data-testid="contact-instagram"
          >
            {business.instagramHandle}
          </a>
        </div>
      </li>
      <li className={row}>
        <span className={iconWrap}>
          <MapPin size={18} aria-hidden="true" />
        </span>
        <div>
          <p className={labelClass}>Address</p>
          <address className="mt-0.5 text-base font-semibold not-italic text-ink" data-testid="contact-address">
            {business.name}
            <br />
            {business.street}
            <br />
            {business.city}, {business.region} {business.postalCode}
            <br />
            {business.country}
          </address>
          <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
            <a
              href={contactLinks.maps}
              target="_blank"
              rel="noopener noreferrer"
              className="link text-sm"
              data-testid="contact-maps"
            >
              Open in Google Maps
            </a>
            <a
              href={contactLinks.directions}
              target="_blank"
              rel="noopener noreferrer"
              className="link text-sm"
              data-testid="contact-directions"
            >
              Get directions
            </a>
          </div>
        </div>
      </li>
    </ul>
  );
}
