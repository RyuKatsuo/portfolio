import { Container } from "@/components/ui/container";
import { TechnologyBadge } from "@/components/ui/technology-badge";
import { portfolio } from "@/data/portfolio";

export function TechStackSection() {
  return (
    <section aria-label="Technology stack" className="pb-10 sm:pb-12">
      <Container>
        <div className="border-t border-border pt-10">
          <div className="flex flex-wrap items-center justify-center gap-3">
            {portfolio.technologies.map((technology) => (
              <TechnologyBadge key={technology}>{technology}</TechnologyBadge>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
