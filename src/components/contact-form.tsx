"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { wa } from "@/lib/data";
import { track } from "@/lib/track";

const field =
  "w-full rounded-2xl border border-ink/50 bg-white px-4 py-3.5 text-base outline-none transition placeholder:text-ink/65 focus:border-brand-500 focus:ring-4 focus:ring-brand-100";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const text = [
      `Hola, soy ${d.get("nombre")}${d.get("empresa") ? ` de ${d.get("empresa")}` : ""}.`,
      `Interés: ${d.get("interes")}.`,
      d.get("mensaje") ? `${d.get("mensaje")}` : "",
      d.get("telefono") ? `Mi teléfono: ${d.get("telefono")}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    track("cta_click", { label: "formulario" });
    window.open(wa(text), "_blank", "noopener,noreferrer");
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">Nombre <span className="text-ink/70">(obligatorio)</span></span>
          <input name="nombre" required aria-required="true" autoComplete="name" className={field} placeholder="Tu nombre" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">Hospital o empresa</span>
          <input name="empresa" autoComplete="organization" className={field} placeholder="Opcional" />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">Teléfono</span>
          <input name="telefono" type="tel" inputMode="tel" autoComplete="tel" className={field} placeholder="(222) 000 00 00" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">Me interesa</span>
          <select name="interes" className={field} defaultValue="Cotizar equipo médico">
            <option>Cotizar equipo médico</option>
            <option>Conversión de lámpara LED</option>
            <option>Mantenimiento preventivo o correctivo</option>
            <option>Fabricación (presión positiva / consola)</option>
            <option>Encapsulado y piso conductivo</option>
            <option>Red de gases medicinales</option>
            <option>Minisplit</option>
            <option>Otro</option>
          </select>
        </label>
      </div>
      <label className="block">
        <span className="mb-1.5 block text-sm font-medium">Mensaje</span>
        <textarea name="mensaje" rows={5} className={field} placeholder="Cuéntanos qué necesitas" />
      </label>
      <button
        type="submit"
        className="inline-flex items-center gap-2 min-h-12 rounded-full bg-ink px-7 text-sm font-semibold text-white transition-colors hover:bg-brand-700 active:translate-y-px"
      >
        <Send size={16} aria-hidden /> Enviar por WhatsApp
      </button>
      {sent && (
        <p role="status" className="text-sm font-medium text-brand-700">
          Abrimos WhatsApp con tu mensaje listo para enviar. ¡Gracias!
        </p>
      )}
    </form>
  );
}
