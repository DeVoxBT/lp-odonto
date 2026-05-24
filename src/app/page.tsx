"use client"
import { useReveal } from "@/lib/reveal";
import { Nav } from "@/app/components/site/Nav";
import { Hero } from "@/app/components/site/Hero";
import { About } from "@/app/components/site/About";
import { Treatments } from "@/app/components/site/Treatments";
import { Results } from "@/app/components/site/Results";
import { Differentials } from "@/app/components/site/Differentials";
import { Testimonials } from "@/app/components/site/Testimonials";
import { CtaFooter } from "@/app/components/site/CTAFooter";
import { FloatingWhats } from "@/app/components/site/FloatingWhats";

export default function Index() {
  useReveal();
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Nav />
      <Hero />
      <About />
      <Treatments />
      <Results />
      <Differentials />
      <Testimonials />
      <CtaFooter />
      <FloatingWhats />
    </main>
  );
}
