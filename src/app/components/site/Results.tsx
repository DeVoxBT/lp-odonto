import { useState } from "react";
import smileImg from "@/public/assets/smile-results.jpg";
import Image from "next/image";

export function Results() {
  const [pos, setPos] = useState(52);

  return (
    <section id="resultados" className="relative py-10 md:py-16">
      <div className="mx-auto max-w-350 px-6 md:px-12">
        <div className="grid grid-cols-12 gap-y-12">
          <div className="col-span-12 md:col-span-4">
            <div className="reveal flex items-center gap-3">
              <span className="gold-rule" />
              <span className="eyebrow">Resultados</span>
            </div>
            <h2 className="reveal mt-6 font-serif text-4xl font-light leading-[1.05] tracking-tight md:text-5xl">
              Antes &<br />
              <span className="italic">depois</span>.<br />
              Sem filtro.
            </h2>
            <p className="reveal mt-8 max-w-sm text-[15px] leading-relaxed text-muted-foreground">
              Arraste para revelar o resultado de um caso real de lentes de
              contato dental conduzido pela Dra. Helena.
            </p>

            <div className="reveal mt-12 space-y-6 border-t border-border/60 pt-8">
              <Stat n="98%" label="dos pacientes indicam a clínica" />
              <Stat n="4.200+" label="sorrisos atendidos desde 2009" />
              <Stat n="9,8/10" label="média de satisfação Google" />
            </div>
          </div>

          <div className="reveal col-span-12 md:col-span-7 md:col-start-6">
            <div className="relative aspect-5/4 w-full select-none overflow-hidden">
              {/* depois */}
              <Image
                src={smileImg}
                alt="Resultado de tratamento estético dental"
                loading="lazy"
                width={1400}
                height={1000}
                className="absolute inset-0 h-full w-full object-cover"
              />
              {/* antes — desaturado e levemente escurecido */}
              <Image
                src={smileImg}
                alt=""
                aria-hidden
                loading="lazy"
                width={1400}
                height={1000}
                className="absolute inset-0 h-full w-full object-cover"
                style={{
                  clipPath: `inset(0 ${100 - pos}% 0 0)`,
                  filter: "grayscale(0.85) brightness(0.82) contrast(0.95)",
                }}
              />

              {/* divider */}
              <div
                className="pointer-events-none absolute inset-y-0 w-px bg-background/90 shadow-[0_0_0_1px_rgba(0,0,0,0.08)]"
                style={{ left: `${pos}%` }}
              >
                <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-gold bg-background text-foreground">
                  <span className="text-xs tracking-widest">‹ ›</span>
                </div>
              </div>

              <input
                type="range"
                min={0}
                max={100}
                value={pos}
                onChange={(e) => setPos(Number(e.target.value))}
                aria-label="Comparar antes e depois"
                className="absolute inset-0 h-full w-full cursor-ew-resize appearance-none bg-transparent opacity-0"
              />

              <span className="eyebrow absolute bottom-4 left-4 bg-background/85 px-3 py-1 text-[0.55rem]">
                Antes
              </span>
              <span className="eyebrow absolute bottom-4 right-4 bg-foreground/85 px-3 py-1 text-[0.55rem] text-background">
                Depois
              </span>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              Caso real · Lentes de contato dental + clareamento · 3 semanas
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ n, label }: { n: string; label: string }) {
  return (
    <div className="flex items-baseline gap-5">
      <div className="font-serif text-4xl text-foreground">{n}</div>
      <div className="text-sm leading-snug text-muted-foreground">
        {label}
      </div>
    </div>
  );
}
