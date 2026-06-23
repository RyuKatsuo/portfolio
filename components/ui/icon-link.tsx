import Link from "next/link";
import type { ReactNode } from "react";

type LinkIconProps = {
  type: "link";
  href: string;
  label: string;
  children: ReactNode;
  className?: string;
  target?: string;
};

type EmailIconProps = {
  type: "email";
  email: string;
  label: string;
  children: ReactNode;
  className?: string;
};

type IconLinkProps = LinkIconProps | EmailIconProps;

export function IconLink(props: IconLinkProps) {
  const baseClassName =
    "inline-flex size-10 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-card hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

  if (props.type === "email") {
    return (
      <a
        href={`mailto:${props.email}`}
        aria-label={props.label}
        title={props.label}
        className={`${baseClassName} ${props.className ?? ""}`}
      >
        {props.children}
      </a>
    );
  }

  return (
    <Link
      href={props.href}
      aria-label={props.label}
      title={props.label}
      target={props.target}
      className={`${baseClassName} ${props.className ?? ""}`}
    >
      {props.children}
    </Link>
  );
}