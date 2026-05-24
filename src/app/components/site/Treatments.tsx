import { useState } from "react";
import treatmentImg from "@/public/assets/treatment.jpg"
import Image from "next/image";

type Treatment = {
    id: string;
    number: string;
    name: string;
    short: string;
    body: string;
    duration: string;
    sessions: string;
};

const TREATMENTS: Treatment[] = [
    {
        id: "lentes",
        number: "01",
        name: "Lentes de Contato Dental",
        short: "Sorriso desenhado em porcelana ultrafina.",
        body:
            "Lâminas de 0,3mm aplicadas com mínima — quase nenhuma — preparação dentária. Desenhamos o sorriso em ensaio digital antes de tocar em um único dente.",
        duration: "2 a 3 semanas",
        sessions: "3 a 4 sessões",
    },
    {
        id: "clareamento",
        number: "02",
        name: "Clareamento",
        short: "Luminosidade natural, sem agressão ao esmalte.",
        body:
            "Protocolo combinado de consultório e caseiro com gel de baixa concentração e dessensibilização contínua. Tons mensurados com escala objetiva.",
        duration: "21 dias",
        sessions: "2 sessões clínicas",
    },
    {
        id: "implantes",
        number: "03",
        name: "Implantes",
        short: "Reabilitação cirúrgica guiada por tomografia.",
        body:
            "Planejamento virtual 3D, cirurgia guiada e próteses sob medida em zircônia. Trabalhamos com sistemas suíços de longa rastreabilidade.",
        duration: "3 a 6 meses",
        sessions: "Personalizado",
    },
    {
        id: "ortodontia",
        number: "04",
        name: "Ortodontia",
        short: "Alinhadores invisíveis e aparelhos estéticos.",
        body:
            "Diagnóstico com escaneamento intraoral, simulação do resultado final e acompanhamento mensal. Discrição como princípio do tratamento.",
        duration: "8 a 18 meses",
        sessions: "Visitas mensais",
    },
    {
        id: "harmonizacao",
        number: "05",
        name: "Harmonização Facial",
        short: "Equilíbrio facial conduzido por dentista.",
        body:
            "Procedimentos estéticos integrados ao plano odontológico — toxina botulínica, preenchimentos e bioestimuladores. Sempre sutis, sempre seus.",
        duration: "Sessão única",
        sessions: "Manutenção semestral",
    },
];

export function Treatments() {
    const [active, setActive] = useState("lentes");
    const current = TREATMENTS.find((t) => t.id === active)!;

    return (
        <section id="tratamentos" className="relative bg-bone py-10 md:py-16">
            <div className="mx-auto max-w-350 px-6 md:px-12">
                <div className="grid grid-cols-12 gap-y-10">
                    <div className="col-span-12 md:col-span-5">
                        <div className="reveal flex items-center gap-3">
                            <span className="gold-rule" />
                            <span className="eyebrow">Tratamentos</span>
                        </div>
                        <h2 className="reveal mt-6 font-serif text-4xl font-light leading-[1.05] tracking-tight md:text-6xl">
                            Cinco caminhos.<br />
                            <span className="italic">Um único</span><br />resultado natural.
                        </h2>
                        <p className="reveal mt-8 max-w-sm text-[15px] leading-relaxed text-muted-foreground">
                            Cada tratamento é avaliado clinicamente antes de qualquer orçamento. Selecione para conhecer o protocolo.
                        </p>
                    </div>

                    <div className="col-span-12 md:col-span-7">
                        <ul className="border-t border-foreground/15">
                            {TREATMENTS.map((t) => {
                                const isOpen = t.id === active;
                                return (
                                    <li key={t.id} className="border-b border-foreground/15 px-4">
                                        <button
                                            onClick={() => setActive(isOpen ? "" : t.id)}
                                            className="group grid w-full grid-cols-[auto_1fr_auto] items-center gap-6 py-7 text-left transition-colors cursor-pointer"
                                        >
                                            <span className="font-serif text-xl text-gold">{t.number}</span>
                                            <span
                                                className={`font-serif text-2xl tracking-tight transition-all md:text-3xl ${
                                                isOpen ? "text-foreground" : "text-foreground/70 group-hover:text-foreground"
                                                }`}
                                            >
                                                {t.name}
                                            </span>
                                            <span
                                                className={`flex h-7 w-7 items-center justify-center border border-foreground/30 transition-transform cursor-pointer ${
                                                isOpen ? "rotate-45 border-gold" : ""
                                                }`}
                                            >
                                                <span className="text-base leading-none">+</span>
                                            </span>
                                        </button>
                                        <div
                                            className={`grid overflow-hidden transition-all duration-500 ease-out ${
                                                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                                            }`}
                                        >
                                            <div className="min-h-0">
                                                <div className="grid grid-cols-1 gap-8 pb-10 md:grid-cols-[1fr_auto]">
                                                    <div className="max-w-xl">
                                                        <p className="text-[15px] italic text-foreground/80">{t.short}</p>
                                                        <p className="mt-4 text-[14px] leading-relaxed text-muted-foreground">
                                                            {t.body}
                                                        </p>
                                                    </div>
                                                    <div className="flex gap-8 text-left md:flex-col md:gap-3 md:text-right">
                                                        <div>
                                                            <div className="eyebrow text-[0.65rem]">Duração</div>
                                                            <div className="font-serif text-lg">{t.duration}</div>
                                                        </div>
                                                        <div>
                                                            <div className="eyebrow text-[0.65rem]">Sessões</div>
                                                            <div className="font-serif text-lg">{t.sessions}</div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                </div>

                <div className="reveal mt-24 grid grid-cols-12 items-center gap-8">
                    <div className="col-span-12 md:col-span-7">
                        <Image
                            src={treatmentImg}
                            alt="Instrumental e tecnologia clínica"
                            loading="lazy"
                            width={1200}
                            height={1400}
                            className="aspect-16/10 w-full object-cover"
                        />
                    </div>
                    <div className="col-span-12 md:col-span-7 md:col-start-9">
                        <p className="font-serif text-2xl md:text-4xl leading-snug text-foreground/90">
                            “Nenhum sorriso é igual. Nosso trabalho é encontrar o seu.”
                        </p>
                        <div className="eyebrow mt-6 text-xs">Dra. Helena Marenna</div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export { TREATMENTS };