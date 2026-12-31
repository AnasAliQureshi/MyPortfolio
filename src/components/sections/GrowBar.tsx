"use client";

import { motion } from "motion/react";

export function GrowBar() {
  return (
    <motion.div
      aria-hidden
      className="h-3 origin-left bg-khata"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 1 }}
      transition={{ duration: 1.1, ease: [0.2, 0.7, 0.2, 1] }}
    />
  );
}
