"use client";

import { ArrowRight, Download, Layers } from "lucide-react";
import { animate, useMotionValue } from "motion/react";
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
  const stage = useRef<HTMLDivElement>(null);
  const { mode, giveUp } = useSceneMode();
  const [active, setActive] = useState<ModuleId>("ledger");
  const [inside, setInside] = useState(false);
  const [visible, setVisible] = useState(true);
  const [ready, setReady] = useState(false);
  const separation = useMotionValue(0);

  const live = ready && mode !== "poster";

  useEffect(() => {
    const controls = animate(separation, inside ? 1 : 0, { duration: 1.3, ease: "easeInOut" });
    return () => controls.stop();
  }, [inside, separation]);

  useEffect(() => {
    if (!stage.current) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry?.isIntersecting ?? true));
    io.observe(stage.current);
    return () => io.disconnect();
  }, []);

  const current = modules.find((m) => m.id === active) ?? modules[0]!;
  const still = (shown: boolean) =>
    `object-contain transition-opacity duration-700 ${shown && !live ? "" : "opacity-0"}`;

  return (
    <section aria-label="Introduction" className="shell pt-16">
      <div className="grid gap-x-10 gap-y-8 py-10 lg:h-[clamp(31rem,calc(100svh-4rem),50rem)] lg:grid-cols-12 lg:pt-3 lg:pb-5">
        <div className="rise self-center lg:col-span-5">
          <h1 className="display text-hero">I build the systems businesses run on.</h1>
          <p className="mt-[clamp(1rem,2.6svh,1.75rem)] max-w-[34rem] text-[1.0625rem] text-ash xl:text-lg">
            <strong className="font-semibold text-plaster">{profile.name}</strong>, full-stack software engineer,
            technical lead and project manager. 8+ years of ERP, SaaS and accounting software, deployed in 30+ firms
            from sugar mills to a hospital.
          </p>
          <div className="mt-[clamp(1.25rem,3.2svh,2rem)] flex flex-wrap gap-3">
            <ButtonLink href="/#contact">
              Let’s work together <ArrowRight aria-hidden className="size-4" />
            </ButtonLink>
            <ButtonLink href="/#work" look="outline">
              Explore my work
            </ButtonLink>
          </div>
          <ul className="mt-[clamp(1rem,2.6svh,1.75rem)] flex flex-wrap gap-x-6 gap-y-3 text-[0.95rem] text-ash">
            <li>
              <a href={profile.resume} download className="link inline-flex items-center gap-1.5">
                <Download aria-hidden className="size-3.5" /> Resume
              </a>
            </li>
            <li><ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink></li>
            <li><ExternalLink href={profile.github}>GitHub</ExternalLink></li>
          </ul>
        </div>

        <div className="flex min-h-0 min-w-0 flex-col lg:col-span-7">
          <div ref={stage} className="relative aspect-[1.45] touch-pan-y lg:aspect-auto lg:min-h-0 lg:grow">
            <Image
              src={poster}
              alt="Architect’s model of a business: a warehouse, weighbridge, shop, hospital and a row of bars, each connected by a red thread to a stack of red cloth-bound ledgers in the centre"
              fill
              priority
              sizes="(min-width: 1024px) 58vw, 100vw"
              className={still(!inside)}
            />
            <Image src={layersPoster} alt="" fill sizes="(min-width: 1024px) 58vw, 100vw" className={still(inside)} />
            {mode !== "poster" && (
              <ErrorBoundary fallback={null}>
                <div className={`absolute inset-0 transition-opacity duration-700 ${ready ? "" : "opacity-0"}`}>
                  <Scene
                    active={active}
                    onSelect={setActive}
                    separation={separation}
                    shadows={mode === "live"}
                    running={visible}
                    onReady={() => setReady(true)}
                    onTooSlow={giveUp}
                  />
                </div>
              </ErrorBoundary>
            )}
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-line pt-3">
            <div role="group" aria-label="Explore the model" className="flex flex-wrap">
              {modules.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  aria-pressed={!inside && m.id === active}
                  onClick={() => {
                    setActive(m.id);
                    setInside(false);
                  }}
                  className="min-h-10 rounded-[3px] px-2.5 text-[0.95rem] lg:px-1.5 lg:text-sm xl:px-2.5 xl:text-[0.95rem] text-ash transition-colors hover:text-plaster aria-pressed:bg-ink-3 aria-pressed:text-plaster"
                >
                  {m.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              aria-pressed={inside}
              onClick={() => setInside((v) => !v)}
              className="inline-flex min-h-10 items-center gap-2 rounded-[3px] border border-current/40 px-3 text-sm font-medium transition-colors hover:border-current"
            >
              <Layers aria-hidden className="size-4" /> {inside ? "Close up" : "See inside"}
            </button>
          </div>
          <div aria-live="polite" className="mt-2 text-[0.95rem] leading-snug text-ash sm:min-h-[2.7rem]">
            {inside ? (
              <ul className="grid gap-x-6 gap-y-3 sm:grid-cols-3">
                {layers.map((layer, i) => (
                  <li key={layer.title}>
                    <span className="font-medium text-plaster">{["Top", "Middle", "Base"][i]}:</span> {layer.short}
                  </li>
                ))}
              </ul>
            ) : (
              <p>
                {current.caption}{" "}
                <Link href={current.link.href} className="link whitespace-nowrap text-plaster">
                  {current.link.label}
                </Link>
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
