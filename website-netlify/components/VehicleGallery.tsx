"use client";

import { useState } from "react";
import Image from "next/image";

/**
 * Large main photo with thumbnails. Thumbnails only appear once a vehicle has
 * more than one photo in its `gallery` list. Anything passed as children
 * (the status and photo labels) is laid over the main photo.
 */
export default function VehicleGallery({
  images,
  alt,
  children,
}: {
  images: string[];
  alt: string;
  children?: React.ReactNode;
}) {
  const [index, setIndex] = useState(0);
  const current = images[index] ?? images[0];

  return (
    <div data-testid="vehicle-gallery">
      <div className="relative aspect-square overflow-hidden rounded-card border border-line bg-surface sm:aspect-[4/3]">
        {/* The whole photo is shown, never cropped. A soft blurred copy fills the space around a tall photo. */}
        <Image
          src={current}
          alt=""
          aria-hidden="true"
          fill
          sizes="96px"
          className="scale-110 object-cover opacity-70 blur-2xl"
        />
        <Image
          src={current}
          alt={alt}
          fill
          priority
          sizes="(min-width: 1024px) 760px, 100vw"
          className="object-contain"
          data-testid="vehicle-main-image"
        />
        {children}
      </div>

      {images.length > 1 && (
        <ul className="mt-3 grid grid-cols-4 gap-3 sm:grid-cols-6" aria-label="Photo gallery">
          {images.map((src, i) => (
            <li key={src}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show photo ${i + 1} of ${images.length}`}
                aria-current={i === index ? "true" : undefined}
                className={`relative block aspect-[4/3] w-full overflow-hidden rounded-lg border ${
                  i === index ? "border-brand ring-2 ring-brand/30" : "border-line hover:border-ink/30"
                }`}
              >
                <Image src={src} alt="" fill sizes="120px" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
