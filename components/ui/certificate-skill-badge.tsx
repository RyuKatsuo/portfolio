interface CertificateSkillBadgeProps {
  children: string;
}

export function CertificateSkillBadge({ children }: CertificateSkillBadgeProps) {
  return (
    <span className="inline-flex items-center rounded-sm bg-[#202b3c] px-2 py-1 font-mono text-[9px] tracking-[0.08em] text-[#d6d8e5]">
      {children}
    </span>
  );
}
