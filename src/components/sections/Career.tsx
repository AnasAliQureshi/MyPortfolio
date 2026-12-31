import { TIMELINE_START, clients, education, roles, type Role } from "@/data/career";
import { GrowBar } from "./GrowBar";

const currentYear = new Date().getFullYear();
const years = Array.from({ length: currentYear - TIMELINE_START + 1 }, (_, i) => TIMELINE_START + i);
const line = (year: number) => year - TIMELINE_START + 1;

function RoleEntry({ role }: { role: Role }) {
  return (
    <li
      className="lg:col-[var(--from)/var(--to)]"
      style={{ "--from": line(role.start), "--to": line(role.end ?? currentYear + 1) } as React.CSSProperties}
    >
      <GrowBar />
      <div className="max-w-2xl pt-5 lg:pr-8">
        <p className="tabular-nums text-slate">
          {role.start} to {role.end ?? "present"}
        </p>
        <h3 className="title mt-1 text-2xl">{role.title}</h3>
        <p className="text-slate">{role.organisation}</p>
        <p className="mt-4 text-lg">{role.body}</p>
        <ul className="mt-4 grid gap-2 text-slate">
          {role.points.map((point) => (
            <li key={point} className="border-l-2 border-khata/40 pl-4">
              {point}
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

export function Career() {
  return (
    <section id="career" aria-labelledby="career-title" className="bg-paper py-24 text-graphite md:py-32">
      <div className="shell">
        <div className="grid gap-x-20 gap-y-10 lg:grid-cols-[6fr_5fr]">
          <h2 id="career-title" className="display text-section">
            I learned this trade inside working businesses.
          </h2>
          <div className="grid content-end gap-5 text-lg">
            <p>
              My first clients were traders and distributors who needed to know what was in stock and who owed them
              money. Then I spent five years inside a hospital, building the system it ran on and
              supporting the people who used it every day.
            </p>
            <p>
              That shaped how I work. I start with how the business operates, design the data so the figures agree, and
              only then write code. Today I lead projects and teams at Alphinex Solutions, and I still build.
            </p>
          </div>
        </div>

        <div className="mt-20 md:mt-28">
          <ol
            aria-hidden
            className="hidden border-b border-slate/40 pb-2 tabular-nums text-slate lg:grid lg:grid-cols-[repeat(var(--n),minmax(0,1fr))]"
            style={{ "--n": years.length } as React.CSSProperties}
          >
            {years.map((y) => (
              <li key={y}>{y}</li>
            ))}
          </ol>
          <ol
            className="grid gap-y-14 pt-6 lg:grid-cols-[repeat(var(--n),minmax(0,1fr))]"
            style={{ "--n": years.length } as React.CSSProperties}
          >
            {roles.map((role) => (
              <RoleEntry key={role.title} role={role} />
            ))}
          </ol>
        </div>

        <div className="mt-20 grid gap-x-20 gap-y-12 border-t border-slate/40 pt-10 lg:grid-cols-[8fr_3fr]">
          <div>
            <h3 className="text-slate">Among the 30+ firms running these systems</h3>
            <ul className="title mt-4 flex flex-wrap gap-x-8 gap-y-2 text-[clamp(1.35rem,1rem+1.4vw,2.1rem)]">
              {clients.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-slate">Education</h3>
            <p className="title mt-4 text-xl">{education.degree}</p>
            <p className="mt-1 text-slate">
              {education.school}, {education.year}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
