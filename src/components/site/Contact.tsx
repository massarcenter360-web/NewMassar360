import { createClientOnlyFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { Loader2, MapPin, Phone, Send } from "lucide-react";
import { FormEvent } from "react";
import { toast } from "sonner";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { contactSchema, type ContactField } from "@/lib/contact-schema";
import { saveContactMessage } from "@/lib/contact.client";
import { useLanguage } from "@/lib/i18n/language-context";
import { PHONE_DISPLAY, PHONE_TEL, WHATSAPP_URL } from "@/lib/i18n/translations";

import { SectionHeading } from "./SectionHeading";

type EmptyType = {
  fullName: "";
  email: "";
  subject: "";
  message: "";
};

const EMPTY: EmptyType = { fullName: "", email: "", subject: "", message: "" };
const FIELDS: ContactField[] = ["fullName", "email", "subject", "message"];

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.4-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.91-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.42.25-.69.25-1.29.18-1.41-.08-.13-.27-.2-.57-.35zM12.05 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.9-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.89 9.88zm8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.33.16 11.89c0 2.1.55 4.14 1.59 5.94L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.9 0-3.17-1.24-6.16-3.48-8.4z" />
    </svg>
  );
}

export function Contact() {
  const { t, lang } = useLanguage();
  const [values, setValues] = useState<EmptyType>();
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Use createClientOnlyFn to ensure this only runs in browser
  const submitFn = createClientOnlyFn(
    async (data: ContactField[]) => {
      const result = await saveContactMessage(data);
      if (!result) throw new Error("Failed");
      return { ok: true };
    }
  );

  const [submit, formError] = useMutation({
    mutationFn: submitFn,
    onSuccess: () => {
      toast.success(t.contact.success);
      setValues(EMPTY);
      setErrors({});
    },
    onError: () => toast.error(t.contact.failure),
  });

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const parsed = contactSchema.safeParse({ ...values, language: lang });
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const field = FIELDS.find((name) => name === issue.path[0]);
        if (field) next[field] = t.contact.errors[field];
      }
      setErrors(next);
      return;
    }
    setErrors({});
    submit.mutate(parsed.data);
  };

  const labels: Record<string, string> = {
    fullName: t.contact.form.name,
    email: t.contact.form.email,
    subject: t.contact.form.subject,
    message: t.contact.form.message,
  };

  const field = (name: ContactField) => {
    const error = errors[name];
    const shared = {
      id: `contact-${name}`,
      name,
      value: values?.[name] ?? "",
      "aria-invalid": error ? true : undefined,
      "aria-describedby": error ? `contact-${name}-error` : undefined,
      className: "bg-card",
    };
    const update = (value: string) => setValues((current: EmptyType) => ({ ...current, [name]: value }));

    return (
      <div className={name === "fullName" || name === "email" ? "" : "sm:col-span-2"}>
        <Label htmlFor={shared.id} className="mb-2 block text-sm font-semibold text-navy">
          {labels[name]}
        </Label>
        {name === "message" ? (
          <Textarea
            {...shared}
            rows={6}
            maxLength={2000}
            onChange={(event) => update(event.target.value)}
          />
        ) : (
          <Input
            {...shared}
            type={name === "email" ? "email" : "text"}
            dir={name === "email" ? "ltr" : undefined}
            autoComplete={name === "fullName" ? "name" : name === "email" ? "email" : "off"}
            maxLength={name === "email" ? 255 : 150}
            onChange={(event) => update(event.target.value)}
          />
        )}
        {error && (
          <p id={`contact-${name}-error`} className="mt-1.5 text-sm text-destructive">
            {error}
          </p>
        )}
      </div>
    );
  };

  return (
    <section id="contact" className="bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow={t.contact.eyebrow} title={t.contact.title} />
        <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">{t.contact.intro}</p>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <aside className="rounded-lg bg-navy p-8 text-primary-foreground lg:col-span-5">
            <dl className="space-y-8">
              <div className="flex gap-4">
                <MapPin className="mt-1 size-5 shrink-0 text-gold" />
                <div>
                  <dt className="text-xs font-bold tracking-widest text-primary-foreground/60 uppercase">
                    {t.contact.addressLabel}
                  </dt>
                  <dd className="mt-2 leading-relaxed">{t.contact.address}</dd>
                </div>
              </div>
              <div className="flex gap-4">
                <Phone className="mt-1 size-5 shrink-0 text-gold" />
                <div>
                  <dt className="text-xs font-bold tracking-widest text-primary-foreground/60 uppercase">
                    {t.contact.phoneLabel}
                  </dt>
                  <dd className="mt-2">
                    <a
                      href={PHONE_TEL}
                      dir="ltr"
                      className="inline-block text-lg font-bold underline-offset-4 hover:underline"
                    >
                      {PHONE_DISPLAY}
                    </a>
                  </dd>
                </div>
              </div>
            </dl>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 inline-flex items-center gap-2.5 rounded-md bg-whatsapp px-5 py-3 text-sm font-bold text-primary-foreground transition-opacity hover:opacity-90"
            >
              <WhatsAppIcon className="size-5" />
              {t.contact.whatsapp}
            </a>
          </aside>

          <form
            noValidate
            onSubmit={onSubmit}
            className="grid gap-5 rounded-lg border border-border bg-secondary p-8 sm:grid-cols-2 lg:col-span-7"
          >
            {field("fullName")}
            {field("email")}
            {field("subject")}
            {field("message")}
            <div className="sm:col-span-2">
              <button
                type="submit"
                disabled={formError.isPending}
                className="inline-flex items-center gap-2 rounded-md bg-teal px-6 py-3 text-sm font-bold text-primary-foreground transition-colors hover:bg-navy disabled:opacity-70"
              >
                {formError.isPending ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : (
                  <Send className="size-4 rtl:-scale-x-100" />
                )}
                {formError.isPending ? t.contact.form.sending : t.contact.form.submit}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}