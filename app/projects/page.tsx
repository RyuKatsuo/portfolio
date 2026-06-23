import ProjectsPage from "@/components/pages/projects";
import { projectCategories, ProjectCategory } from "@/types/project";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects | Ananda Andreas",
  description: "Projects and work experience of Ananda Andreas.",
};

interface PageProps {
  searchParams: Promise<{
    category?: string | string[];
  }>;
}

function parseCategory(value?: string | string[]): ProjectCategory | undefined {
  const projectCategory = Array.isArray(value) ? value[0] : value;

  return projectCategories.find((item) => item === projectCategory);
}

export default async function Page({ searchParams }: PageProps) {
  const params = await searchParams;
  const activeCategory = parseCategory(params.category);

  return <ProjectsPage activeCategory={activeCategory} />;
}
