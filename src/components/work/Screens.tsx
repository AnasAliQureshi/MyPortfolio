"use client";

import Image from "next/image";
import { useState } from "react";
import type { Shot } from "@/data/projects";

interface Props {
  shots: Shot[];
  sizes: string;
  priority?: boolean;
}

/** One framed 16:10 image, always shown whole, with thumbnails when there are more to see. */
export function Screens({ shots, sizes, priority = false }: Props) {
  const [index, setIndex] = useState(0);
  const shot = shots[index] ?? shots[0];
  if (!shot) return null;
  return (
    <figure>
      <div className="overflow-hidden rounded-lg border border-line bg-ink-2">
        <Image
          key={shot.caption}
          src={shot.src}
          alt={shot.alt}
          placeholder="blur"
          priority={priority}
          sizes={sizes}
          className="aspect-[16/10] w-full object-cover object-top"
        />
        <figcaption aria-live="polite" className="border-t border-line px-4 py-3 text-sm text-ash">
          {shot.caption}
        </figcaption>
      </div>
      {shots.length > 1 && (
        <div role="group" aria-label="Choose a screenshot" className="mt-3 grid grid-cols-4 gap-3">
          {shots.map((s, i) => (
            <button
              key={s.caption}
              type="button"
              aria-label={s.caption}
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
              className="overflow-hidden rounded-md border-2 border-line opacity-65 transition hover:opacity-100 aria-pressed:border-ember aria-pressed:opacity-100"
            >
              <Image src={s.src} alt="" sizes="180px" className="aspect-[16/10] w-full object-cover object-top" />
            </button>
          ))}
        </div>
      )}
    </figure>
  );
}
