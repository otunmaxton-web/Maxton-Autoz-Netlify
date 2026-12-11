import Image from "next/image";
import type { ListedVehicle } from "@/lib/inventory";
import { vehicleTitle } from "@/lib/vehicle-format";

/**
 * A vehicle's main photo. It fills its frame, so the parent must be
 * `relative` and have a fixed shape (for example `aspect-[4/3]`).
 *
 * Until a real photo has been supplied, a plain "Photos coming soon" panel is
 * shown instead of a picture, so a stand-in image is never presented as the
 * vehicle itself.
 */
export default function VehiclePhoto({
  vehicle,
  src = vehicle.image,
  sizes,
  priority = false,
  compact = false,
  onDark = false,
  className = "",
}: {
  vehicle: ListedVehicle;
  /** Which of the vehicle's photos to show. The main photo unless given. */
  src?: string;
  sizes: string;
  priority?: boolean;
  /** For small frames: shows the caption only. */
  compact?: boolean;
  onDark?: boolean;
  className?: string;
}) {
  if (vehicle.photosComingSoon) {
    return (
      <div
        className={`absolute inset-0 flex flex-col items-center justify-center px-3 text-center ${
          onDark ? "bg-white/5" : "bg-surface"
        }`}
        data-testid="photos-coming-soon"
      >
        {!compact && (
          <span
            aria-hidden="true"
            className={`font-display text-2xl font-extrabold uppercase leading-none tracking-tight sm:text-3xl ${
              onDark ? "text-white/15" : "text-ink/10"
            }`}
          >
            {vehicle.make}
          </span>
        )}
        <span
          className={`font-semibold uppercase ${
            compact ? "text-[10px] leading-snug tracking-[0.08em]" : "mt-3 text-[11px] tracking-[0.16em]"
          } ${onDark ? "text-white/60" : "text-muted"}`}
        >
          Photos coming soon
        </span>
      </div>
    );
  }

  const photo = (
    <Image
      src={src}
      alt={vehicleTitle(vehicle)}
      fill
      priority={priority}
      sizes={sizes}
      className={`object-cover ${className}`}
    />
  );

  // A photo that was saved lying on its side is turned upright (see .photo-turned in globals.css).
  if (vehicle.sidewaysPhotos.includes(src)) {
    return (
      <span className="photo-frame absolute inset-0">
        <span className="photo-turned">{photo}</span>
      </span>
    );
  }
  return photo;
}
