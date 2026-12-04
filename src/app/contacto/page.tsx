import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { ButtonLink, Email, PageHero, TextLink } from "@/components/ui";
import { SITE, wa } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contacto",
  description: "Contacta a Five Medical Solutions Group en San Andrés Cholula, Puebla.",
};

export default function ContactoPage() {
  const rows = [
    {
      Icon: MapPin,
      t: "Dirección",
      body: (
        <a href={SITE.map} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center hover:text-brand-700">
          {SITE.address}
        </a>
      ),
    },
    {
      Icon: Phone,
      t: "Llámanos",
      body: (
        <>
          {SITE.phones.map((p) => (
            <a key={p.href} href={p.href} className="flex min-h-11 items-center hover:text-brand-700">
              {p.label}
            </a>
          ))}
        </>
      ),
    },
    {
      Icon: Mail,
      t: "Correo",
      body: (
        <a href={`mailto:${SITE.email}`} className="inline-flex min-h-11 items-center text-base hover:text-brand-700 sm:text-xl">
          <Email value={SITE.email} />
        </a>
      ),
    },
  ];

  return (
    <>
      <PageHero
        title="Contacto"
        actions={
          <>
            <ButtonLink href={wa("Hola, me gustaría recibir atención personalizada.")} external>
              Escribir por WhatsApp
            </ButtonLink>
            <TextLink href={SITE.phones[0].href}>Llamar {SITE.phones[0].label}</TextLink>
          </>
        }
      >
        {SITE.description}
      </PageHero>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-5 pt-20 sm:px-8">
          <h2 className="font-display text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl">Ponte en Contacto</h2>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-ink/75">{SITE.commitment}</p>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-1">
            {[
              ["Facebook", SITE.facebook],
              ["Instagram", SITE.instagram],
              ["WhatsApp", wa()],
            ].map(([l, h]) => (
              <li key={l}>
                <TextLink href={h} external>
                  {l}
                </TextLink>
              </li>
            ))}
          </ul>
        </div>

        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-14 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20 lg:pb-28">
          <dl className="border-t border-ink/20">
            {rows.map(({ Icon, t, body }) => (
              <div key={t} className="border-b border-ink/20 py-6">
                <dt className="flex items-center gap-3 text-sm text-ink/70">
                  <Icon size={20} className="shrink-0 text-brand-700" aria-hidden />
                  {t}
                </dt>
                <dd className="mt-1 pl-8 font-display text-2xl font-semibold leading-snug">{body}</dd>
              </div>
            ))}
          </dl>

          <div className="rounded-3xl border border-ink/15 bg-paper p-6 sm:p-10">
            <h2 className="font-display text-4xl font-semibold">Escríbenos</h2>
            <p className="mb-7 mt-2 text-ink/70">Te respondemos por WhatsApp con tu mensaje ya redactado.</p>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
