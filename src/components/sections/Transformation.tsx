"use client";

import clsx from "clsx";
import Image from "next/image";
import {
  BarChart3,
  Database,
  MessageCircle,
  Settings2,
  ShoppingBag,
  UsersRound,
} from "lucide-react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import type { MotionValue } from "motion/react";
import { useRef, useState } from "react";
import { Container } from "@/components/layout/Container";
import { transformationSteps } from "@/lib/constants";

const modules = [
  { label: "Dados", icon: Database, scattered: [-48, -154], final: [0, -108], point: [50, 28] },
  { label: "Pedidos", icon: ShoppingBag, scattered: [214, -106], final: [150, -48], point: [74, 42] },
  { label: "Equipes", icon: UsersRound, scattered: [218, 102], final: [150, 66], point: [74, 62] },
  { label: "Processos", icon: Settings2, scattered: [44, 160], final: [0, 116], point: [50, 74] },
  { label: "Indicadores", icon: BarChart3, scattered: [-218, 102], final: [-150, 66], point: [26, 62] },
  { label: "Mensagens", icon: MessageCircle, scattered: [-218, -48], final: [-150, -48], point: [26, 42] },
] as const;

const stateLabels = [
  "Operação dispersa",
  "Conexões incompletas",
  "Módulos em ordem",
  "Fluxos conectados",
  "Clareza operacional",
];

function ModuleNode({
  index,
  label,
  icon: Icon,
  progress,
  reduceMotion,
}: {
  index: number;
  label: string;
  icon: typeof Database;
  progress: MotionValue<number>;
  reduceMotion: boolean;
}) {
  const scattered = modules[index].scattered;
  const final = modules[index].final;
  const nearX = final[0] + (scattered[0] - final[0]) * 0.42;
  const nearY = final[1] + (scattered[1] - final[1]) * 0.42;
  const x = useTransform(
    progress,
    [0, 0.22, 0.5, 0.78, 1],
    reduceMotion ? [final[0], final[0], final[0], final[0], final[0]] : [scattered[0], scattered[0], nearX, final[0], final[0]],
  );
  const y = useTransform(
    progress,
    [0, 0.22, 0.5, 0.78, 1],
    reduceMotion ? [final[1], final[1], final[1], final[1], final[1]] : [scattered[1], scattered[1], nearY, final[1], final[1]],
  );
  const opacity = useTransform(progress, [0, 0.18, 0.72, 1], [0.5, 0.72, 0.92, 1]);
  const scale = useTransform(progress, [0, 0.58, 1], reduceMotion ? [1, 1, 1] : [0.9, 0.97, 1]);

  return (
    <motion.div
      className="absolute left-1/2 top-1/2 z-30 flex w-[118px] -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-lg border border-white/12 bg-white/[0.085] px-3 py-2 text-xs font-semibold text-white shadow-[0_18px_54px_rgba(0,0,0,0.26)] backdrop-blur-xl xl:w-[132px] xl:text-sm"
      style={{ x, y, opacity, scale }}
    >
      <Icon size={16} strokeWidth={1.8} className="shrink-0 text-white/84" />
      <span className="truncate">{label}</span>
    </motion.div>
  );
}

function ConnectionLine({
  index,
  point,
  progress,
  reduceMotion,
}: {
  index: number;
  point: readonly [number, number];
  progress: MotionValue<number>;
  reduceMotion: boolean;
}) {
  const start = 0.18 + index * 0.025;
  const pathLength = useTransform(
    progress,
    [start, 0.5, 0.78],
    reduceMotion ? [1, 1, 1] : [0.04, 0.42, 1],
  );
  const opacity = useTransform(progress, [0.08, 0.42, 0.82], [0.08, 0.28, 0.72]);

  return (
    <motion.line
      x1="50"
      y1="50"
      x2={point[0]}
      y2={point[1]}
      stroke="#2563FF"
      strokeWidth="0.22"
      style={{ pathLength, opacity }}
    />
  );
}

function FlowDot({
  point,
  progress,
}: {
  point: readonly [number, number];
  progress: MotionValue<number>;
}) {
  const opacity = useTransform(progress, [0.52, 0.78, 1], [0, 0.55, 0.95]);
  const cx = useTransform(progress, [0.56, 0.86], [50, point[0]]);
  const cy = useTransform(progress, [0.56, 0.86], [50, point[1]]);

  return <motion.circle cx={cx} cy={cy} r="0.42" fill="#74A2FF" style={{ opacity }} />;
}

export function Transformation() {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const [activeStage, setActiveStage] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const glowOpacity = useTransform(scrollYProgress, [0, 0.55, 1], [0.12, 0.26, 0.42]);
  const hubScale = useTransform(scrollYProgress, [0, 0.7, 1], reduceMotion ? [1, 1, 1] : [0.9, 1, 1.04]);
  const captionOpacity = useTransform(scrollYProgress, [0.62, 0.9], [0.58, 1]);

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    setActiveStage(Math.min(transformationSteps.length - 1, Math.max(0, Math.floor(value * transformationSteps.length))));
  });

  return (
    <section
      ref={ref}
      id="transformacao"
      className="relative scroll-mt-24 bg-simple-charcoal text-white lg:h-[360vh]"
    >
      <div className="relative overflow-hidden py-16 lg:sticky lg:top-[72px] lg:h-[calc(100vh-72px)] lg:py-5">
        <div className="absolute inset-0 angular-grid opacity-16" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_48%,rgba(37,99,255,0.24),transparent_34%)]" />
        <Container className="relative grid h-full min-h-[680px] items-center gap-9 lg:min-h-0 lg:grid-cols-[0.74fr_1.26fr]">
          <div className="min-w-0">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-simple-blue">
              A solução
            </p>
            <h2 className="max-w-xl text-balance text-[2.3rem] font-semibold leading-[1.03] text-white sm:text-5xl lg:text-[clamp(2.1rem,4.35vh,3.05rem)]">
              A simple transforma complexidade em clareza.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-white/62 lg:text-[clamp(0.92rem,1.65vh,1.04rem)]">
              A operação deixa de ser um conjunto de controles soltos e passa a funcionar como uma estrutura clara, conectada e fácil de acompanhar.
            </p>

            <div className="mt-5 grid gap-2">
              {transformationSteps.map((stage, index) => (
                <div
                  key={stage.title}
                  className={clsx(
                    "flex items-center gap-3 rounded-lg border px-3.5 py-2 text-left transition-colors",
                    activeStage === index
                      ? "border-simple-blue/60 bg-simple-blue text-white shadow-[0_14px_40px_rgba(37,99,255,0.24)]"
                      : "border-white/10 bg-white/[0.035] text-white/55",
                  )}
                >
                  <span className="font-mono text-xs font-semibold text-white/72">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-[0.11em] sm:text-[13px]">
                    {stage.title}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-3 min-h-[82px] rounded-lg border border-white/10 bg-white/[0.055] p-3.5 backdrop-blur">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-simple-blue">
                Etapa ativa
              </p>
              <p className="mt-2 text-[14px] leading-6 text-white/72">
                {transformationSteps[activeStage].text}
              </p>
            </div>
          </div>

          <div className="relative min-h-[420px] overflow-hidden rounded-lg border border-white/12 bg-[#0A0E16]/82 p-5 shadow-[0_28px_100px_rgba(0,0,0,0.42)] backdrop-blur-xl lg:h-[min(540px,calc(100vh-132px))] lg:min-h-0">
            <div className="absolute inset-0 grid-mask opacity-46" />
            <motion.div
              className="absolute left-1/2 top-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-simple-blue blur-3xl"
              style={{ opacity: glowOpacity }}
            />
            <div className="absolute left-1/2 top-1/2 h-[74%] w-[74%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-simple-blue/14" />
            <div className="absolute left-1/2 top-1/2 h-[52%] w-[52%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10" />

            <svg
              className="absolute inset-0 z-20 h-full w-full"
              aria-hidden="true"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              {modules.map((module, index) => (
                <ConnectionLine
                  key={module.label}
                  index={index}
                  point={module.point}
                  progress={scrollYProgress}
                  reduceMotion={Boolean(reduceMotion)}
                />
              ))}
              {modules.map((module) => (
                <FlowDot key={`${module.label}-pulse`} point={module.point} progress={scrollYProgress} />
              ))}
            </svg>

            <div className="absolute right-5 top-5 z-50 rounded-full border border-white/10 bg-white/[0.07] px-3 py-1 text-xs font-semibold text-white/62 backdrop-blur">
              {stateLabels[activeStage]}
            </div>

            <motion.div
              className="absolute left-1/2 top-1/2 z-40 grid h-24 w-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[24px] border border-white/14 bg-[linear-gradient(145deg,rgba(37,99,255,0.94),rgba(9,14,25,0.9))] shadow-[0_0_70px_rgba(37,99,255,0.42)]"
              style={{ scale: hubScale }}
            >
              <div className="absolute inset-3 rounded-[18px] border border-white/14 bg-white/10" />
              <Image src="/brand/simple-symbol-dark.svg" alt="" width={52} height={52} className="relative" />
            </motion.div>

            {modules.map((module, index) => (
              <ModuleNode
                key={module.label}
                index={index}
                label={module.label}
                icon={module.icon}
                progress={scrollYProgress}
                reduceMotion={Boolean(reduceMotion)}
              />
            ))}

            <motion.div
              className="absolute bottom-5 left-5 right-5 z-50 rounded-lg border border-white/10 bg-[#0F1115]/78 px-4 py-3 text-center backdrop-blur"
              style={{ opacity: captionOpacity }}
            >
              <p className="text-sm font-semibold text-white sm:text-base">
                Menos ruído operacional. Mais visão para decidir.
              </p>
            </motion.div>
          </div>
        </Container>
      </div>
    </section>
  );
}
