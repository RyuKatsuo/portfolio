import { Container } from "@/components/ui/container";
import { Project, ProjectCategory } from "@/types/project";
import { ProjectFilters } from "./project-filters";
import { ProjectGrid } from "./project-grid";

interface ProjectsContentProps {
  projects: Project[];
  activeCategory?: ProjectCategory;
}

export function ProjectsContent({ projects, activeCategory }: ProjectsContentProps) {
  return (
    <section className="pb-24 sm:pb-28">
      <Container>
        <ProjectFilters activeCategory={activeCategory} />
        <div className="mt-12 sm:mt-16">
          <ProjectGrid projects={projects} />
        </div>
      </Container>
    </section>
  );
}
