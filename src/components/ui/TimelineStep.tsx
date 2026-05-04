"use client";

import clsx from "clsx";
import { motion, useReducedMotion } from "motion/react";

type TimelineStepProps = {
  active?: boolean;
  index: number;
  text: string;
};

export function TimelineStep({ active = false, index, text }: TimelineStepProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.li
      className="relative flex gap-4 md:block"
      animate={{
        opacity: active ? 1 : 0.48,
        y: active || reduceMotion ? 0 : 10,
      }}
      transition={{ duration: 0.28 }}
    >
      <div
        className={clsx(
          "relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border text-sm font-semibold ring-8 ring-white transition md:mx-auto",
          active
            ? "border-simple-blue bg-simple-blue text-white shadow-[0_18px_45px_rgba(37,99,255,0.24)]"
            : "border-simple-blue/20 bg-white text-simple-blue shadow-[0_18px_45px_rgba(37,99,255,0.12)]",
        )}
      >
        {index + 1}
      </div>
      <p
        className={clsx(
          "pt-2 text-base leading-7 transition md:mt-6 md:pt-0 md:text-center",
          active ? "font-semibold text-simple-charcoal" : "font-medium text-simple-muted",
        )}
      >
        {text}
      </p>
    </motion.li>
  );
}
