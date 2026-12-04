import { MessageCircle } from "lucide-react";
import { wa } from "@/lib/data";

/** Botón fijo de WhatsApp: siempre a un toque en todas las páginas. */
export function FloatingCta() {
  return (
    <aside aria-label="Contacto rápido">
      <a
        href={wa("Hola, me gustaría solicitar una cotización.")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Cotizar por WhatsApp"
        className="fixed bottom-4 right-4 z-40 inline-flex h-14 items-center gap-2 rounded-full bg-wine-600 px-4 text-white shadow-lg shadow-ink/20 transition-colors hover:bg-wine-700 active:translate-y-px sm:bottom-6 sm:right-6 sm:px-6"
      >
        <MessageCircle size={22} aria-hidden />
        <span className="hidden text-sm font-semibold sm:inline">Cotizar</span>
      </a>
    </aside>
  );
}
