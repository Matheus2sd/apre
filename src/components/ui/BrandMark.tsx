"use client";

import clsx from "clsx";
import Image from "next/image";
import { useState } from "react";
import { brandAssets } from "@/lib/assets";

type BrandMarkProps = {
  variant?: "light" | "dark";
  showWordmark?: boolean;
  className?: string;
};

function FallbackMark({
  className,
  variant = "light",
}: Pick<BrandMarkProps, "className" | "variant">) {
  const onDark = variant === "dark";

  return (
    <span
      aria-hidden="true"
      className={clsx(
        "inline-grid h-9 w-9 place-items-center rounded-lg",
        onDark
          ? "border border-white/16 bg-white/8"
          : "border border-simple-line bg-white",
        className,
      )}
    >
      <span className="h-3.5 w-3.5 rotate-45 rounded-[3px] bg-simple-blue shadow-[0_0_18px_rgba(37,99,255,0.55)]" />
    </span>
  );
}

export function BrandMark({
  variant = "light",
  showWordmark = true,
  className,
}: BrandMarkProps) {
  const [failed, setFailed] = useState<Record<string, boolean>>({});
  const [loaded, setLoaded] = useState<Record<string, boolean>>({});
  const logoCandidates = variant === "dark" ? brandAssets.logoDark : brandAssets.logoLight;
  const symbolCandidates = variant === "dark" ? brandAssets.symbolDark : brandAssets.symbolLight;
  const candidates = showWordmark ? logoCandidates : symbolCandidates;
  const asset = candidates.find((src) => !failed[src]);
  const textColor = variant === "dark" ? "text-white" : "text-simple-charcoal";

  return (
    <span className={clsx("relative inline-flex items-center gap-3", className)}>
      <span className={clsx(asset && loaded[asset] && "invisible")}>
        <FallbackMark variant={variant} />
      </span>
      {showWordmark ? (
        <span
          className={clsx(
            "text-xl font-semibold tracking-normal",
            textColor,
            asset && loaded[asset] && "invisible",
          )}
        >
          simple
        </span>
      ) : null}
      {asset ? (
        <Image
          src={asset}
          alt={showWordmark ? "simple" : "Símbolo simple"}
          width={showWordmark ? 170 : 40}
          height={40}
          unoptimized
          className={clsx(
            "absolute left-0 top-1/2 h-10 w-auto -translate-y-1/2",
            showWordmark ? "max-w-[170px]" : "max-w-10",
            loaded[asset] ? "opacity-100" : "opacity-0",
          )}
          onLoad={() => setLoaded((value) => ({ ...value, [asset]: true }))}
          onError={() => setFailed((value) => ({ ...value, [asset]: true }))}
        />
      ) : null}
      <span className="sr-only">simple</span>
    </span>
  );
}
