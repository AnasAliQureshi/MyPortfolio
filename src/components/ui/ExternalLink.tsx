import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

export function ExternalLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`link inline-flex items-baseline gap-1 ${className}`}>
      {children}
      <ArrowUpRight aria-hidden className="size-[0.8em] shrink-0 self-center" />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}
