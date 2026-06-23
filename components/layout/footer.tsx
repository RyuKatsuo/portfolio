import Link from "next/link";
import { Container } from "@/components/ui/container";
import { ArrowUpIcon } from "@/components/ui/icons";

interface FooterProps {
  githubUrl: string;
  linkedinUrl: string;
}

export function Footer({ githubUrl, linkedinUrl }: FooterProps) {
  return (
    <footer className="border-t border-border bg-[#0e0e15] py-8">
      <Container className="flex flex-col gap-5 font-mono text-[10px] tracking-[0.08em] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Built with precision by Ananda Andreas.</p>

        <div className="flex flex-wrap items-center gap-5">
          <Link href={githubUrl} target="_blank" rel="noreferrer" className="transition-colors hover:text-foreground">
            GitHub
          </Link>
          <Link href={linkedinUrl} target="_blank" rel="noreferrer" className="transition-colors hover:text-foreground">
            LinkedIn
          </Link>
          <Link href="#top" className="inline-flex items-center gap-1 transition-colors hover:text-foreground">
            Back to Top <ArrowUpIcon className="size-3" />
          </Link>
        </div>
      </Container>
    </footer>
  );
}
