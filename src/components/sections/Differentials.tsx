import { Container } from "@/components/layout/Container";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { differentials } from "@/lib/constants";

export function Differentials() {
  return (
    <section id="diferenciais" className="relative scroll-mt-24 overflow-hidden bg-simple-soft py-20 sm:py-28">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_14%,rgba(37,99,255,0.10),transparent_30%)]" />
      <Container className="relative">
        <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
          <SectionTitle
            eyebrow="Diferenciais"
            title="Poderosa sem parecer complicada."
            text="A simple combina tecnologia, design e clareza operacional para criar uma experiência empresarial mais leve, visual e escalável."
          />
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {differentials.map((item, index) => (
              <ScrollReveal delay={index * 0.05} key={item.title}>
                <FeatureCard {...item} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
