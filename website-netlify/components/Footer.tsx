import Link from "next/link";
import { Instagram, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Logo from "./Logo";
import { business, contactLinks } from "@/lib/business";

const inventoryLinks = [
  { href: "/inventory", label: "All vehicles" },
  { href: "/inventory?status=available", label: "Available now" },
  { href: "/inventory?status=coming-soon", label: "Coming soon" },
  { href: "/inventory?body=SUV", label: "SUVs" },
  { href: "/inventory?body=Sedan", label: "Sedans" },
  { href: "/inventory?body=Hatchback", label: "Hatchbacks" },
];

const companyLinks = [
  { href: "/services", label: "Services" },
  { href: "/about", label: "About Us" },
  { href: "/financing", label: "Financing" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy-policy", label: "Privacy Policy" },
];

const linkClass = "text-sm text-white/70 transition-colors duration-200 hover:text-white";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-ink text-white" data-testid="site-footer">
      <div className="container-page grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.4fr]">
        <div>
          <Link href="/" aria-label={`${business.name} — home`} className="inline-block">
            <Logo onDark />
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/70">
            We sell affordable used vehicles in Calgary, Alberta, and aim to make buying one straightforward,
            honest and accessible.
          </p>
        </div>

        <nav aria-label="Inventory">
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-white/60">Inventory</h2>
          <ul className="mt-4 space-y-3">
            {inventoryLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Company">
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-white/60">Company</h2>
          <ul className="mt-4 space-y-3">
            {companyLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-white/60">Contact</h2>
          <ul className="mt-4 space-y-3">
            <li>
              <a href={contactLinks.phone} className={`inline-flex items-center gap-2.5 ${linkClass}`}>
                <Phone size={16} aria-hidden="true" />
                {business.phone}
              </a>
            </li>
            <li>
              <a href={contactLinks.email} className={`inline-flex items-center gap-2.5 ${linkClass}`}>
                <Mail size={16} aria-hidden="true" />
                {business.email}
              </a>
            </li>
            <li>
              <a
                href={contactLinks.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2.5 ${linkClass}`}
              >
                <MessageCircle size={16} aria-hidden="true" />
                WhatsApp
              </a>
            </li>
            <li>
              <a
                href={contactLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2.5 ${linkClass}`}
              >
                <Instagram size={16} aria-hidden="true" />
                {business.instagramHandle}
              </a>
            </li>
            <li>
              <a
                href={contactLinks.maps}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-start gap-2.5 ${linkClass}`}
              >
                <MapPin size={16} aria-hidden="true" className="mt-0.5 shrink-0" />
                <address className="not-italic">
                  {business.street}
                  <br />
                  {business.city}, {business.region} {business.postalCode}
                  <br />
                  {business.country}
                </address>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-6 text-xs text-white/70 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {business.name} {business.city}, {business.region}, {business.country}.
          </p>
          <p>
            All prices are in Canadian dollars (CAD).{" "}
            <Link href="/privacy-policy" className="underline underline-offset-4 hover:text-white">
              Privacy Policy
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
