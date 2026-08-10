import { NAV_LINKS, SITE } from "@/lib/constants";

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Talti Vargas Personal Trainer",
  description:
    "Personal trainer em Novo Hamburgo, RS. Consultoria presencial na i9 Academia e atendimento online.",
  url: "https://taltivargas.com.br",
  telephone: SITE.phoneE164,
  priceRange: SITE.priceRange,
  image: "/images/hero-talti.svg",
  address: {
    "@type": "PostalAddress",
    streetAddress: "R. João Pedro Schmitt - Rondônia",
    addressLocality: "Novo Hamburgo",
    addressRegion: "RS",
    postalCode: "93415-640",
    addressCountry: "BR",
  },
  areaServed: SITE.areaServed,
  sameAs: [SITE.instagramUrl],
};

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-surface/60 pb-28 pt-16 sm:pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessSchema),
        }}
      />

      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 lg:px-8">
        <div>
          <p className="font-display text-xl tracking-wide text-mint">
            {SITE.name}
          </p>
          <p className="mt-1 text-sm text-body">
            Personal Trainer · {SITE.cref}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-body/80">
            Treino presencial e online, Novo Hamburgo e região.
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            Navegação
          </p>
          <ul className="mt-4 space-y-2">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-body transition hover:text-mint"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            Contato
          </p>
          <ul className="mt-4 space-y-2 text-sm text-body">
            <li>
              <a
                href={`tel:${SITE.phoneE164}`}
                className="transition hover:text-mint"
              >
                {SITE.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={SITE.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-mint"
              >
                R. João Pedro Schmitt - Rondônia, Novo Hamburgo - RS
              </a>
            </li>
            <li>
              <a
                href={SITE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-mint"
              >
                Instagram: {SITE.instagram}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-6xl border-t border-white/5 px-4 pt-6 sm:px-6 lg:px-8">
        <p className="text-xs text-body/70">
          © 2026 {SITE.name} · {SITE.cref}
        </p>
      </div>
    </footer>
  );
}
