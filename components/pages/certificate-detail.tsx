import Link from "next/link";
import type { Certificate } from "@/types/certificate";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button-link";
import { CertificateSkillBadge } from "@/components/ui/certificate-skill-badge";
import { ExternalLinkIcon } from "@/components/ui/icons";
import { CertificateGallery } from "@/components/sections/certificates/certificate-gallery";
import { portfolio } from "@/data/portfolio";

interface CertificateDetailPageProps {
  certificate: Certificate;
}

export default function CertificateDetailPage({
  certificate,
}: CertificateDetailPageProps) {
  const galleryImages =
    certificate.images && certificate.images.length > 0
      ? certificate.images
      : [certificate.image];

  return (
    <main id="top" className="min-h-screen bg-background">
      <Navbar
        activePage="certificates"
        cvUrl={portfolio.cvUrl}
      />

      <section className="py-14 sm:py-20">
        <Container className="max-w-5xl">
          <Link
            href="/certificates"
            className="font-mono text-[11px] text-muted-foreground transition-colors hover:text-foreground"
          >
            ← Back to Certificates
          </Link>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
            <CertificateGallery
              title={certificate.title}
              images={galleryImages}
            />

            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-primary-hover">
                {certificate.category}
              </span>

              <h1 className="mt-3 text-3xl font-bold tracking-[-0.04em] text-foreground sm:text-4xl">
                {certificate.title}
              </h1>

              <p className="mt-3 text-sm text-muted-foreground">
                {certificate.issuer} · {certificate.issuedAt}
              </p>

              {certificate.credentialId ? (
                <p className="mt-2 font-mono text-[11px] text-muted-foreground">
                  Credential ID: {certificate.credentialId}
                </p>
              ) : null}

              <p className="mt-7 text-sm leading-7 text-muted-foreground">
                {certificate.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {certificate.skills.map((skill) => (
                  <CertificateSkillBadge key={skill}>
                    {skill}
                  </CertificateSkillBadge>
                ))}
              </div>

              {certificate.credentialUrl ? (
                <ButtonLink
                  href={certificate.credentialUrl}
                  target="_blank"
                  rel="noreferrer"
                  icon={<ExternalLinkIcon className="size-4" />}
                  className="mt-8"
                >
                  View Credential
                </ButtonLink>
              ) : null}
            </div>
          </div>
        </Container>
      </section>

      <Footer
        githubUrl={portfolio.links.github}
        linkedinUrl={portfolio.links.linkedin}
      />
    </main>
  );
}