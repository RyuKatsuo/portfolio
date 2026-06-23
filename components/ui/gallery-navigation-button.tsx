import type { ButtonHTMLAttributes } from "react";

interface GalleryNavigationButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  direction: "previous" | "next";
}

export function GalleryNavigationButton({
  direction,
  className = "",
  ...props
}: GalleryNavigationButtonProps) {
  const isPrevious = direction === "previous";

  return (
    <button
      type="button"
      aria-label={isPrevious ? "Previous image" : "Next image"}
      className={[
        "inline-flex size-10 items-center justify-center rounded-full",
        "border border-white/10 bg-black/55 text-white",
        "backdrop-blur-md transition-all duration-200",
        "hover:scale-105 hover:bg-black/75",
        "focus-visible:outline-none focus-visible:ring-2",
        "focus-visible:ring-primary focus-visible:ring-offset-2",
        "focus-visible:ring-offset-background",
        "disabled:pointer-events-none disabled:opacity-40",
        className,
      ].join(" ")}
      {...props}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="size-5"
      >
        <path
          d={
            isPrevious
              ? "M15 18l-6-6 6-6"
              : "M9 6l6 6-6 6"
          }
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}