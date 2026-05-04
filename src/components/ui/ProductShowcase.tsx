"use client";

import clsx from "clsx";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { CheckCircle2, CircleDollarSign, Eye, Search, Waypoints } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { easing } from "@/lib/animations";
import { productFlow, productModules, type ProductModule, type ProductTone } from "@/lib/productModules";

const showcaseModules = productModules.filter((module) =>
  ["dashboard", "clientes", "pedidos", "producao", "estoque", "financeiro", "relatorios"].includes(module.key),
);

const benefits = [
  "Módulos conectados",
  "Visão da operação",
  "Decisões com contexto",
];

const toneClass: Record<ProductTone, string> = {
  blue: "bg-blue-50 text-simple-blue",
  green: "bg-emerald-50 text-emerald-700",
  orange: "bg-orange-50 text-orange-700",
  purple: "bg-violet-50 text-violet-700",
  red: "bg-red-50 text-red-700",
};

function ModuleTabs({
  activeKey,
  onSelect,
}: {
  activeKey: string;
  onSelect: (key: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {showcaseModules.map((module) => {
        const Icon = module.icon;
        const active = module.key === activeKey;

        return (
          <button
            key={module.key}
            type="button"
            onClick={() => onSelect(module.key)}
            className={clsx(
              "inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all duration-300",
              active
                ? "border-simple-blue bg-simple-blue text-white shadow-[0_14px_34px_rgba(37,99,255,0.26)]"
                : "border-white/12 bg-white/[0.06] text-white/62 hover:border-simple-blue/35 hover:bg-simple-blue/12 hover:text-white",
            )}
          >
            <Icon size={14} strokeWidth={2} />
            {module.label}
          </button>
        );
      })}
    </div>
  );
}

function OperationalFlow() {
  return (
    <div className="rounded-lg border border-white/10 bg-white/[0.055] p-3.5">
      <p className="text-sm font-semibold text-white">Fluxo operacional</p>
      <div className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1.5 text-sm leading-6 text-white/62">
        {productFlow.map((step, index) => (
          <span key={step.label} className="inline-flex items-center gap-2">
            <span>{step.label}</span>
            {index < productFlow.length - 1 ? <span className="text-simple-blue">→</span> : null}
          </span>
        ))}
      </div>
    </div>
  );
}

function BenefitsList() {
  return (
    <div className="grid gap-2 sm:grid-cols-3">
      {benefits.map((benefit) => (
        <div key={benefit} className="flex items-center gap-3 text-sm font-semibold text-white/76">
          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-simple-blue/24 bg-simple-blue/12 text-simple-blue">
            <CheckCircle2 size={15} strokeWidth={2} />
          </span>
          {benefit}
        </div>
      ))}
    </div>
  );
}

function AppSidebar({ activeModule }: { activeModule: ProductModule }) {
  return (
    <aside className="hidden h-full border-r border-slate-200 bg-white p-4 md:block">
      <div className="flex items-center gap-3">
        <span className="grid h-9 w-9 place-items-center rounded-lg bg-blue-50">
          <Image src="/brand/simple-symbol-light.svg" alt="" width={24} height={24} unoptimized />
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-bold text-slate-950">
            simple<span className="text-simple-blue"> Core</span>
          </p>
          <p className="mt-0.5 text-[9px] font-bold uppercase tracking-[0.18em] text-slate-400">ERP</p>
        </div>
      </div>

      <nav className="mt-6 space-y-1">
        {showcaseModules.map((module) => {
          const Icon = module.icon;
          const active = module.key === activeModule.key;

          return (
            <div
              key={module.key}
              className={clsx(
                "flex items-center gap-2.5 rounded-lg px-3 py-2 text-[12px] font-semibold",
                active ? "bg-blue-50 text-simple-blue" : "text-slate-600",
              )}
            >
              <Icon size={15} strokeWidth={2} />
              <span className="truncate">{module.label}</span>
            </div>
          );
        })}
      </nav>
    </aside>
  );
}

function AppTopbar({ activeModule }: { activeModule: ProductModule }) {
  return (
    <div className="flex h-14 items-center gap-3 border-b border-slate-200 bg-white px-4">
      <div className="flex min-w-0 flex-1 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-400 shadow-sm">
        <Search size={15} strokeWidth={2} />
        <span className="truncate">Buscar pedidos, clientes, produtos...</span>
      </div>
      <button className="hidden shrink-0 rounded-lg bg-simple-blue px-3 py-2 text-xs font-bold text-white shadow-[0_12px_28px_rgba(37,99,255,0.24)] sm:block">
        + {activeModule.action}
      </button>
      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-slate-100 text-[11px] font-bold text-slate-700">
        JS
      </span>
    </div>
  );
}

function Metrics({ module }: { module: ProductModule }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {module.metrics.slice(0, 3).map((metric) => {
        const Icon = metric.icon;

        return (
          <div key={metric.label} className="rounded-lg border border-slate-200 bg-white p-3 shadow-[0_12px_30px_rgba(15,23,42,0.055)]">
            <div className="flex items-center gap-2">
              <span className={clsx("grid h-8 w-8 shrink-0 place-items-center rounded-full", toneClass[metric.tone])}>
                <Icon size={16} strokeWidth={2} />
              </span>
              <p className="truncate text-[10px] font-bold text-slate-500">{metric.label}</p>
            </div>
            <p className="mt-2 truncate text-lg font-bold text-slate-950">{metric.value}</p>
          </div>
        );
      })}
    </div>
  );
}

function ModuleTable({ module }: { module: ProductModule }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-3 shadow-[0_12px_30px_rgba(15,23,42,0.055)]">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-bold text-slate-950">{module.tableTitle}</p>
        <span className="rounded-md border border-slate-200 px-2 py-1 text-[10px] font-bold text-slate-500">Filtros</span>
      </div>

      <div className="mt-3 divide-y divide-slate-100 overflow-hidden rounded-lg border border-slate-100">
        {module.rows.slice(0, 4).map((row) => (
          <div key={`${module.key}-${row.primary}`} className="grid grid-cols-[1fr_auto] items-center gap-3 bg-white px-3 py-2.5 odd:bg-slate-50/70">
            <div className="min-w-0">
              <p className="truncate text-[12px] font-bold text-slate-900">{row.primary}</p>
              <p className="mt-0.5 truncate text-[11px] font-semibold text-slate-500">{row.secondary}</p>
            </div>
            <span className={clsx("rounded-full px-2 py-1 text-[10px] font-bold", toneClass[row.tone])}>{row.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function SidePanel({ module }: { module: ProductModule }) {
  const Icon = module.key === "financeiro" ? CircleDollarSign : module.key === "relatorios" ? Eye : Waypoints;

  return (
    <div className="hidden rounded-lg border border-slate-200 bg-white p-3 shadow-[0_12px_30px_rgba(15,23,42,0.055)] xl:block">
      <p className="text-sm font-bold text-slate-950">{module.panelTitle}</p>
      <div className="mt-4 flex items-start gap-3">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-blue-50 text-simple-blue">
          <Icon size={18} strokeWidth={2} />
        </span>
        <div className="min-w-0">
          <p className="text-sm font-bold leading-5 text-slate-950">{module.panelPrimary}</p>
          <p className="mt-1 text-[11px] font-semibold leading-4 text-emerald-700">{module.panelSecondary}</p>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2 border-t border-slate-100 pt-3">
        {module.panelStats.slice(0, 3).map((stat) => (
          <span key={stat} className="rounded-md bg-slate-50 px-2 py-2 text-center text-[10px] font-bold text-slate-600">
            {stat}
          </span>
        ))}
      </div>
    </div>
  );
}

function ProductMockupFrame({ activeModule }: { activeModule: ProductModule }) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative min-w-0 lg:-ml-6 xl:-ml-10">
      <div className="absolute -inset-8 rounded-[42px] bg-simple-blue/22 blur-3xl" />
      <div className="relative mx-auto w-full max-w-[1080px] overflow-hidden rounded-[30px] border border-white/16 bg-white/10 p-2.5 shadow-[0_34px_110px_rgba(0,0,0,0.38)]">
        <div className="relative aspect-[4/3] max-h-[660px] min-h-[330px] overflow-hidden rounded-[23px] border border-slate-200 bg-[#F7F9FD] sm:aspect-[16/10] lg:min-h-[500px] xl:min-h-[560px]">
          <div className="grid h-full min-w-0 md:grid-cols-[156px_minmax(0,1fr)]">
            <AppSidebar activeModule={activeModule} />
            <div className="min-w-0">
              <AppTopbar activeModule={activeModule} />
              <motion.div
                key={activeModule.key}
                initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.36, ease: easing }}
                className="min-w-0 space-y-4 p-4 xl:p-5"
              >
                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">simple Core</p>
                  <h3 className="mt-1 truncate text-2xl font-bold tracking-tight text-slate-950">{activeModule.title}</h3>
                  <p className="mt-1 max-w-xl text-sm font-medium leading-6 text-slate-500">{activeModule.description}</p>
                </div>

                <Metrics module={activeModule} />

                <div className="grid min-w-0 gap-4 xl:grid-cols-[minmax(0,1fr)_210px]">
                  <ModuleTable module={activeModule} />
                  <SidePanel module={activeModule} />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProductShowcase() {
  const reduceMotion = useReducedMotion();
  const [activeKey, setActiveKey] = useState("dashboard");

  const activeModule = useMemo(
    () => showcaseModules.find((module) => module.key === activeKey) ?? showcaseModules[0],
    [activeKey],
  );

  useEffect(() => {
    if (reduceMotion) return;

    const timer = window.setInterval(() => {
      setActiveKey((current) => {
        const currentIndex = showcaseModules.findIndex((module) => module.key === current);
        const nextIndex = (currentIndex + 1) % showcaseModules.length;
        return showcaseModules[nextIndex].key;
      });
    }, 4200);

    return () => window.clearInterval(timer);
  }, [reduceMotion]);

  return (
    <div className="grid min-w-0 items-start gap-8 lg:grid-cols-[0.34fr_minmax(0,0.66fr)] xl:gap-31">
      <div className="min-w-0">
        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-simple-blue">O produto</p>
        <h2 className="max-w-[540px] text-balance text-4xl font-semibold leading-[1.05] tracking-normal text-white sm:text-5xl lg:text-[2.8rem]">
          Conheça o simple Core em funcionamento.
        </h2>
        <p className="mt-5 max-w-[520px] text-lg leading-8 text-white/74">
          Uma plataforma de gestão visual para acompanhar clientes, pedidos, produção, estoque, financeiro e indicadores em um só lugar.
        </p>
        <p className="mt-3 max-w-[520px] text-base leading-7 text-white/54">
          O simple Core reúne os principais módulos da operação em uma experiência clara, conectada e fácil de acompanhar.
        </p>

        <div className="mt-6">
          <ModuleTabs activeKey={activeModule.key} onSelect={setActiveKey} />
        </div>

        <div className="mt-4 hidden sm:block">
          <OperationalFlow />
        </div>

        <div className="mt-5 hidden sm:block">
          <BenefitsList />
        </div>
      </div>

      <ProductMockupFrame activeModule={activeModule} />
    </div>
  );
}
