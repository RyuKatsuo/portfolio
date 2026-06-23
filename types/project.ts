export const projectCategories = [
  "Full Stack Development",
]

export type ProjectCategory = (typeof projectCategories)[number];

export interface Project {
 slug: string;
   title: string;
   issuer: string;
   issuedAt: string;
   category: ProjectCategory;
   shortLabel: string;
   description: string;
   skills: string[];
 
   image: string;
 
   images?: string[];
 
   credentialId?: string;
   credentialUrl?: string;
   featured?: boolean;
}