"use client";

import { useState } from "react";
import { NAV_LINKS, SITE } from "@/lib/constants";
import { WhatsAppCta } from "@/components/WhatsAppCta";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-base/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:h-[4.5rem] sm:px-6 lg:px-8">
        <a href="#topo" className="min-w-0 shrink">
          <span className="font-display block text-lg tracking-[0.08em] text-mint sm:text-xl">
            {SITE.name.toUpperCase()}
          </span>
          <span className="mt-0.5 block truncate text-[10px] tracking-wide text-body/80 sm:text-xs">
            Personal Trainer · {SITE.cref}
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Principal">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm tracking-wide text-body transition-colors hover:text-accent"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <WhatsAppCta
            aria-label="Chamar no WhatsApp"
            className="inline-flex items-center justify-center rounded-sm bg-accent px-3 py-2 text-xs font-semibold tracking-wide text-base transition hover:brightness-110 sm:px-4 sm:text-sm"
          >
            Chamar no WhatsApp
          </WhatsAppCta>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/10 text-mint md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">Menu</span>
            <span className="flex flex-col gap-1.5" aria-hidden>
              <span
                className={`block h-0.5 w-5 bg-current transition ${open ? "translate-y-2 rotate-45" : ""}`}
              />
              <span
                className={`block h-0.5 w-5 bg-current transition ${open ? "opacity-0" : ""}`}
              />
              <span
                className={`block h-0.5 w-5 bg-current transition ${open ? "-translate-y-2 -rotate-45" : ""}`}
              />
            </span>
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        className={`border-t border-white/5 bg-base md:hidden ${open ? "block" : "hidden"}`}
      >
        <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3" aria-label="Mobile">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-sm px-2 py-3 text-sm text-mint hover:bg-surface"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
