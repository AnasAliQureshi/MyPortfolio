import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ExternalLink } from "@/components/ui/ExternalLink";
import type { CaseStudy } from "@/data/projects";

interface Props {
  project: CaseStudy;
  /** Secondary text colour, which depends on the project’s background. */
  muted: string;
  wide?: boolean;
}

export function ProjectIntro({ project, muted, wide = false }: Props) {
  return (
    <div className={wide ? "grid gap-x-16 gap-y-8 lg:grid-cols-[1.1fr_1fr]" : "max-w-xl"}>
      <div>
        <p className={muted}>{project.category}</p>
        <h3 className="display mt-3 text-[clamp(2rem,1.2rem+2.6vw,3.6rem)]">
          <Link href={`/work/${project.slug}`} className="hover:underline hover:decoration-2 hover:underline-offset-[0.14em]">
            {project.name}
          </Link>
        </h3>
        <p className="mt-5 text-lg">{project.summary}</p>
      </div>
      <div className={wide ? "" : "mt-7"}>
        <ul className="border-t border-current/25">
          {project.capabilities.map((c) => (
            <li key={c} className="border-b border-current/25 py-2.5">
              {c}
            </li>
          ))}
        </ul>
        <dl className={`mt-5 grid gap-1.5 text-[0.95rem] ${muted}`}>
          <div>
            <dt className="inline font-medium">Contribution: </dt>
            <dd className="inline">{project.contribution}</dd>
          </div>
          {project.stack && (
            <div>
              <dt className="inline font-medium">Built with: </dt>
              <dd className="inline">{project.stack.join(", ")}</dd>
            </div>
          )}
        </dl>
        <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3 font-medium">
          <Link href={`/work/${project.slug}`} className="link inline-flex min-h-11 items-center gap-2">
            Read the case study <ArrowRight aria-hidden className="size-4" />
            <span className="sr-only">: {project.name}</span>
          </Link>
          {project.links.map((l) => (
            <ExternalLink key={l.href} href={l.href}>
              {l.label}
            </ExternalLink>
          ))}
        </div>
      </div>
    </div>
  );
}
