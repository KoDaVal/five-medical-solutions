import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, ChevronRight } from "lucide-react";
import { ClosingBlock } from "@/components/sections";
import { CountUp } from "@/components/count-up";
import { ButtonLink, SectionHead, TextLink } from "@/components/ui";
import { SERVICES, SITE, wa } from "@/lib/data";

export const metadata: Metadata = {
  title: "Servicios",
  description: SITE.description,
};

const STEPS = [
  { t: "Recepción y evaluación", d: "Cada proceso empieza con la recepción y evaluación de los equipos." },
  { t: "Calidad ISO 9001:2015", d: "Todo bajo un Sistema de Gestión de Calidad basado en la norma ISO 9001:2015." },
  { t: "Entrega final con garantía", d: "Aseguramos el desempeño y la calidad que nuestros clientes esperan, con las garantías de su uso." },
];

/** Distribución del bento de servicios (4 columnas en escritorio). */
const TILE = [
  "lg:col-span-2 lg:row-span-2",
  "lg:col-span-2",
  "lg:col-span-1",
  "lg:col-span-1",
  "lg:col-span-1",
  "lg:col-span-2",
  "lg:col-span-1",
];
const TILE_IMG: Record<string, string> = {
  "conversion-de-lampara": "/img/s/lampara-2.webp",
  fabricacion: "/img/p/aire-presion.webp",
};
/** Tarjetas cuya foto tiene fondo blanco: texto oscuro sobre gris claro. */
const TILE_LIGHT = new Set(["fabricacion"]);

export default function ServiciosPage() {
  return (
    <>
      {/* HERO */}
      <section className="on-dark relative flex min-h-[80svh] items-end overflow-hidden bg-night text-white">
        <Image
          src="/img/s/lampara-2.webp"
          alt="Lámpara de quirófano LED encendida"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[50%_0%]"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.85)_0%,rgba(0,0,0,0.45)_45%,rgba(0,0,0,0.2)_100%)]"
        />
        <div className="relative mx-auto w-full max-w-7xl px-5 pb-14 pt-40 sm:px-8 sm:pb-20">
          <nav aria-label="Ruta" className="rise flex items-center gap-1 text-sm text-white/75">
            <Link href="/" className="inline-flex min-h-11 items-center hover:text-white">
              Inicio
            </Link>
            <ChevronRight size={14} aria-hidden />
            <span className="text-white">Servicios</span>
          </nav>
          <h1 className="rise rise-1 mt-2 text-[4rem] font-semibold leading-[0.95] sm:text-8xl lg:text-[8.5rem]">Servicios</h1>
          <div className="rise rise-2 mt-7 flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
            <p className="max-w-xl text-base leading-snug text-white/80 sm:text-xl">{SITE.description}</p>
            <div className="flex flex-wrap items-center gap-3">
              <ButtonLink href={wa("Hola, quiero cotizar un servicio.")} variant="on-dark" external>
                Cotizar servicio
              </ButtonLink>
              <ButtonLink href="/tienda" variant="outline-light">
                Ver catálogo
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* ÍNDICE EN BENTO: cada tarjeta lleva a su sección */}
      <section className="bg-white">
        <div className="mx-auto max-w-[88rem] px-3 py-24 sm:px-5 sm:py-36">
          <SectionHead title="Servicios Eficientes">{SITE.commitment}</SectionHead>
          <ul className="mt-16 grid gap-3 sm:mt-20 sm:grid-cols-2 sm:gap-5 lg:auto-rows-[18rem] lg:grid-cols-4">
            {SERVICES.map((s, i) => (
              <li key={s.slug} className={`reveal ${TILE[i]}`}>
                <Link
                  href={`#${s.slug}`}
                  className={`card-link group relative block h-full min-h-72 overflow-hidden rounded-[2rem] sm:rounded-[2.5rem] ${
                    TILE_LIGHT.has(s.slug) ? "bg-paper text-ink" : "bg-ink text-white"
                  }`}
                >
                  <Image
                    src={TILE_IMG[s.slug] ?? s.images[0]}
                    alt=""
                    fill
                    sizes="(min-width:1024px) 45vw, 100vw"
                    className={`zoom object-cover ${TILE_LIGHT.has(s.slug) ? "object-[50%_30%] mix-blend-multiply" : ""}`}
                  />
                  {!TILE_LIGHT.has(s.slug) && (
                    <div
                      aria-hidden
                      className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.8)_0%,rgba(0,0,0,0.25)_55%,rgba(0,0,0,0.05)_100%)]"
                    />
                  )}
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 sm:p-8">
                    <div>
                      <h3 className={`font-semibold leading-tight ${i === 0 ? "text-3xl sm:text-5xl" : "text-2xl sm:text-3xl"}`}>
                        {s.title}
                      </h3>
                      {i === 0 && (
                        <p className="mt-3 line-clamp-3 max-w-md text-base leading-snug text-white/80">{s.short}</p>
                      )}
                    </div>
                    <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-full transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${TILE_LIGHT.has(s.slug) ? "bg-ink text-white" : "bg-white text-ink"}`}>
                      <ArrowUpRight size={20} aria-hidden />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* DETALLE: un capítulo por servicio, en tarjetas grandes */}
      <section className="bg-white pb-24 sm:pb-36">
        <div className="mx-auto grid max-w-[88rem] gap-3 px-3 sm:gap-5 sm:px-5">
          {SERVICES.map((s, i) => {
            const flip = i % 2 === 1;
            const many = s.images.length > 1;
            return (
              <article
                key={s.slug}
                id={s.slug}
                className="reveal scroll-mt-24 overflow-hidden rounded-[2rem] bg-paper sm:rounded-[2.5rem]"
              >
                <div className="grid items-center lg:grid-cols-2">
                  <div className={`p-7 sm:p-14 ${flip ? "lg:order-2" : ""}`}>
                    <h2 className="hyphens-auto break-words text-[2.5rem] font-semibold leading-[1.02] sm:text-5xl lg:text-6xl">
                      {s.title}
                    </h2>

                    {s.bullets && (
                      <ul className="mt-7 space-y-2.5">
                        {s.bullets.map((b) => (
                          <li key={b} className="flex gap-3 text-base font-medium">
                            <Check size={20} className="mt-0.5 shrink-0 text-brand-700" strokeWidth={2.5} aria-hidden />
                            {b}
                          </li>
                        ))}
                      </ul>
                    )}

                    <p className="mt-6 text-lg leading-relaxed text-ink/75">{s.text}</p>

                    {s.callout && (
                      <p className="mt-6 rounded-2xl bg-white p-5 text-base leading-relaxed text-ink/85">{s.callout}</p>
                    )}

                    {s.tiles && (
                      <dl className={`mt-8 grid gap-3 ${s.tiles.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
                        {s.tiles.map((t) => (
                          <div key={t.v} className="rounded-2xl bg-white p-5">
                            <dt className="whitespace-nowrap text-3xl font-semibold tracking-tight text-ink">
                              <CountUp text={t.v} />
                            </dt>
                            <dd className="mt-2 text-sm leading-snug text-ink/70">{t.l}</dd>
                          </div>
                        ))}
                      </dl>
                    )}

                    {s.chips && (
                      <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                        {s.chips.map((c) => (
                          <li key={c} className="flex items-center gap-2.5 rounded-full bg-white px-4 py-2.5 text-sm font-medium">
                            <Check size={16} className="shrink-0 text-brand-700" strokeWidth={2.5} aria-hidden />
                            {c}
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2">
                      <ButtonLink href={wa(`Hola, quiero cotizar el servicio de ${s.title}.`)} external>
                        Cotizar este servicio
                      </ButtonLink>
                      <TextLink href="/contacto">Hablar con un asesor</TextLink>
                    </div>
                  </div>

                  {s.slug === "fabricacion" ? (
                    <div className={`grid gap-3 p-3 sm:p-4 ${flip ? "lg:order-1" : ""}`}>
                      {[
                        { t: "Aire de Presión Positiva", href: "/producto/sistema-de-aire-de-presion-positiva-aire-artificial", img: "/img/p/aire-presion.webp", pos: "object-[50%_44%]" },
                        { t: "Consola", href: "/producto/consola", img: "/img/prod/consola-1.webp", pos: "object-[50%_50%]" },
                      ].map((p) => (
                        <Link key={p.t} href={p.href} className="card-link group block overflow-hidden rounded-[1.75rem] bg-white">
                          <div className="relative aspect-[16/9] overflow-hidden">
                            <Image src={p.img} alt="" fill sizes="(min-width:1024px) 560px, 90vw" className={`zoom object-cover mix-blend-multiply ${p.pos}`} />
                          </div>
                          <p className="flex items-center justify-between px-6 pb-5 pt-1 text-xl font-semibold">
                            {p.t}
                            <span className="inline-flex items-center gap-0.5 font-sans text-[15px] font-medium text-brand-700">
                              Ver producto <ChevronRight size={17} aria-hidden />
                            </span>
                          </p>
                        </Link>
                      ))}
                    </div>
                  ) : (
                    s.images.length > 0 && (
                      <div className={`grid gap-3 p-3 sm:p-4 ${many ? "grid-cols-2" : ""} ${flip ? "lg:order-1" : ""}`}>
                        {s.images.map((src, k) => (
                          <div
                            key={src}
                            className={`zoom-host relative overflow-hidden rounded-[1.5rem] bg-white ${
                              many && s.images.length % 2 === 1 && k === 0
                                ? "col-span-2 aspect-[16/10]"
                                : many
                                  ? "aspect-square"
                                  : "aspect-[4/3]"
                            }`}
                          >
                            <Image src={src} alt={`${s.title}, foto ${k + 1}`} fill sizes="(min-width:1024px) 340px, 45vw" className="zoom object-cover" />
                          </div>
                        ))}
                      </div>
                    )
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* DE LA RECEPCIÓN A LA ENTREGA */}
      <section className="bg-paper">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-36">
          <SectionHead title="De la recepción a la entrega final" />
          <ol className="mt-16 grid gap-3 sm:mt-20 sm:gap-5 md:grid-cols-3">
            {STEPS.map(({ t, d }, i) => (
              <li key={t} className="reveal rounded-[2rem] bg-white p-8 sm:rounded-[2.5rem] sm:p-10">
                <span className="text-6xl font-semibold tracking-tight text-brand-600">{i + 1}</span>
                <h3 className="mt-6 text-2xl font-semibold">{t}</h3>
                <p className="mt-3 text-base leading-relaxed text-ink/70">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ClosingBlock />
    </>
  );
}
