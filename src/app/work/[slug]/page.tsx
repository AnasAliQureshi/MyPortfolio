import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { ButtonLink } from "@/components/ui/Button";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Architecture } from "@/components/work/Architecture";
import { PageMap } from "@/components/work/PageMap";
import { Screens } from "@/components/work/Screens";
import { profile } from "@/data/profile";
import { caseStudies, getCaseStudy, } from "@/data/projects";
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

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const project = getCaseStudy(slug);
  if (!project) notFound();

  const next = caseStudies[(caseStudies.indexOf(project) + 1) % caseStudies.length]!;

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

      <header className="shell pt-12 pb-10 md:pt-16">
        <Link href="/#work" className="link text-ash">
          All work
        </Link>
        <h1 className="display mt-5 text-[clamp(2.4rem,1.6rem+3vw,4.25rem)]">{project.name}</h1>
        <p className="mt-6 max-w-3xl text-[clamp(1.2rem,1rem+0.7vw,1.5rem)] leading-snug">{project.summary}</p>
      </header>

      <div className="shell grid gap-x-12 gap-y-10 pb-20 md:pb-24 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <Screens shots={project.shots} priority sizes="(min-width: 1344px) 820px, (min-width: 1024px) 64vw, 92vw" />
        </div>
        <div className="lg:col-span-4">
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
          <p className="mt-6 border-t border-line pt-4 text-sm text-ash">{project.provenance}</p>
        </div>
      </div>

      <div className="shell">
        <div className="grid gap-x-12 gap-y-14 border-t border-line py-20 md:py-24 lg:grid-cols-12">
          <div className="grid content-start gap-12 text-lg lg:col-span-7">
            {(
              [
                ["Overview", project.overview],
                ["The challenge", project.challenge],
                ["The solution", project.solution],
              ] as const
            ).map(([heading, body]) => (
              <section key={heading}>
                <h2 className="title text-3xl">{heading}</h2>
                <p className="mt-3 max-w-[62ch] text-ash">{body}</p>
              </section>
            ))}
          </div>
          <section className="panel self-start lg:col-span-5">
            <h2 className="title text-3xl">What I did</h2>
            <ul className="mt-4">
              {project.role.map((r) => (
                <li key={r} className="border-b border-line py-3 last:border-0 last:pb-0">
                  {r}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      <section className="shell">
        <div className="border-t border-line py-20 md:py-24">
          <h2 className="display text-section">How it fits together</h2>
          <div className="mt-10">
            <Architecture layers={project.architecture} />
            {slug === "innodb-recovery" && (
              <div className="panel mt-12">
                <h3 className="title text-2xl">One damaged file, page by page</h3>
                <p className="mt-3 mb-6 max-w-[62ch] text-ash">
                  Every square is a 16 KB page of the demo database file. The tool found the red ones and rebuilt all
                  5,000 rows from them.
                </p>
                <PageMap />
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="shell">
        <div className="grid gap-x-12 gap-y-12 border-t border-line py-20 md:py-24 lg:grid-cols-12">
          <h2 className="display text-section lg:col-span-5">Decisions that mattered</h2>
          <div className="grid min-w-0 gap-10 lg:col-span-7">
            {project.engineering.map((e) => (
              <div key={e.title} className="border-t border-line pt-6 first:border-0 first:pt-0">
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

      <section className="shell pb-20 md:pb-24">
        <div className="grid items-end gap-10 rounded-lg bg-khata p-6 text-white sm:p-10 lg:grid-cols-[1fr_auto] lg:p-14">
          <div>
            <h2 className="text-lg">Where it stands</h2>
            <p className="title mt-4 max-w-3xl text-[clamp(1.3rem,1.1rem+0.9vw,1.9rem)]">{project.outcome}</p>
          </div>
          <ButtonLink href="/#contact" look="onRed">
            Discuss a similar project <ArrowRight aria-hidden className="size-4" />
          </ButtonLink>
        </div>
      </section>

      <nav aria-label="Next case study" className="border-y border-line">
        <Link href={`/work/${next.slug}`} className="group block transition-colors hover:bg-ink-2">
          <span className="shell flex items-center justify-between gap-8 py-10 md:py-14">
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
