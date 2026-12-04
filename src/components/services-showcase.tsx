"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { HOME_SERVICES } from "@/lib/data";

/** Fotos del carrusel de cada servicio, en el mismo orden que HOME_SERVICES. */
const GALLERY: string[][] = [
  ["/img/s/lampara-1.webp", "/img/s/lampara-2.webp", "/img/s/lampara-3.webp", "/img/s/lampara-4.webp"],
  ["/img/s/mantenimiento-1.webp", "/img/s/mantenimiento-2.webp", "/img/s/mantenimiento-3.webp", "/img/s/mantenimiento-4.webp"],
  ["/img/p/aire-presion.webp", "/img/prod/consola-1.webp"],
  ["/img/s/encapsulado-2.webp", "/img/s/piso-2.webp", "/img/s/piso.webp"],
  ["/img/s/piso-4.webp", "/img/s/piso-3.webp", "/img/s/piso-5.webp", "/img/s/piso-6.webp", "/img/s/encapsulado-1.webp", "/img/s/encapsulado-3.webp"],
  ["/img/s/minisplit.webp"],
];

/** Carrusel de fotos: flechas, puntos y deslizar con el dedo. Sin avance automático. */
function Carousel({
  title,
  images,
  slide,
  onSlide,
}: {
  title: string;
  images: string[];
  slide: number;
  onSlide: (i: number) => void;
}) {
  const many = images.length > 1;
  const touchX = useRef<number | null>(null);
  const go = (d: number) => onSlide((slide + d + images.length) % images.length);

  return (
    <div role="group" aria-roledescription="carrusel" aria-label={`Fotos de ${title}`}>
      <div
        className="relative aspect-[4/3] touch-pan-y overflow-hidden rounded-[1.75rem] bg-paper sm:rounded-[2.25rem]"
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null || !many) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          touchX.current = null;
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
        }}
      >
        {images.map((src, k) => (
          <Image
            key={src}
            src={src}
            alt={`${title}, foto ${k + 1} de ${images.length}`}
            fill
            sizes="(min-width:1024px) 600px, 100vw"
            className={`object-cover transition-opacity duration-500 ${k === slide ? "opacity-100" : "opacity-0"}`}
            aria-hidden={k !== slide}
          />
        ))}
        {many && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Foto anterior"
              className="glass absolute left-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full text-ink shadow-sm ring-1 ring-black/5 transition-colors hover:bg-white"
            >
              <ChevronLeft size={22} aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Foto siguiente"
              className="glass absolute right-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full text-ink shadow-sm ring-1 ring-black/5 transition-colors hover:bg-white"
            >
              <ChevronRight size={22} aria-hidden />
            </button>
          </>
        )}
      </div>
      {many && (
        <div className="mt-2 flex items-center justify-center">
          {images.map((_, k) => (
            <button
              key={k}
              type="button"
              onClick={() => onSlide(k)}
              aria-label={`Ir a la foto ${k + 1}`}
              aria-current={k === slide}
              className="grid h-11 w-8 place-items-center"
            >
              <span className={`h-1 rounded-full transition-all ${k === slide ? "w-6 bg-ink" : "w-1.5 bg-ink/30"}`} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/**
 * Lista de servicios con el texto del seleccionado y un carrusel con sus fotos.
 * En escritorio el carrusel va a la derecha; en móvil, dentro del servicio abierto.
 */
export function ServicesShowcase() {
  const [active, setActive] = useState(0);
  const [slide, setSlide] = useState(0);

  const choose = (i: number) => {
    setActive(i);
    setSlide(0);
  };

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
      <ul className="border-t border-ink/10">
        {HOME_SERVICES.map((s, i) => {
          const open = i === active;
          return (
            <li key={s.title} className="border-b border-ink/10">
              <h3>
                <button
                  type="button"
                  onClick={() => choose(i)}
                  aria-expanded={open}
                  aria-controls={`servicio-${i}`}
                  className={`flex min-h-[76px] w-full items-center gap-5 py-3 text-left transition-colors ${
                    open ? "text-ink" : "text-ink/50 hover:text-ink"
                  }`}
                >
                  <span className="flex-1 text-2xl font-semibold leading-tight tracking-tight sm:text-4xl">{s.title}</span>
                  <span aria-hidden className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-ink/[0.07] text-lg font-light">
                    {open ? "−" : "+"}
                  </span>
                </button>
              </h3>
              {open && (
                <div id={`servicio-${i}`} className="pb-8">
                  <p className="max-w-xl text-lg leading-relaxed text-ink/65">{s.text}</p>
                  <Link
                    href={s.href}
                    className="mt-2 inline-flex min-h-11 items-center gap-0.5 text-[15px] font-medium text-brand-700 underline-offset-4 hover:underline"
                  >
                    Ver más <ChevronRight size={17} aria-hidden />
                  </Link>
                  <div className="mt-3 lg:hidden">
                    <Carousel title={s.title} images={GALLERY[i]} slide={slide} onSlide={setSlide} />
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ul>

      <div className="hidden lg:sticky lg:top-28 lg:block lg:self-start">
        <Carousel title={HOME_SERVICES[active].title} images={GALLERY[active]} slide={slide} onSlide={setSlide} />
      </div>
    </div>
  );
}
