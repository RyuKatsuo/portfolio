interface TechnologyBadgeProps {
  children: string;
}

export function TechnologyBadge({ children }: TechnologyBadgeProps) {
  return (
    <span className="inline-flex min-h-8 items-center justify-center rounded-full border border-border bg-card px-4 py-1.5 font-mono text-[11px] tracking-[0.08em] text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground">
      {children}
    </span>
  );
}
