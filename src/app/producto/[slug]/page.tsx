import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BadgeCheck, ChevronRight, MessageCircle, Phone } from "lucide-react";
import { Blocks } from "@/components/sections";
import { getProducts } from "@/lib/catalog";
import { SITE, wa } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: PageProps<"/producto/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = (await getProducts()).find((o) => o.slug === slug);
  if (!p) return {};
  const first = p.short.find((b) => b.t === "p");
  return {
    title: p.name,
    description: first && first.t === "p" ? first.x.slice(0, 160) : SITE.description,
    openGraph: { images: [p.images[0]] },
  };
}

export default async function ProductPage({ params }: PageProps<"/producto/[slug]">) {
  const { slug } = await params;
  const products = await getProducts();
  const p = products.find((o) => o.slug === slug);
  if (!p) notFound();

  const related = products.filter((o) => o.slug !== p.slug && o.cats.some((c) => p.cats.includes(c))).slice(0, 4);

  return (
    <article className="mx-auto max-w-7xl px-5 pb-10 pt-28 sm:px-8 sm:pb-14 sm:pt-32">
      <nav aria-label="Ruta" className="flex flex-wrap items-center gap-1.5 text-sm text-ink/70">
        <Link href="/" className="inline-flex min-h-11 items-center hover:text-ink">Inicio</Link>
        <ChevronRight size={14} aria-hidden />
        <Link href="/tienda" className="inline-flex min-h-11 items-center hover:text-ink">Catálogo</Link>
        <ChevronRight size={14} aria-hidden />
        <span className="text-ink">{p.name}</span>
      </nav>

      <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="space-y-3 lg:sticky lg:top-28 lg:self-start">
          <div className="relative aspect-square overflow-hidden rounded-[2rem] bg-paper">
            <Image
              src={p.images[0]}
              alt={p.name}
              fill
              priority
              sizes="(min-width:1024px) 600px, 100vw"
              className="object-contain p-8 mix-blend-multiply"
            />
          </div>
          {p.images.length > 1 && (
            <div className="grid grid-cols-4 gap-3">
              {p.images.slice(1).map((src, i) => (
                <div key={src} className="relative aspect-square overflow-hidden rounded-2xl bg-paper">
                  <Image src={src} alt={`${p.name}, imagen ${i + 2}`} fill sizes="150px" className="object-contain p-2" />
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          <ul className="flex flex-wrap gap-2">
            {p.cats.map((c) => (
              <li key={c} className="rounded-full bg-paper px-3 py-1 text-xs font-medium text-ink/75">
                {c}
              </li>
            ))}
          </ul>
          <h1 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl">
            {p.name}
          </h1>
          {p.price && <p className="mt-3 font-display text-2xl font-semibold text-wine-600">{p.price}</p>}

          {p.short.length > 0 && (
            <div className="mt-6">
              <Blocks blocks={p.short} />
            </div>
          )}

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={wa(`Hola, quiero cotizar: ${p.name}`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-brand-700 px-7 text-[15px] font-medium text-white transition-colors hover:bg-brand-800 active:translate-y-px"
            >
              <MessageCircle size={18} aria-hidden /> Cotizar por WhatsApp
            </a>
            <a
              href={SITE.phones[0].href}
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-ink/[0.07] px-6 text-[15px] font-medium text-ink transition-colors hover:bg-ink/[0.12]"
            >
              <Phone size={18} aria-hidden /> Llamar
            </a>
          </div>
          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-ink/75">
            {["Atención personalizada", "Personal capacitado", "Garantía de uso"].map((t) => (
              <li key={t} className="inline-flex items-center gap-1.5">
                <BadgeCheck size={16} className="text-brand-700" aria-hidden /> {t}
              </li>
            ))}
          </ul>

          {p.desc.length > 0 && (
            <section className="mt-10 border-t border-ink/15 pt-8">
              <h2 className="mb-4 font-display text-2xl font-semibold">Descripción</h2>
              <Blocks blocks={p.desc} />
            </section>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-24">
          <h2 className="font-display text-3xl font-semibold">Productos relacionados</h2>
          <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {related.map((r) => (
              <li key={r.slug}>
                <Link
                  href={`/producto/${r.slug}`}
                  className="card-link block overflow-hidden rounded-[1.75rem] bg-paper"
                >
                  <div className="relative aspect-square overflow-hidden">
                    <Image src={r.images[0]} alt="" fill sizes="280px" className="zoom object-contain p-4 mix-blend-multiply sm:p-7" />
                  </div>
                  <p className="hyphens-auto break-words px-5 pb-5 text-base font-semibold leading-snug sm:px-6 sm:pb-6">{r.name}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
