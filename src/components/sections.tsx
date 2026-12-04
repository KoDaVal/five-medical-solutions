import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { GradientAnimation } from "@/components/cult/gradient-animation";
import { ButtonLink, Email } from "@/components/ui";
import { DOCS, SITE, wa } from "@/lib/data";
import type { Block } from "@/lib/products";

/** Banda final: tarjeta oscura con título grande centrado y acciones. */
export function CtaBand({
  title,
  text,
  details = false,
  children,
}: {
  title: string;
  text: string;
  details?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <section className="bg-white px-3 pb-3 sm:px-5 sm:pb-5">
      <div className="on-dark reveal-scale relative mx-auto max-w-[88rem] overflow-hidden rounded-[2rem] bg-ink text-white sm:rounded-[2.5rem]">
        <GradientAnimation
          className="pointer-events-none"
          animationDuration={16}
          gradients={[
            { centerX: 50, centerY: 0, stops: [{ color: "rgba(60,132,124,0.42)", position: 0 }, { color: "rgba(60,132,124,0)", position: 70 }] },
            { centerX: 78, centerY: 8, stops: [{ color: "rgba(60,132,124,0.42)", position: 0 }, { color: "rgba(60,132,124,0)", position: 70 }] },
            { centerX: 22, centerY: 4, stops: [{ color: "rgba(60,132,124,0.42)", position: 0 }, { color: "rgba(60,132,124,0)", position: 70 }] },
          ]}
        />
        <div className="relative px-6 py-20 text-center sm:px-12 sm:py-32">
          <h2 className="mx-auto max-w-4xl text-5xl font-semibold leading-[1.02] sm:text-7xl">{title}</h2>
          <p className="mx-auto mt-6 max-w-2xl text-xl leading-snug text-white/70 sm:text-2xl">{text}</p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">{children}</div>

          {details && (
            <dl className="mx-auto mt-20 grid max-w-5xl gap-x-10 gap-y-2 border-t border-white/15 text-left md:grid-cols-[1fr_1fr_1.4fr]">
              {[
                {
                  t: "Ubicación",
                  v: (
                    <a href={SITE.map} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
                      {SITE.address}
                    </a>
                  ),
                },
                {
                  t: "Teléfonos",
                  v: (
                    <>
                      {SITE.phones.map((p) => (
                        <a key={p.href} href={p.href} className="flex min-h-11 items-center underline-offset-4 hover:underline">
                          {p.label}
                        </a>
                      ))}
                    </>
                  ),
                },
                {
                  t: "Correo",
                  v: (
                    <a href={`mailto:${SITE.email}`} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
                      <Email value={SITE.email} />
                    </a>
                  ),
                },
              ].map(({ t, v }) => (
                <div key={t} className="pt-8">
                  <dt className="text-sm text-white/60">{t}</dt>
                  <dd className="mt-1 text-lg">{v}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>
    </section>
  );
}

/** Cierre de las páginas interiores: "Tu Dosis de Ingeniería Biomédica" con acciones. */
export function ClosingBlock() {
  return (
    <CtaBand title="Tu Dosis de Ingeniería Biomédica" text={SITE.commitment}>
      <ButtonLink href={wa("Hola, me gustaría solicitar una cotización.")} variant="on-dark" external>
        Cotizar por WhatsApp
      </ButtonLink>
      <ButtonLink href="/contacto" variant="outline-light">
        Contacto
      </ButtonLink>
    </CtaBand>
  );
}

/** "Atención personalizada · Personal capacitado". */
export function PersonalizedCta({ details = false }: { details?: boolean }) {
  return (
    <CtaBand title="Atención personalizada" text="Personal capacitado" details={details}>
      <ButtonLink href={wa("Hola, me gustaría recibir atención personalizada.")} variant="on-dark" external>
        Escribir por WhatsApp
      </ButtonLink>
      <ButtonLink href={SITE.phones[0].href} variant="outline-light">
        Llamar {SITE.phones[0].label}
      </ButtonLink>
    </CtaBand>
  );
}

/** "Sistema de Gestión de Calidad" con los documentos de certificación. */
export function QualitySection({ showContact = true }: { showContact?: boolean }) {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-36">
      <div className="reveal mx-auto max-w-4xl text-center">
        <h2 className="text-5xl font-semibold leading-[1.02] sm:text-7xl">Sistema de Gestión de Calidad</h2>
        <p className="mx-auto mt-6 max-w-2xl text-xl leading-snug text-ink/65 sm:text-2xl">
          Estamos certificados en ISO 9001:2015 y contamos con aviso de funcionamiento COFEPRIS.
          Buscamos la satisfacción de nuestros clientes con responsabilidad, diversidad e
          innovación continua lo que nos hace mantenernos en la punta como primera opción.
        </p>
        {showContact && (
          <div className="mt-9 flex justify-center">
            <ButtonLink href="/contacto">Contacto</ButtonLink>
          </div>
        )}
      </div>

      <ul className="reveal mx-auto mt-16 grid max-w-4xl gap-2 sm:grid-cols-2">
        {DOCS.map((d) => (
          <li key={d.href}>
            <a
              href={d.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-h-16 items-center justify-between gap-4 rounded-2xl bg-paper px-6 py-4 text-base font-medium transition-colors hover:bg-brand-50 hover:text-brand-800"
            >
              {d.label}
              <ArrowUpRight size={18} aria-hidden className="shrink-0 text-ink/45 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-700" />
            </a>
          </li>
        ))}
      </ul>

      <div className="mt-16 flex justify-center">
        <Image
          src="/img/b/alianzas.webp"
          alt="Mérito, RH, Clúster, COPARMEX y SOMIB"
          width={492}
          height={79}
          className="h-auto w-full max-w-lg mix-blend-multiply"
        />
      </div>
    </section>
  );
}

/** Renderiza los bloques de texto (párrafos, encabezados y listas) de un producto. */
export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-4">
      {blocks.map((b, i) => {
        if (b.t === "h")
          return (
            <h3 key={i} className="pt-3 text-xl font-semibold">
              {b.x}
            </h3>
          );
        if (b.t === "ul")
          return (
            <ul key={i} className="space-y-2.5">
              {b.x.map((it) => (
                <li key={it} className="flex gap-3 text-base leading-relaxed text-ink/80">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-600" aria-hidden />
                  {it}
                </li>
              ))}
            </ul>
          );
        return (
          <p key={i} className="text-base leading-relaxed text-ink/80">
            {b.x}
          </p>
        );
      })}
    </div>
  );
}
