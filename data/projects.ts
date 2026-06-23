import type { Project } from "@/types/project";

export const projects: Project[] = [
  {
    slug: "atlas-warna-emas-indonesia",
    title: "Atlas Warna Emas Indonesia",
    issuer: "Qbit",
    issuedAt: "Dec 2025 - Jun 2026",
    category: "Full Stack Development",
    shortLabel: "Internship",
    description:
      "Contributed to the development of Atlas Warna Emas Indonesia, a web-based platform used by more than 5,000 registered users. Developed and maintained frontend and backend features using Next.js and NestJS while collaborating closely with developers and QA teams to improve application quality and user experience.",
    skills: [
      "Next.js",
      "NestJS",
      "TypeScript",
      "PostgreSQL",
      "REST API",
      "Full Stack Development",
    ],

    image: "/images/projects/atlas.webp",

    images: [
      "/images/projects/atlas.webp",
      "/images/projects/atlas-content.webp",
    ],

    credentialId: "",
    credentialUrl: "",
    featured: true,
  },
  {
    slug: "gercepin-admin-dashboard",
    title: "Web Admin Dashboard",
    issuer: "Digicraft Syakeera Ventures",
    issuedAt: "Jul 2025 - Sep 2025",
    category: "Full Stack Development",
    shortLabel: "Fulltime",

    description:
      "Designed and developed a comprehensive admin dashboard for monitoring mobile application operations. Built responsive web interfaces with Laravel and React while ensuring accurate data synchronization between mobile applications and centralized management systems.",

    skills: [
      "Laravel",
      "React",
      "MySQL",
      "REST API",
      "Admin Dashboard",
      "Full Stack Development",
    ],

    image: "/images/projects/gercepin.webp",

    images: [
      "/images/projects/gercepin.webp",
      "/images/projects/gercepin-content.webp",
    ],

    credentialId: "",
    credentialUrl: "",
    featured: true,
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}