import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StatusBadge } from "./Badges";
import VehiclePhoto from "./VehiclePhoto";
import type { ListedVehicle } from "@/lib/inventory";
import { kilometresLabel, priceLabel, vehicleName, vehicleTitle } from "@/lib/vehicle-format";

/** When given, the card shows a Compare tick box (used on the inventory page). */
type CompareControl = { checked: boolean; disabled: boolean; onChange: () => void };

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

  return (
    <article
      data-testid="vehicle-card"
      data-vehicle-id={vehicle.id}
      className="group relative flex flex-col overflow-hidden rounded-card border border-line bg-white transition-shadow duration-300 hover:shadow-lift"
    >
      <div className="relative aspect-[4/3] overflow-hidden border-b border-line bg-surface">
        <VehiclePhoto
          vehicle={vehicle}
          priority={priority}
          sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
          className="transition-transform duration-500 group-hover:scale-[1.02]"
        />
        <div className="absolute left-3 top-3">
          <StatusBadge status={vehicle.status} />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-lg font-bold tracking-tight text-ink" data-testid="vehicle-card-title">
          {vehicleName(vehicle)}
        </h3>
        <p className="mt-0.5 min-h-[20px] text-sm text-muted" data-testid="vehicle-card-trim">
          {vehicle.trim ?? ""}
        </p>

        <ul className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-ink">
          <li data-testid="vehicle-card-km">{kilometresLabel(vehicle)}</li>
          <li aria-hidden="true" className="text-line">
            |
          </li>
          <li>{vehicle.bodyType}</li>
          {vehicle.drivetrain !== "To be confirmed" && (
            <>
              <li aria-hidden="true" className="text-line">
                |
              </li>
              <li>{vehicle.drivetrain}</li>
            </>
          )}
        </ul>

        <div className="mt-5 flex flex-1 items-end justify-between gap-3 border-t border-line pt-4">
          <div data-testid="vehicle-card-price">
            {vehicle.price !== null ? (
              <p className="font-display text-2xl font-extrabold tracking-tight text-ink">
                {priceLabel(vehicle)} <span className="text-xs font-semibold text-muted">CAD</span>
              </p>
            ) : (
              <p className="font-display text-base font-bold text-ink">{priceLabel(vehicle)}</p>
            )}
          </div>
          {/* The link is stretched over the whole card, so the card is one click target. */}
          <Link
            href={`/inventory/${vehicle.id}`}
            aria-label={`View details: ${title}`}
            className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 text-sm font-semibold text-ink transition-colors duration-200 after:absolute after:inset-0 after:content-[''] group-hover:text-brand-700"
            data-testid="vehicle-card-link"
          >
            View Details
            <ArrowRight
              size={15}
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </div>

      {compare && (
        // z-10 keeps the tick box clickable above the card's stretched link.
        <label
          title={compare.disabled ? "You can compare up to 3 vehicles at a time" : undefined}
          className={`relative z-10 flex min-h-[44px] items-center gap-2.5 border-t border-line px-5 text-sm transition-colors duration-200 ${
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
