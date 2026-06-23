import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { portfolio } from "@/data/portfolio";
import { ProjectsContent } from "../sections/projects/projects-content";
import { Project, ProjectCategory } from "@/types/project";
import { projects } from "@/data/projects";

import { ProjectsHeader } from "../sections/projects/projects-header";

interface ProjectsPageProps {
  activeCategory?: ProjectCategory;
}

export default function ProjectsPage({ activeCategory }: ProjectsPageProps  ) {
  const filteredProjects = activeCategory
    ? projects.filter((project: { category: ProjectCategory }) => project.category === activeCategory)
    : projects;

  return (
    <main id="top" className="min-h-screen overflow-x-hidden bg-background">
      <Navbar
        activePage="projects"
        cvUrl={portfolio.cvUrl}
      />
      <ProjectsHeader />
      <ProjectsContent projects={filteredProjects} activeCategory={activeCategory} />
      <Footer githubUrl={portfolio.links.github} linkedinUrl={portfolio.links.linkedin} />
    </main>
  );
}
