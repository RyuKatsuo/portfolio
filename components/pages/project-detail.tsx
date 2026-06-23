import Link from "next/link";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button-link";
import { ExternalLinkIcon } from "@/components/ui/icons";
import { portfolio } from "@/data/portfolio";
import { Project } from "@/types/project";
import { ProjectGallery } from "../sections/projects/project-gallery";
import { CertificateSkillBadge } from "../ui/certificate-skill-badge";

interface ProjectDetailPageProps {
  project: Project;
}

export default function ProjectDetailPage({
  project,
}: ProjectDetailPageProps) {
  const galleryImages =
    project.images && project.images.length > 0
      ? project.images
      : [project.image];

  return (
    <main id="top" className="min-h-screen bg-background">
      <Navbar
        activePage="projects"
        cvUrl={portfolio.cvUrl}
      />

      <section className="py-14 sm:py-20">
        <Container className="max-w-5xl">
          <Link
            href="/projects"
            className="font-mono text-[11px] text-muted-foreground transition-colors hover:text-foreground"
          >
            ← Back to Projects
          </Link>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
            <ProjectGallery
              title={project.title}
              images={galleryImages}
            />

            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-primary-hover">
                {project.category}
              </span>

              <h1 className="mt-3 text-3xl font-bold tracking-[-0.04em] text-foreground sm:text-4xl">
                {project.title}
              </h1>

              <p className="mt-3 text-sm text-muted-foreground">
                {project.issuer} · {project.issuedAt}
              </p>

              {project.credentialId ? (
                <p className="mt-2 font-mono text-[11px] text-muted-foreground">
                  Credential ID: {project.credentialId}
                </p>
              ) : null}

              <p className="mt-7 text-sm leading-7 text-muted-foreground">
                {project.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.skills.map((skill) => (
                  <CertificateSkillBadge key={skill}>
                    {skill}
                  </CertificateSkillBadge>
                ))}
              </div>

              {project.credentialUrl ? (
                <ButtonLink
                  href={project.credentialUrl}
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