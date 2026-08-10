"use client";

import { useEffect, useRef } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { SITE, TESTIMONIALS } from "@/lib/constants";

function TestimonialCard({
  quote,
  author,
}: {
  quote: string;
  author: string;
}) {
  return (
    <blockquote className="w-[min(85vw,22rem)] shrink-0 border border-white/8 bg-surface p-6 sm:w-96">
      <p className="text-sm leading-relaxed text-body sm:text-base">
        &ldquo;{quote}&rdquo;
      </p>
      <footer className="mt-5 font-display text-sm tracking-wide text-accent">
        — {author}
      </footer>
    </blockquote>
  );
}

export function Testimonials() {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();
  const trackRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const offsetRef = useRef(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let frame = 0;
    const speed = 0.45;

    const tick = () => {
      if (!pausedRef.current) {
        offsetRef.current += speed;
        const half = track.scrollWidth / 2;
        if (half > 0 && offsetRef.current >= half) {
          offsetRef.current -= half;
        }
        track.style.transform = `translateX(-${offsetRef.current}px)`;
      }
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  const loop = [...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <section
      id="depoimentos"
      ref={ref}
      aria-labelledby="testimonials-heading"
      className="scroll-mt-24 overflow-hidden border-t border-white/5 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className={`reveal max-w-2xl ${isVisible ? "is-visible" : ""}`}>
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-accent sm:text-sm">
            Avaliações reais no Google
          </p>
          <h2
            id="testimonials-heading"
            className="font-display mt-3 text-4xl uppercase tracking-wide text-mint sm:text-5xl"
          >
            Quem treina comigo, recomenda
          </h2>
        </div>
      </div>

      <div
        className={`reveal reveal-delay-1 mt-12 ${isVisible ? "is-visible" : ""}`}
        onMouseEnter={() => {
          pausedRef.current = true;
        }}
        onMouseLeave={() => {
          pausedRef.current = false;
        }}
        onTouchStart={() => {
          pausedRef.current = true;
        }}
        onTouchEnd={() => {
          pausedRef.current = false;
        }}
      >
        <div
          ref={trackRef}
          className="flex w-max gap-4 px-4 will-change-transform"
        >
          {loop.map((item, i) => (
            <TestimonialCard
              key={`${item.author}-${i}`}
              quote={item.quote}
              author={item.author}
            />
          ))}
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-6xl px-4 sm:px-6 lg:px-8">
        <a
          href={SITE.googleReviewsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-medium text-mint underline decoration-accent/50 underline-offset-4 transition hover:decoration-accent"
        >
          Ver todas as avaliações no Google →
        </a>
      </div>
    </section>
  );
}
