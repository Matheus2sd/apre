import clsx from "clsx";
import { Badge } from "@/components/ui/Badge";
import { FadeIn } from "@/components/motion/FadeIn";

type SectionTitleProps = {
  eyebrow?: string;
  title: string;
  text?: string;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
};

export function SectionTitle({
  eyebrow,
  title,
  text,
  align = "left",
  dark = false,
  className,
}: SectionTitleProps) {
  return (
    <FadeIn
      className={clsx(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow ? (
        <Badge className="mb-5" tone={dark ? "dark" : "light"}>
          {eyebrow}
        </Badge>
      ) : null}
      <h2
        className={clsx(
          "text-balance text-4xl font-semibold leading-[1.04] tracking-normal sm:text-5xl lg:text-[56px]",
          dark ? "text-white" : "text-simple-charcoal",
        )}
      >
        {title}
      </h2>
      {text ? (
        <p
          className={clsx(
            "mt-5 text-lg leading-8 sm:text-xl",
            dark ? "text-white/68" : "text-simple-muted",
          )}
        >
          {text}
        </p>
      ) : null}
    </FadeIn>
  );
}
