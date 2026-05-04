"use client";

import { ArrowRight, PlayCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";
import { NetworkVisual } from "@/components/ui/NetworkVisual";

export function Hero() {
  return (
    <section
      id="marca"
      className="hero-vignette relative isolate scroll-mt-24 overflow-hidden pt-24 text-white lg:pt-24"
    >
      <div className="absolute inset-0 z-0 angular-grid opacity-25" />
      <div className="absolute inset-x-0 bottom-0 z-0 h-20 bg-gradient-to-b from-transparent to-simple-soft" />
      <div className="absolute right-[-18%] top-12 z-0 h-[680px] w-[680px] rounded-full bg-simple-blue/18 blur-3xl" />

      <Container className="relative z-10 grid min-h-[680px] items-center gap-10 overflow-hidden pb-16 lg:grid-cols-[0.82fr_1.18fr] lg:overflow-visible lg:pb-20">
        <div className="w-full max-w-[350px] min-w-0 sm:max-w-none">
          <h1 className="max-w-full text-balance text-[4rem] font-semibold leading-[0.9] tracking-normal text-white sm:text-[6.2rem] xl:text-[7.4rem]">
            Simple.
          </h1>
          <p className="mt-7 max-w-[350px] text-balance text-[1.42rem] font-medium leading-[1.28] text-white/92 sm:max-w-2xl sm:text-[30px]">
            Transforme processos complexos em uma operação clara, conectada e pronta para crescer.
          </p>
          <p className="mt-5 max-w-[350px] text-lg leading-8 text-white/64 sm:max-w-xl">
            A simple centraliza informações, conecta áreas e torna a gestão empresarial mais visual, leve e inteligente.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="#transformacao" className="w-full sm:w-auto">
              Conhecer a simple <ArrowRight size={18} />
            </Button>
            <Button
              href="#transformacao"
              variant="secondary"
              className="w-full border-white/14 bg-white/8 text-white hover:bg-white/14 sm:w-auto"
            >
              <PlayCircle size={18} /> Ver como funciona
            </Button>
          </div>
        </div>

        <div className="relative w-full max-w-[350px] min-w-0 sm:max-w-none">
          <div className="absolute -inset-8 rounded-full bg-simple-blue/18 blur-3xl" />
          <NetworkVisual />
        </div>
      </Container>
    </section>
  );
}
