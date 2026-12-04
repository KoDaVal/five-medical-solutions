import type { Metadata } from "next";
import Image from "next/image";
import { Catalog } from "@/components/catalog";
import { categoriesOf, getCategoryMeta, getProducts } from "@/lib/catalog";
import { PersonalizedCta, QualitySection } from "@/components/sections";
import { CrumbOnly } from "@/components/ui";
import { SITE } from "@/lib/data";

export const metadata: Metadata = {
  title: "Catálogo",
  description: SITE.description,
};

export const dynamic = "force-dynamic";

export default async function TiendaPage() {
  const [products, meta] = await Promise.all([getProducts(), getCategoryMeta()]);
  return (
    <>
      <CrumbOnly title="Catálogo" />
      <Catalog products={products} categories={categoriesOf(products, meta)} />
      <QualitySection />
      <section className="px-5 pb-24 sm:px-8">
        <div className="mx-auto flex max-w-3xl justify-center">
          <Image
            src="/img/b/iso-cert.webp"
            alt="Certificado ISO 9001:2015"
            width={900}
            height={1200}
            className="h-auto w-full rounded-2xl ring-1 ring-brand-900/10"
          />
        </div>
      </section>
      <PersonalizedCta />
    </>
  );
}
