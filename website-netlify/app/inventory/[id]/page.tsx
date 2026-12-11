import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, Check, ChevronRight, ExternalLink, Info, Mail, MessageCircle, Phone, Scale } from "lucide-react";
import { StatusBadge } from "@/components/Badges";
import EnquiryForm from "@/components/EnquiryForm";
import JsonLd from "@/components/JsonLd";
import PaymentEstimator from "@/components/PaymentEstimator";
import ShareButtons from "@/components/ShareButtons";
import VehicleCard from "@/components/VehicleCard";
import VehicleGallery from "@/components/VehicleGallery";
import VehiclePhoto from "@/components/VehiclePhoto";
import { business, contactLinks } from "@/lib/business";
import { compareHref } from "@/lib/compare";
import { vehicleEmailHref, vehicleUrl, vehicleWhatsappHref } from "@/lib/enquiry";
import type { ListedVehicle } from "@/lib/inventory";
import { listedInventory, listedVehicle, similarVehicles } from "@/lib/listing";
import {
  STATUS_LABELS,
  TITLE_STATUS_LABELS,
  accidentLabel,
  askingPrice,
  drivetrainLabel,
  formatCad,
  kilometresLabel,
  priceLabel,
  vehicleDescription,
  vehicleName,
  vehicleOptions,
  vehicleTitle,
} from "@/lib/vehicle-format";

type Props = { params: { id: string } };

// Only listed vehicles have pages. Any other address is a 404.
export const dynamicParams = false;

export async function generateStaticParams() {
  return (await listedInventory()).map((vehicle) => ({ id: vehicle.id }));
}

/**
 * The photo used in link previews and search results, which show the file
 * exactly as it was saved: the vehicle's first photo that is the right way up.
 */
function previewPhoto(vehicle: ListedVehicle): string {
  return vehicle.gallery.find((src) => !vehicle.sidewaysPhotos.includes(src)) ?? vehicle.image;
}

/** One line on where the vehicle stands, used in search results and link previews. */
const STATUS_SENTENCES: Record<ListedVehicle["status"], string> = {
  available: "available now from Maxton Autoz and Services Inc. in Calgary, AB.",
  reserved: "currently reserved at Maxton Autoz and Services Inc. in Calgary, AB.",
  "coming-soon":
    "coming soon to Maxton Autoz and Services Inc. in Calgary, AB. Not yet available for sale. Contact us about expected availability.",
  sold: "sold by Maxton Autoz and Services Inc. in Calgary, AB. Contact us about similar vehicles.",
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const vehicle = await listedVehicle(params.id);
  if (!vehicle) return {};

  const title = vehicleTitle(vehicle);
  const asking = askingPrice(vehicle);
  const price =
    asking !== null && vehicle.status !== "coming-soon"
      ? ` Asking price ${formatCad(asking)} CAD. Contact us directly with your questions.`
      : "";
  const description = `${title} with ${kilometresLabel(vehicle)}, ${STATUS_SENTENCES[vehicle.status]}${price}`;
  const pageTitle = `${title} (${STATUS_LABELS[vehicle.status]})`;
  const path = `/inventory/${vehicle.id}`;
  // Link previews show the logo until the placeholder is replaced by a real photo.
  const shareImage = vehicle.photosComingSoon
    ? { url: "/logo.png", width: 512, height: 512, alt: "Maxton Autoz and Services logo" }
    : { url: previewPhoto(vehicle), alt: title };

  return {
    title: pageTitle,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_CA",
      siteName: business.shortName,
      url: path,
      title: pageTitle,
      description,
      images: [shareImage],
    },
    twitter: {
      card: vehicle.photosComingSoon ? "summary" : "summary_large_image",
      title: pageTitle,
      description,
      images: [shareImage.url],
    },
  };
}

export default async function VehiclePage({ params }: Props) {
  const vehicle = await listedVehicle(params.id);
  if (!vehicle) notFound();

  const inventory = await listedInventory();
  const title = vehicleTitle(vehicle);
  const available = vehicle.status === "available";
  const sold = vehicle.status === "sold";
  const asking = askingPrice(vehicle);
  const accident = accidentLabel(vehicle);
  const images = vehicle.gallery;
  const similar = similarVehicles(vehicle, inventory);

  // Only details that have been supplied are listed. Nothing is filled in with a guess.
  const details = [
    { label: "Year", value: String(vehicle.year) },
    { label: "Make", value: vehicle.make },
    { label: "Model", value: vehicle.model },
    { label: "Trim", value: vehicle.trim },
    { label: "Kilometres", value: kilometresLabel(vehicle) },
    { label: "Body style", value: vehicle.bodyType },
    { label: "Drivetrain", value: drivetrainLabel(vehicle) },
    { label: "Transmission", value: vehicle.transmission },
    { label: "Fuel type", value: vehicle.fuelType },
    { label: "Exterior colour", value: vehicle.exteriorColour },
    { label: "Interior colour", value: vehicle.interiorColour },
    { label: "Stock number", value: vehicle.stockNumber },
    { label: "Location", value: vehicle.location },
    { label: "Title status", value: TITLE_STATUS_LABELS[vehicle.titleStatus] },
    { label: "Availability", value: STATUS_LABELS[vehicle.status] },
    { label: "Price", value: asking === null ? priceLabel(vehicle) : `${formatCad(asking)} CAD` },
  ].filter((item): item is { label: string; value: string } => Boolean(item.value));

  const callLabel = { available: "Call About This Car", reserved: "Call About This Car", "coming-soon": "Call About Expected Availability", sold: "Call About Similar Vehicles" }[vehicle.status];
  const emailLabel = { available: "Email About This Car", reserved: "Email About This Car", "coming-soon": "Email About Expected Availability", sold: "Email About Similar Vehicles" }[vehicle.status];
  const whatsappLabel = { available: "Ask on WhatsApp", reserved: "Ask on WhatsApp", "coming-soon": "Ask on WhatsApp About Availability", sold: "Ask on WhatsApp" }[vehicle.status];
  const statusNote = {
    available: null,
    reserved: "This vehicle is currently reserved. You are welcome to ask whether it may become available again.",
    "coming-soon":
      "This vehicle is coming soon and is not available for sale yet. You are welcome to ask us about expected availability.",
    sold: "This vehicle has been sold. Contact us and we can tell you about similar vehicles.",
  }[vehicle.status];

  // Structured data sticks to confirmed facts: no price unless it is final and
  // the vehicle is actually available, and no placeholder image.
  const structuredData: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Car",
    name: title,
    url: vehicleUrl(vehicle),
    brand: { "@type": "Brand", name: vehicle.make },
    model: vehicle.model,
    vehicleModelDate: String(vehicle.year),
    bodyType: vehicle.bodyType,
    itemCondition: "https://schema.org/UsedCondition",
  };
  if (!vehicle.kilometresApproximate) {
    structuredData.mileageFromOdometer = {
      "@type": "QuantitativeValue",
      value: vehicle.kilometres,
      unitCode: "KMT",
    };
  }
  if (!vehicle.photosComingSoon) structuredData.image = new URL(previewPhoto(vehicle), business.url).toString();
  if (vehicle.exteriorColour) structuredData.color = vehicle.exteriorColour;
  if (vehicle.fuelType) structuredData.fuelType = vehicle.fuelType;
  if (vehicle.transmission) structuredData.vehicleTransmission = vehicle.transmission;
  if (vehicle.stockNumber) structuredData.sku = vehicle.stockNumber;
  if (available && asking !== null) {
    structuredData.offers = {
      "@type": "Offer",
      price: asking,
      priceCurrency: "CAD",
      availability: "https://schema.org/InStock",
      url: vehicleUrl(vehicle),
      seller: { "@id": `${business.url}/#dealer` },
    };
  }

  const breadcrumbData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: business.url },
      { "@type": "ListItem", position: 2, name: "Inventory", item: `${business.url}/inventory` },
      { "@type": "ListItem", position: 3, name: title, item: vehicleUrl(vehicle) },
    ],
  };

  return (
    <>
      <div className="border-b border-line">
        <nav aria-label="Breadcrumb" className="container-page py-4">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
            <li>
              <Link href="/" className="hover:text-ink">
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight size={14} />
            </li>
            <li>
              <Link href="/inventory" className="hover:text-ink">
                Inventory
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight size={14} />
            </li>
            <li aria-current="page" className="font-medium text-ink">
              {title}
            </li>
          </ol>
        </nav>
      </div>

      <div className="container-page pt-8 md:pt-12" data-testid="vehicle-page" data-vehicle-id={vehicle.id}>
        <div className="grid gap-x-14 gap-y-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
          <div className="lg:col-start-1 lg:row-start-1">
            {vehicle.photosComingSoon ? (
              <div
                className="relative aspect-[4/3] overflow-hidden rounded-card border border-line"
                data-testid="vehicle-gallery"
              >
                <VehiclePhoto vehicle={vehicle} sizes="(min-width: 1024px) 760px, 100vw" />
              </div>
            ) : (
              <VehicleGallery images={images} alt={title} sideways={vehicle.sidewaysPhotos} />
            )}
          </div>

          {/* On wide screens this column stays in view while the details scroll past. */}
          <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <div className="lg:sticky lg:top-28">
              <StatusBadge status={vehicle.status} />
              <h1
                className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-[-0.02em] text-ink md:text-4xl"
                data-testid="vehicle-title"
              >
                {title}
              </h1>
              <p className="mt-2 text-base text-muted" data-testid="vehicle-summary">
                {kilometresLabel(vehicle)} · {vehicle.bodyType}
                {vehicle.drivetrain && ` · ${vehicle.drivetrain}`}
              </p>
              {vehicle.stockNumber && (
                <p className="mt-1 text-sm text-muted" data-testid="vehicle-stock">
                  Stock #{vehicle.stockNumber}
                </p>
              )}

              <div className="mt-6 border-y border-line py-5" data-testid="vehicle-price">
                {asking !== null ? (
                  <>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">Asking price</p>
                    <p className="mt-1 font-display text-4xl font-extrabold tracking-[-0.02em] text-ink">
                      {formatCad(asking)} <span className="text-base font-semibold text-muted">CAD</span>
                    </p>
                  </>
                ) : (
                  <>
                    <p className="font-display text-2xl font-extrabold tracking-tight text-ink">
                      {priceLabel(vehicle)}
                    </p>
                    {!sold && (
                      <p className="mt-1 text-sm text-muted">
                        Contact us and we will let you know once the price is set.
                      </p>
                    )}
                  </>
                )}
              </div>

              {statusNote && (
                <div
                  className="mt-5 flex gap-3 rounded-lg border border-amber-200 bg-amber-50 p-4"
                  role="note"
                  data-testid={vehicle.status === "coming-soon" ? "coming-soon-note" : "status-note"}
                >
                  <Info size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-amber-700" />
                  <p className="text-sm leading-relaxed text-ink">{statusNote}</p>
                </div>
              )}

              <div className="mt-6 grid gap-3">
                <a href={contactLinks.phone} className="btn-primary" data-testid="vehicle-call">
                  <Phone size={16} aria-hidden="true" />
                  {callLabel}
                </a>
                {!sold && (
                  <a href="#enquire" className="btn-dark" data-testid="vehicle-schedule">
                    <CalendarDays size={16} aria-hidden="true" />
                    Request Info or Schedule a Viewing
                  </a>
                )}
                {vehicle.carfaxUrl && (
                  <a
                    href={vehicle.carfaxUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                    data-testid="vehicle-carfax"
                  >
                    <ExternalLink size={16} aria-hidden="true" />
                    View CARFAX Report
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                )}
                <a href={vehicleEmailHref(vehicle)} className="btn-secondary" data-testid="vehicle-email">
                  <Mail size={16} aria-hidden="true" />
                  {emailLabel}
                </a>
                <a
                  href={vehicleWhatsappHref(vehicle)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                  data-testid="vehicle-whatsapp"
                >
                  <MessageCircle size={16} aria-hidden="true" />
                  {whatsappLabel}
                </a>
              </div>
              <p className="mt-4 text-center text-sm text-muted" data-testid="vehicle-contact-line">
                <a href={contactLinks.phone} className="font-semibold text-ink hover:text-brand-700">
                  {business.phone}
                </a>{" "}
                ·{" "}
                <a href={contactLinks.email} className="font-semibold text-ink hover:text-brand-700">
                  {business.email}
                </a>
              </p>
            </div>
          </div>

          <div className="space-y-12 pb-12 md:pb-16 lg:col-start-1 lg:row-start-2 lg:pt-4">
            <section aria-labelledby="details-title">
              <h2 id="details-title" className="font-display text-xl font-extrabold tracking-tight text-ink">
                Vehicle details
              </h2>
              <dl className="mt-2 grid gap-x-12 sm:grid-cols-2" data-testid="vehicle-details">
                {details.map((item) => (
                  <div key={item.label} className="flex items-baseline justify-between gap-4 border-b border-line py-3.5">
                    <dt className="text-sm text-muted">{item.label}</dt>
                    <dd className="text-right text-sm font-semibold text-ink">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </section>

            {vehicle.features.length > 0 && (
              <section aria-labelledby="features-title">
                <h2 id="features-title" className="font-display text-xl font-extrabold tracking-tight text-ink">
                  Features and equipment
                </h2>
                <ul className="mt-4 grid gap-x-12 gap-y-2.5 sm:grid-cols-2" data-testid="vehicle-features">
                  {vehicle.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm text-ink">
                      <Check size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-brand-600" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <section aria-labelledby="condition-title">
              <h2 id="condition-title" className="font-display text-xl font-extrabold tracking-tight text-ink">
                Condition and history
              </h2>
              {(vehicle.condition || accident) && (
                <dl className="mt-2" data-testid="vehicle-history">
                  {vehicle.condition && (
                    <div className="flex items-baseline justify-between gap-4 border-b border-line py-3.5">
                      <dt className="text-sm text-muted">Condition, as described by us</dt>
                      <dd className="text-right text-sm font-semibold text-ink">{vehicle.condition}</dd>
                    </div>
                  )}
                  {accident && (
                    <div className="flex items-baseline justify-between gap-4 border-b border-line py-3.5">
                      <dt className="text-sm text-muted">Accident history</dt>
                      <dd className="text-right text-sm font-semibold text-ink">{accident}</dd>
                    </div>
                  )}
                </dl>
              )}
              <div className="note mt-4 p-5" data-testid="vehicle-condition">
                <Info size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-ink" />
                <p className="text-base leading-relaxed text-ink">{vehicle.conditionNote}</p>
              </div>

              {vehicle.carfaxUrl && (
                <div
                  className="card mt-4 flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between"
                  data-testid="carfax-section"
                >
                  <div>
                    <h3 className="font-display text-base font-bold text-ink">CARFAX Canada report</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      Read this vehicle&apos;s history report on CARFAX Canada&apos;s own website. Please read the
                      report itself rather than relying on a summary.
                    </p>
                  </div>
                  <a
                    href={vehicle.carfaxUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-dark shrink-0"
                    data-testid="carfax-link"
                  >
                    <ExternalLink size={16} aria-hidden="true" />
                    View CARFAX Report
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </div>
              )}
            </section>

            <section aria-labelledby="description-title">
              <h2 id="description-title" className="font-display text-xl font-extrabold tracking-tight text-ink">
                Description
              </h2>
              <div className="mt-4 space-y-4" data-testid="vehicle-description">
                {vehicleDescription(vehicle).map((paragraph) => (
                  <p key={paragraph} className="text-base leading-relaxed text-muted">
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>

            {!sold && <PaymentEstimator price={asking} />}

            {!sold && (
              <section id="enquire" className="scroll-mt-28" aria-label="Contact us about this vehicle" data-testid="vehicle-enquiry">
                <EnquiryForm
                  vehicleOptions={vehicleOptions(inventory)}
                  defaultVehicleId={vehicle.id}
                  heading="Request information or schedule a viewing"
                />
                <p className="mt-4 text-sm text-muted">
                  Prefer to talk? Call{" "}
                  <a href={contactLinks.phone} className="link">
                    {business.phone}
                  </a>{" "}
                  or email{" "}
                  <a href={contactLinks.email} className="link">
                    {business.email}
                  </a>
                  .
                </p>
              </section>
            )}

            <ShareButtons url={vehicleUrl(vehicle)} title={`${title} at ${business.shortName}`} />

            <div className="flex flex-wrap gap-3 border-t border-line pt-8">
              <Link href="/inventory" className="btn-secondary" data-testid="back-to-inventory">
                <ArrowLeft size={16} aria-hidden="true" />
                Back to Inventory
              </Link>
              <Link href={compareHref([vehicle.id])} className="btn-secondary" data-testid="vehicle-compare">
                <Scale size={16} aria-hidden="true" />
                Compare With Other Vehicles
              </Link>
            </div>
          </div>
        </div>

        {/* On phones, the price and a Call button stay at the bottom of the screen while reading the listing. */}
        <div
          className="sticky bottom-0 z-30 -mx-5 flex items-center justify-between gap-4 border-t border-line bg-white px-5 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 sm:-mx-6 sm:px-6 lg:hidden"
          data-testid="vehicle-action-bar"
        >
          <div className="min-w-0">
            <p className="truncate text-xs text-muted">{vehicleName(vehicle)}</p>
            <p className="font-display text-lg font-extrabold leading-tight tracking-tight text-ink">
              {priceLabel(vehicle)}
              {asking !== null && <span className="ml-1 text-xs font-semibold text-muted">CAD</span>}
            </p>
          </div>
          <a href={contactLinks.phone} className="btn-primary shrink-0" data-testid="vehicle-action-call">
            <Phone size={16} aria-hidden="true" />
            Call Us
          </a>
        </div>
      </div>

      {similar.length > 0 && (
        <section
          className="section border-t border-line bg-surface"
          aria-labelledby="similar-title"
          data-testid="similar-vehicles"
        >
          <div className="container-page">
            <h2 id="similar-title" className="h2">
              Similar vehicles
            </h2>
            <p className="lead mt-3">The closest matches to this one by body style and price.</p>
            <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {similar.map((item) => (
                <li key={item.id} className="flex flex-col [&>article]:flex-1">
                  <VehicleCard vehicle={item} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <JsonLd data={structuredData} />
      <JsonLd data={breadcrumbData} />
    </>
  );
}
