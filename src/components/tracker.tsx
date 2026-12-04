"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { track } from "@/lib/track";

/** Cuenta visitas por página y clics en los contactos (WhatsApp, teléfono, correo). */
export function Tracker({ enabled }: { enabled: boolean }) {
  const pathname = usePathname();
  const last = useRef<string | null>(null);

  useEffect(() => {
    if (!enabled || pathname.startsWith("/admin") || last.current === pathname) return;
    last.current = pathname; // evita contar dos veces (modo estricto de React)
    track("pageview");
  }, [enabled, pathname]);

  useEffect(() => {
    if (!enabled) return;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a");
      const href = a?.getAttribute("href") ?? "";
      if (location.pathname.startsWith("/admin")) return;
      if (href.startsWith("https://wa.me")) track("cta_click", { label: "whatsapp" });
      else if (href.startsWith("tel:")) track("cta_click", { label: "telefono" });
      else if (href.startsWith("mailto:")) track("cta_click", { label: "correo" });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, [enabled]);

  return null;
}
