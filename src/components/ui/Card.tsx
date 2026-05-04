import clsx from "clsx";

type CardProps = {
  children: React.ReactNode;
  className?: string;
  dark?: boolean;
};

export function Card({ children, className, dark = false }: CardProps) {
  return (
    <div
      className={clsx(
        "rounded-lg p-6 transition duration-300",
        dark
          ? "border border-white/10 bg-white/[0.055] text-white hover:bg-white/[0.075]"
          : "border border-simple-line bg-white shadow-[0_24px_80px_rgba(15,17,21,0.06)] hover:-translate-y-1 hover:shadow-[0_28px_90px_rgba(15,17,21,0.1)]",
        className,
      )}
    >
      {children}
    </div>
  );
}
