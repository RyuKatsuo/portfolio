import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { CertificatesContent } from "@/components/sections/certificates/certificates-content";
import { CertificatesHeader } from "@/components/sections/certificates/certificates-header";
import { certificates } from "@/data/certificates";
import { portfolio } from "@/data/portfolio";
import type { CertificateCategory } from "@/types/certificate";

interface CertificatesPageProps {
  activeCategory?: CertificateCategory;
}

export default function CertificatesPage({ activeCategory }: CertificatesPageProps) {
  const filteredCertificates = activeCategory
    ? certificates.filter((certificate: { category: CertificateCategory }) => certificate.category === activeCategory)
    : certificates;

  return (
    <main id="top" className="min-h-screen overflow-x-hidden bg-background">
      <Navbar
        activePage="certificates"
        cvUrl={portfolio.cvUrl}
      />
      <CertificatesHeader />
      <CertificatesContent certificates={filteredCertificates} activeCategory={activeCategory} />
      <Footer githubUrl={portfolio.links.github} linkedinUrl={portfolio.links.linkedin} />
    </main>
  );
}
