import { WHATSAPP } from "./Nav";

export function CtaFooter() {
    return (
        <>
            <section className="relative overflow-hidden bg-bone py-10 md:py-18">
                <div
                    aria-hidden
                    className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none text-center font-serif text-[28vw] leading-none text-foreground/4"
                >
                    sorria
                </div>

                <div className="relative mx-auto max-w-3xl px-6 text-center">
                    <div className="reveal flex items-center justify-center gap-3">
                        <span className="gold-rule" />
                        <span className="eyebrow">Próximo passo</span>
                        <span className="gold-rule" />
                    </div>
                    <h2 className="reveal mt-8 font-serif text-5xl font-light leading-[1.05] tracking-tight md:text-7xl">
                        Seu sorriso<br />merece <span className="italic">tempo</span>.
                    </h2>
                    <p className="reveal mx-auto mt-8 max-w-lg text-[15px] leading-relaxed text-muted-foreground">
                        Agende uma avaliação sem compromisso. Conversamos sobre o que você
                        quer mudar e desenhamos juntos o caminho — no seu ritmo.
                    </p>

                    <div className="reveal mt-12 flex flex-col items-center gap-5">
                        <a
                            href={WHATSAPP}
                            target="_blank"
                            rel="noopener"
                            className="group inline-flex items-center gap-3 bg-foreground px-10 py-5 text-[13px] tracking-[0.2em] text-background uppercase transition-all hover:bg-foreground/90"
                        >
                            Falar no WhatsApp
                            <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                        </a>
                        <div className="eyebrow text-[0.6rem]">Resposta em até 30 minutos · Seg–Sáb 09–20h</div>
                    </div>
                </div>
            </section>

            <footer className="border-t border-border/60 py-14">
                <div className="mx-auto grid max-w-350 grid-cols-1 gap-10 px-6 md:grid-cols-3 md:px-12">
                    <div>
                        <div className="flex items-baseline gap-2">
                            <span className="font-serif text-2xl tracking-tight">Marenna</span>
                            <span className="eyebrow text-[0.55rem]">odontologia</span>
                        </div>
                        <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-muted-foreground">
                            Clínica odontológica boutique no Jardins, São Paulo. Atendimento por hora marcada.
                        </p>
                    </div>
                    <div>
                        <div className="eyebrow text-[0.6rem]">Endereço</div>
                        <p className="mt-3 text-[13px] leading-relaxed">
                            Rua Oscar Freire, 1200 · cj. 84<br />
                            Jardins · São Paulo · SP
                        </p>
                    </div>
                    <div className="md:text-right">
                        <div className="eyebrow text-[0.6rem]">Contato</div>
                        <p className="mt-3 text-[13px] leading-relaxed">
                            <a href={WHATSAPP} className="hover:text-gold">WhatsApp · (11) 99999-9999</a><br />
                            <a href="mailto:contato@marenna.com" className="hover:text-gold">contato@marenna.com</a>
                        </p>
                    </div>
                </div>
                <div className="mx-auto mt-12 flex max-w-350 flex-col items-start justify-between gap-3 border-t border-border/60 px-6 pt-6 text-[11px] tracking-[0.2em] uppercase text-muted-foreground md:flex-row md:items-center md:px-12">
                    <span>© {new Date().getFullYear()} Marenna Odontologia</span>
                    <span>Feito por: <a href="https://devoxlabs.dev" target="_blank">DeVox</a></span>
                    <span>CRO-SP 48.921 · Responsável técnica Dra. Helena Marenna</span>
                </div>
            </footer>
        </>
    );
}
