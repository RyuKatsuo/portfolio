import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CertificateDetailPage from "@/components/pages/certificate-detail";
import { certificates, getCertificateBySlug } from "@/data/certificates";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return certificates.map((certificate) => ({ slug: certificate.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const certificate = getCertificateBySlug(slug);

  if (!certificate) {
    return { title: "Certificate Not Found" };
  }

  return {
    title: `${certificate.title} | Ananda Andreas`,
    description: certificate.description,
  };
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const certificate = getCertificateBySlug(slug);

  if (!certificate) {
    notFound();
  }

  return <CertificateDetailPage certificate={certificate} />;
}
