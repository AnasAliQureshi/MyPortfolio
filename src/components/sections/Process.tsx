"use client";

import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";
import { steps } from "@/data/process";

export function Process() {
  const list = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 0.8", "end 0.65"] });
  const drawn = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const across = useTransform(drawn, [0, 0.42], [0, 1]);
  const down = useTransform(drawn, [0.42, 0.58], [0, 1]);
  const back = useTransform(drawn, [0.58, 1], [0, 1]);

  return (
    <section id="process" aria-labelledby="process-title" className="bg-paper-2 py-24 text-graphite md:py-32">
      <div className="shell">
        <h2 id="process-title" className="display text-section max-w-4xl">
          From the first conversation to the thousandth invoice
        </h2>
        <div ref={list} className="relative mt-16 md:mt-24">
          {/* One continuous thread: across the first row, round the corner, back along the second. */}
          <div aria-hidden className="absolute inset-0 hidden *:absolute *:bg-khata lg:block">
            <motion.div className="inset-x-0 top-0 h-1 origin-left" style={{ scaleX: across }} />
            <motion.div className="top-0 right-0 h-1/2 w-1 origin-top" style={{ scaleY: down }} />
            <motion.div className="inset-x-0 top-1/2 h-1 origin-right" style={{ scaleX: back }} />
          </div>
          <motion.div aria-hidden className="absolute inset-y-0 left-0 w-1 origin-top bg-khata lg:hidden" style={{ scaleY: drawn }} />
          <ol className="grid gap-y-12 pl-8 lg:grid-cols-3 lg:grid-rows-[1fr_1fr] lg:gap-0 lg:pl-0">
            {steps.map((step, i) => (
              <li key={step.title} className="lg:pt-10 lg:pr-14 lg:pb-16">
                <h3 className="title text-2xl">
                  <span className="tabular-nums text-khata">{i + 1}.</span> {step.title}
                </h3>
                <p className="mt-3 text-lg">{step.body}</p>
                <p className="mt-3 text-slate">Result: {step.output.charAt(0).toLowerCase() + step.output.slice(1)}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
