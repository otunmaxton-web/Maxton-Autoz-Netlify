import type { Metadata } from "next";
import { Eye, HeartHandshake, MapPin, Tag, Users } from "lucide-react";
import CtaBand from "@/components/CtaBand";
import PageHeader from "@/components/PageHeader";
import { business, contactLinks } from "@/lib/business";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Maxton Autoz and Services Inc. sells affordable used vehicles in Calgary, Alberta. Learn about our mission to make buying a car straightforward, honest and accessible.",
  alternates: { canonical: "/about" },
};

const values = [
  {
    icon: Tag,
    title: "Affordability",
    text: "We focus on practical vehicles at prices people can realistically manage.",
  },
  {
    icon: Eye,
    title: "Honesty",
    text: "We describe our vehicles as they are and tell you plainly when something is still to be confirmed.",
  },
  {
    icon: HeartHandshake,
    title: "No pressure",
    text: "We would rather you take your time and make a decision you are comfortable with.",
  },
  {
    icon: Users,
    title: "Accessibility",
    text: "Everyone is welcome, whether you are new to Canada, buying your first car or working with a limited budget.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About us"
        title="Reliable transportation should be within reach"
        lead="Maxton Autoz and Services Inc. is a used-car business in Calgary, Alberta. We sell affordable used vehicles and try to keep the buying process simple and honest."
      />

      <section className="section" aria-labelledby="mission-title">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <p className="eyebrow">Our mission</p>
            <h2 id="mission-title" className="h2 mt-3">
              Why we do this
            </h2>
          </div>
          <blockquote className="card space-y-5 border-l-4 border-l-brand p-6 md:p-8" data-testid="mission">
            <p className="text-lg leading-relaxed text-ink">
              We believe everyone deserves reliable transportation without being pushed into financing they cannot
              comfortably afford. We sell affordable used vehicles and aim to make the buying process
              straightforward, honest, and accessible.
            </p>
            <p className="text-lg leading-relaxed text-ink">
              We understand that getting established in Canada can be expensive, especially for newcomers and
              people working with limited budgets. Our goal is to help people find practical transportation to get
              from point A to point B and move forward with their lives.
            </p>
          </blockquote>
        </div>
      </section>

      <section className="section bg-surface" aria-labelledby="values-title">
        <div className="container-page">
          <p className="eyebrow">Our values</p>
          <h2 id="values-title" className="h2 mt-3">
            What matters to us
          </h2>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ icon: Icon, title, text }) => (
              <li key={title} className="card p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-50 text-brand-700">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <h3 className="h3 mt-5">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container-page grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="h2">Why affordability matters</h2>
            <div className="mt-5 space-y-4">
              <p className="text-base leading-relaxed text-muted">
                For many people a car is what makes it possible to get to work, to school, to appointments and to
                the grocery store. We do not think that should mean taking on payments you cannot comfortably
                manage.
              </p>
              <p className="text-base leading-relaxed text-muted">
                Settling in a new country comes with a lot of costs all at once. If you are a newcomer, or you are
                simply working with a limited budget, we want you to feel welcome asking us questions and taking
                the time you need.
              </p>
            </div>
          </div>
          <div>
            <h2 className="h2">Straightforward communication</h2>
            <div className="mt-5 space-y-4">
              <p className="text-base leading-relaxed text-muted">
                When you ask us about a vehicle, we tell you what we know: its kilometres, its title status, and
                the history and documentation we have for it. If we do not know something yet, we say so.
              </p>
              <p className="text-base leading-relaxed text-muted">
                Our listings follow the same rule. A vehicle marked Coming Soon is not available for sale yet, and
                a price shown as "Price to be confirmed" is not final.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-surface" aria-labelledby="location-title">
        <div className="container-page">
          <div className="card flex flex-col gap-6 p-6 md:flex-row md:items-center md:justify-between md:p-8">
            <div className="flex gap-5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-700">
                <MapPin size={22} aria-hidden="true" />
              </span>
              <div>
                <h2 id="location-title" className="font-display text-2xl font-extrabold tracking-tight text-ink">
                  Based in Calgary, Alberta
                </h2>
                <address className="mt-2 text-base not-italic leading-relaxed text-muted">
                  {business.street}
                  <br />
                  {business.city}, {business.region} {business.postalCode}, {business.country}
                </address>
                <p className="mt-2 text-base leading-relaxed text-muted">{business.hours}</p>
              </div>
            </div>
            <a
              href={contactLinks.directions}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary shrink-0"
            >
              Get directions
            </a>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
