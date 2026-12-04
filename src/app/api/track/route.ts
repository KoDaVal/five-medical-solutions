import { serviceClient } from "@/lib/supabase";

const TYPES = new Set(["pageview", "cta_click"]);
const BOT = /bot|crawl|spider|headless|lighthouse|preview|monitor/i;

export async function POST(req: Request) {
  const sb = serviceClient();
  const ua = req.headers.get("user-agent") ?? "";
  if (!sb || BOT.test(ua)) return new Response(null, { status: 204 });

  let b: { type?: unknown; path?: unknown; label?: unknown; referrer?: unknown; sid?: unknown };
  try {
    b = JSON.parse((await req.text()).slice(0, 2000));
  } catch {
    return new Response(null, { status: 400 });
  }
  const str = (v: unknown, max: number) => (typeof v === "string" && v ? v.slice(0, max) : null);
  const type = str(b.type, 20);
  const path = str(b.path, 200);
  if (!type || !TYPES.has(type) || !path || !path.startsWith("/") || path.startsWith("/admin")) {
    return new Response(null, { status: 400 });
  }
  const product = path.match(/^\/producto\/([a-z0-9-]+)$/)?.[1] ?? null;

  await sb.from("events").insert({
    type,
    path,
    product_slug: product,
    label: str(b.label, 40),
    referrer: str(b.referrer, 80),
    device: /mobile|android|iphone|ipad/i.test(ua) ? "móvil" : "escritorio",
    session_id: str(b.sid, 64),
  });
  return new Response(null, { status: 204 });
}
