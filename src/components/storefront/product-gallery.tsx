"use client";

import Image from "next/image";
import { useMemo, useState } from "react";

export function ProductGallery({
  title,
  imageUrls,
  primaryImageUrl,
}: {
  title: string;
  imageUrls: string[];
  primaryImageUrl: string | null;
}) {
  const gallery = useMemo(() => {
    const images = [...imageUrls];

    if (primaryImageUrl && !images.includes(primaryImageUrl)) {
      images.unshift(primaryImageUrl);
    }

    if (images.length === 0 && primaryImageUrl) {
      images.push(primaryImageUrl);
    }

    return images;
  }, [imageUrls, primaryImageUrl]);

  const [selectedIndex, setSelectedIndex] = useState(0);
  const selectedImage = gallery[selectedIndex] ?? primaryImageUrl;

  return (
    <div className="surface-panel overflow-hidden rounded-[32px]">
      <div className="relative aspect-[4/4.8] bg-[linear-gradient(180deg,rgba(243,231,200,0.98),rgba(216,194,148,0.92))]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.36),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(124,58,237,0.12),transparent_24%)]" />
        {selectedImage ? (
          <Image
            src={selectedImage}
            alt={title}
            fill
            className="object-contain p-6 sm:p-8"
            sizes="(max-width: 1024px) 100vw, 52vw"
            priority
          />
        ) : (
          <div className="absolute inset-0 flex items-end p-8">
            <p className="max-w-[8ch] font-heading text-5xl leading-[0.92] text-[#21180f]">
              {title}
            </p>
          </div>
        )}
      </div>

      {gallery.length > 1 ? (
        <div className="grid grid-cols-4 gap-px border-t border-white/8 bg-white/8">
          {gallery.slice(0, 4).map((imageUrl, index) => (
            <button
              key={`${imageUrl}-${index}`}
              type="button"
              onClick={() => setSelectedIndex(index)}
              className={`relative aspect-square overflow-hidden bg-[linear-gradient(180deg,rgba(243,231,200,0.96),rgba(216,194,148,0.9))] ${
                selectedIndex === index ? "ring-2 ring-inset ring-[var(--color-amethyst-light)]" : ""
              }`}
              aria-label={`View image ${index + 1} for ${title}`}
            >
              <Image
                src={imageUrl}
                alt={title}
                fill
                className="object-contain p-2"
                sizes="25vw"
              />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
