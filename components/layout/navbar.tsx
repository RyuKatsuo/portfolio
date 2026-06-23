import Link from "next/link";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { DownloadIcon, MenuIcon } from "@/components/ui/icons";

interface NavbarProps {
  activePage?: "home" | "projects" | "certificates";
  cvUrl: string;
}

const navigation = [
  { label: "Home", href: "/", key: "home" },
  { label: "Projects", href: "/projects", key: "projects" },
  { label: "Certificates", href: "/certificates", key: "certificates" },
] as const;

export function Navbar({ activePage = "home", cvUrl }: NavbarProps) {
  return (
    <header className="pt-5 sm:pt-6 relative z-[999]">
      <Container>
        <nav className="flex min-h-14 items-center justify-between rounded-full border border-border bg-background/75 px-3 shadow-[0_12px_40px_rgba(0,0,0,0.16)] backdrop-blur-xl sm:px-5">
          <div className="hidden items-center gap-1 md:flex">
            {navigation.map((item) => {
              const isActive = item.key === activePage;

              return (
                <Link
                  key={item.key}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`rounded-full px-4 py-2 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
                    isActive
                      ? "bg-[#30303d] font-semibold text-[#c7c5ff]"
                      : "text-muted-foreground hover:bg-card hover:text-foreground"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <Link href="/" className="px-2 font-mono text-xs font-semibold tracking-[0.08em] text-foreground md:hidden">
            AAD
          </Link>

          <div className="flex items-center gap-2">
            <ButtonLink
              href={cvUrl}
              target="_blank"
              rel="noreferrer"
              className="hidden min-h-9 rounded-full px-5 text-xs sm:inline-flex"
            >
              Download CV
            </ButtonLink>

            <details className="group md:hidden">
              <summary className="flex size-10 cursor-pointer list-none items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-card-hover focus-visible:outline-2 focus-visible:outline-ring">
                <MenuIcon className="size-5" />
                <span className="sr-only">Open navigation</span>
              </summary>

              <div className="absolute right-0 top-12 z-50 w-56 rounded-2xl border border-border bg-card p-2 shadow-2xl">
                {navigation.map((item) => (
                  <Link
                    key={item.key}
                    href={item.href}
                    className="block rounded-xl px-4 py-3 text-sm text-muted-foreground hover:bg-card-hover hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </details>
          </div>
        </nav>
      </Container>
    </header>
  );
}
