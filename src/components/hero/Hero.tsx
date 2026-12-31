"use client";

import { ArrowRight, Download } from "lucide-react";
import { motion, useMotionValue, useScroll, useTransform } from "motion/react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { ErrorBoundary } from "@/components/ui/ErrorBoundary";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { layers, modules, type ModuleId } from "@/data/modules";
import { profile } from "@/data/profile";
import poster from "../../../public/hero-model.webp";
import layersPoster from "../../../public/hero-model-layers.webp";
import { useSceneMode } from "./useSceneMode";

const Scene = dynamic(() => import("./scene/Scene"), { ssr: false });

export function Hero() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const { mode, giveUp } = useSceneMode();
  const [active, setActive] = useState<ModuleId>("ledger");
  const [visible, setVisible] = useState(true);
  const [ready, setReady] = useState(false);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const still = useMotionValue(0);
  const introOpacity = useTransform(scrollYProgress, [0.06, 0.26], [1, 0]);
  const introVisibility = useTransform(scrollYProgress, (v) => (v > 0.27 ? "hidden" : "visible"));
  const introY = useTransform(scrollYProgress, [0.06, 0.3], [0, -60]);
  const posterOpacity = useTransform(scrollYProgress, [0.36, 0.56], [1, 0]);
  const layersOpacity = useTransform(scrollYProgress, [0.42, 0.62], [0, 1]);

  const live = ready && mode !== "poster";

  useEffect(() => {
    if (!stage.current) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry?.isIntersecting ?? true));
    io.observe(stage.current);
    return () => io.disconnect();
  }, []);

  const current = modules.find((m) => m.id === active) ?? modules[0]!;

  return (
    <section ref={section} aria-label="Introduction" className="relative bg-ink lg:motion-safe:h-[260vh]">
      <div className="relative flex flex-col pt-16 lg:h-svh lg:min-h-[42rem] lg:motion-safe:sticky lg:motion-safe:top-0 lg:overflow-hidden">
        <div
          ref={stage}
          className="relative order-2 mt-6 aspect-[1.39] touch-pan-y lg:absolute lg:inset-y-0 lg:right-0 lg:left-[34%] lg:mt-0 lg:aspect-auto lg:pt-10 lg:pb-24"
        >
          <div className="relative size-full">
            <motion.div
              aria-hidden
              style={{ opacity: layersOpacity }}
              className={`absolute inset-0 hidden ${live ? "" : "lg:motion-safe:block"}`}
            >
              <Image src={layersPoster} alt="" fill sizes="66vw" className="object-contain" />
            </motion.div>
            <motion.div
              style={{ opacity: posterOpacity }}
              className="absolute inset-0 max-lg:!opacity-100 motion-reduce:!opacity-100"
            >
            <Image
              src={poster}
              alt="Architect’s model of a business: a warehouse, weighbridge, shop, hospital and a row of bars, each connected by a red thread to a stack of red cloth-bound ledgers in the centre"
              fill
              priority
              sizes="(min-width: 1024px) 66vw, 100vw"
              className={`object-contain transition-opacity duration-700 ${live ? "opacity-0" : ""}`}
            />
            </motion.div>
            {mode !== "poster" && (
              <ErrorBoundary fallback={null}>
                <div className={`absolute inset-0 transition-opacity duration-700 ${ready ? "" : "opacity-0"}`}>
                  <Scene
                    active={active}
                    onSelect={setActive}
                    separation={mode === "live" ? scrollYProgress : still}
                    shadows={mode === "live"}
                    running={visible}
                    onReady={() => setReady(true)}
                    onTooSlow={giveUp}
                  />
                </div>
              </ErrorBoundary>
            )}
          </div>
        </div>

        <motion.div
          style={{ opacity: introOpacity, y: introY, visibility: introVisibility }}
          className="shell pointer-events-none relative order-1 flex flex-col pt-10 max-lg:!transform-none max-lg:!opacity-100 max-lg:![visibility:visible] motion-reduce:!transform-none motion-reduce:!opacity-100 motion-reduce:![visibility:visible] lg:min-h-0 lg:grow lg:justify-center lg:pt-0 lg:pb-28"
        >
          <div className="rise pointer-events-auto max-w-[43rem]">
            <h1 className="display text-hero">I build the systems businesses run on.</h1>
            <p className="mt-7 max-w-[33rem] text-lg text-ash">
              <strong className="font-semibold text-plaster">{profile.name}</strong>, full-stack software engineer,
              technical lead and project manager. 8+ years of ERP, SaaS and accounting software, deployed in 30+ firms
              from sugar mills to a hospital.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/#contact">
                Let’s work together <ArrowRight aria-hidden className="size-4" />
              </ButtonLink>
              <ButtonLink href="/#work" look="outline">
                Explore my work
              </ButtonLink>
            </div>
            <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-[0.95rem] text-ash">
              <li>
                <a href={profile.resume} download className="link inline-flex items-center gap-1.5">
                  <Download aria-hidden className="size-3.5" /> Resume
                </a>
              </li>
              <li><ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink></li>
              <li><ExternalLink href={profile.github}>GitHub</ExternalLink></li>
            </ul>
          </div>
        </motion.div>

        <motion.div
          style={{ opacity: introOpacity, visibility: introVisibility }}
          className="relative order-3 border-t border-line bg-ink max-lg:!opacity-100 max-lg:![visibility:visible] motion-reduce:!opacity-100 motion-reduce:![visibility:visible] lg:absolute lg:inset-x-0 lg:bottom-0"
        >
          <div className="shell flex flex-col gap-4 py-5 lg:h-24 lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:py-0">
            <div role="group" aria-label="Explore the model" className="-mx-1 flex flex-wrap gap-1">
              {modules.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  aria-pressed={m.id === active}
                  onClick={() => setActive(m.id)}
                  className="min-h-11 rounded-[3px] px-3 text-[0.95rem] text-ash transition-colors hover:text-plaster aria-pressed:bg-ink-3 aria-pressed:text-plaster"
                >
                  {m.label}
                </button>
              ))}
            </div>
            <p aria-live="polite" className="min-h-[4.8rem] max-w-md text-[0.95rem] leading-snug text-ash lg:min-h-0">
              {current.caption}{" "}
              <Link href={current.link.href} className="link whitespace-nowrap text-plaster">
                {current.link.label}
              </Link>
            </p>
          </div>
        </motion.div>

        <motion.ol
          style={{ opacity: layersOpacity }}
          className="shell pointer-events-none absolute inset-0 hidden grid-rows-3 pt-24 pb-32 lg:motion-safe:grid"
        >
          {layers.map((layer) => (
            <li key={layer.title} className="flex max-w-[24rem] flex-col justify-center">
              <h2 className="title text-3xl">{layer.title}</h2>
              <p className="mt-2 text-lg text-ash">{layer.body}</p>
            </li>
          ))}
        </motion.ol>
      </div>

      <ol className="shell grid gap-8 py-14 sm:grid-cols-3 lg:motion-safe:hidden">
        {layers.map((layer) => (
          <li key={layer.title}>
            <h2 className="title text-2xl">{layer.title}</h2>
            <p className="mt-2 text-ash">{layer.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
