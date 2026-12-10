"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

const arrow =
  "absolute top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink shadow-card transition-colors duration-200 hover:bg-surface";

/**
 * A vehicle's photos: one large photo on a charcoal frame, with arrows, a
 * counter and thumbnails once the vehicle has more than one photo in its
 * `gallery` list. The whole photo is always shown, never cropped, so tall
 * phone photos and wide photos both work. Photos listed in `sideways` were
 * saved lying on their side and are turned upright.
 */
export default function VehicleGallery({
  images,
  alt,
  sideways = [],
}: {
  images: string[];
  alt: string;
  sideways?: string[];
}) {
  const [index, setIndex] = useState(0);
  const count = images.length;
  const many = count > 1;
  const current = images[index] ?? images[0];
  const holder = (src: string) => (sideways.includes(src) ? "photo-turned" : "absolute inset-0");
  const step = (change: number) => setIndex((value) => (value + change + count) % count);

  // The left and right arrow keys move through the photos while the gallery has focus.
  function onKeyDown(event: React.KeyboardEvent) {
    if (!many) return;
    if (event.key === "ArrowLeft") step(-1);
    if (event.key === "ArrowRight") step(1);
  }

  return (
    <div onKeyDown={onKeyDown} data-testid="vehicle-gallery">
      <div className="photo-frame relative aspect-[4/5] overflow-hidden rounded-card bg-ink sm:aspect-[4/3] lg:aspect-[5/4]">
        <span key={current} className={holder(current)}>
          <Image
            src={current}
            alt={many ? `${alt}, photo ${index + 1} of ${count}` : alt}
            fill
            priority={index === 0}
            sizes="(min-width: 1024px) 760px, 100vw"
            className="object-contain"
            data-testid="vehicle-main-image"
          />
        </span>
        {many && (
          <>
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous photo"
              className={`${arrow} left-3`}
              data-testid="gallery-prev"
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next photo"
              className={`${arrow} right-3`}
              data-testid="gallery-next"
            >
              <ChevronRight size={20} aria-hidden="true" />
            </button>
            <p
              className="absolute bottom-3 right-3 rounded-full bg-ink px-3 py-1 text-xs font-semibold text-white ring-1 ring-white/20"
              aria-hidden="true"
              data-testid="gallery-counter"
            >
              {index + 1} / {count}
            </p>
          </>
        )}
      </div>

      {many && (
        <ul className="mt-3 grid grid-cols-4 gap-3 sm:grid-cols-6" aria-label="Photo gallery">
          {images.map((src, i) => (
            <li key={src}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show photo ${i + 1} of ${count}`}
                aria-current={i === index ? "true" : undefined}
                className={`photo-frame relative block aspect-[4/3] w-full overflow-hidden rounded-lg transition-opacity duration-200 ${
                  i === index ? "ring-2 ring-brand ring-offset-2" : "opacity-70 hover:opacity-100"
                }`}
                data-testid="gallery-thumb"
              >
                <span className={holder(src)}>
                  <Image src={src} alt="" fill sizes="120px" className="object-cover" />
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
