import type { Certificate, CertificateCategory } from "@/types/certificate";
import { Container } from "@/components/ui/container";
import { CertificateFilters } from "@/components/sections/certificates/certificate-filters";
import { CertificateGrid } from "@/components/sections/certificates/certificate-grid";

interface CertificatesContentProps {
  certificates: Certificate[];
  activeCategory?: CertificateCategory;
}

export function CertificatesContent({ certificates, activeCategory }: CertificatesContentProps) {
  return (
    <section className="pb-24 sm:pb-28">
      <Container>
        <CertificateFilters activeCategory={activeCategory} />
        <div className="mt-12 sm:mt-16">
          <CertificateGrid certificates={certificates} />
        </div>
      </Container>
    </section>
  );
}
