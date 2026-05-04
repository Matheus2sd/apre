import { Container } from "@/components/layout/Container";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { problemCards } from "@/lib/constants";

export function Problem() {
  return (
    <section id="problema" className="relative scroll-mt-24 overflow-hidden bg-simple-soft py-20 sm:py-28">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_88%_16%,rgba(37,99,255,0.10),transparent_34%)]" />
      <Container className="relative">
        <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
          <SectionTitle
            eyebrow="O problema"
            title="Empresas crescem. A operação nem sempre acompanha."
            text="Com o tempo, informações se espalham, processos ficam manuais e decisões passam a depender de controles desconectados. O resultado é uma rotina mais lenta, com mais ruído e menos clareza."
          />
          <div className="grid gap-5 sm:grid-cols-2">
            {problemCards.map((card, index) => {
              const Icon = card.icon;

              return (
                <ScrollReveal delay={index * 0.06} key={card.title}>
                  <div className="group h-full rounded-lg border border-simple-line/90 bg-white/92 p-6 shadow-[0_24px_70px_rgba(15,17,21,0.06)] backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-simple-blue/25 hover:shadow-[0_28px_82px_rgba(15,17,21,0.09)]">
                    <div className="mb-6 inline-flex rounded-lg bg-simple-blue-soft p-3 text-simple-blue transition duration-300 group-hover:scale-105 group-hover:bg-simple-blue group-hover:text-white">
                      <Icon size={24} strokeWidth={1.8} />
                    </div>
                    <h3 className="text-lg font-semibold text-simple-charcoal">{card.title}</h3>
                    <p className="mt-3 text-[15px] leading-7 text-simple-muted">{card.text}</p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
