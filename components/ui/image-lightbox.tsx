"use client";

import Image from "next/image";
import { useEffect } from "react";
import { GalleryNavigationButton } from "@/components/ui/gallery-navigation-button";

interface ImageLightboxProps {
  isOpen: boolean;
  images: string[];
  currentIndex: number;
  title: string;
  onClose: () => void;
  onPrevious: () => void;
  onNext: () => void;
}

export function ImageLightbox({
  isOpen,
  images,
  currentIndex,
  title,
  onClose,
  onPrevious,
  onNext,
}: ImageLightboxProps) {
  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }

      if (event.key === "ArrowLeft" && images.length > 1) {
        onPrevious();
      }

      if (event.key === "ArrowRight" && images.length > 1) {
        onNext();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [
    images.length,
    isOpen,
    onClose,
    onNext,
    onPrevious,
  ]);

  if (!isOpen) {
    return null;
  }

  const activeImage = images[currentIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${title} image preview`}
      className="fixed inset-0 z-[999] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-8"
      onClick={onClose}
    >
      <button
        type="button"
        aria-label="Close image preview"
        onClick={event => {
          event.stopPropagation();
          onClose();
        }}
        className={[
          "absolute right-4 top-4 z-20 inline-flex size-10",
          "items-center justify-center rounded-full",
          "border border-white/15 bg-white/10 text-white",
          "transition-colors hover:bg-white/20",
          "focus-visible:outline-none focus-visible:ring-2",
          "focus-visible:ring-white",
          "sm:right-8 sm:top-8",
        ].join(" ")}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="size-5"
        >
          <path
            d="M6 6l12 12M18 6L6 18"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      </button>

      <div
        className="relative flex h-full w-full max-w-7xl items-center justify-center"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="relative h-[80vh] w-full">
          <Image
            src={activeImage}
            alt={`${title} preview ${currentIndex + 1}`}
            fill
            priority
            sizes="100vw"
            className="object-contain"
          />
        </div>

        {images.length > 1 ? (
          <>
            <GalleryNavigationButton
              direction="previous"
              onClick={onPrevious}
              className="absolute left-0 sm:left-4"
            />

            <GalleryNavigationButton
              direction="next"
              onClick={onNext}
              className="absolute right-0 sm:right-4"
            />
          </>
        ) : null}

        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full border border-white/10 bg-black/60 px-3 py-1.5 font-mono text-[11px] text-white backdrop-blur-md">
          {currentIndex + 1} / {images.length}
        </div>
      </div>
    </div>
  );
}