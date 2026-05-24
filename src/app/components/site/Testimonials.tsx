const QUOTES = [
    {
        text:
            "É a primeira vez que saio do dentista querendo voltar. A Helena explicou cada detalhe e o resultado das lentes ficou exatamente como combinamos.",
        name: "Marina Castello",
        detail: "Lentes de contato dental",
    },
    {
        text:
            "Fizemos o implante depois de duas tentativas frustradas em outras clínicas. Aqui senti técnica e cuidado em todas as etapas.",
        name: "Rodrigo Vasques",
        detail: "Implante unitário",
    },
    {
        text:
            "Ambiente impecável, equipe atenciosa e um clareamento que respeitou minha sensibilidade. Indico de olhos fechados.",
        name: "Beatriz Lemos",
        detail: "Clareamento",
    },
];

export function Testimonials() {
    return (
        <section id="depoimentos" className="relative py-10 md:py-18">
            <div className="mx-auto max-w-350 px-6 md:px-12">
                <div className="reveal mx-auto max-w-xl text-center">
                    <div className="flex items-center justify-center gap-3">
                        <span className="gold-rule" />
                        <span className="eyebrow">Depoimentos</span>
                        <span className="gold-rule" />
                    </div>
                    <h2 className="mt-6 font-serif text-4xl font-light leading-[1.1] tracking-tight md:text-5xl">
                        Quem confia,<br />volta — e <span className="italic">indica</span>.
                    </h2>
                </div>

                <div className="mt-20 grid grid-cols-1 gap-px bg-border md:grid-cols-3">
                    {QUOTES.map((q, i) => (
                        <figure
                            key={i}
                            className="reveal flex flex-col justify-between bg-background p-10 md:p-12"
                        >
                            <div>
                                <span className="font-serif text-5xl leading-none text-gold">“</span>
                                <blockquote className="mt-4 font-serif text-2xl leading-snug text-foreground/90">
                                    {q.text}
                                </blockquote>
                            </div>
                            <figcaption className="mt-10 border-t border-border/70 pt-5">
                                <div className="font-serif text-xl">{q.name}</div>
                                <div className="eyebrow mt-1">{q.detail}</div>
                            </figcaption>
                        </figure>
                    ))}
                </div>
            </div>
        </section>
    );
}
