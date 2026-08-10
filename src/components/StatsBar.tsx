"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useCountUp } from "@/hooks/useCountUp";
import { SITE } from "@/lib/constants";

function StatCard({
  numericEnd,
  decimals,
  format,
  label,
  staticValue,
  visible,
  delayClass,
}: {
  numericEnd?: number;
  decimals?: number;
  format?: (n: number) => string;
  label: string;
  staticValue?: string;
  visible: boolean;
  delayClass?: string;
}) {
  const count = useCountUp({
    end: numericEnd ?? 0,
    decimals: decimals ?? 0,
    enabled: visible && numericEnd !== undefined,
  });

  const display =
    staticValue ??
    (format ? format(count) : String(count));

  return (
    <div
      className={`reveal border border-white/8 bg-surface px-6 py-7 ${delayClass ?? ""} ${visible ? "is-visible" : ""}`}
    >
      <p className="font-display text-4xl tracking-wide text-accent sm:text-5xl">
        {display}
      </p>
      <p className="mt-2 text-sm leading-snug text-body">{label}</p>
    </div>
  );
}

export function StatsBar() {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  return (
    <section
      aria-label="Números de confiança"
      className="border-y border-white/5 bg-base"
    >
      <div
        ref={ref}
        className="mx-auto grid max-w-6xl gap-4 px-4 py-12 sm:grid-cols-3 sm:px-6 lg:px-8"
      >
        <StatCard
          numericEnd={5}
          decimals={1}
          format={(n) => n.toFixed(1).replace(".", ",")}
          label="nota no Google (48 avaliações)"
          visible={isVisible}
        />
        <StatCard
          staticValue={SITE.crefNumber}
          label="registro CREF ativo"
          visible={isVisible}
          delayClass="reveal-delay-1"
        />
        <StatCard
          numericEnd={2}
          label="pós-graduações na área"
          visible={isVisible}
          delayClass="reveal-delay-2"
        />
      </div>
    </section>
  );
}
