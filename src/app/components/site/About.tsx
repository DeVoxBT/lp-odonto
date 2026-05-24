import aboutImg from "@/public/assets/about-clinic.jpg";
import Image from "next/image";

export function About() {
  return (
    <section id="sobre" className="relative py-10 md:py-14">
      <div className="mx-auto grid max-w-350 grid-cols-12 gap-y-16 gap-x-10 px-6 md:px-12">
        <div className="reveal relative col-span-12 md:col-span-7">
          <Image
            src={aboutImg}
            alt="Interior da clínica Marenna"
            loading="lazy"
            width={1200}
            height={1500}
            className="aspect-4/5 w-full object-cover"
          />
          {/* seal */}
          <div className="absolute -right-2 top-6 flex h-32 w-32 items-center justify-center rounded-full border border-gold/60 bg-background/90 text-center md:-right-10 md:top-12 md:h-40 md:w-40">
            <div>
              <div className="font-serif text-4xl text-foreground md:text-6xl leading-none">
                15
              </div>
              <div className="eyebrow mt-1 mb-4 text-[0.75rem] leading-tight">
                anos de
                <br />
                confiança
              </div>
            </div>
          </div>
        </div>

        <div className="col-span-12 md:col-span-5 md:pt-10">
          <div className="reveal flex items-center gap-3">
            <span className="gold-rule" />
            <span className="eyebrow">A clínica</span>
          </div>

          <h2 className="reveal mt-6 font-serif text-4xl font-light leading-[1.1] tracking-tight md:text-5xl">
            Odontologia feita
            <br />
            com escuta, técnica
            <br />e tempo.
          </h2>

          <div className="mt-10 space-y-7 text-[15px] leading-relaxed text-muted-foreground">
            <p className="reveal">
              A Marenna nasceu de uma inquietação: tratar pessoas, não bocas.
              Cada plano clínico é desenhado a quatro mãos com o paciente,
              respeitando a anatomia, a rotina e o tempo de cada um.
            </p>
            <p className="reveal">
              Nosso consultório foi pensado como um espaço calmo, longe do ruído
              hospitalar. Iluminação suave, materiais nobres e tecnologia de
              última geração trabalham silenciosamente para que você só perceba
              o resultado.
            </p>
          </div>

          <div className="reveal mt-12 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-border/60 pt-8">
            <div>
              <div className="font-serif text-3xl">Cirurgiã-dentista</div>
              <div className="eyebrow mt-2">
                Dra. Helena Marenna
              </div>
            </div>
            <div>
              <div className="font-serif text-3xl">Especialista</div>
              <div className="eyebrow mt-2">
                USP · NYU Continuing Ed.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
