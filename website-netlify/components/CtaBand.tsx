import Link from "next/link";
import { ArrowRight, Mail, Phone } from "lucide-react";
import { business, contactLinks } from "@/lib/business";

/** Closing call to action used at the bottom of the inner pages. */
export default function CtaBand({
  title = "Have a question about a vehicle?",
  text = "Talk to us directly. We are happy to answer questions and arrange a time for you to see a vehicle in person.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="bg-ink text-white" data-testid="cta-band">
      <div className="container-page flex flex-col gap-8 py-14 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-extrabold tracking-tight md:text-3xl">{title}</h2>
          <p className="mt-3 text-base leading-relaxed text-white/75">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href={contactLinks.phone} className="btn bg-white text-ink hover:bg-white/90">
            <Phone size={16} aria-hidden="true" />
            Call {business.phone}
          </a>
          <a href={contactLinks.email} className="btn border border-white/30 text-white hover:bg-white/10">
            <Mail size={16} aria-hidden="true" />
            Email Us
          </a>
          <Link href="/inventory" className="btn border border-white/30 text-white hover:bg-white/10">
            Browse Inventory
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
