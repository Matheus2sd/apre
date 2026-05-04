import { AboutSimple } from "@/components/sections/AboutSimple";
import { Benefits } from "@/components/sections/Benefits";
import { Differentials } from "@/components/sections/Differentials";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Hero } from "@/components/sections/Hero";
import { Problem } from "@/components/sections/Problem";
import { ProductConcept } from "@/components/sections/ProductConcept";
import { Transformation } from "@/components/sections/Transformation";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SmoothScroll } from "@/components/motion/SmoothScroll";

export default function Home() {
  return (
    <SmoothScroll>
      <Header />
      <main>
        <Hero />
        <Problem />
        <Transformation />
        <ProductConcept />
        <Benefits />
        <Differentials />
        <AboutSimple />
        <FinalCTA />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
