import Image from "next/image";
import { WhatsAppCta } from "@/components/WhatsAppCta";

export function Hero() {
  return (
    <section
      id="topo"
      className="relative overflow-hidden pt-24 sm:pt-28"
      aria-labelledby="hero-heading"
    >
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 70% 20%, rgba(166,255,46,0.08), transparent 55%), linear-gradient(180deg, #0B0F0D 0%, #0B0F0D 60%, #101612 100%)",
        }}
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 pb-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:px-8 lg:pb-24">
        <div>
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.22em] text-accent sm:text-sm">
            Personal Trainer · Novo Hamburgo, RS
          </p>

          <h1
            id="hero-heading"
            className="font-display text-[clamp(2.6rem,9vw,5.5rem)] leading-[0.92] tracking-[0.02em] text-mint"
          >
            TREINO QUE
            <br />
            RESPEITA SEU
            <br />
            CORPO E ENTREGA
            <br />
            <span className="text-accent">RESULTADO</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-body sm:text-lg">
            Consultoria presencial e online para quem quer treinar com técnica,
            constância e um professor que acompanha de perto cada etapa.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <WhatsAppCta className="inline-flex items-center justify-center rounded-sm bg-accent px-6 py-3.5 text-sm font-semibold tracking-wide text-base transition hover:brightness-110">
              Falar com o Talti
            </WhatsAppCta>
            <a
              href="#como-funciona"
              className="text-sm font-medium tracking-wide text-mint underline decoration-accent/60 underline-offset-4 transition hover:decoration-accent"
            >
              Ver como funciona ↓
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="relative aspect-[3/4] overflow-hidden bg-surface">
            <Image
              src="/images/hero-talti.svg"
              alt="Talti Vargas, personal trainer"
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 480px"
              className="object-cover"
            />
            <div
              className="pointer-events-none absolute inset-0"
              aria-hidden
              style={{
                background:
                  "linear-gradient(to top, rgba(11,15,13,0.55) 0%, transparent 40%)",
              }}
            />
          </div>

          <div className="absolute -bottom-4 left-4 right-4 border border-accent/30 bg-surface/95 px-4 py-3 backdrop-blur-sm sm:left-auto sm:right-[-0.5rem] sm:bottom-8 sm:w-64">
            <p className="font-display text-lg tracking-wide text-accent">
              5,0 ★ · 48 avaliações no Google
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
