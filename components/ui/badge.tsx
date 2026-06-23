import type { HTMLAttributes, ReactNode } from "react";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  children: ReactNode;
  dot?: boolean;
  icon?: ReactNode;
}

export function Badge({
  children,
  dot = false,
  icon,
  className = "",
  ...props
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-lg border border-border bg-card/90 px-3 py-2 font-mono text-[10px] tracking-[0.1em] text-foreground shadow-lg backdrop-blur-md sm:text-[11px] ${className}`}
      {...props}
    >
      {dot ? <span className="size-2 rounded-full bg-emerald-400" /> : null}
      {icon}
      {children}
    </span>
  );
}
