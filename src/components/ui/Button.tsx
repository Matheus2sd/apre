import clsx from "clsx";
import Link from "next/link";

type ButtonProps = {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "dark" | "ghost";
  className?: string;
  onClick?: () => void;
};

const variants = {
  primary:
    "bg-simple-blue text-white shadow-[0_18px_45px_rgba(37,99,255,0.28)] hover:-translate-y-0.5 hover:bg-[#174ff0]",
  secondary:
    "border border-simple-line bg-white text-simple-charcoal shadow-sm hover:-translate-y-0.5 hover:border-simple-blue/30 hover:bg-simple-blue-soft",
  dark:
    "bg-white text-simple-charcoal shadow-[0_18px_45px_rgba(255,255,255,0.12)] hover:-translate-y-0.5 hover:bg-simple-blue-soft",
  ghost:
    "text-simple-charcoal hover:bg-simple-blue-soft hover:text-simple-blue",
};

export function Button({
  children,
  href,
  variant = "primary",
  className,
  onClick,
}: ButtonProps) {
  const classes = clsx(
    "inline-flex h-12 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-simple-blue focus:ring-offset-2",
    variants[variant],
    className,
  );

  if (href) {
    return (
      <Link className={classes} href={href} onClick={onClick}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} onClick={onClick} type="button">
      {children}
    </button>
  );
}
