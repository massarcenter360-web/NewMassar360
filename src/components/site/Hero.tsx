import { ArrowDown } from "lucide-react";

import markAsset from "@/assets/massar-logo-mark.png.asset.json";
import { useLanguage } from "@/lib/i18n/language-context";

import { PathsCanvas } from "./PathsCanvas";

export function Hero() {
  const { t } = useLanguage();

  return (
    <section id="top" className="relative isolate overflow-hidden bg-secondary">
      <PathsCanvas />
      <div aria-hidden="true" className="hero-veil absolute inset-0" />

      <div className="relative mx-auto flex min-h-[min(calc(100svh-4.5rem),46rem)] max-w-4xl flex-col items-center justify-center px-5 py-20 text-center">
        <img
          src={markAsset.url}
          alt={t.brand.fullName}
          width={400}
          height={385}
          fetchPriority="high"
          className="h-44 w-auto sm:h-56"
        />
        <p className="mt-8 text-xs font-bold tracking-[0.2em] text-teal uppercase">
          {t.hero.eyebrow}
        </p>
        <h1 className="mt-4 font-display text-3xl leading-tight font-bold text-balance text-navy sm:text-5xl sm:leading-tight">
          {t.brand.fullName}
        </h1>
        <div aria-hidden="true" className="mt-7 h-1 w-16 rounded-full bg-gold" />
        <p className="mt-7 font-display text-xl text-balance text-teal sm:text-2xl">
          {t.brand.slogan}
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#pillars"
            className="inline-flex items-center gap-2 rounded-md bg-navy px-6 py-3 text-sm font-bold text-primary-foreground shadow-sm transition-colors hover:bg-teal"
          >
            {t.hero.ctaPillars}
            <ArrowDown className="size-4" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-md border border-navy/25 bg-card px-6 py-3 text-sm font-bold text-navy transition-colors hover:border-gold hover:text-gold"
          >
            {t.hero.ctaContact}
          </a>
        </div>
      </div>
    </section>
  );
}
