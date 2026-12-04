import Link from "next/link";
import { getProducts } from "@/lib/catalog";
import { serviceClient } from "@/lib/supabase";

type Metrics = {
  views: number;
  visitors: number;
  clicks: number;
  daily: { d: string; views: number; visitors: number; clicks: number }[];
  top_pages: { path: string; n: number }[];
  top_products: { slug: string; n: number }[];
  clicks_by: { label: string; n: number }[];
  devices: { device: string; n: number }[];
  referrers: { referrer: string; n: number }[];
};

const PERIODS = [7, 30, 90];
const LABELS: Record<string, string> = { whatsapp: "WhatsApp", telefono: "Llamadas", correo: "Correo", formulario: "Formulario", otro: "Otro" };

/** Una fila por día del periodo, con 0 donde no hubo visitas. */
function fill(days: number, daily: Metrics["daily"]) {
  const map = new Map(daily.map((r) => [r.d, r]));
  const out: { d: string; views: number }[] = [];
  const now = new Date();
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(now.getTime() - i * 86400000).toLocaleDateString("en-CA", { timeZone: "America/Mexico_City" });
    out.push({ d, views: map.get(d)?.views ?? 0 });
  }
  return out;
}

function Bars({ data }: { data: { d: string; views: number }[] }) {
  const max = Math.max(1, ...data.map((r) => r.views));
  const w = 100 / data.length;
  return (
    <div>
    <svg viewBox="0 0 100 40" preserveAspectRatio="none" className="h-48 w-full" role="img" aria-label="Visitas por día">
      {data.map((r, i) => {
        const h = (r.views / max) * 38;
        return (
          <rect key={r.d} x={i * w + w * 0.15} y={40 - h} width={w * 0.7} height={Math.max(h, 0.4)} rx={0.4} className="fill-brand-600">
            <title>{`${r.d}: ${r.views} visitas`}</title>
          </rect>
        );
      })}
    </svg>
    <div className="mt-2 flex justify-between text-xs text-ink/60">
      <span>{data[0].d}</span>
      <span>máx. {max} al día</span>
      <span>{data[data.length - 1].d}</span>
    </div>
    </div>
  );
}

const Card = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="rounded-[1.75rem] bg-white p-6">
    <h2 className="text-lg font-semibold">{title}</h2>
    <div className="mt-4">{children}</div>
  </section>
);

function Rows({ rows, empty = "Aún sin datos" }: { rows: { k: string; n: number; href?: string }[]; empty?: string }) {
  if (!rows.length) return <p className="text-sm text-ink/60">{empty}</p>;
  const max = Math.max(...rows.map((r) => r.n));
  return (
    <ul className="space-y-3">
      {rows.map((r) => (
        <li key={r.k}>
          <div className="flex items-baseline justify-between gap-3 text-sm">
            {r.href ? (
              <Link href={r.href} className="min-w-0 truncate hover:underline">{r.k}</Link>
            ) : (
              <span className="min-w-0 truncate">{r.k}</span>
            )}
            <span className="font-semibold tabular-nums">{r.n}</span>
          </div>
          <div className="mt-1 h-1.5 rounded-full bg-paper">
            <div className="h-full rounded-full bg-brand-600" style={{ width: `${(r.n / max) * 100}%` }} />
          </div>
        </li>
      ))}
    </ul>
  );
}

export default async function Dashboard({ searchParams }: PageProps<"/admin">) {
  const sp = await searchParams;
  const days = PERIODS.includes(Number(sp.d)) ? Number(sp.d) : 30;
  const sb = serviceClient();
  let m: Metrics | null = null;
  let err = false;
  if (sb) {
    const { data, error } = await sb.rpc("admin_metrics", { days });
    if (error || !data) err = true;
    else m = data as Metrics;
  }
  const names = new Map((await getProducts()).map((p) => [p.slug, p.name]));

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-semibold">Resumen</h1>
          <p className="mt-1 text-sm text-ink/60">Visitas anónimas al sitio; no se cuenta al administrador.</p>
        </div>
        <nav aria-label="Periodo" className="flex gap-1 rounded-full bg-white p-1">
          {PERIODS.map((p) => (
            <Link
              key={p}
              href={`/admin?d=${p}`}
              aria-current={p === days ? "page" : undefined}
              className={`inline-flex min-h-11 items-center rounded-full px-4 text-sm font-medium ${p === days ? "bg-ink text-white" : "text-ink/70 hover:text-ink"}`}
            >
              {p} días
            </Link>
          ))}
        </nav>
      </div>

      {!sb || err || !m ? (
        <p className="mt-8 rounded-2xl bg-white p-6 text-sm leading-relaxed">
          No se pudieron leer las métricas. Revisa que el esquema de <code>supabase/schema.sql</code> esté aplicado y que las
          variables de Supabase estén configuradas.
        </p>
      ) : (
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {[
            ["Visitas a páginas", m.views],
            ["Visitantes", m.visitors],
            ["Clics en contacto", m.clicks],
          ].map(([t, v]) => (
            <div key={t as string} className="rounded-[1.75rem] bg-white p-6">
              <p className="text-sm text-ink/65">{t}</p>
              <p className="mt-2 text-5xl font-semibold tabular-nums">{(v as number).toLocaleString("es-MX")}</p>
            </div>
          ))}
          <div className="lg:col-span-3">
            <Card title="Visitas por día">
              <Bars data={fill(days, m.daily)} />
            </Card>
          </div>
          <Card title="Páginas más vistas">
            <Rows rows={m.top_pages.map((r) => ({ k: r.path, n: r.n, href: r.path }))} />
          </Card>
          <Card title="Productos más vistos">
            <Rows rows={m.top_products.map((r) => ({ k: names.get(r.slug) ?? r.slug, n: r.n, href: `/producto/${r.slug}` }))} />
          </Card>
          <Card title="Cómo te contactan">
            <Rows rows={m.clicks_by.map((r) => ({ k: LABELS[r.label] ?? r.label, n: r.n }))} />
          </Card>
          <Card title="Dispositivos">
            <Rows rows={m.devices.map((r) => ({ k: r.device, n: r.n }))} />
          </Card>
          <Card title="De dónde llegan">
            <Rows rows={m.referrers.map((r) => ({ k: r.referrer, n: r.n }))} empty="Solo visitas directas por ahora" />
          </Card>
        </div>
      )}
    </>
  );
}
