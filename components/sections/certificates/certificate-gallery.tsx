"use client";

import Image from "next/image";
import { useCallback, useState } from "react";
import { GalleryNavigationButton } from "@/components/ui/gallery-navigation-button";
import { ImageLightbox } from "@/components/ui/image-lightbox";

interface CertificateGalleryProps {
  title: string;
  images: string[];
}

export function CertificateGallery({
  title,
  images,
}: CertificateGalleryProps) {
  const validImages = images.filter(Boolean);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const showPrevious = useCallback(() => {
    setCurrentIndex((current) =>
      current === 0 ? validImages.length - 1 : current - 1,
    );
  }, [validImages.length]);

  const showNext = useCallback(() => {
    setCurrentIndex((current) =>
      current === validImages.length - 1 ? 0 : current + 1,
    );
  }, [validImages.length]);

  const closeLightbox = useCallback(() => {
    console.log("closeLightbox called");
    setIsLightboxOpen(false);
  }, []);

  if (validImages.length === 0) {
    return (
      <div className="flex aspect-[16/10] items-center justify-center rounded-2xl border border-border bg-card text-sm text-muted-foreground">
        Image is not available
      </div>
    );
  }

  const activeImage = validImages[currentIndex];

  return (
    <>
      <div>
        <div className="group relative aspect-[16/10] overflow-hidden rounded-2xl border border-border bg-card">
          <Image
            src={activeImage}
            alt={`${title} image ${currentIndex + 1}`}
            fill
            priority
            sizes="(min-width: 1024px) 55vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />

          <button
            type="button"
            aria-label={`Open ${title} image preview`}
            onClick={() => setIsLightboxOpen(true)}
            className={[
              "absolute inset-0 z-10 flex items-center justify-center",
              "bg-black/0 transition-colors duration-300",
              "group-hover:bg-black/45",
              "focus-visible:bg-black/45",
              "focus-visible:outline-none",
            ].join(" ")}
          >
            <span
              className={[
                "flex translate-y-2 items-center gap-2 rounded-full",
                "border border-white/15 bg-black/60 px-4 py-2",
                "text-xs font-medium text-white opacity-0",
                "backdrop-blur-md transition-all duration-300",
                "group-hover:translate-y-0 group-hover:opacity-100",
                "group-focus-within:translate-y-0",
                "group-focus-within:opacity-100",
              ].join(" ")}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="size-4"
              >
                <path
                  d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
                <circle
                  cx="12"
                  cy="12"
                  r="2.5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
              </svg>

              View image
            </span>
          </button>

          {validImages.length > 1 ? (
            <>
              <GalleryNavigationButton
                direction="previous"
                onClick={(event) => {
                  event.stopPropagation();
                  showPrevious();
                }}
                className="absolute left-3 top-1/2 z-20 -translate-y-1/2"
              />

              <GalleryNavigationButton
                direction="next"
                onClick={(event) => {
                  event.stopPropagation();
                  showNext();
                }}
                className="absolute right-3 top-1/2 z-20 -translate-y-1/2"
              />
            </>
          ) : null}

          <div className="absolute bottom-3 right-3 z-20 rounded-full border border-white/10 bg-black/60 px-3 py-1.5 font-mono text-[10px] text-white backdrop-blur-md">
            {currentIndex + 1} / {validImages.length}
          </div>
        </div>

        {validImages.length > 1 ? (
          <div className="mt-4 flex gap-3 overflow-x-auto pb-2">
            {validImages.map((image, index) => {
              const isActive = index === currentIndex;

              return (
                <button
                  key={`${image}-${index}`}
                  type="button"
                  aria-label={`Show image ${index + 1}`}
                  aria-pressed={isActive}
                  onClick={() => setCurrentIndex(index)}
                  className={[
                    "relative h-16 w-24 shrink-0 overflow-hidden",
                    "rounded-lg border bg-card transition-all",
                    "focus-visible:outline-none focus-visible:ring-2",
                    "focus-visible:ring-primary",
                    isActive
                      ? "border-primary ring-1 ring-primary"
                      : "border-border opacity-60 hover:opacity-100",
                  ].join(" ")}
                >
                  <Image
                    src={image}
                    alt=""
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </button>
              );
            })}
          </div>
        ) : null}
      </div>

      <ImageLightbox
        isOpen={isLightboxOpen}
        images={validImages}
        currentIndex={currentIndex}
        title={title}
        onClose={closeLightbox}
        onPrevious={showPrevious}
        onNext={showNext}
      />
    </>
  );
}