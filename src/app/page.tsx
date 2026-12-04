import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { ButtonLink, SectionHead, TextLink } from "@/components/ui";
import { PersonalizedCta, QualitySection } from "@/components/sections";
import { CountUp } from "@/components/count-up";
import { ServicesShowcase } from "@/components/services-showcase";
import { HERO_VIDEO, SITE, wa } from "@/lib/data";
import { DEFAULT_FEATURED, getProducts } from "@/lib/catalog";

const FACTS = [
  { v: "ISO 9001", l: "Sistema de gestión de calidad certificado" },
  { v: "COFEPRIS", l: "Aviso de funcionamiento" },
  { v: "15,000 h", l: "Durabilidad de la conversión de lámpara" },
  { v: "20–25", l: "Recambios de aire por hora (NOM-016 SSA3-2012)" },
];

const MAKERS = [
  {
    title: "Aire de Presión Positiva",
    lead: "Somos fabricantes de Aire de Presión Positiva",
    text: "El sistema está diseñado para quirófanos de hasta 70 m3 de espacio, con capacidad de 20 a 25 recambios de acuerdo a la norma NOM-016 SSA3-2012. SSA. (COFEPRIS).",
    img: "/img/p/aire-presion.webp",
    pos: "object-[50%_44%]",
    href: "/producto/sistema-de-aire-de-presion-positiva-aire-artificial",
  },
  {
    title: "Consola",
    lead: "Somos fabricantes de Consolas hospitalarias para habitación del paciente",
    text: "Las consolas fabricadas por Five Medical Solutions Group, ayudan de una forma muy eficiente a conjuntar los servicios de gases medicinales y eléctrico, brindando al paciente encamado una atención completa.",
    img: "/img/prod/consola-1.webp",
    pos: "object-[50%_50%]",
    href: "/producto/consola",
  },
];


export const dynamic = "force-dynamic";

export default async function Home() {
  const all = await getProducts();
  const chosen = all.filter((p) => p.featured).slice(0, 4);
  const FEATURED = chosen.length ? chosen : DEFAULT_FEATURED.map((s) => all.find((p) => p.slug === s)).filter((p) => !!p);
  return (
    <>
      {/* HERO: video (o foto) a sangre, sin márgenes */}
      <section className="on-dark relative flex min-h-svh items-end overflow-hidden bg-night text-white">
        <Image
          src="/img/b/hero-poster.webp"
          alt="Monitor de signos vitales en un hospital"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        {HERO_VIDEO && (
          <video
            className="hero-video absolute inset-0 h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/img/b/hero-poster.webp"
            aria-hidden
          >
            {HERO_VIDEO.webm && <source src={HERO_VIDEO.webm} type="video/webm" />}
            <source src={HERO_VIDEO.mp4} type="video/mp4" />
          </video>
        )}
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.88)_0%,rgba(0,0,0,0.55)_35%,rgba(0,0,0,0.15)_65%,rgba(0,0,0,0.45)_100%)]"
        />

        <div className="relative mx-auto w-full max-w-7xl px-5 pb-14 pt-40 sm:px-8 sm:pb-20">
          <h1 className="rise text-[3.4rem] font-semibold leading-[0.96] sm:text-7xl lg:text-[6.5rem] xl:text-[7.25rem]">
            Tu dosis de
            <br />
            <span className="text-brand-300">ingeniería biomédica</span>
          </h1>
          <div className="rise rise-2 mt-7 sm:mt-9">
            <p className="max-w-xl text-base leading-snug text-white/80 sm:text-xl">{SITE.description}</p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <ButtonLink href={wa("Hola, me gustaría solicitar una cotización.")} variant="on-dark" external>
                Cotizar equipo o servicio
              </ButtonLink>
              <ButtonLink href="/tienda" variant="outline-light">
                Ver catálogo
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* QUIÉNES SOMOS */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-5 pb-24 pt-24 sm:px-8 sm:pb-36 sm:pt-36">
          <p className="reveal mx-auto max-w-5xl text-center text-3xl font-semibold leading-[1.15] tracking-tight text-ink sm:text-4xl lg:text-5xl">
            Somos una empresa socialmente responsable orientada al sector biomédico{" "}
            <span className="text-ink/50">
              dedicados a otorgar servicio integral a hospitales y clínicas del sector público y
              privado, posicionados en el mercado biomédico por nuestra calidad y efectividad de
              ejecución.
            </span>
          </p>
          <p className="reveal mx-auto mt-8 max-w-2xl text-center text-xl leading-snug text-ink/65">
            Buscamos la satisfacción de nuestros clientes con responsabilidad, diversidad e
            innovación continua lo que nos hace mantenernos en la punta como primera opción.
          </p>
          <div className="mt-4 flex justify-center">
            <TextLink href="/acerca">Conocer Más</TextLink>
          </div>

          <div className="mt-20 grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:grid-rows-2">
            <div className="reveal-scale relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-paper sm:col-span-2 sm:rounded-[2.5rem] lg:col-span-1 lg:row-span-2 lg:aspect-auto">
              <Image
                src="/img/b/hero.webp"
                alt="Equipo quirúrgico trabajando bajo una lámpara de quirófano"
                fill
                sizes="(min-width:1024px) 380px, 100vw"
                className="object-cover object-[50%_20%]"
              />
            </div>
            {FACTS.map((f) => (
              <div key={f.v} className="reveal flex min-h-56 flex-col justify-between rounded-[2rem] bg-paper p-7 sm:rounded-[2.5rem] sm:p-9">
                <dl className="flex h-full flex-col-reverse justify-between gap-10">
                  <dt className="text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
                    <CountUp text={f.v} />
                  </dt>
                  <dd className="max-w-[16rem] text-base leading-snug text-ink/65">{f.l}</dd>
                </dl>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICIOS EFICIENTES */}
      <section className="bg-paper">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-36">
          <SectionHead
            title="Servicios Eficientes"
            action={
              <>
                <ButtonLink href="/servicios">Ver Servicios</ButtonLink>
                <TextLink href={wa("Hola, quiero cotizar un servicio.")} external>
                  Cotizar servicio
                </TextLink>
              </>
            }
          >
            {SITE.commitment}
          </SectionHead>
          <div className="mt-16 sm:mt-20">
            <ServicesShowcase />
          </div>
        </div>
      </section>

      {/* SOMOS FABRICANTES */}
      <section id="fabricantes" className="scroll-mt-24 bg-white">
        <div className="mx-auto max-w-[88rem] px-3 py-24 sm:px-5 sm:py-36">
          <SectionHead title="Somos Fabricantes">
            Somos fabricantes de Aire de Presión Positiva y Consolas con toma de oxígeno, con
            procesos certificados ante ISO 9001:2015.
          </SectionHead>

          <div className="mt-16 grid gap-3 sm:mt-20 sm:gap-5 lg:grid-cols-2">
            {MAKERS.map((c) => (
              <article
                key={c.title}
                className="zoom-host reveal flex flex-col overflow-hidden rounded-[2rem] bg-paper sm:rounded-[2.5rem]"
              >
                <div className="px-6 pt-12 text-center sm:px-12 sm:pt-16">
                  <h3 className="text-4xl font-semibold sm:text-5xl">{c.title}</h3>
                  <p className="mx-auto mt-4 max-w-md text-lg font-medium leading-snug text-brand-700">{c.lead}</p>
                  <p className="mx-auto mt-3 max-w-lg text-base leading-relaxed text-ink/65">{c.text}</p>
                  <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
                    <ButtonLink href={c.href}>Ver Producto</ButtonLink>
                    <TextLink href={wa(`Hola, quiero cotizar: ${c.title}`)} external>
                      Cotizar
                    </TextLink>
                  </div>
                </div>
                <div className="relative mt-10 aspect-[4/3] w-full flex-1 overflow-hidden lg:aspect-auto lg:min-h-[26rem]">
                  <Image
                    src={c.img}
                    alt={c.title}
                    fill
                    sizes="(min-width:1024px) 700px, 100vw"
                    className={`zoom object-cover mix-blend-multiply ${c.pos}`}
                  />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCTOS DE CALIDAD */}
      <section className="bg-paper">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-36">
          <SectionHead title="Productos de Calidad" action={<ButtonLink href="/tienda">Ver Tienda</ButtonLink>}>
            En Five Medical, Nuestros procesos se desarrollan bajo un Sistema de Gestión de Calidad
            basado en la norma ISO 9001:2015, lo que nos permite mantener altos estándares en cada
            etapa, desde la recepción y evaluación de los equipos hasta su entrega final. De esta
            manera, aseguramos que cada equipo cumpla con los requisitos de desempeño y calidad que
            nuestros clientes esperan.
          </SectionHead>

          <ul className="mt-16 grid grid-cols-2 gap-3 sm:mt-20 sm:gap-5 lg:grid-cols-4">
            {FEATURED.map((p) => (
              <li key={p!.slug} className="reveal">
                <Link
                  href={`/producto/${p!.slug}`}
                  className="card-link group flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-white sm:rounded-[2rem]"
                >
                  <div className="relative aspect-square overflow-hidden">
                    <Image
                      src={p!.images[0]}
                      alt=""
                      fill
                      sizes="(min-width:1024px) 300px, 50vw"
                      className="zoom object-contain p-5 sm:p-8"
                    />
                  </div>
                  <div className="flex flex-1 flex-col px-5 pb-6 sm:px-7 sm:pb-8">
                    <h3 className="hyphens-auto break-words text-lg font-semibold leading-snug sm:text-xl">{p!.name}</h3>
                    <span className="mt-auto inline-flex items-center gap-0.5 pt-4 text-[15px] font-medium text-brand-700">
                      Ver más
                      <ChevronRight size={17} aria-hidden className="transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <QualitySection />
      <PersonalizedCta details />
    </>
  );
}
