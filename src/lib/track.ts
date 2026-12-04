/** Envía un evento anónimo de métricas (sin cookies de seguimiento). Solo en el navegador. */
export function track(type: "pageview" | "cta_click", extra: { label?: string } = {}) {
  try {
    if (document.cookie.includes("fm_admin=1")) return; // no contar al administrador
    let sid = sessionStorage.getItem("fm_sid");
    if (!sid) {
      sid = crypto.randomUUID();
      sessionStorage.setItem("fm_sid", sid);
    }
    let referrer = "";
    try {
      const r = new URL(document.referrer);
      if (r.host !== location.host) referrer = r.host;
    } catch {}
    const body = JSON.stringify({ type, path: location.pathname, label: extra.label, referrer, sid });
    if (!navigator.sendBeacon?.("/api/track", new Blob([body], { type: "application/json" }))) {
      fetch("/api/track", { method: "POST", body, keepalive: true, headers: { "content-type": "application/json" } });
    }
  } catch {}
}
