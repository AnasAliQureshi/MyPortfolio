import { Section } from "@/components/ui/Section";
import { steps } from "@/data/process";

export function Process() {
  return (
    <Section id="process" title="How I work" intro="From the first conversation to the thousandth invoice, in six steps.">
      <ol className="grid gap-x-12 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {steps.map((step, i) => (
          <li key={step.title} className="flex flex-col border-t-2 border-khata pt-6">
            <h3 className="title text-2xl">
              <span className="text-ember tabular-nums">{i + 1}.</span> {step.title}
            </h3>
            <p className="mt-3 mb-4">{step.body}</p>
            <p className="mt-auto text-[0.95rem] text-ash">You get: {step.output.charAt(0).toLowerCase() + step.output.slice(1)}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
