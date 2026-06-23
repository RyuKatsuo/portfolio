import Link from "next/link";
import { certificateCategories, type CertificateCategory } from "@/types/certificate";

interface CertificateFiltersProps {
  activeCategory?: CertificateCategory;
}

function categoryHref(category?: CertificateCategory) {
  return category ? `/certificates?category=${encodeURIComponent(category)}` : "/certificates";
}

export function CertificateFilters({ activeCategory }: CertificateFiltersProps) {
  const filters: Array<{ label: string; value?: CertificateCategory }> = [
    { label: "All" },
    ...certificateCategories.map((category) => ({ label: category, value: category })),
  ];

  return (
    <nav aria-label="Certificate categories" className="overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      <div className="flex min-w-max justify-start gap-2 sm:justify-center">
        {filters.map((filter) => {
          const isActive = filter.value === activeCategory || (!filter.value && !activeCategory);

          return (
            <Link
              key={filter.label}
              href={categoryHref(filter.value)}
              scroll={false}
              aria-current={isActive ? "page" : undefined}
              className={`rounded-full border px-4 py-2 text-[11px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
                isActive
                  ? "border-primary/50 bg-[#c1bfff] font-semibold text-[#171720]"
                  : "border-border bg-card text-muted-foreground hover:border-primary/30 hover:text-foreground"
              }`}
            >
              {filter.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
