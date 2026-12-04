"use client";

import { usePathname } from "next/navigation";

/** Muestra cabecera, pie y botón flotante en el sitio, pero no dentro del panel /admin. */
export function ChromeGate({
  header,
  footer,
  fab,
  children,
}: {
  header: React.ReactNode;
  footer: React.ReactNode;
  fab: React.ReactNode;
  children: React.ReactNode;
}) {
  if (usePathname().startsWith("/admin")) return <>{children}</>;
  return (
    <>
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-brand-900 focus:px-4 focus:py-2 focus:text-white"
      >
        Ir al contenido
      </a>
      {header}
      <main id="contenido" className="flex-1">
        {children}
      </main>
      {footer}
      {fab}
    </>
  );
}
