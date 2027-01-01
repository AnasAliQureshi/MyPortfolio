import { Section } from "@/components/ui/Section";
import { ProjectRow } from "@/components/work/ProjectRow";
import { caseStudies } from "@/data/projects";

export function Work() {
  return (
    <Section
      id="work"
      title="Selected work"
      intro="Four systems, from a hospital to a crashed database. Each case study covers the problem, my part and the decisions that mattered."
    >
      <div className="grid gap-20 md:gap-28">
        {caseStudies.map((project) => (
          <ProjectRow key={project.slug} project={project} />
        ))}
      </div>
    </Section>
  );
}
