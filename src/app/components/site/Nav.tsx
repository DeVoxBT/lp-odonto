"use client"
import { useEffect, useState } from "react";

const WHATSAPP = "https://wa.me/5511999999999?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o.";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "backdrop-blur-md bg-background/80 border-b border-border/60" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-350 items-center justify-between px-6 py-5 md:px-12">
        <a href="#top" className="flex items-baseline gap-2">
          <span className="font-serif text-4xl tracking-tight text-foreground">Marenna</span>
          <span className="eyebrow text-xs">odontologia</span>
        </a>
        <nav className="hidden items-center gap-10 md:flex">
          {[
            ["Sobre", "#sobre"],
            ["Tratamentos", "#tratamentos"],
            ["Resultados", "#resultados"],
            ["Depoimentos", "#depoimentos"],
          ].map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="text-sm tracking-wide text-foreground/80 transition-colors hover:text-foreground"
            >
              {label}
            </a>
          ))}
        </nav>
        <a
          href={WHATSAPP}
          target="_blank"
          rel="noopener"
          className="group inline-flex items-center gap-2 text-md tracking-wide text-foreground"
        >
          <span className="hidden h-px w-6 bg-gold transition-all duration-300 group-hover:w-10 sm:inline-block" />
          Agendar
        </a>
      </div>
    </header>
  );
}

export { WHATSAPP };
