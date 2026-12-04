"use client";

import Image from "next/image";
import Link from "next/link";
import { Fragment, useMemo, useState } from "react";
import { ChevronRight, Search } from "lucide-react";
import { ButtonLink } from "@/components/ui";
import { wa } from "@/lib/data";
import type { Category } from "@/lib/catalog";
import type { Product } from "@/lib/products";

/** Categoría que se muestra en la tarjeta: la más específica, sin "Equipo médico" ni "Sin categorizar". */
const category = (p: Product) =>
  p.cats.find((c) => c !== "Equipo médico" && c !== "Sin categorizar") ?? "";

export function Catalog({ products, categories }: { products: Product[]; categories: Category[] }) {
  const [cat, setCat] = useState("Todos");
  const [q, setQ] = useState("");

  const items = useMemo(() => {
    const term = q.trim().toLowerCase();
    return products.filter(
      (p) =>
        (cat === "Todos" || p.cats.includes(cat)) &&
        (!term || p.name.toLowerCase().includes(term)),
    );
  }, [products, cat, q]);

  return (
    <div className="mx-auto max-w-7xl px-5 pb-14 pt-4 sm:px-8 sm:pb-20 sm:pt-6">
      <div className="flex flex-col gap-5">
        <label className="relative block w-full max-w-md">
          <span className="sr-only">Buscar equipo</span>
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink/65" aria-hidden />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Buscar equipo…"
            className="min-h-12 w-full rounded-full bg-paper py-2.5 pl-11 pr-4 text-base outline-none transition placeholder:text-ink/55 focus:bg-white focus:ring-2 focus:ring-brand-600"
          />
        </label>
        <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:px-8 lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0 lg:pb-0" role="group" aria-label="Categorías">
          {[{ name: "Todos" } as Category, ...categories].map((c) => (
            <button
              key={c.name}
              type="button"
              onClick={() => setCat(c.name)}
              aria-pressed={cat === c.name}
              className={`inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-4 text-sm font-medium transition ${
                c.image ? "pl-2" : ""
              } ${cat === c.name ? "bg-ink text-white" : "bg-paper text-ink/80 hover:bg-ink/10 hover:text-ink"}`}
            >
              {c.image && <Image src={c.image} alt="" width={28} height={28} unoptimized className="h-7 w-7 rounded-full object-cover" />}
              {c.name}
            </button>
          ))}
        </div>
      </div>

      <h2 className="sr-only">Equipos del catálogo</h2>
      <p className="mt-8 text-sm text-ink/70" aria-live="polite">
        Mostrando {items.length} de {products.length} resultados
      </p>

      <ul className="mt-4 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
        {items.map((p, idx) => (
          <Fragment key={p.slug}>
          {idx === 12 && !q && cat === "Todos" && (
            <li className="col-span-full">
              <div className="rounded-[2rem] bg-ink p-8 text-white sm:p-12">
                <div className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">
                  <div>
                    <p className="text-3xl font-semibold sm:text-4xl">¿No encuentras el equipo que buscas?</p>
                    <p className="mt-2 text-white/90">Escríbenos y personal capacitado te atiende.</p>
                  </div>
                  <ButtonLink href={wa("Hola, busco un equipo médico que no vi en el catálogo.")} variant="on-dark" external>
                    Cotizar por WhatsApp
                  </ButtonLink>
                </div>
              </div>
            </li>
          )}
          <li>
            <Link
              href={`/producto/${p.slug}`}
              className="card-link group flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-paper"
            >
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src={p.images[0]}
                  alt=""
                  fill
                  sizes="(min-width:1280px) 280px, (min-width:640px) 45vw, 100vw"
                  className="zoom object-contain p-4 mix-blend-multiply sm:p-7"
                />
              </div>
              <div className="flex flex-1 flex-col px-4 pb-5 sm:px-6 sm:pb-7">
                <p className="min-h-5 text-sm text-ink/65">{category(p)}</p>
                <h3 className="mt-2 flex-1 hyphens-auto break-words text-lg font-semibold leading-snug sm:text-xl">{p.name}</h3>
                {p.price && <p className="mt-2 text-sm font-semibold text-wine-600">{p.price}</p>}
                <span className="mt-3 inline-flex min-h-11 items-center gap-0.5 text-[15px] font-medium text-brand-700">
                  Leer más <ChevronRight size={17} aria-hidden className="transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          </li>
          </Fragment>
        ))}
      </ul>

      {items.length === 0 && (
        <div className="py-20 text-center">
          <p className="text-ink/70">No encontramos equipos con ese criterio. Escríbenos y lo conseguimos.</p>
          <button
            type="button"
            onClick={() => {
              setCat("Todos");
              setQ("");
            }}
            className="mt-5 inline-flex min-h-11 items-center rounded-full bg-paper px-6 text-[15px] font-medium hover:bg-ink/10"
          >
            Quitar filtros
          </button>
        </div>
      )}
    </div>
  );
}
