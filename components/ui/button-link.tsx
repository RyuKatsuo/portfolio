import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

interface ButtonLinkProps extends ComponentProps<typeof Link> {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  icon?: ReactNode;
}

const variants = {
  primary:
    "border-primary/50 bg-[#b8b6ff] text-[#171720] shadow-[0_10px_30px_rgba(99,102,241,0.24)] hover:bg-[#c7c5ff]",
  secondary:
    "border-border bg-[#272731] text-foreground hover:border-primary/30 hover:bg-card-hover",
  ghost:
    "border-transparent bg-transparent text-muted-foreground hover:bg-card hover:text-foreground",
};

export function ButtonLink({
  children,
  variant = "primary",
  icon,
  className = "",
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border px-6 text-sm font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${variants[variant]} ${className}`}
      {...props}
    >
      {icon}
      {children}
    </Link>
  );
}
