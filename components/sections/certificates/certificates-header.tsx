import { Container } from "@/components/ui/container";
import { PageHeading } from "@/components/ui/page-heading";

export function CertificatesHeader() {
  return (
    <section className="pb-10 pt-16 sm:pb-14 sm:pt-20 lg:pt-24">
      <Container>
        <PageHeading
          title="Certificates"
          description="A curated collection of technical achievements, showcasing continuous learning and proficiency in modern software engineering practices."
        />
      </Container>
    </section>
  );
}
