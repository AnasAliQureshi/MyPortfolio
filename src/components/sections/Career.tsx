import { Section } from "@/components/ui/Section";
import { education, roles } from "@/data/career";

const row = "grid gap-x-12 gap-y-4 border-t border-line py-9 lg:grid-cols-12";

export function Career() {
  const latestFirst = [...roles].sort((a, b) => b.start - a.start);
  return (
    <Section
      id="career"
      title="I learned this trade inside working businesses"
      intro={
        <p>
          My first clients were traders who needed to know what was in stock and who owed them money. Then I spent five
          years inside a hospital, building the system it ran on. Today I lead projects and teams, and I still build.
        </p>
      }
    >
      <ol>
        {latestFirst.map((role) => (
          <li key={role.title} className={row}>
            <p className="text-lg text-ash tabular-nums lg:col-span-2">
              {role.start} to {role.end ?? "present"}
            </p>
            <div className="lg:col-span-5">
              <h3 className="title text-2xl">{role.title}</h3>
              <p className="mt-1 text-ash">{role.organisation}</p>
              <p className="mt-4 text-lg">{role.body}</p>
            </div>
            <ul className="grid list-disc content-start gap-2.5 pl-5 marker:text-ember lg:col-span-5">
              {role.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </li>
        ))}
        <li className={row}>
          <p className="text-lg text-ash tabular-nums lg:col-span-2">{education.year}</p>
          <div className="lg:col-span-10">
            <h3 className="title text-2xl">{education.degree}</h3>
            <p className="mt-1 text-ash">{education.school}</p>
          </div>
        </li>
      </ol>
    </Section>
  );
}
