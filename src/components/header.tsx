"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV, wa } from "@/lib/data";

/**
 * Barra fija. Arriba del todo es transparente; al hacer scroll (o con el menú
 * móvil abierto) pasa a una píldora blanca.
 */
export function Header() {
  const pathname = usePathname();
  // El menú se cierra solo al cambiar de ruta (se guarda la ruta donde se abrió).
  const [openAt, setOpenAt] = useState<string | null>(null);
  const open = openAt === pathname;
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    const id = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const solid = scrolled || open;
  // Sobre la foto del inicio la barra va en blanco; en cualquier otro caso, en oscuro.
  const light = (pathname === "/" || pathname === "/servicios") && !solid;

  return (
    <header className="fixed inset-x-0 top-0 z-50 pt-3 sm:pt-4">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
      <div className="relative -mx-3 sm:-mx-4">
        <div
          className={`flex h-16 items-center justify-between rounded-full px-3 transition-colors duration-300 sm:px-4 lg:grid lg:grid-cols-[1fr_auto_1fr] ${
            solid ? "glass shadow-[0_10px_40px_-18px_rgba(0,0,0,0.3)] ring-1 ring-black/[0.06]" : "bg-transparent ring-1 ring-transparent"
          }`}
        >
          <Link href="/" aria-label="Five Medical Solutions Group, inicio" className="justify-self-start">
            <Image
              src={light ? "/img/b/logo-white.png" : "/img/b/logo.png"}
              alt="Five Medical Solutions Group"
              width={1200}
              height={458}
              priority
              className="h-12 w-auto"
            />
          </Link>

          <nav aria-label="Principal" className="hidden items-center gap-1 lg:flex">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                aria-current={isActive(n.href) ? "page" : undefined}
                className={`inline-flex min-h-11 items-center rounded-full px-4 text-sm transition-colors ${
                  isActive(n.href)
                    ? light
                      ? "bg-white/20 font-semibold text-white"
                      : "bg-ink/[0.07] font-semibold text-ink"
                    : light
                      ? "font-medium text-white/85 hover:text-white"
                      : "font-medium text-ink/70 hover:text-ink"
                }`}
              >
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1.5 justify-self-end">
            <a
              href={wa("Hola, me gustaría recibir atención personalizada.")}
              target="_blank"
              rel="noopener noreferrer"
              className={`hidden min-h-11 items-center rounded-full px-5 text-sm font-medium transition-colors active:translate-y-px sm:inline-flex ${light ? "bg-white text-ink hover:bg-brand-100" : "bg-brand-700 text-white hover:bg-brand-800"}`}
            >
              Cotizar por WhatsApp
            </a>
            <button
              type="button"
              onClick={() => setOpenAt(open ? null : pathname)}
              aria-expanded={open}
              aria-controls="menu-movil"
              aria-label={open ? "Cerrar menú" : "Abrir menú"}
              className={`inline-flex h-11 w-11 items-center justify-center rounded-full lg:hidden ${light ? "bg-white/20 text-white" : "bg-ink/[0.07] text-ink"}`}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {open && (
          <nav
            id="menu-movil"
            aria-label="Móvil"
            className="glass absolute inset-x-0 top-[72px] rounded-3xl p-4 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.35)] ring-1 ring-black/[0.06] lg:hidden"
          >
            <ul className="flex flex-col">
              {NAV.map((n) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    className={`block rounded-2xl px-4 py-3.5 text-xl font-semibold tracking-tight ${
                      isActive(n.href) ? "bg-ink/[0.07] text-ink" : "text-ink"
                    }`}
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
            <a
              href={wa("Hola, me gustaría recibir atención personalizada.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 flex min-h-12 items-center justify-center rounded-full bg-brand-700 px-5 font-medium text-white"
            >
              Cotizar por WhatsApp
            </a>
          </nav>
        )}
      </div>
      </div>
    </header>
  );
}
