import Link from "next/link";
import type { ReactNode } from "react";

const looks = {
  primary: "bg-khata text-white hover:bg-khata-deep",
  onRed: "bg-plaster text-graphite hover:bg-white",
  outline: "border border-current/40 hover:border-current",
} as const;

export const buttonClass = (look: keyof typeof looks) =>
  `inline-flex min-h-12 items-center justify-center gap-2.5 rounded-[3px] px-6 font-medium transition-colors duration-200 ${looks[look]}`;

interface ButtonLinkProps {
  href: string;
  look?: keyof typeof looks;
  download?: boolean;
  children: ReactNode;
}

export function ButtonLink({ href, look = "primary", download, children }: ButtonLinkProps) {
  if (href.startsWith("/") && !download) {
    return (
      <Link href={href} className={buttonClass(look)}>
        {children}
      </Link>
    );
  }
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      className={buttonClass(look)}
      download={download}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
    >
      {children}
    </a>
  );
}
