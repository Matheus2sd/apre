"use client";

import clsx from "clsx";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { networkModules } from "@/lib/constants";

const positions = [
  "left-1/2 top-4 -translate-x-1/2",
  "right-4 top-[24%]",
  "right-8 bottom-[22%]",
  "left-8 bottom-[22%]",
  "left-4 top-[24%]",
];

const connectionPoints = [
  [50, 15],
  [82, 32],
  [78, 73],
  [22, 73],
  [18, 32],
] as const;

export function NetworkVisual({
  className,
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  const reduceMotion = useReducedMotion();
  const lineTransition = { duration: 1.15, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <div
      className={clsx(
        "relative isolate min-h-[430px] overflow-hidden rounded-lg border border-white/12 bg-[#0A0E16]/72 shadow-[0_34px_120px_rgba(0,0,0,0.38)] backdrop-blur-xl",
        compact ? "min-h-[360px]" : "sm:min-h-[560px]",
        className,
      )}
    >
      <div className="absolute inset-0 grid-mask opacity-50" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,rgba(37,99,255,0.34),transparent_42%)]" />
      <div className="absolute left-1/2 top-1/2 h-[76%] w-[76%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-simple-blue/20" />
      <div className="absolute left-1/2 top-1/2 h-[55%] w-[55%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-simple-blue/22" />
      <div className="absolute left-1/2 top-1/2 h-[34%] w-[34%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10" />

      <svg
        className="absolute inset-0 z-10 h-full w-full"
        aria-hidden="true"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <g stroke="rgba(37,99,255,0.58)" strokeWidth="0.22">
          {connectionPoints.map((point, index) => (
            <motion.line
              key={`${point[0]}-${point[1]}`}
              x1="50"
              y1="50"
              x2={point[0]}
              y2={point[1]}
              initial={false}
              animate={reduceMotion ? undefined : { pathLength: [0.92, 1], opacity: [0.72, 1] }}
              transition={{ ...lineTransition, delay: 0.35 + index * 0.12 }}
            />
          ))}
        </g>
        <g fill="#2563FF">
          <circle cx="50" cy="50" r="0.85" />
          {connectionPoints.map((point, index) => (
            <motion.circle
              key={`${point[0]}-${point[1]}-dot`}
              cx={point[0]}
              cy={point[1]}
              r="0.65"
              initial={false}
              animate={reduceMotion ? undefined : { opacity: [0.78, 1], scale: [0.92, 1] }}
              transition={{ duration: 0.45, delay: 0.95 + index * 0.1 }}
            />
          ))}
        </g>
      </svg>

      <motion.div
        className="absolute left-1/2 top-1/2 z-20 grid h-28 w-28 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[28px] border border-white/14 bg-[linear-gradient(145deg,rgba(37,99,255,0.92),rgba(11,19,36,0.88))] shadow-[0_0_70px_rgba(37,99,255,0.5)]"
        initial={false}
        animate={reduceMotion ? undefined : { opacity: [0.92, 1], scale: [0.98, 1] }}
        transition={{ duration: 0.82, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="absolute inset-3 rounded-[22px] border border-white/14 bg-white/10" />
        <Image
          src="/brand/simple-symbol-dark.svg"
          alt=""
          width={58}
          height={58}
          className="relative drop-shadow-[0_12px_30px_rgba(255,255,255,0.18)]"
        />
      </motion.div>

      {networkModules.map((module, index) => {
        const Icon = module.icon;

        return (
          <motion.div
            key={module.label}
            className={clsx(
              "absolute z-30 flex min-w-[104px] items-center gap-2 rounded-full border border-white/14 bg-white/[0.085] px-3 py-2 text-xs font-semibold text-white shadow-[0_18px_60px_rgba(0,0,0,0.24)] backdrop-blur-xl sm:min-w-[132px] sm:gap-3 sm:px-4 sm:py-3 sm:text-sm",
              positions[index],
            )}
            initial={false}
            animate={reduceMotion ? undefined : { opacity: [0.86, 1], scale: [0.98, 1], y: [4, 0] }}
            transition={{ delay: 0.88 + index * 0.12, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <Icon size={18} strokeWidth={1.8} className="text-white/82" />
            {module.label}
          </motion.div>
        );
      })}
    </div>
  );
}
