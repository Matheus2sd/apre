"use client";

import { motion, useReducedMotion } from "motion/react";
import clsx from "clsx";

type FloatingCardProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
};

export function FloatingCard({ children, className, delay = 0 }: FloatingCardProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={clsx(
        "glass absolute rounded-2xl px-4 py-3 text-sm font-semibold text-simple-charcoal",
        className,
      )}
      animate={reduceMotion ? undefined : { y: [0, -10, 0] }}
      transition={{ duration: 5.2, delay, repeat: Infinity, ease: "easeInOut" }}
    >
      {children}
    </motion.div>
  );
}
