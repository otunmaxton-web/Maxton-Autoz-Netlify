import type { Metadata } from "next";
import ContactDetails from "@/components/ContactDetails";
import EnquiryForm from "@/components/EnquiryForm";
import PageHeader from "@/components/PageHeader";
import { business } from "@/lib/business";
import { listedInventory } from "@/lib/listing";
import { vehicleOptions } from "@/lib/vehicle-format";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Maxton Autoz and Services Inc. at 459 Homestead Drive NE, Calgary, AB T3J 5W3. Call (825) 962-6710, email otunmaxton@gmail.com, or message us on WhatsApp or Instagram.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Contact us"
        lead="Call, email or message us about any vehicle. You will be speaking with us directly."
      />

      <section className="section">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-14">
          <div className="space-y-8">
            <ContactDetails />

            <div className="border-t border-line pt-6" data-testid="opening-hours">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-muted">Opening hours</h2>
              <p className="mt-1.5 text-base leading-relaxed text-ink">{business.hours}</p>
            </div>
          </div>

          <EnquiryForm vehicleOptions={vehicleOptions(await listedInventory())} />
        </div>
      </section>
    </>
  );
}
