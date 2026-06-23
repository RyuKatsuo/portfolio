import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { IconLink } from "@/components/ui/icon-link";
import {
  DownloadIcon,
  GithubIcon,
  LinkedinIcon,
  LocationIcon,
  MailIcon,
} from "@/components/ui/icons";
import { portfolio } from "@/data/portfolio";

export function HeroSection({ githubUrl, linkedinUrl, email }: { githubUrl: string; linkedinUrl: string; email: string }) {
  return (
    <section className="relative overflow-hidden pb-16 pt-16 sm:pb-20 sm:pt-20 lg:pb-24 lg:pt-24">
      <div className="pointer-events-none absolute right-[8%] top-[18%] -z-10 size-[28rem] rounded-full bg-primary/5 blur-[110px]" />

      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
          <div className="max-w-[640px]">
            <Badge className="px-3 py-1.5">{portfolio.eyebrow}</Badge>

            <h1 className="mt-9 text-[clamp(3.15rem,6.1vw,5.2rem)] font-bold leading-[0.94] tracking-[-0.055em] text-foreground">
              {portfolio.nameLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h1>

            <p className="mt-7 text-[clamp(1.65rem,2.8vw,2.2rem)] font-semibold tracking-[-0.035em] text-[#b8b6ff]">
              {portfolio.role}
            </p>

            <p className="mt-6 max-w-[610px] text-base leading-7 text-muted-foreground sm:text-[17px]">
              {portfolio.description}
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/projects" className="sm:min-w-40">
                View My Projects
              </ButtonLink>
              <ButtonLink
                href={portfolio.cvUrl}
                target="_blank"
                rel="noreferrer"
                variant="secondary"
                icon={<DownloadIcon className="size-4" />}
                className="sm:min-w-40"
              >
                Download CV
              </ButtonLink>
            </div>

            <div className="mt-9 flex items-center gap-2">
              <IconLink
                type="link"
                href={githubUrl}
                label="GitHub"
              >
                <GithubIcon />
              </IconLink>
              <IconLink
                type="link"
                href={linkedinUrl}
                label="LinkedIn"
              >
                <LinkedinIcon />
              </IconLink>
              <IconLink
                type="email"
                email={email}
                label="Email"
              >
                <MailIcon className="size-5" />
              </IconLink>
            </div>
          </div>

          <div className="mx-auto w-full max-w-[430px] lg:mx-0 lg:justify-self-end">
            <div className="relative rounded-[18px] border border-primary/25 bg-card p-2 shadow-[0_25px_80px_rgba(0,0,0,0.35)]">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[12px] bg-[#080811]">
                <Image
                  src={portfolio.photoUrl}
                  alt="Portrait of Ananda Andreas Dharma Shadana"
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 430px"
                  className="object-cover object-top"
                />

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/30 via-transparent to-primary/[0.04]" />

                <Badge dot className="absolute left-0 top-4 rounded-l-none">
                  {portfolio.availability}
                </Badge>

                <Badge
                  icon={<LocationIcon className="size-4 text-[#b8b6ff]" />}
                  className="absolute bottom-4 right-0 rounded-r-none"
                >
                  {portfolio.location}
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
