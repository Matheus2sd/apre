"use client";

import { ArrowRight, MessageCircle } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { BrandMark } from "@/components/ui/BrandMark";

export function FinalCTA() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="cta" className="relative overflow-hidden bg-[#080A0F] py-20 text-white sm:py-28">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgba(37,99,255,0.34),transparent_38%)]" />
      <div className="angular-grid absolute inset-0 opacity-22" />
      <motion.div
        className="absolute left-1/2 top-10 h-[560px] w-[560px] -translate-x-1/2 rounded-full border border-simple-blue/18"
        animate={reduceMotion ? undefined : { scale: [1, 1.025, 1], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute left-1/2 top-20 h-[390px] w-[390px] -translate-x-1/2 rounded-full border border-white/10"
        animate={reduceMotion ? undefined : { scale: [1, 0.985, 1], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 8.5, repeat: Infinity, ease: "easeInOut" }}
      />
      <Container className="relative">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-[24px] border border-white/12 bg-white/8 shadow-[0_34px_90px_rgba(37,99,255,0.34)] backdrop-blur"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.9 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.7 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <BrandMark variant="dark" showWordmark={false} />
          </motion.div>
          <h2 className="text-balance text-4xl font-semibold leading-[1.04] sm:text-5xl lg:text-[64px]">
            Pronto para ver sua gestão com mais clareza?
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/68 sm:text-xl">
            Conheça a simple e descubra como uma experiência mais clara pode transformar a forma como sua empresa se organiza.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href="#marca" variant="dark">
              Conhecer a simple <ArrowRight size={18} />
            </Button>
            <Button href="#sobre" variant="secondary" className="border-white/12 bg-white/8 text-white hover:bg-white/14">
              <MessageCircle size={18} /> Falar com a equipe
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
