import Image from "next/image";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { otherWork, products } from "@/data/projects";

export function MoreWork() {
  return (
    <section id="more-work" aria-labelledby="more-work-title" className="border-t border-line bg-ink py-24 md:py-32">
      <div className="shell">
        <h2 id="more-work-title" className="display text-section">
          Also delivered
        </h2>
        <div className="mt-14 grid gap-14 md:grid-cols-[7fr_5fr] md:gap-10 lg:gap-16">
          {products.map((p, i) => (
            <article key={p.name} className={i === 1 ? "md:pt-28" : ""}>
              {p.shot && (
                <Image
                  src={p.shot.src}
                  alt={p.shot.alt}
                  placeholder="blur"
                  sizes={i === 0 ? "(min-width: 768px) 55vw, 100vw" : "(min-width: 768px) 38vw, 100vw"}
                  className="rounded-md"
                />
              )}
              <h3 className="title mt-6 text-2xl">{p.name}</h3>
              <p className="mt-1 text-ash">{p.kind}</p>
              <p className="mt-4 max-w-lg">{p.body}</p>
              {p.link && (
                <p className="mt-4">
                  <ExternalLink href={p.link.href}>{p.link.label}</ExternalLink>
                </p>
              )}
            </article>
          ))}
        </div>

        <ul className="mt-24 border-t border-line">
          {otherWork.map((w) => (
            <li
              key={w.name}
              className="grid gap-x-10 gap-y-1 border-b border-line py-6 md:grid-cols-[4fr_6fr_auto] md:items-baseline"
            >
              <div>
                <h3 className="title text-xl">{w.name}</h3>
                <p className="text-[0.95rem] text-ash">{w.stack ? `${w.kind}, ${w.stack}` : w.kind}</p>
              </div>
              <p className="max-w-xl">{w.body}</p>
              <p className="md:w-20 md:text-right">
                {w.link && (
                  <ExternalLink href={w.link.href}>
                    {w.link.label}
                    <span className="sr-only"> of {w.name}</span>
                  </ExternalLink>
                )}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
