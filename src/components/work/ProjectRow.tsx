import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { buttonClass } from "@/components/ui/Button";
import { ExternalLink } from "@/components/ui/ExternalLink";
import type { CaseStudy } from "@/data/projects";
import { Screens } from "./Screens";

export function ProjectRow({ project }: { project: CaseStudy }) {
  return (
    <article className="grid gap-x-12 gap-y-8 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <Screens shots={project.shots} sizes="(min-width: 1280px) 700px, (min-width: 1024px) 56vw, 92vw" />
      </div>
      <div className="lg:col-span-5">
        <h3 className="title text-[clamp(1.6rem,1.2rem+1.4vw,2.25rem)]">
          <Link href={`/work/${project.slug}`} className="hover:underline hover:underline-offset-[0.16em]">
            {project.name}
          </Link>
        </h3>
        <p className="mt-2 text-ash">{project.category}</p>
        <p className="mt-5 text-lg">{project.summary}</p>
        <ul className="mt-6 border-t border-line">
          {project.capabilities.map((c) => (
            <li key={c} className="border-b border-line py-2.5">
              {c}
            </li>
          ))}
        </ul>
        <dl className="mt-5 grid gap-1.5 text-[0.95rem] text-ash">
          <div>
            <dt className="inline">My part: </dt>
            <dd className="inline text-plaster">{project.contribution}</dd>
          </div>
          {project.stack && (
            <div>
              <dt className="inline">Built with: </dt>
              <dd className="inline text-plaster">{project.stack.join(", ")}</dd>
            </div>
          )}
        </dl>
        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Link href={`/work/${project.slug}`} className={buttonClass("outline")}>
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
    </article>
  );
}
