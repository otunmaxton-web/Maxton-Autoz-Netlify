import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CarFront, Compass, Mail, MessageCircle, Phone, Search } from "lucide-react";
import CtaBand from "@/components/CtaBand";
import PageHeader from "@/components/PageHeader";
import { contactLinks } from "@/lib/business";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Affordable used vehicle sales, vehicle sourcing assistance and direct vehicle enquiries from Maxton Autoz and Services Inc. in Calgary, Alberta.",
  alternates: { canonical: "/services" },
};

const services = [
  {
    icon: CarFront,
    title: "Affordable Used Vehicle Sales",
    paragraphs: [
      "We sell used vehicles at prices that are meant to be within reach. Every listing shows the year, make, model, kilometres, price in Canadian dollars and whether the vehicle is available now or coming soon.",
      "When you find something you like, contact us. We will tell you what we know about the vehicle and arrange a time for you to see it.",
    ],
    cta: { href: "/inventory", label: "Browse Inventory" },
  },
  {
    icon: Search,
    title: "Vehicle Sourcing Assistance",
    paragraphs: [
      "If you do not see what you need in our inventory, tell us what you are looking for and what you can comfortably spend.",
      "We will let you know if we come across something suitable. We cannot promise to find a specific vehicle, but we are glad to keep your request in mind.",
    ],
    cta: { href: "/contact", label: "Tell Us What You Need" },
  },
  {
    icon: Compass,
    title: "Help Finding Practical Transportation",
    paragraphs: [
      "Not everyone knows where to start, especially when buying a first car in Canada or working with a tight budget.",
      "Talk to us about what you need the vehicle for and what you can afford. We will point you toward practical options without pushing you to spend more than you are comfortable with.",
    ],
    cta: { href: "/contact", label: "Talk to Us" },
  },
  {
    icon: MessageCircle,
    title: "Direct Vehicle Enquiries",
    paragraphs: [
      "You speak with us directly. Ask about a vehicle's kilometres, title status, history and the documentation we have for it.",
      "If we do not know something yet, we will say so. For vehicles marked Coming Soon, you can ask us about expected availability.",
    ],
    cta: { href: "/faq", label: "Read Our FAQ" },
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="How we can help"
        lead="We keep things simple. We sell affordable used vehicles in Calgary and we are happy to talk with you directly about what you need."
      />

      <section className="section">
        <div className="container-page">
          <ul className="grid gap-6 lg:grid-cols-2" data-testid="services-list">
            {services.map(({ icon: Icon, title, paragraphs, cta }) => (
              <li key={title} className="card flex flex-col p-6 md:p-8">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-50 text-brand-700">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <h2 className="mt-6 font-display text-2xl font-extrabold tracking-tight text-ink">{title}</h2>
                <div className="mt-3 flex-1 space-y-3">
                  {paragraphs.map((paragraph) => (
                    <p key={paragraph} className="text-base leading-relaxed text-muted">
                      {paragraph}
                    </p>
                  ))}
                </div>
                <Link href={cta.href} className="link mt-6 inline-flex min-h-[44px] items-center gap-2 self-start">
                  {cta.label}
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>

          <div className="card mt-10 flex flex-col gap-6 bg-surface p-6 md:flex-row md:items-center md:justify-between md:p-8">
            <div className="max-w-xl">
              <h2 className="font-display text-xl font-extrabold tracking-tight text-ink">
                What we do not offer
              </h2>
              <p className="mt-2 text-base leading-relaxed text-muted">
                We do not take deposits or payments online, and we do not provide financing approval. Purchases are
                discussed and completed with us directly.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={contactLinks.phone} className="btn-primary">
                <Phone size={16} aria-hidden="true" />
                Call Us
              </a>
              <a href={contactLinks.email} className="btn-secondary">
                <Mail size={16} aria-hidden="true" />
                Email Us
              </a>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
