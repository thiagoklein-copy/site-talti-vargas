"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import { WhatsAppCta } from "@/components/WhatsAppCta";

export function CtaBanner() {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  return (
    <section
      id="contato"
      ref={ref}
      aria-labelledby="cta-heading"
      className="scroll-mt-24 py-20 sm:py-28"
    >
      <div
        className={`reveal relative mx-auto max-w-6xl overflow-hidden px-4 sm:px-6 lg:px-8 ${isVisible ? "is-visible" : ""}`}
      >
        <div
          className="relative border border-accent/25 bg-surface px-6 py-14 text-center sm:px-12 sm:py-20"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 70% 80% at 50% 100%, rgba(166,255,46,0.12), transparent 60%)",
          }}
        >
          <h2
            id="cta-heading"
            className="font-display text-4xl uppercase tracking-wide text-mint sm:text-5xl md:text-6xl"
          >
            Bora começar seu treino?
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-base text-body sm:text-lg">
            Me chama no WhatsApp e conta seu objetivo. Te respondo pessoalmente.
          </p>
          <WhatsAppCta className="mt-8 inline-flex items-center justify-center rounded-sm bg-accent px-8 py-4 text-sm font-semibold tracking-wide text-base transition hover:brightness-110">
            Falar com o Talti agora
          </WhatsAppCta>
        </div>
      </div>
    </section>
  );
}
