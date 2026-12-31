import Image from "next/image";
import { Drift } from "@/components/work/Drift";
import { FloorPlan } from "@/components/work/FloorPlan";
import { PageMap } from "@/components/work/PageMap";
import { ProjectIntro } from "@/components/work/ProjectIntro";
import { getCaseStudy } from "@/data/projects";

function project(slug: string) {
  const found = getCaseStudy(slug);
  if (!found) throw new Error(`Unknown project: ${slug}`);
  return found;
}

export function Work() {
  const hospital = project("hospital-erp");
  const accounts = project("superaccounts");
  const poultry = project("poultry-erp");
  const recovery = project("innodb-recovery");
  const [saHome] = accounts.shots;
  const [stock, purchases] = poultry.shots;

  return (
    <section id="work" aria-labelledby="work-title">
      <div className="border-t border-line bg-ink-2 py-24 md:py-32">
        <div className="shell">
          <h2 id="work-title" className="display text-section max-w-4xl">
            Four systems, and what it took to build them.
          </h2>
          <article className="mt-20 grid gap-14 md:mt-28">
            <FloorPlan />
            <ProjectIntro project={hospital} muted="text-ash" wide />
          </article>
        </div>
      </div>

      <article className="overflow-hidden bg-[#0f3553] py-24 md:py-36">
        <div className="shell grid items-center gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
          <ProjectIntro project={accounts} muted="text-[#a9c7dd]" />
          {saHome && (
            <Drift by={36} className="lg:-mr-[22vw]">
              <Image
                src={saHome.src}
                alt={saHome.alt}
                placeholder="blur"
                sizes="(min-width: 1024px) 70vw, 100vw"
                className="rounded-md shadow-[0_40px_80px_-20px_rgb(0_0_0/0.55)]"
              />
            </Drift>
          )}
        </div>
      </article>

      <article className="bg-paper py-24 text-graphite md:py-36">
        <div className="shell grid items-center gap-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-20">
          {stock && purchases && (
            <div className="relative max-lg:order-2 lg:pr-10 lg:pb-32">
              <Drift by={14}>
                <Image
                  src={stock.src}
                  alt={stock.alt}
                  placeholder="blur"
                  sizes="(min-width: 1024px) 52vw, 100vw"
                  className="rounded-md shadow-[0_30px_60px_-25px_rgb(28_33_34/0.55)]"
                />
              </Drift>
              <Drift by={52} className="absolute right-0 bottom-0 hidden w-[58%] lg:block">
                <Image
                  src={purchases.src}
                  alt={purchases.alt}
                  placeholder="blur"
                  sizes="32vw"
                  className="rounded-md shadow-[0_30px_60px_-20px_rgb(28_33_34/0.65)]"
                />
              </Drift>
              <p className="mt-4 text-sm text-slate lg:absolute lg:bottom-8 lg:left-0 lg:mt-0 lg:max-w-[38%]">
                Real screens, invented data. No customer records are shown.
              </p>
            </div>
          )}
          <ProjectIntro project={poultry} muted="text-slate" />
        </div>
      </article>

      <article className="bg-ink py-24 md:py-36">
        <div className="shell grid gap-14">
          <div>
            <PageMap />
            <p className="mt-4 max-w-2xl text-sm text-ash">
              Every square is a 16 KB page of a real database file from a MySQL server that was killed on purpose. The
              tool found the red ones and rebuilt all 5,000 rows.
            </p>
          </div>
          <ProjectIntro project={recovery} muted="text-ash" wide />
        </div>
      </article>
    </section>
  );
}
