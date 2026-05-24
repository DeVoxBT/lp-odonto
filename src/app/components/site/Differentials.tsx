const ITEMS = [
    {
        k: "I.",
        title: "Atendimento humanizado",
        text: "Conversa antes de qualquer procedimento. Você é ouvido por quem vai te tratar — nunca por um intermediário.",
    },
    {
        k: "II.",
        title: "Tecnologia de ponta",
        text: "Escaneamento intraoral 3D, tomografia cone-beam e planejamento digital de sorriso em todos os casos estéticos.",
    },
    {
        k: "III.",
        title: "Ambiente boutique",
        text: "Apenas um paciente por horário. Sem salas de espera lotadas, sem ruído, sem corredores clínicos.",
    },
    {
        k: "IV.",
        title: "Agendamento direto",
        text: "Conversa pelo WhatsApp diretamente com a equipe clínica. Resposta em até 30 minutos em horário comercial.",
    },
];

export function Differentials() {
    return (
        <section className="relative bg-ink py-10 text-background md:py-18">
            <div className="mx-auto max-w-350 px-6 md:px-12">
                <div className="grid grid-cols-12 gap-y-16">
                    <div className="col-span-12 md:col-span-5">
                        <div className="reveal flex items-center gap-3">
                            <span className="inline-block h-px w-10 bg-gold" />
                            <span className="eyebrow text-background/70">Por que a Marenna</span>
                        </div>
                        <h2 className="reveal mt-6 font-serif text-4xl font-light leading-[1.05] tracking-tight md:text-5xl">
                            Quatro princípios<br />que nunca<br /><span className="italic text-gold-soft">negociamos</span>.
                        </h2>
                    </div>

                    <div className="col-span-12 md:col-span-7">
                        <ul>
                            {ITEMS.map((it, i) => (
                                <li
                                    key={it.k}
                                    className={`reveal grid grid-cols-[auto_1fr] gap-8 border-t border-background/15 py-10 ${
                                        i === ITEMS.length - 1 ? "border-b" : ""
                                    }`}
                                >
                                    <span className="font-serif text-sm text-gold-soft">{it.k}</span>
                                    <div>
                                        <h3 className="font-serif text-2xl tracking-tight md:text-3xl">{it.title}</h3>
                                        <p className="mt-3 max-w-md text-[14px] leading-relaxed text-background/65">
                                            {it.text}
                                        </p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}