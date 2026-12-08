import { Compass, GraduationCap, Landmark, Megaphone, Scale } from "lucide-react";

import { useLanguage } from "@/lib/i18n/language-context";
import { cn } from "@/lib/utils";

import { SectionHeading } from "./SectionHeading";

const ICONS = [GraduationCap, Landmark, Scale, Megaphone, Compass];

// Three cards on the first row, two centred on the second.
const PLACEMENT = ["", "", "", "lg:col-start-2", "md:col-span-2"];

export function Pillars() {
  const { t } = useLanguage();

  return (
    <section id="pillars" className="bg-secondary py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow={t.pillars.eyebrow} title={t.pillars.title} />

        <ol className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-6">
          {t.pillars.items.map((pillar, index) => {
            const Icon = ICONS[index] ?? Compass;
            return (
              <li
                key={pillar.title}
                className={cn(
                  "pillar-card group relative flex flex-col overflow-hidden rounded-lg border border-border bg-card p-7 lg:col-span-2",
                  PLACEMENT[index],
                )}
              >
                <div className="flex items-center justify-between">
                  <span className="flex size-12 items-center justify-center rounded-md bg-secondary text-teal transition-colors group-hover:bg-navy group-hover:text-primary-foreground">
                    <Icon className="size-6" strokeWidth={1.6} />
                  </span>
                  <span
                    dir="ltr"
                    className="font-display text-4xl font-bold text-navy/15 transition-colors group-hover:text-gold"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-xl leading-snug font-bold text-navy">
                  {pillar.title}
                </h3>
                <p className="mt-4 text-[0.95rem] leading-loose text-muted-foreground">
                  {pillar.body}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
