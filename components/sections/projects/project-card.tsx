import Image from "next/image";
import Link from "next/link";
import { CertificateSkillBadge } from "@/components/ui/certificate-skill-badge";
import { ArrowRightIcon, CalendarIcon, EducationIcon } from "@/components/ui/icons";
import { Project } from "@/types/project";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#263044] bg-[#111a2a] shadow-[0_18px_50px_rgba(0,0,0,0.14)] transition-all duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-[0_24px_60px_rgba(0,0,0,0.24)]">
      <Link href={`/projects/${project.slug}`} className="relative block aspect-[16/9] overflow-hidden bg-[#171721]">
        <Image
          src={project.image}
          alt={`Preview of ${project.title} project`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.025]"
        />
        <span className="absolute right-3 top-3 rounded-sm border border-white/10 bg-[#11131c]/85 px-2 py-1 font-mono text-[8px] uppercase tracking-[0.15em] text-[#d8d8e5] backdrop-blur-md">
          {project.shortLabel}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <h2 className="text-lg font-semibold leading-snug tracking-[-0.02em] text-[#ebeaf3]">
          <Link href={`/projects/${project.slug}`} className="transition-colors hover:text-primary-hover">
            {project.title}
          </Link>
        </h2>

        <div className="mt-2 flex items-center gap-1.5 text-[11px] text-muted-foreground">
          <EducationIcon className="size-3.5" />
          <span>{project.issuer}</span>
        </div>

        <div className="mt-5 flex items-center gap-1.5 font-mono text-[9px] tracking-[0.08em] text-[#85899a]">
          <CalendarIcon className="size-3" />
          <span>Period: {project.issuedAt}</span>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.skills.map((skill) => (
            <CertificateSkillBadge key={skill}>{skill}</CertificateSkillBadge>
          ))}
        </div>

        <Link
          href={`/projects/${project.slug}`}
          className="mt-6 inline-flex min-h-10 items-center justify-center gap-2 rounded-md border border-[#273146] bg-[#111a29] px-4 text-[10px] font-medium text-[#e7e7ef] transition-colors hover:border-primary/35 hover:bg-[#172237] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          View Project
          <ArrowRightIcon className="size-3.5" />
        </Link>
      </div>
    </article>
  );
}
