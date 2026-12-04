import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui";

export const metadata: Metadata = { title: "Página no encontrada" };

export default function NotFound() {
  return (
    <section className="bg-paper">
      <div className="mx-auto flex min-h-[70svh] max-w-7xl flex-col justify-center px-5 pb-20 pt-40 sm:px-8">
        <p className="font-display text-xl text-brand-700">Error 404</p>
        <h1 className="mt-4 max-w-3xl font-display text-6xl font-semibold leading-[0.98] tracking-tight sm:text-8xl">
          Esta página no existe
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/75">
          Puede que el enlace haya cambiado. Vuelve al inicio o revisa nuestro catálogo de equipos.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <ButtonLink href="/">Ir al inicio</ButtonLink>
          <ButtonLink href="/tienda" variant="secondary">
            Ver catálogo
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
