import { ExternalLink } from "@/components/ui/ExternalLink";
import { Section } from "@/components/ui/Section";
import { Screens } from "@/components/work/Screens";
import { otherWork, products } from "@/data/projects";

export function MoreWork() {
  return (
    <Section id="more-work" title="Also delivered" intro="Two more client systems in use, and some smaller and earlier work.">
      <div className="grid gap-x-12 gap-y-14 md:grid-cols-2">
        {products.map((p) => (
          <article key={p.name}>
            <Screens shots={p.shots ?? []} sizes="(min-width: 1280px) 590px, (min-width: 768px) 46vw, 92vw" />
            <h3 className="title mt-6 text-2xl">{p.name}</h3>
            <p className="mt-1 text-ash">{p.kind}</p>
            <p className="mt-3">{p.body}</p>
            {p.link && (
              <p className="mt-4">
                <ExternalLink href={p.link.href}>{p.link.label}</ExternalLink>
              </p>
            )}
          </article>
        ))}
      </div>
      <ul className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {otherWork.map((w) => (
          <li key={w.name} className="panel flex flex-col">
            <h3 className="title text-xl">{w.name}</h3>
            <p className="mt-1 text-[0.95rem] text-ash">{w.stack ? `${w.kind}, ${w.stack}` : w.kind}</p>
            <p className="mt-4">{w.body}</p>
            {w.link && (
              <p className="mt-auto pt-5">
                <ExternalLink href={w.link.href}>
                  {w.link.label}
                  <span className="sr-only"> of {w.name}</span>
                </ExternalLink>
              </p>
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}
