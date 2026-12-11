"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, FileText, MapPin } from "lucide-react";
import { StatusBadge } from "./Badges";
import VehiclePhoto from "./VehiclePhoto";
import type { ListedVehicle } from "@/lib/inventory";
import { accidentLabel, askingPrice, priceLabel, specSummary, vehicleName, vehicleTitle } from "@/lib/vehicle-format";

/** When given, the card shows a Compare tick box (used on the inventory page). */
type CompareControl = { checked: boolean; disabled: boolean; onChange: () => void };

const arrow =
  "absolute top-1/2 z-10 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink shadow-card transition-opacity duration-200 hover:bg-surface focus-visible:opacity-100 md:opacity-0 md:group-hover:opacity-100";

export default function VehicleCard({
  vehicle,
  priority = false,
  compare,
}: {
  vehicle: ListedVehicle;
  priority?: boolean;
  compare?: CompareControl;
}) {
  const title = vehicleTitle(vehicle);
  const href = `/inventory/${vehicle.id}`;
  const photos = vehicle.gallery;
  const [index, setIndex] = useState(0);
  const step = (change: number) => setIndex((value) => (value + change + photos.length) % photos.length);
  const price = askingPrice(vehicle);
  const accident = accidentLabel(vehicle);

  return (
    <article
      data-testid="vehicle-card"
      data-vehicle-id={vehicle.id}
      className="group flex flex-col overflow-hidden rounded-card border border-line bg-white transition-shadow duration-300 hover:shadow-lift"
    >
      <div className="relative aspect-[4/3] overflow-hidden border-b border-line bg-surface">
        <Link href={href} tabIndex={-1} aria-hidden="true" className="absolute inset-0" data-testid="vehicle-card-photo">
          <VehiclePhoto
            key={photos[index]}
            vehicle={vehicle}
            src={photos[index]}
            priority={priority && index === 0}
            sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
          />
        </Link>
        <div className="pointer-events-none absolute left-3 top-3">
          <StatusBadge status={vehicle.status} />
        </div>
        {photos.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label={`Previous photo of ${title}`}
              className={`${arrow} left-2`}
              data-testid="card-photo-prev"
            >
              <ChevronLeft size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label={`Next photo of ${title}`}
              className={`${arrow} right-2`}
              data-testid="card-photo-next"
            >
              <ChevronRight size={18} aria-hidden="true" />
            </button>
            <p
              className="pointer-events-none absolute bottom-3 right-3 rounded-full bg-ink px-2.5 py-0.5 text-[11px] font-semibold text-white"
              data-testid="card-photo-count"
            >
              <span className="sr-only">Photo </span>
              {index + 1} / {photos.length}
            </p>
          </>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-lg font-bold tracking-tight text-ink">
          <Link href={href} className="transition-colors duration-200 hover:text-brand-700" data-testid="vehicle-card-title">
            {vehicleName(vehicle)}
          </Link>
        </h3>
        <p className="mt-0.5 min-h-[20px] text-sm text-muted" data-testid="vehicle-card-trim">
          {vehicle.trim ?? ""}
        </p>

        <ul className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-ink" data-testid="vehicle-card-specs">
          {specSummary(vehicle).map((item, position) => (
            <li
              key={item}
              className={position > 0 ? "border-l border-line pl-2.5" : ""}
              data-testid={position === 0 ? "vehicle-card-km" : undefined}
            >
              {item}
            </li>
          ))}
        </ul>

        <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted">
          <span className="inline-flex items-center gap-1" data-testid="vehicle-card-location">
            <MapPin size={13} aria-hidden="true" />
            {vehicle.location}
          </span>
          {vehicle.stockNumber && <span data-testid="vehicle-card-stock">Stock #{vehicle.stockNumber}</span>}
        </p>

        {(vehicle.carfaxUrl || accident) && (
          <ul className="mt-3 flex flex-wrap gap-2 text-xs font-semibold text-ink">
            {vehicle.carfaxUrl && (
              <li className="rounded-full border border-line px-2.5 py-1" data-testid="vehicle-card-carfax-badge">
                CARFAX report available
              </li>
            )}
            {accident && (
              <li className="rounded-full border border-line px-2.5 py-1" data-testid="vehicle-card-accident">
                {accident}
              </li>
            )}
          </ul>
        )}

        <div className="mt-4 flex flex-1 items-end border-t border-line pt-4" data-testid="vehicle-card-price">
          {price !== null ? (
            <p className="font-display text-[1.75rem] font-extrabold leading-none tracking-tight text-ink">
              {priceLabel(vehicle)} <span className="text-xs font-semibold text-muted">CAD</span>
            </p>
          ) : (
            <p className="font-display text-lg font-bold text-ink">{priceLabel(vehicle)}</p>
          )}
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <Link
            href={href}
            aria-label={`View details: ${title}`}
            className="btn-dark min-h-[44px] flex-[1.4] whitespace-nowrap px-3"
            data-testid="vehicle-card-link"
          >
            View Details
          </Link>
          <Link
            href={`/contact?vehicle=${vehicle.id}`}
            aria-label={`Contact Maxton Autoz about the ${title}`}
            className="btn-secondary min-h-[44px] flex-1 whitespace-nowrap px-3"
            data-testid="vehicle-card-contact"
          >
            Contact
          </Link>
          {vehicle.carfaxUrl && (
            <a
              href={vehicle.carfaxUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View the CARFAX Canada report for the ${title} (opens in a new tab)`}
              className="btn-secondary min-h-[44px] w-full px-4"
              data-testid="vehicle-card-carfax"
            >
              <FileText size={15} aria-hidden="true" />
              View CARFAX Report
            </a>
          )}
        </div>
      </div>

      {compare && (
        <label
          title={compare.disabled ? "You can compare up to 3 vehicles at a time" : undefined}
          className={`flex min-h-[44px] items-center gap-2.5 border-t border-line px-5 text-sm transition-colors duration-200 ${
            compare.checked ? "bg-brand-50 font-semibold text-brand-700" : "text-muted hover:text-ink"
          } ${compare.disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"}`}
          data-testid="compare-toggle"
        >
          <input
            type="checkbox"
            checked={compare.checked}
            disabled={compare.disabled}
            onChange={compare.onChange}
            aria-label={`Compare ${title}`}
            className="h-4 w-4 accent-brand-600"
          />
          Compare
        </label>
      )}
    </article>
  );
}
