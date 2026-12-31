"use client";

import { Plus } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { disciplines } from "@/data/expertise";

export function Expertise() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="expertise" aria-labelledby="expertise-title" className="bg-ink py-24 md:py-32">
      <div className="shell grid gap-x-20 gap-y-12 lg:grid-cols-[4fr_8fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 id="expertise-title" className="display text-section">
            What I bring to a team
          </h2>
          <p className="mt-6 max-w-sm text-lg text-ash">No percentages. Each discipline points to work that proves it.</p>
        </div>
        <ul className="border-t border-line">
          {disciplines.map((d, i) => {
            const expanded = open === i;
            return (
              <li key={d.name} className="border-b border-line">
                <h3>
                  <button
                    type="button"
                    id={`discipline-${i}`}
                    aria-expanded={expanded}
                    aria-controls={`discipline-panel-${i}`}
                    onClick={() => setOpen(expanded ? null : i)}
                    className={`title flex w-full items-center justify-between gap-6 py-5 text-left text-[clamp(1.35rem,1.1rem+1.1vw,2rem)] transition-colors hover:text-plaster ${expanded ? "text-plaster" : "text-ash"}`}
                  >
                    {d.name}
                    <Plus
                      aria-hidden
                      className={`size-6 shrink-0 transition-transform duration-300 ${expanded ? "rotate-45 text-ember" : ""}`}
                    />
                  </button>
                </h3>
                <div
                  id={`discipline-panel-${i}`}
                  role="region"
                  aria-labelledby={`discipline-${i}`}
                  inert={!expanded}
                  className={`grid transition-[grid-template-rows,opacity] duration-400 ease-out-soft motion-reduce:transition-none ${expanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                >
                  <div className="overflow-hidden">
                    <div className="grid gap-x-12 gap-y-6 pb-8 md:grid-cols-2">
                      <div>
                        <p className="text-lg">{d.statement}</p>
                        <p className="mt-4 text-ash">
                          See it in:{" "}
                          {d.proof.href ? (
                            <Link href={d.proof.href} className="link text-plaster">
                              {d.proof.text}
                            </Link>
                          ) : (
                            <span className="text-plaster">{d.proof.text}</span>
                          )}
                        </p>
                      </div>
                      <ul className="columns-2 gap-6 text-ash">
                        {d.tools.map((t) => (
                          <li key={t} className="break-inside-avoid pb-1.5">
                            {t}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
