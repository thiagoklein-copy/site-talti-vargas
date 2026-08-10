"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import { WhatsAppCta } from "@/components/WhatsAppCta";

const SERVICES = [
  {
    title: "Personal Presencial",
    body: "Treino individual acompanhado de perto, na i9 Academia, com ajustes de carga e técnica em tempo real. Ideal para quem quer atenção total a cada movimento.",
    price: "Sob consulta · valores conforme frequência semanal",
    cta: "Quero treinar presencial",
  },
  {
    title: "Consultoria Online",
    body: "Planilha de treino personalizada, acompanhamento pelo aplicativo e ajustes periódicos, sem precisar estar na mesma cidade. Pra quem já tem rotina de academia e quer direção profissional.",
    price: "Sob consulta · planos mensais",
    cta: "Quero treinar online",
  },
  {
    title: "Saúde da Mulher",
    body: "Programa pensado pra fase de vida e objetivos de cada aluna, unindo performance física com atenção à saúde hormonal e mental. Especialização em Saúde da Mulher pelo IBRAP.",
    price: "Sob consulta · avaliação inicial gratuita",
    cta: "Quero saber mais",
  },
] as const;

export function Services() {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  return (
    <section
      id="servicos"
      ref={ref}
      aria-labelledby="services-heading"
      className="scroll-mt-24 border-t border-white/5 bg-surface/40 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className={`reveal max-w-2xl ${isVisible ? "is-visible" : ""}`}>
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-accent sm:text-sm">
            Como treinar comigo
          </p>
          <h2
            id="services-heading"
            className="font-display mt-3 text-4xl uppercase tracking-wide text-mint sm:text-5xl"
          >
            Escolha o formato que faz sentido pra sua rotina
          </h2>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {SERVICES.map((service, i) => (
            <article
              key={service.title}
              className={`reveal flex flex-col border border-white/8 bg-base p-6 sm:p-7 ${
                i === 1 ? "reveal-delay-1" : i === 2 ? "reveal-delay-2" : ""
              } ${isVisible ? "is-visible" : ""}`}
            >
              <h3 className="font-display text-2xl uppercase tracking-wide text-mint">
                {service.title}
              </h3>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-body sm:text-base">
                {service.body}
              </p>
              <p className="mt-6 text-xs font-medium uppercase tracking-wider text-accent/90">
                {service.price}
              </p>
              <WhatsAppCta className="mt-5 inline-flex w-full items-center justify-center rounded-sm border border-accent/40 bg-transparent px-4 py-3 text-sm font-semibold tracking-wide text-accent transition hover:bg-accent hover:text-base">
                {service.cta}
              </WhatsAppCta>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
