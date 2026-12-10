import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { business, contactLinks } from "@/lib/business";

export default function NotFound() {
  return (
    <section className="section" data-testid="not-found">
      <div className="container-page max-w-2xl text-center">
        <p className="eyebrow">Page not found</p>
        <h1 className="page-title mt-3">We could not find that page</h1>
        <p className="lead mt-4">
          The page may have moved or may no longer exist. You can browse our inventory or get in touch with us
          directly.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/inventory" className="btn-primary">
            Browse Inventory
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <Link href="/" className="btn-secondary">
            Go to Homepage
          </Link>
          <a href={contactLinks.phone} className="btn-secondary">
            <Phone size={16} aria-hidden="true" />
            Call {business.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
