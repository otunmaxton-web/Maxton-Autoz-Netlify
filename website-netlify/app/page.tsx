import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { StatusBadge } from "@/components/Badges";
import ContactDetails from "@/components/ContactDetails";
import EnquiryForm from "@/components/EnquiryForm";
import FaqList from "@/components/FaqList";
import HomeSearch from "@/components/HomeSearch";
import Testimonials from "@/components/Testimonials";
import VehicleCard from "@/components/VehicleCard";
import VehiclePhoto from "@/components/VehiclePhoto";
import { business, contactLinks } from "@/lib/business";
import { faqs } from "@/lib/faqs";
import { featuredVehicle, listedInventory } from "@/lib/listing";
import { kilometresLabel, priceLabel, vehicleOptions, vehicleTitle } from "@/lib/vehicle-format";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const reasons = [
  {
    title: "Affordable Options",
    text: "Practical vehicles at accessible prices.",
  },
  {
    title: "Straightforward Information",
    text: "Honest vehicle descriptions and clear pricing.",
  },
  {
    title: "No Pressure",
    text: "We want customers to make comfortable decisions.",
  },
  {
    title: "Personal Service",
    text: "Speak directly with us about the vehicle you are interested in.",
  },
];

const services = [
  {
    title: "Used Vehicle Sales",
    text: "We sell affordable used vehicles, with prices shown clearly in Canadian dollars.",
  },
  {
    title: "Vehicle Sourcing Assistance",
    text: "Looking for something we do not have listed? Tell us what you need and we will let you know if we can help.",
  },
  {
    title: "Help Finding Affordable Transportation",
    text: "Not sure where to start? We can talk through practical options that fit what you can comfortably spend.",
  },
  {
    title: "Vehicle Enquiries and Information",
    text: "Ask us about any listed vehicle. We will share the information and history we have for it.",
  },
];

const steps = [
  {
    title: "Browse available vehicles",
    text: "Look through our inventory and check each listing's status, kilometres and price.",
  },
  {
    title: "Contact us about a vehicle",
    text: "Call, email or message us about the vehicle you are interested in.",
  },
  {
    title: "Ask questions and arrange a viewing",
    text: "We answer what we can, arrange a time for you to see the vehicle, and go over the documentation we have for it.",
  },
  {
    title: "Discuss the purchase directly with us",
    text: "If the vehicle is right for you, we complete the purchase with you in person. We do not take deposits or payments online.",
  },
];

export default async function HomePage() {
  const inventory = await listedInventory();
  const featured = await featuredVehicle();
  const showcase = inventory.slice(0, 6);
  const makes = Array.from(new Set(inventory.map((vehicle) => vehicle.make))).sort();

  return (
    <>
      {/* Hero */}
      <section className="bg-ink text-white" data-testid="hero">
        <div className="container-page grid items-center gap-10 pb-24 pt-12 md:pt-16 lg:grid-cols-[1fr_1.05fr] lg:gap-16 lg:pb-28 lg:pt-20">
          <div>
            <p className="eyebrow-light">Used cars in Calgary, Alberta</p>
            <h1 className="h1 mt-5">
              Affordable Cars. <span className="text-brand">Straightforward Buying.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/70 md:text-lg">
              Find practical, affordable used vehicles in Calgary. We believe buying a car should be simple,
              transparent, and within reach.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/inventory" className="btn-primary" data-testid="hero-browse">
                Browse Inventory
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <a href={contactLinks.phone} className="btn-outline-light" data-testid="hero-call">
                <Phone size={16} aria-hidden="true" />
                Call Us
              </a>
            </div>
            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/10 pt-6 text-sm text-white/60">
              {["Prices in Canadian dollars", "Speak with us directly", "No-pressure enquiries"].map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          {featured && (
            <article
              className="relative overflow-hidden rounded-card bg-ink-800 ring-1 ring-white/10"
              data-testid="featured-vehicle"
            >
              <div className="relative aspect-[4/3]">
                <VehiclePhoto vehicle={featured} priority onDark sizes="(min-width: 1024px) 640px, 100vw" />
                <div className="absolute left-4 top-4">
                  <StatusBadge status={featured.status} />
                </div>
              </div>
              <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4 p-5 sm:p-6">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/50">Featured vehicle</p>
                  <h2
                    className="mt-1.5 font-display text-xl font-extrabold tracking-tight sm:text-2xl"
                    data-testid="featured-title"
                  >
                    {vehicleTitle(featured)}
                  </h2>
                  <p className="mt-1 text-sm text-white/60" data-testid="featured-km">
                    {kilometresLabel(featured)}
                  </p>
                </div>
                <div className="flex items-center gap-5">
                  <div data-testid="featured-price">
                    <p className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
                      {priceLabel(featured)}
                    </p>
                    {featured.price !== null && <p className="text-xs text-white/50">CAD</p>}
                  </div>
                  <Link
                    href={`/inventory/${featured.id}`}
                    aria-label={`View details: ${vehicleTitle(featured)}`}
                    className="btn-light after:absolute after:inset-0 after:content-['']"
                    data-testid="featured-link"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </article>
          )}
        </div>
      </section>

      {/* Vehicle search */}
      <section aria-label="Search our inventory" className="container-page relative z-10 -mt-12">
        <HomeSearch makes={makes} />
      </section>

      {/* Featured inventory */}
      <section className="section" aria-labelledby="featured-inventory-title" data-testid="featured-inventory">
        <div className="container-page">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow">Inventory</p>
              <h2 id="featured-inventory-title" className="h2 mt-3">
                Featured inventory
              </h2>
              <p className="lead mt-3">
                A look at what we have and what is on the way. Only vehicles marked Available can be viewed and
                bought right now.
              </p>
            </div>
            <Link href="/inventory" className="btn-secondary shrink-0" data-testid="view-all-inventory">
              View all {inventory.length} vehicles
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {showcase.map((vehicle) => (
              <li key={vehicle.id} className="flex flex-col [&>article]:flex-1">
                <VehicleCard vehicle={vehicle} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Why buy from Maxton */}
      <section className="section bg-surface" aria-labelledby="why-title" data-testid="why-maxton">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.8fr] lg:gap-16">
          <div>
            <p className="eyebrow">Why us</p>
            <h2 id="why-title" className="h2 mt-3">
              Why Buy From Maxton?
            </h2>
          </div>
          <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {reasons.map(({ title, text }) => (
              <li key={title} className="border-t border-ink/15 pt-5">
                <h3 className="h3">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted md:text-base">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Our services */}
      <section className="section" aria-labelledby="services-title" data-testid="home-services">
        <div className="container-page">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow">What we do</p>
              <h2 id="services-title" className="h2 mt-3">
                Our Services
              </h2>
            </div>
            <Link href="/services" className="btn-secondary shrink-0">
              More about our services
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <ul className="mt-10 border-t border-line">
            {services.map(({ title, text }) => (
              <li
                key={title}
                className="grid gap-2 border-b border-line py-6 md:grid-cols-[1fr_1.6fr] md:items-baseline md:gap-12"
              >
                <h3 className="h3">{title}</h3>
                <p className="text-sm leading-relaxed text-muted md:text-base">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How buying works */}
      <section className="section bg-ink text-white" aria-labelledby="buying-title" data-testid="how-buying-works">
        <div className="container-page">
          <div className="max-w-2xl">
            <p className="eyebrow-light">The process</p>
            <h2 id="buying-title" className="h2 mt-3">
              How Buying Works
            </h2>
            <p className="mt-3 text-base leading-relaxed text-white/70 md:text-lg">
              Four simple steps, and you deal with us directly at every one.
            </p>
          </div>
          <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <li key={step.title} className="border-t border-white/15 pt-6">
                <span aria-hidden="true" className="font-display text-sm font-bold tracking-[0.16em] text-brand">
                  0{index + 1}
                </span>
                <h3 className="h3 mt-4">
                  <span className="sr-only">Step {index + 1}: </span>
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Hidden until genuine testimonials are added to lib/testimonials.ts */}
      <Testimonials />

      {/* FAQ preview */}
      <section className="section" aria-labelledby="faq-title" data-testid="faq-preview">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <p className="eyebrow">Questions</p>
            <h2 id="faq-title" className="h2 mt-3">
              Frequently asked questions
            </h2>
            <p className="lead mt-3">Quick answers about our vehicles and how we work.</p>
            <Link href="/faq" className="btn-secondary mt-6" data-testid="faq-all-link">
              See all questions
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <FaqList items={faqs.slice(0, 4)} />
        </div>
      </section>

      {/* Contact */}
      <section className="section bg-surface" aria-labelledby="contact-title" data-testid="home-contact">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <p className="eyebrow">Contact</p>
            <h2 id="contact-title" className="h2 mt-3">
              Talk to us directly
            </h2>
            <p className="lead mt-3">
              {business.hours}
            </p>
            <div className="mt-8">
              <ContactDetails />
            </div>
          </div>
          <EnquiryForm vehicleOptions={vehicleOptions(inventory)} />
        </div>
      </section>
    </>
  );
}
