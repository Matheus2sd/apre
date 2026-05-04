import { Container } from "@/components/layout/Container";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { ProductShowcase } from "@/components/ui/ProductShowcase";

export function ProductConcept() {
  return (
    <section id="produto" className="relative scroll-mt-28 overflow-hidden bg-simple-charcoal py-12 text-white sm:py-16 lg:py-16">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_28%,rgba(37,99,255,0.32),transparent_38%)]" />
      <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-white/8 to-transparent" />
      <Container className="relative max-w-[1680px]">
        <ScrollReveal>
          <ProductShowcase />
        </ScrollReveal>
      </Container>
    </section>
  );
}
