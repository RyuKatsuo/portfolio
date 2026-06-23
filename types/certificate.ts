export const certificateCategories = [
  "Full Stack Development",
  "Backend Development",
  "Frontend Development",
  "Mobile Development",
  "Programming Fundamentals",
] as const;

export type CertificateCategory =
  (typeof certificateCategories)[number];

export interface Certificate {
  slug: string;
  title: string;
  issuer: string;
  issuedAt: string;
  category: CertificateCategory;
  shortLabel: string;
  description: string;
  skills: string[];

  image: string;

  images?: string[];

  credentialId?: string;
  credentialUrl?: string;
  featured?: boolean;
}