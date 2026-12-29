"use client";

import { motion, useScroll, useTransform } from "motion/react";

/** A live "how far down the page" readout for the header. */
export function ScrollReadout() {
  const { scrollYProgress } = useScroll();
  const percent = useTransform(scrollYProgress, (value) =>
    String(Math.round(value * 100)).padStart(3, "0"),
  );

  return (
    <span aria-hidden="true" className="scroll-readout">
      Scroll <motion.span>{percent}</motion.span>%
    </span>
  );
}
