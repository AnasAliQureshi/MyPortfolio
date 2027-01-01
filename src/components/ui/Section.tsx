import type { ReactNode } from "react";

interface Props {
  id: string;
  title: string;
  intro?: ReactNode;
  children: ReactNode;
}

/** Every home page section shares this frame, so headings, gutters and spacing always line up. */
export function Section({ id, title, intro, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="shell">
      <div className="border-t border-line py-20 md:py-28">
        <div className="grid items-end gap-x-12 gap-y-4 lg:grid-cols-12">
          <h2 id={`${id}-title`} className="display text-section lg:col-span-7">
            {title}
          </h2>
          {intro && <div className="text-lg text-ash lg:col-span-5">{intro}</div>}
        </div>
        <div className="mt-12 md:mt-16">{children}</div>
      </div>
    </section>
  );
}
