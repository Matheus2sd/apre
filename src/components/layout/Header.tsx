"use client";

import clsx from "clsx";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { BrandMark } from "@/components/ui/BrandMark";
import { Container } from "@/components/layout/Container";
import { navItems } from "@/lib/constants";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={clsx(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-simple-line/80 bg-white/84 shadow-[0_16px_50px_rgba(15,17,21,0.06)] backdrop-blur-xl"
          : "border-b border-white/8 bg-[#070A0F]/38 backdrop-blur-xl",
      )}
    >
      <Container className="flex h-18 items-center justify-between">
        <Link
          href="#marca"
          className="flex items-center gap-3 focus:outline-none focus:ring-2 focus:ring-simple-blue focus:ring-offset-4"
          aria-label="simple início"
        >
          <BrandMark variant={scrolled ? "light" : "dark"} />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Navegação principal">
          {navItems.map((item) => (
            <Link
              className={clsx(
                "text-sm font-medium transition focus:outline-none focus:ring-2 focus:ring-simple-blue focus:ring-offset-4",
                scrolled ? "text-simple-muted hover:text-simple-charcoal" : "text-white/68 hover:text-white",
              )}
              href={item.href}
              key={item.href}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Button
            href="#problema"
            variant="secondary"
            className={scrolled ? undefined : "border-white/12 bg-white/10 text-white hover:bg-white/16"}
          >
            Entrar
          </Button>
          <Button href="#transformacao">Conhecer a simple</Button>
        </div>

        <button
          className={clsx(
            "inline-flex h-11 w-11 items-center justify-center rounded-full border shadow-sm focus:outline-none focus:ring-2 focus:ring-simple-blue focus:ring-offset-2 lg:hidden",
            scrolled
              ? "border-simple-line bg-white text-simple-charcoal"
              : "border-white/12 bg-white/10 text-white",
          )}
          type="button"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </Container>

      <div
        className={clsx(
          "overflow-hidden border-t border-simple-line bg-white transition-all duration-300 lg:hidden",
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0",
        )}
      >
        <Container className="flex flex-col gap-2 py-4">
          {navItems.map((item) => (
            <Link
              className="rounded-lg px-3 py-3 text-sm font-semibold text-simple-charcoal hover:bg-simple-blue-soft"
              href={item.href}
              key={item.href}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <div className="grid grid-cols-2 gap-3 pt-3">
            <Button href="#problema" variant="secondary" className="w-full" onClick={() => setOpen(false)}>
              Entrar
            </Button>
            <Button href="#transformacao" className="w-full" onClick={() => setOpen(false)}>
              Conhecer
            </Button>
          </div>
        </Container>
      </div>
    </header>
  );
}
