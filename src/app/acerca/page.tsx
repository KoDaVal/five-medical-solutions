import type { Metadata } from "next";
import Image from "next/image";
import { ClosingBlock } from "@/components/sections";
import { ButtonLink, PageHero, TextLink } from "@/components/ui";
import { SITE, wa } from "@/lib/data";

export const metadata: Metadata = {
  title: "Acerca",
  description: "Política de calidad, historia, misión, visión y valores de Five Medical Solutions Group.",
};

const VALUES = [
  "Compromiso y gratitud",
  "Innovación y profesionalismo en nuestros productos y servicios",
  "Transparencia en las relaciones humanas y comerciales",
  "Colaboración con clientes, proveedores y coordinadores",
];

export default function AcercaPage() {
  return (
    <>
      <PageHero
        title="Política de Calidad"
        actions={
          <>
            <ButtonLink href="/tienda">Ver catálogo</ButtonLink>
            <TextLink href={wa("Hola, me gustaría recibir atención personalizada.")} external>
              Hablar con un asesor
            </TextLink>
          </>
        }
      >
        {SITE.description}
      </PageHero>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
          <p className="max-w-5xl font-display text-3xl font-normal leading-[1.2] tracking-tight sm:text-5xl">
            Nuestro compromiso con las partes interesadas es otorgarles productos y servicios
            eficientes, con personal capacitado, así como las garantías de su uso. Todo bajo la norma
            ISO 9001:2015 y normas de salud, las cuales se integran a la mejora continua del sistema
            de gestión de calidad.
          </p>
        </div>
      </section>

      <section className="bg-paper">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-2 lg:gap-20">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
            <Image
              src="/img/b/historia.webp"
              alt="Profesional de la salud en quirófano"
              fill
              sizes="(min-width:1024px) 600px, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <h2 className="font-display text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl">Historia</h2>
            <p className="mt-6 text-lg leading-relaxed text-ink/75">
              Somos una empresa socialmente responsable orientada al sector biomédico dedicados a
              otorgar servicio integral a hospitales y clínicas del sector público y privado,
              posicionados en el mercado biomédico por nuestra calidad y efectividad de ejecución.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-ink/75">
              Estamos certificados en ISO 9001:2015 y contamos con permiso COFEPRIS. Buscamos la
              satisfacción de nuestros clientes con responsabilidad, diversidad e innovación continua
              lo que nos hace mantenernos en la punta como primera opción.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-28 md:grid-cols-2 md:gap-20">
          {[
            {
              t: "Misión",
              d: "Somos una empresa orientada a prestar a la sociedad médica servicios y productos con los más altos estándares de calidad en ingeniería biomédica, comprometidos con la innovación y responsabilidad social, satisfaciendo la demanda en beneficio de nuestros clientes y contribuyendo al mejoramiento de sus áreas médicas.",
            },
            {
              t: "Visión",
              d: "Establecernos como una empresa de ingeniería biomédica líder a nivel nacional, aumentando la oferta de servicios en las diferentes áreas médicas y la mejora de nuestras relaciones socio comerciales con nuestros clientes.",
            },
          ].map(({ t, d }) => (
            <div key={t} className="border-t border-ink pt-6">
              <h2 className="font-display text-5xl font-semibold tracking-tight">{t}</h2>
              <p className="mt-5 text-lg leading-relaxed text-ink/75">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-paper">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
          <h2 className="font-display text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl">Valores</h2>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-ink/75">
            En Five Medical Solutions Group, S.A. de C.V., nos caracterizamos por desarrollar una
            atención regida por valores primordiales que promuevan la satisfacción en clientes,
            proveedores y colaboradores, como son:
          </p>
          <ol className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((t, i) => (
              <li key={t} className="border-t border-ink/25 pt-5">
                <span className="font-display text-xl text-brand-700">{String(i + 1).padStart(2, "0")}</span>
                <p className="mt-3 font-display text-2xl font-semibold leading-snug">{t}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 py-20 sm:px-8 sm:py-24 lg:flex-row lg:items-center">
          <div className="max-w-3xl">
            <h2 className="font-display text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl">
              Productos de Calidad
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-ink/75">
              Five medical está comprometido con la calidad, por lo cual todos nuestros equipos pasan
              por un estricto proceso que aseguran su buen funcionamiento
            </p>
          </div>
          <ButtonLink href="/tienda">Ver Tienda</ButtonLink>
        </div>
      </section>

      <ClosingBlock />
    </>
  );
}
