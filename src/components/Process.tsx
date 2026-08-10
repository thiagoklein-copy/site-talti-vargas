"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

const STEPS = [
  {
    num: "01",
    title: "Conversa inicial",
    body: "Você me chama no WhatsApp e conta seu objetivo, rotina e histórico de treino.",
  },
  {
    num: "02",
    title: "Avaliação e plano",
    body: "Monto um treino sob medida, considerando limitações, disponibilidade e meta.",
  },
  {
    num: "03",
    title: "Acompanhamento",
    body: "Ajusto o plano periodicamente conforme sua evolução, presencial ou pelo app.",
  },
] as const;

export function Process() {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  return (
    <section
      id="como-funciona"
      ref={ref}
      aria-labelledby="process-heading"
      className="scroll-mt-24 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className={`reveal max-w-2xl ${isVisible ? "is-visible" : ""}`}>
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-accent sm:text-sm">
            Como funciona
          </p>
          <h2
            id="process-heading"
            className="font-display mt-3 text-4xl uppercase tracking-wide text-mint sm:text-5xl"
          >
            Do primeiro contato ao primeiro resultado
          </h2>
        </div>

        <ol className="mt-12 grid gap-8 md:grid-cols-3 md:gap-6">
          {STEPS.map((step, i) => (
            <li
              key={step.num}
              className={`reveal relative ${
                i === 1 ? "reveal-delay-1" : i === 2 ? "reveal-delay-2" : ""
              } ${isVisible ? "is-visible" : ""}`}
            >
              <span className="font-display text-5xl text-accent/25 sm:text-6xl">
                {step.num}
              </span>
              <h3 className="font-display mt-2 text-xl uppercase tracking-wide text-mint sm:text-2xl">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-body sm:text-base">
                {step.body}
              </p>
              {i < STEPS.length - 1 && (
                <span
                  className="pointer-events-none absolute -right-3 top-8 hidden text-accent md:block"
                  aria-hidden
                >
                  →
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
