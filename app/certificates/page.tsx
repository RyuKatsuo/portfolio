import type { Metadata } from "next";
import CertificatesPage from "@/components/pages/certificates";
import { certificateCategories, type CertificateCategory } from "@/types/certificate";

export const metadata: Metadata = {
  title: "Certificates | Ananda Andreas",
  description: "Certificates and learning achievements of Ananda Andreas.",
};

interface PageProps {
  searchParams: Promise<{
    category?: string | string[];
  }>;
}

function parseCategory(value?: string | string[]): CertificateCategory | undefined {
  const category = Array.isArray(value) ? value[0] : value;

  return certificateCategories.find((item) => item === category);
}

export default async function Page({ searchParams }: PageProps) {
  const params = await searchParams;
  const activeCategory = parseCategory(params.category);

  return <CertificatesPage activeCategory={activeCategory} />;
}
