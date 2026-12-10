import Image from "next/image";
import Link from "next/link";
import { Gauge } from "lucide-react";
import { PhotosComingSoonBadge, StatusBadge } from "./Badges";
import type { ListedVehicle } from "@/lib/inventory";
import { kilometresLabel, priceLabel, vehicleName, vehicleTitle } from "@/lib/vehicle-format";

export function vehicleImageAlt(vehicle: ListedVehicle): string {
  return vehicle.photosComingSoon
    ? `Placeholder image. Photos of the ${vehicleTitle(vehicle)} are coming soon.`
    : vehicleTitle(vehicle);
}

export default function VehicleCard({ vehicle, priority = false }: { vehicle: ListedVehicle; priority?: boolean }) {
  const title = vehicleTitle(vehicle);

  return (
    <article
      data-testid="vehicle-card"
      data-vehicle-id={vehicle.id}
      className="card group relative flex flex-col overflow-hidden transition-shadow hover:shadow-lift"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-surface">
        <Image
          src={vehicle.image}
          alt={vehicleImageAlt(vehicle)}
          fill
          priority={priority}
          sizes="(min-width: 1280px) 400px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <div className="absolute left-3 top-3">
          <StatusBadge status={vehicle.status} />
        </div>
        {vehicle.photosComingSoon && (
          <div className="absolute bottom-3 left-3">
            <PhotosComingSoonBadge />
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-lg font-bold tracking-tight text-ink" data-testid="vehicle-card-title">
          {vehicleName(vehicle)}
        </h3>
        <p className="mt-0.5 min-h-[20px] text-sm text-muted" data-testid="vehicle-card-trim">
          {vehicle.trim ?? ""}
        </p>

        <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
          <li className="inline-flex items-center gap-1.5" data-testid="vehicle-card-km">
            <Gauge size={15} aria-hidden="true" />
            {kilometresLabel(vehicle)}
          </li>
          <li>{vehicle.bodyType}</li>
          {vehicle.drivetrain !== "To be confirmed" && <li>{vehicle.drivetrain}</li>}
        </ul>

        <div className="mt-5 flex flex-1 items-end justify-between gap-3 border-t border-line pt-4">
          <div data-testid="vehicle-card-price">
            {vehicle.price !== null ? (
              <>
                <p className="font-display text-2xl font-extrabold tracking-tight text-ink">{priceLabel(vehicle)}</p>
                <p className="text-xs text-muted">CAD</p>
              </>
            ) : (
              <p className="font-display text-base font-bold text-ink">{priceLabel(vehicle)}</p>
            )}
          </div>
          {/* The link is stretched over the whole card, so the card is one click target. */}
          <Link
            href={`/inventory/${vehicle.id}`}
            aria-label={`View details: ${title}`}
            className="btn-secondary shrink-0 px-4 after:absolute after:inset-0 after:content-['']"
            data-testid="vehicle-card-link"
          >
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}
