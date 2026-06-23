import type { Certificate } from "@/types/certificate";

export const certificates: Certificate[] = [
  {
    slug: "coding-camp-dbs-foundation",
    title: "Coding Camp by DBS Foundation",
    issuer: "Dicoding Indonesia",
    issuedAt: "Feb 2025 - Jul 2025",
    category: "Full Stack Development",
    shortLabel: "Full Stack",
    description:
      "An intensive learning program covering frontend and backend web development, software engineering practices, and final project development.",
    skills: ["JavaScript", "React", "Node.js", "Express.js", "PostgreSQL", "REST API"],

    image: "/images/certificates/coding-camp.webp",

    images: [
      "/images/certificates/coding-camp.webp",
      "/images/certificates/coding-camp-report.webp",
    ],

    credentialId: "",
    credentialUrl: "",
    featured: true,
  },
  {
    slug: "bootcamp-binar-academy",
    title: "Bootcamp Binar Academy Full Stack Web Development",
    issuer: "Binar Academy",
    issuedAt: "Mar 2024 - Aug 2024",
    category: "Full Stack Development",
    shortLabel: "Full Stack",
    description:
      "Completed a 6-month Full-Stack Web Development Bootcamp at Binar Academy, covering the end-to-end web development lifecycle from software development fundamentals and database design to building RESTful APIs with Express.js and modern frontend applications with React.js. The program also included authentication with JWT, API documentation using Swagger, testing, deployment, and collaborative software development practices.",
    skills: ["JavaScript", "React.js", "Node.js", "Express.js", "PostgreSQL", "REST API", "JWT Authentication", "Swagger Documentation", "Testing", "Deployment"],
    image: "/images/certificates/binar.webp",
    images: [
      "/images/certificates/binar.webp",
      "/images/certificates/binar-report-1.webp",
      "/images/certificates/binar-report-2.webp",
    ],
    credentialId: "",
    credentialUrl: "",
    featured: true,
  },
];

export function getCertificateBySlug(slug: string) {
  return certificates.find((certificate) => certificate.slug === slug);
}
