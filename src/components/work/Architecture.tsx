import type { CaseStudy } from "@/data/projects";

/** Three bands tied together by the red thread, echoing the layers of the hero model. */
export function Architecture({ layers }: { layers: CaseStudy["architecture"] }) {
  return (
    <ol className="relative grid gap-3 before:absolute before:inset-y-6 before:left-[1.4rem] before:w-[3px] before:bg-khata">
      {layers.map(({ layer, parts }) => (
        <li key={layer} className="relative grid gap-4 rounded-lg bg-ink-2 p-5 pl-14 md:grid-cols-[10rem_1fr] md:items-center md:p-7 md:pl-16">
          <span aria-hidden className="absolute top-7 left-[1.05rem] size-3.5 rounded-full bg-ember md:top-1/2 md:-translate-y-1/2" />
          <h3 className="title text-xl">{layer}</h3>
          <ul className="flex flex-wrap gap-2">
            {parts.map((part) => (
              <li key={part} className="rounded-[3px] bg-ink-3 px-3.5 py-2 text-[0.95rem]">
                {part}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}
