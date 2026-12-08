import { useLanguage } from "@/lib/i18n/language-context";

import { SectionHeading } from "./SectionHeading";

export function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="border-b border-border bg-background py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading eyebrow={t.about.eyebrow} title={t.about.title} />
        </div>
        <div className="lg:col-span-7">
          <p className="border-s-2 border-gold ps-6 text-lg leading-loose text-foreground/85">
            {t.about.body}
          </p>
          <ul className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-4">
            {t.about.fields.map((field, index) => (
              <li key={field} className="bg-card p-5">
                <span className="font-display text-sm font-bold text-gold">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="mt-2 block text-sm font-bold text-navy">{field}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
