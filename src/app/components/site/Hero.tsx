import heroImg from "@/public/assets/hero-dentist.jpg";
import { WHATSAPP } from "./Nav";
import Image from "next/image";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-10 md:pt-18">

      <div className="mx-auto grid max-w-350 grid-cols-12 gap-y-12 px-6 md:px-12">
        {/* Copy column */}
        <div className="col-span-12 md:col-span-6 md:pt-10 lg:pt-20">
          <div className="animate-fade-in flex items-center gap-3">
            <span className="gold-rule" />
            <span className="eyebrow">Clínica odontológica — desde 2009</span>
          </div>

          <h1 className="animate-fade-up mt-8 font-serif text-[clamp(2.6rem,6vw,5.5rem)] font-light leading-[1.02] tracking-tight text-foreground">
            Um sorriso
            <br />
            <span className="italic text-foreground/90">cuidado</span> com
            <br />
            tempo e técnica.
          </h1>

          <p
            className="animate-fade-up mt-8 max-w-md text-md leading-relaxed text-muted-foreground"
            style={{ animationDelay: "120ms" }}
          >
            Tratamentos estéticos e clínicos conduzidos com a calma de um
            consultório boutique e a precisão de um centro de referência.
          </p>

          <div
            className="animate-fade-up mt-10 flex flex-wrap items-center gap-5"
            style={{ animationDelay: "220ms" }}
          >
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener"
              className="group relative inline-flex items-center gap-3 bg-foreground px-7 py-4 text-sm tracking-[0.18em] text-background uppercase transition-all hover:bg-foreground/90"
            >
              Agendar avaliação
              <span className="inline-block transition-transform group-hover:translate-x-1">
                →
              </span>
            </a>
            <a
              href="#tratamentos"
              className="group inline-flex items-center gap-3 text-xs tracking-[0.18em] text-foreground uppercase"
            >
              <span className="h-px w-8 bg-gold transition-all duration-300 group-hover:w-14" />
              Conhecer tratamentos
            </a>
          </div>

          <div
            className="animate-fade-up mt-16 flex items-end gap-10 border-t border-border/60 pt-8 md:gap-14"
            style={{ animationDelay: "320ms" }}
          >
            <div className="text-center">
              <div className="font-serif text-5xl text-foreground">15</div>
              <div className="eyebrow mt-1 text-xs">anos de prática</div>
            </div>
            <div className="text-center">
              <div className="font-serif text-5xl text-foreground">+4.200</div>
              <div className="eyebrow mt-1 text-xs">
                pacientes atendidos
              </div>
            </div>
            <div className="hidden sm:block text-center">
              <div className="font-serif text-5xl text-foreground">9,8</div>
              <div className="eyebrow mt-1 text-xs">nota Google</div>
            </div>
          </div>
        </div>

        {/* Image column — asymmetric, larger */}
        <div className="relative col-span-12 md:col-span-6">
          <div className="relative ml-auto aspect-3/4 w-full max-w-[140 md:translate-y-6 lg:translate-y-12">
            <div className="absolute -left-4 -top-4 h-24 w-24 border-l border-t border-gold md:-left-8 md:-top-8 md:h-40 md:w-40" />
            <Image
              src={heroImg}
              alt="Dentista em consultório premium"
              width={1080}
              height={1440}
              className="animate-fade-in relative h-full w-full object-cover"
              style={{ animationDelay: "200ms" }}
            />
            <div className="absolute -bottom-4 -right-4 h-24 w-24 border-b border-r border-gold md:-bottom-8 md:-right-8 md:h-40 md:w-40" />

            {/* floating credential card */}
            <div
              className="animate-fade-up absolute -left-6 bottom-10 hidden bg-background/95 px-5 py-4 shadow-[0_20px_60px_-30px_rgba(0,0,0,0.35)] backdrop-blur md:block"
              style={{ animationDelay: "500ms" }}
            >
              <div className="eyebrow text-xs">Dra. Helena Marenna</div>
              <div className="mt-1 font-serif text-xl">CRO-SP 48.921</div>
            </div>
          </div>
        </div>
      </div>

      {/* bottom marquee-ish quiet strip */}
      <div className="mx-auto mt-24 max-w-350 border-y border-border/60 px-6 py-5 md:px-12">
        <div className="flex flex-wrap items-center justify-between gap-4 text-xs tracking-[0.25em] uppercase text-muted-foreground">
          <span>Jardins · São Paulo</span>
          <span className="hidden md:inline">
            Atendimento particular e convênios premium
          </span>
          <span>Seg–Sáb · 09h às 20h</span>
        </div>
      </div>
    </section>
  );
}
