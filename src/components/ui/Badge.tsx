import clsx from "clsx";

type BadgeProps = {
  children: React.ReactNode;
  className?: string;
  tone?: "light" | "dark";
};

export function Badge({ children, className, tone = "light" }: BadgeProps) {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold",
        tone === "light"
          ? "border border-simple-blue/15 bg-simple-blue-soft text-simple-blue"
          : "border border-white/10 bg-white/8 text-white",
        className,
      )}
    >
      {children}
    </span>
  );
}
