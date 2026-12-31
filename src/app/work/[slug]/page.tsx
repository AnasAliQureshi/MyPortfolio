import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { ButtonLink } from "@/components/ui/Button";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Architecture } from "@/components/work/Architecture";
import { FloorPlan } from "@/components/work/FloorPlan";
import { PageMap } from "@/components/work/PageMap";
import { profile } from "@/data/profile";
import { caseStudies, getCaseStudy, type CaseStudy, type Shot } from "@/data/projects";
import { siteUrl } from "@/lib/site";

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;
export const generateStaticParams = () => caseStudies.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getCaseStudy((await params).slug);
  if (!project) return {};
  const url = `/work/${project.slug}`;
  const title = `${project.name} case study`;
  return {
    title,
    description: project.summary,
    alternates: { canonical: url },
    openGraph: { type: "article", title, description: project.summary, url, siteName: profile.name },
    twitter: { card: "summary_large_image", title, description: project.summary },
  };
}

function Figure({ shot, priority = false }: { shot: Shot; priority?: boolean }) {
  return (
    <figure>
      <Image
        src={shot.src}
        alt={shot.alt}
        placeholder="blur"
        priority={priority}
        sizes="(min-width: 1408px) 1280px, 92vw"
        className="mx-auto max-h-[56rem] w-auto rounded-md"
      />
      <figcaption className="mt-3 text-sm text-ash">{shot.caption}</figcaption>
    </figure>
  );
}

function Lead({ project }: { project: CaseStudy }) {
  if (project.slug === "hospital-erp") return <FloorPlan />;
  if (project.slug === "innodb-recovery") return <PageMap />;
  const [first] = project.shots;
  return first ? <Figure shot={first} priority /> : null;
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const project = getCaseStudy(slug);
  if (!project) notFound();

  const next = caseStudies[(caseStudies.indexOf(project) + 1) % caseStudies.length]!;
  const diagramLead = slug === "hospital-erp" || slug === "innodb-recovery";
  const gallery = diagramLead ? project.shots : project.shots.slice(1);

  return (
    <article className="bg-ink pt-16">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "CreativeWork",
              name: project.name,
              headline: `${project.name}: ${project.category}`,
              description: project.summary,
              url: `${siteUrl}/work/${slug}`,
              creator: { "@type": "Person", "@id": `${siteUrl}/#person`, name: profile.name },
              ...(project.stack && { keywords: project.stack.join(", ") }),
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
                { "@type": "ListItem", position: 2, name: project.name, item: `${siteUrl}/work/${slug}` },
              ],
            },
          ],
        }}
      />

      <header className="shell pt-14 pb-16 md:pt-20">
        <Link href="/#work" className="link text-ash">
          All work
        </Link>
        <h1 className="display mt-6 text-hero">{project.name}</h1>
        <div className="mt-8 grid gap-x-20 gap-y-10 lg:grid-cols-[7fr_5fr]">
          <p className="max-w-2xl text-[clamp(1.2rem,1rem+0.8vw,1.6rem)] leading-snug">{project.summary}</p>
          <dl className="grid content-start gap-3">
            <div className="border-t border-line pt-3">
              <dt className="text-sm text-ash">Type</dt>
              <dd>{project.category}</dd>
            </div>
            <div className="border-t border-line pt-3">
              <dt className="text-sm text-ash">When</dt>
              <dd>{project.years}</dd>
            </div>
            <div className="border-t border-line pt-3">
              <dt className="text-sm text-ash">Contribution</dt>
              <dd>{project.contribution}</dd>
            </div>
            {project.stack && (
              <div className="border-t border-line pt-3">
                <dt className="text-sm text-ash">Built with</dt>
                <dd>{project.stack.join(", ")}</dd>
              </div>
            )}
            {project.links.length > 0 && (
              <div className="border-t border-line pt-3">
                <dt className="sr-only">Links</dt>
                <dd className="flex flex-wrap gap-6">
                  {project.links.map((l) => (
                    <ExternalLink key={l.href} href={l.href}>
                      {l.label}
                    </ExternalLink>
                  ))}
                </dd>
              </div>
            )}
          </dl>
        </div>
      </header>

      <div className="shell pb-20 md:pb-28">
        <Lead project={project} />
        <p className="mt-5 max-w-3xl text-sm text-ash">{project.provenance}</p>
      </div>

      <div className="bg-paper py-20 text-graphite md:py-28">
        <div className="shell grid gap-x-20 gap-y-14 lg:grid-cols-[7fr_5fr]">
          <div className="grid gap-12 text-lg">
            {(
              [
                ["Overview", project.overview],
                ["The challenge", project.challenge],
                ["The solution", project.solution],
              ] as const
            ).map(([heading, body]) => (
              <section key={heading}>
                <h2 className="title text-3xl">{heading}</h2>
                <p className="mt-3 max-w-[62ch]">{body}</p>
              </section>
            ))}
          </div>
          <section className="lg:border-l lg:border-slate/40 lg:pl-12">
            <h2 className="title text-3xl">What I did</h2>
            <ul className="mt-4">
              {project.role.map((r) => (
                <li key={r} className="border-b border-slate/30 py-3">
                  {r}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      <section className="bg-ink-2 py-20 md:py-28">
        <div className="shell">
          <h2 className="display text-section">How it fits together</h2>
          <div className="mt-10">
            <Architecture layers={project.architecture} />
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="shell grid gap-x-20 gap-y-12 lg:grid-cols-[4fr_8fr]">
          <h2 className="display text-section">Decisions that mattered</h2>
          <div className="grid gap-10">
            {project.engineering.map((e) => (
              <div key={e.title} className="border-t border-line pt-6">
                <h3 className="title text-2xl">{e.title}</h3>
                <p className="mt-3 max-w-[62ch] text-lg text-ash">{e.body}</p>
              </div>
            ))}
            {project.code && (
              <figure className="min-w-0">
                <pre
                  tabIndex={0}
                  aria-label={`Code from ${project.code.file}`}
                  className="overflow-x-auto rounded-md bg-ink-3 p-5 text-[0.85rem] leading-relaxed md:p-7"
                >
                  <code>{project.code.source}</code>
                </pre>
                <figcaption className="mt-3 text-sm text-ash">
                  <span className="text-plaster">{project.code.file}</span>. {project.code.caption}
                </figcaption>
              </figure>
            )}
          </div>
        </div>
      </section>

      {gallery.length > 0 && (
        <section aria-label="Screenshots" className="shell grid gap-x-8 gap-y-14 pb-20 md:pb-28 lg:grid-cols-2">
          {gallery.map((shot, i) => (
            <div key={shot.caption} className={i === 0 && gallery.length % 2 ? "lg:col-span-2" : ""}>
              <Figure shot={shot} />
            </div>
          ))}
        </section>
      )}

      <section className="bg-khata py-20 text-white md:py-28">
        <div className="shell grid items-end gap-10 lg:grid-cols-[8fr_auto]">
          <div>
            <h2 className="text-lg">Where it stands</h2>
            <p className="title mt-4 max-w-4xl text-[clamp(1.4rem,1rem+1.6vw,2.4rem)]">{project.outcome}</p>
          </div>
          <ButtonLink href="/#contact" look="onRed">
            Discuss a similar project <ArrowRight aria-hidden className="size-4" />
          </ButtonLink>
        </div>
      </section>

      <nav aria-label="Next case study" className="border-b border-line">
        <Link href={`/work/${next.slug}`} className="group block transition-colors hover:bg-ink-2">
          <span className="shell flex items-center justify-between gap-8 py-14 md:py-20">
            <span>
              <span className="text-ash">Next case study</span>
              <span className="display mt-2 block text-section">{next.name}</span>
            </span>
            <ArrowRight aria-hidden className="size-10 shrink-0 transition-transform duration-300 group-hover:translate-x-2" />
          </span>
        </Link>
      </nav>
    </article>
  );
}
