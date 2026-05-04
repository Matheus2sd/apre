import Link from "next/link";
import { BrandMark } from "@/components/ui/BrandMark";
import { Container } from "@/components/layout/Container";
import { navItems } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#080A0F] py-10 text-white">
      <Container className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div>
          <BrandMark variant="dark" />
          <p className="mt-3 text-sm font-medium text-white/46">Business made clear.</p>
        </div>
        <nav className="flex flex-wrap gap-x-6 gap-y-3" aria-label="Rodapé">
          {navItems.map((item) => (
            <Link
              className="text-sm font-medium text-white/50 transition hover:text-white"
              href={item.href}
              key={item.href}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="text-sm text-white/46">
          <p>simple © 2026</p>
          <p>Projeto acadêmico / TCC</p>
        </div>
      </Container>
    </footer>
  );
}
