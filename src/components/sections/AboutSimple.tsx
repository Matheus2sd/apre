import { Container } from "@/components/layout/Container";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { BrandMark } from "@/components/ui/BrandMark";
import { Card } from "@/components/ui/Card";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { aboutBlocks } from "@/lib/constants";

export function AboutSimple() {
  return (
    <section id="sobre" className="relative scroll-mt-24 overflow-hidden bg-simple-charcoal py-20 text-white sm:py-28">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_16%_24%,rgba(37,99,255,0.22),transparent_32%)]" />
      <div className="absolute inset-0 angular-grid opacity-16" />
      <Container className="relative grid gap-14 lg:grid-cols-[0.78fr_1.22fr]">
        <div>
          <div className="mb-8">
            <BrandMark variant="dark" />
          </div>
          <SectionTitle
            dark
            title="Criada para tornar a gestão mais clara."
            text="A simple nasce da ideia de que tecnologia empresarial não precisa parecer pesada para ser eficiente. Nosso foco é criar experiências digitais que ajudem empresas a operar com mais clareza, simplicidade e inteligência."
          />
        </div>
        <div className="grid gap-5 md:grid-cols-3 lg:grid-cols-1">
          {aboutBlocks.map((block, index) => {
            const Icon = block.icon;

            return (
              <ScrollReveal delay={index * 0.06} key={block.title}>
                <Card dark>
                  <div className="flex items-start gap-4">
                    <div className="rounded-lg bg-white/10 p-3 text-white">
                      <Icon size={22} strokeWidth={1.8} />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white">{block.title}</h3>
                      <p className="mt-3 text-[15px] leading-7 text-white/66">{block.text}</p>
                    </div>
                  </div>
                </Card>
              </ScrollReveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
