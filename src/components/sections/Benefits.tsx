import { Container } from "@/components/layout/Container";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { benefits } from "@/lib/constants";

export function Benefits() {
  return (
    <section id="beneficios" className="relative scroll-mt-24 overflow-hidden bg-white py-20 sm:py-28">
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-simple-charcoal/8 to-transparent" />
      <div className="absolute right-0 top-0 h-full w-1/2 bg-simple-blue-soft/60 [clip-path:polygon(20%_0,100%_0,100%_100%,0_100%)]" />
      <Container className="relative">
        <SectionTitle
          title="Mais clareza para gerir. Mais controle para crescer."
          className="max-w-4xl"
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {benefits.map((benefit, index) => (
            <ScrollReveal delay={index * 0.05} key={benefit.title}>
              <FeatureCard {...benefit} />
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
