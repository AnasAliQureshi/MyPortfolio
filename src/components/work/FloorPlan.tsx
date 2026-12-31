"use client";

import { motion, useReducedMotion } from "motion/react";

interface Room {
  name: string;
  /** Grid area on the wide plan. */
  area: string;
}

const rooms: Room[] = [
  { name: "Reception & registration", area: "md:col-[1/5] md:row-[1/4]" },
  { name: "OPD & IPD", area: "md:col-[5/10] md:row-[1/3]" },
  { name: "Laboratory", area: "md:col-[10/13] md:row-[1/3]" },
  { name: "Pharmacy", area: "md:col-[5/8] md:row-[3/6]" },
  { name: "Store & inventory", area: "md:col-[8/13] md:row-[3/5]" },
  { name: "Accounts & finance", area: "md:col-[1/5] md:row-[4/7]" },
  { name: "Warehouse & procurement", area: "md:col-[8/13] md:row-[5/7]" },
  { name: "Roles, permissions & reporting", area: "md:col-[5/8] md:row-[6/7]" },
];

/** The hospital’s modules drawn as the building they run. A diagram, not a screenshot. */
export function FloorPlan() {
  const still = useReducedMotion();
  return (
    <figure>
      <div className="relative">
        <ul className="grid grid-cols-2 border-2 border-plaster/80 md:h-[30rem] md:grid-cols-12 md:grid-rows-6">
          {rooms.map((room) => (
            <li
              key={room.name}
              className={`flex min-h-24 md:min-h-0 items-start border border-plaster/45 p-3 text-[0.95rem] leading-snug transition-colors duration-300 hover:bg-khata md:p-4 md:text-lg ${room.area}`}
            >
              {room.name}
            </li>
          ))}
        </ul>
        <svg
          aria-hidden
          viewBox="0 0 1200 480"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 hidden size-full md:block"
        >
          <motion.path
            d="M0 80 H1060 Q1090 80 1090 105 Q1090 130 1060 130 H560 Q530 130 530 160 V300 Q530 330 500 330 H200"
            fill="none"
            stroke="var(--color-ember)"
            strokeWidth="3"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: still ? 0 : 2.4, ease: "easeInOut" }}
          />
        </svg>
      </div>
      <figcaption className="mt-3 text-sm text-ash">
        The system’s modules drawn as a floor plan. An illustration, not a screenshot.
        <span className="hidden md:inline"> The red thread is one patient visit, from reception to the final bill.</span>
      </figcaption>
    </figure>
  );
}
