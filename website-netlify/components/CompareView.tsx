"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, X } from "lucide-react";
import { StatusBadge } from "./Badges";
import { vehicleImageAlt } from "./VehicleCard";
import { MAX_COMPARE, cleanCompareIds, compareHref } from "@/lib/compare";
import type { ListedVehicle } from "@/lib/inventory";
import {
  TITLE_STATUS_LABELS,
  drivetrainLabel,
  formatCad,
  kilometresLabel,
  priceLabel,
  vehicleOptions,
  vehicleTitle,
} from "@/lib/vehicle-format";

/** Every row shows a fact taken straight from the vehicle's record in lib/inventory.ts. */
const ROWS: { label: string; value: (vehicle: ListedVehicle) => string; strong?: boolean }[] = [
  {
    label: "Price",
    value: (vehicle) => (vehicle.price === null ? priceLabel(vehicle) : `${formatCad(vehicle.price)} CAD`),
    strong: true,
  },
  { label: "Kilometres", value: kilometresLabel },
  { label: "Body type", value: (vehicle) => vehicle.bodyType },
  { label: "Drivetrain", value: drivetrainLabel },
  { label: "Year", value: (vehicle) => String(vehicle.year) },
  { label: "Title status", value: (vehicle) => TITLE_STATUS_LABELS[vehicle.titleStatus] },
  {
    label: "Availability",
    value: (vehicle) => (vehicle.status === "available" ? "Available now" : "Coming soon. Not for sale yet."),
  },
];

// On phones each label sits on its own line above the values. From tablets up it becomes the first column.
const ROW_GRID =
  "grid grid-cols-[repeat(var(--cols),minmax(0,1fr))] md:grid-cols-[10rem_repeat(var(--cols),minmax(0,1fr))]";
const cellBorder = (index: number) => `border-line ${index > 0 ? "border-l" : "md:border-l"}`;

export default function CompareView({ vehicles }: { vehicles: ListedVehicle[] }) {
  const searchParams = useSearchParams();
  const ids = cleanCompareIds(
    (searchParams.get("ids") ?? "").split(","),
    vehicles.map((vehicle) => vehicle.id),
  );
  const selected = ids.flatMap((id) => vehicles.find((vehicle) => vehicle.id === id) ?? []);
  const remaining = vehicles.filter((vehicle) => !ids.includes(vehicle.id));

  // The selection lives in the address, so changing it only rewrites the address.
  const setIds = (next: string[]) => window.history.replaceState(null, "", compareHref(next));

  const picker = selected.length < MAX_COMPARE && remaining.length > 0 && (
    <div className="max-w-md">
      <label htmlFor="compare-add" className="label">
        {selected.length === 0 ? "Choose a vehicle" : "Add another vehicle"}
      </label>
      <select
        id="compare-add"
        value=""
        onChange={(event) => event.target.value && setIds([...ids, event.target.value])}
        className="input"
        data-testid="compare-add"
      >
        <option value="">Select a vehicle</option>
        {vehicleOptions(remaining).map((option) => (
          <option key={option.id} value={option.id}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );

  return (
    <div className="container-page py-10 md:py-14" data-testid="compare-view">
      <div className="mx-auto max-w-5xl">
        <p className="text-sm text-muted" role="status" aria-live="polite" data-testid="compare-count">
          {selected.length === 0 && "No vehicles chosen yet."}
          {selected.length === 1 && "1 vehicle chosen. Add one or two more to compare."}
          {selected.length > 1 && `Comparing ${selected.length} vehicles.`}
        </p>

        {selected.length === 0 ? (
          <div className="card mt-5 p-6 md:p-8" data-testid="compare-empty">
            <h2 className="h3">Pick the vehicles you want to compare</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Choose a vehicle below, or tick Compare on any vehicle in our inventory. You can compare up to{" "}
              {MAX_COMPARE} at a time.
            </p>
            <div className="mt-5">{picker}</div>
          </div>
        ) : (
          <>
            <div
              role="table"
              aria-label="Vehicle comparison"
              style={{ "--cols": selected.length } as React.CSSProperties}
              className="card mt-5 overflow-hidden"
              data-testid="compare-table"
            >
              <div role="row" className={`${ROW_GRID} border-b border-line`}>
                <div role="columnheader" className="hidden p-4 text-sm font-semibold text-muted md:block">
                  Vehicle
                </div>
                {selected.map((vehicle, index) => (
                  <div
                    key={vehicle.id}
                    role="columnheader"
                    className={`flex flex-col p-3 text-left md:p-4 ${cellBorder(index)}`}
                    data-testid="compare-column"
                    data-vehicle-id={vehicle.id}
                  >
                    <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-surface">
                      <Image
                        src={vehicle.image}
                        alt={vehicleImageAlt(vehicle)}
                        fill
                        sizes="(min-width: 768px) 420px, 45vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="mt-3">
                      <StatusBadge status={vehicle.status} />
                    </div>
                    <Link
                      href={`/inventory/${vehicle.id}`}
                      className="mt-2 font-display text-base font-bold leading-snug tracking-tight text-ink hover:text-brand-700 md:text-lg"
                      data-testid="compare-title"
                    >
                      {vehicleTitle(vehicle)}
                    </Link>
                    {vehicle.photosComingSoon && <p className="mt-1 text-xs font-normal text-muted">Photos coming soon</p>}
                    <button
                      type="button"
                      onClick={() => setIds(ids.filter((id) => id !== vehicle.id))}
                      aria-label={`Remove ${vehicleTitle(vehicle)} from comparison`}
                      className="mt-auto inline-flex min-h-[44px] items-center gap-1.5 self-start text-sm font-medium text-muted hover:text-ink"
                      data-testid="compare-remove"
                    >
                      <X size={15} aria-hidden="true" />
                      Remove
                    </button>
                  </div>
                ))}
              </div>

              {ROWS.map((row) => (
                <div key={row.label} role="row" className={`${ROW_GRID} border-b border-line`} data-testid="compare-row">
                  <div
                    role="rowheader"
                    className="col-span-full bg-surface px-3 py-2 text-xs font-semibold uppercase tracking-wider text-muted md:col-span-1 md:bg-white md:p-4 md:text-sm md:normal-case md:tracking-normal"
                  >
                    {row.label}
                  </div>
                  {selected.map((vehicle, index) => (
                    <div
                      key={vehicle.id}
                      role="cell"
                      className={`px-3 py-3 text-sm md:p-4 ${cellBorder(index)} ${
                        row.strong ? "font-display text-base font-extrabold tracking-tight text-ink md:text-lg" : "text-ink"
                      }`}
                    >
                      {row.value(vehicle)}
                    </div>
                  ))}
                </div>
              ))}

              <div role="row" className={ROW_GRID}>
                <div role="rowheader" className="hidden p-4 text-sm font-semibold text-muted md:block">
                  Full details
                </div>
                {selected.map((vehicle, index) => (
                  <div key={vehicle.id} role="cell" className={`p-3 md:p-4 ${cellBorder(index)}`}>
                    <Link
                      href={`/inventory/${vehicle.id}`}
                      aria-label={`View details: ${vehicleTitle(vehicle)}`}
                      className="btn-secondary w-full whitespace-nowrap px-2 text-xs sm:px-4 sm:text-sm"
                      data-testid="compare-details"
                    >
                      <span className="sm:hidden">Details</span>
                      <span className="hidden sm:inline">View Details</span>
                    </Link>
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-muted" data-testid="compare-note">
              Vehicles marked Coming Soon are not available for sale yet, and their details may change before they
              are. All prices are in Canadian dollars.
            </p>

            {picker && <div className="mt-8">{picker}</div>}
          </>
        )}

        <div className="mt-10">
          <Link href="/inventory" className="btn-secondary" data-testid="compare-back">
            <ArrowLeft size={16} aria-hidden="true" />
            Back to Inventory
          </Link>
        </div>
      </div>
    </div>
  );
}
