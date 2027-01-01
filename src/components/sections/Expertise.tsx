import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { disciplines } from "@/data/expertise";

export function Expertise() {
  return (
    <Section id="expertise" title="What I bring to a team" intro="Each discipline points to work that proves it.">
      <ul className="grid gap-5 md:grid-cols-2">
        {disciplines.map((d) => (
          <li key={d.name} className="panel flex flex-col">
            <h3 className="title text-2xl">{d.name}</h3>
            <p className="mt-3">{d.statement}</p>
            <p className="mt-4 mb-5 text-ash">{d.tools.join(", ")}</p>
            <p className="mt-auto border-t border-line pt-4 text-[0.95rem] text-ash">
              Proof:{" "}
              {d.proof.href ? (
                <Link href={d.proof.href} className="link text-plaster">
                  {d.proof.text}
                </Link>
              ) : (
                <span className="text-plaster">{d.proof.text}</span>
              )}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
