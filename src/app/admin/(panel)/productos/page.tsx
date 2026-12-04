import Image from "next/image";
import Link from "next/link";
import { seedCatalog, togglePublished } from "@/app/admin/actions";
import { fromRow, type DbProduct } from "@/lib/catalog";
import { serviceClient } from "@/lib/supabase";

const MSG: Record<string, string> = {
  seeded: "Catálogo importado. Ya puedes editar cada producto.",
  deleted: "Producto eliminado.",
  config: "Falta configurar Supabase (variables de entorno).",
  seed: "No se pudo importar el catálogo. ¿Está aplicado el esquema SQL?",
};

export default async function ProductosPage({ searchParams }: PageProps<"/admin/productos">) {
  const sp = await searchParams;
  const note = MSG[Object.keys(sp).find((k) => MSG[k]) ?? ""];
  const sb = serviceClient();
  let all: DbProduct[] = [];
  let failed = false;
  if (sb) {
    const { data, error } = await sb.from("products").select("*").order("position").order("name");
    if (error) failed = true;
    else all = (data ?? []).map(fromRow);
  }

  // Búsqueda, filtro y orden (desde la URL, sin JavaScript en el navegador).
  const q = String(sp.q ?? "").trim().toLowerCase();
  const cat = String(sp.cat ?? "");
  const only = String(sp.only ?? "");
  const sort = String(sp.sort ?? "orden");
  const cats = [...new Set(all.flatMap((p) => p.cats))].sort();
  const items = all
    .filter((p) => (!q || p.name.toLowerCase().includes(q)) && (!cat || p.cats.includes(cat)) && (only !== "destacados" || p.featured) && (only !== "ocultos" || !p.published))
    .sort((a, b) => (sort === "nombre" ? a.name.localeCompare(b.name) : sort === "reciente" ? b.position - a.position : a.position - b.position));
  const sel = "min-h-11 rounded-full bg-white px-4 text-sm";

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-semibold">Productos</h1>
          <p className="mt-1 text-sm text-ink/60">{all.length} en la base de datos{items.length !== all.length ? ` · ${items.length} con este filtro` : ""}. Los cambios se ven en el sitio al instante.</p>
        </div>
        <Link href="/admin/productos/nuevo" className="inline-flex min-h-12 items-center rounded-full bg-brand-700 px-6 text-[15px] font-medium text-white hover:bg-brand-800">
          Nuevo producto
        </Link>
      </div>

      {note && <p role="status" className="mt-6 rounded-2xl bg-white p-4 text-sm font-medium">{note}</p>}
      {(failed || !sb) && (
        <p className="mt-6 rounded-2xl bg-white p-4 text-sm">No se pudo leer la base de datos. Revisa la configuración y el esquema SQL.</p>
      )}

      {sb && !failed && all.length === 0 && (
        <div className="mt-8 rounded-[1.75rem] bg-white p-8">
          <h2 className="text-xl font-semibold">La base de datos está vacía</h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink/70">
            Mientras tanto el sitio muestra el catálogo original. Importa los 39 productos actuales para poder editarlos,
            ocultarlos o cambiar sus fotos desde aquí.
          </p>
          <form action={seedCatalog} className="mt-5">
            <button className="min-h-12 rounded-full bg-ink px-6 text-[15px] font-medium text-white hover:bg-brand-800">Importar catálogo actual</button>
          </form>
        </div>
      )}

      {all.length > 0 && (
        <form className="mt-6 flex flex-wrap gap-2" role="search" aria-label="Filtrar productos">
          <input name="q" defaultValue={String(sp.q ?? "")} placeholder="Buscar producto…" className={`${sel} min-w-52 flex-1`} />
          <select name="cat" defaultValue={cat} aria-label="Categoría" className={sel}>
            <option value="">Todas las categorías</option>
            {cats.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <select name="only" defaultValue={only} aria-label="Mostrar" className={sel}>
            <option value="">Todos</option>
            <option value="destacados">Solo destacados</option>
            <option value="ocultos">Solo ocultos</option>
          </select>
          <select name="sort" defaultValue={sort} aria-label="Orden" className={sel}>
            <option value="orden">Por orden</option>
            <option value="nombre">Por nombre</option>
            <option value="reciente">Último primero</option>
          </select>
          <button className="min-h-11 rounded-full bg-ink px-5 text-sm font-medium text-white">Filtrar</button>
        </form>
      )}
      {all.length > 0 && items.length === 0 && <p className="mt-6 text-sm text-ink/65">Ningún producto coincide con el filtro.</p>}

      {items.length > 0 && (
        <ul className="mt-8 divide-y divide-ink/10 overflow-hidden rounded-[1.75rem] bg-white">
          {items.map((p) => (
            <li key={p.id} className="flex flex-wrap items-center gap-4 p-4 sm:px-6">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-paper">
                {p.images[0] && <Image src={p.images[0]} alt="" fill sizes="56px" unoptimized className="object-contain p-1" />}
              </div>
              <div className="min-w-0 flex-1">
                <Link href={`/admin/productos/${p.id}`} className="block truncate font-medium hover:underline">{p.name}</Link>
                <p className="truncate text-sm text-ink/60">{p.cats.join(" · ") || "Sin categoría"}{p.featured ? " · ★ Destacado" : ""}</p>
              </div>
              <span className={`rounded-full px-3 py-1 text-xs font-medium ${p.published ? "bg-brand-100 text-brand-800" : "bg-ink/[0.07] text-ink/70"}`}>
                {p.published ? "Publicado" : "Oculto"}
              </span>
              <form action={togglePublished}>
                <input type="hidden" name="id" value={p.id} />
                <input type="hidden" name="to" value={p.published ? "0" : "1"} />
                <button className="min-h-11 rounded-full px-3 text-sm font-medium text-brand-700 hover:underline">{p.published ? "Ocultar" : "Publicar"}</button>
              </form>
              <Link href={`/admin/productos/${p.id}`} className="inline-flex min-h-11 items-center rounded-full bg-ink/[0.07] px-4 text-sm font-medium hover:bg-ink/[0.12]">Editar</Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
