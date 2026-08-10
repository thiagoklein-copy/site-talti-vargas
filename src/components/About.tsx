"use client";

import Image from "next/image";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export function About() {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  return (
    <section
      id="sobre"
      ref={ref}
      aria-labelledby="about-heading"
      className="scroll-mt-24 py-20 sm:py-28"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div
          className={`reveal relative aspect-[4/5] overflow-hidden bg-surface ${isVisible ? "is-visible" : ""}`}
        >
          <Image
            src="/images/about-talti.svg"
            alt="Talti Vargas em ambiente de treino"
            fill
            loading="lazy"
            sizes="(max-width: 1024px) 90vw, 480px"
            className="object-cover"
          />
        </div>

        <div className={`reveal reveal-delay-1 ${isVisible ? "is-visible" : ""}`}>
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-accent sm:text-sm">
            Quem é o Talti
          </p>
          <h2
            id="about-heading"
            className="font-display mt-3 text-4xl uppercase tracking-wide text-mint sm:text-5xl"
          >
            Treino com técnica, não no improviso
          </h2>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-body sm:text-lg">
            <p>
              Sou Talti Vargas, personal trainer formado e registrado no CREF, com
              pós-graduação em Fisiologia do Exercício pela Estácio de Sá e em
              Saúde da Mulher pelo IBRAP. Trabalho com consultoria presencial em
              Novo Hamburgo e atendimento online por aplicativo para todo o
              Brasil.
            </p>
            <p>
              Atendo principalmente mulheres entre 20 e 50 anos que buscam
              evoluir na performance e na saúde física e mental, mas meus treinos
              também são montados para homens, gestantes, terceira idade e quem
              está começando do zero. Fora da academia sigo o mesmo ritmo:
              pedalo, ando de skate e não recuso um esporte de aventura. Isso
              entra no jeito como treino meus alunos, sempre buscando evolução
              com respeito ao limite de cada um.
            </p>
          </div>
          <p className="mt-8 border-l-2 border-accent pl-4 font-display text-xl tracking-wide text-mint sm:text-2xl">
            Na i9 você consegue, a gente te ajuda.
          </p>
        </div>
      </div>
    </section>
  );
}
