/**
 * Entrada del Worker: el de OpenNext (sitio) + una tarea programada.
 *
 * Supabase (plan gratis) pausa el proyecto tras 7 días sin actividad. El cron de
 * wrangler.jsonc ejecuta `scheduled` una vez al día y hace una lectura mínima para
 * que nunca se apague, aunque el sitio reciba pocas visitas.
 */
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore — archivo generado por `opennextjs-cloudflare build`
import handler from "./.open-next/worker.js";

// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore — archivo generado por `opennextjs-cloudflare build`
export { DOQueueHandler, DOShardedTagCache, BucketCachePurge } from "./.open-next/worker.js";

type Ctx = { waitUntil(p: Promise<unknown>): void };
type Env = { NEXT_PUBLIC_SUPABASE_URL?: string; NEXT_PUBLIC_SUPABASE_ANON_KEY?: string };

const worker = {
  fetch: (handler as { fetch: (req: Request, env: unknown, ctx: Ctx) => Promise<Response> }).fetch,

  async scheduled(_event: unknown, env: Env, ctx: Ctx) {
    const url = env.NEXT_PUBLIC_SUPABASE_URL;
    const key = env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!url || !key) return;
    ctx.waitUntil(
      fetch(`${url}/rest/v1/products?select=id&limit=1`, { headers: { apikey: key, Authorization: `Bearer ${key}` } })
        .then((r) => console.log(`keepalive supabase: ${r.status}`))
        .catch((e) => console.error("keepalive supabase falló", String(e))),
    );
  },
};

export default worker;
