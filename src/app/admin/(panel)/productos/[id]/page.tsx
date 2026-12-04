import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { deleteProduct, saveProduct } from "@/app/admin/actions";
import { blocksToText } from "@/lib/blocks";
import { fromRow, type DbProduct } from "@/lib/catalog";
import { serviceClient } from "@/lib/supabase";

const ERR: Record<string, string> = {
  nombre: "El nombre es obligatorio.",
  slug: "Ya existe otro producto con esa dirección (slug). Cambia el nombre o la dirección.",
  imagen: "Una imagen no se pudo subir. Usa archivos de imagen de hasta 5 MB.",
  guardar: "No se pudo guardar. Intenta de nuevo.",
  password: "La contraseña no es correcta; el producto no se eliminó.",
};

const field = "mt-1.5 w-full rounded-2xl border border-ink/40 bg-white px-4 py-3 text-base outline-none focus:border-brand-600 focus:ring-4 focus:ring-brand-100";

export default async function EditProduct({ params, searchParams }: PageProps<"/admin/productos/[id]">) {
  const { id } = await params;
  const sp = await searchParams;
  const sb = serviceClient();
  if (!sb) notFound();

  let p: DbProduct | null = null;
  if (id !== "nuevo") {
    const { data } = await sb.from("products").select("*").eq("id", id).maybeSingle();
    if (!data) notFound();
    p = fromRow(data);
  }
  const { data: all } = await sb.from("products").select("cats");
  const cats = [...new Set((all ?? []).flatMap((r) => (r.cats as string[]) ?? []))].sort();
  const error = ERR[String(sp.error ?? "")];

  return (
    <>
      <Link href="/admin/productos" className="inline-flex min-h-11 items-center text-sm font-medium text-brand-700 hover:underline">← Productos</Link>
      <h1 className="mt-1 text-4xl font-semibold">{p ? p.name : "Nuevo producto"}</h1>
      {sp.saved && <p role="status" className="mt-4 rounded-2xl bg-brand-100 p-4 text-sm font-medium text-brand-900">Cambios guardados.</p>}
      {error && <p role="alert" className="mt-4 rounded-2xl bg-wine-50 p-4 text-sm font-medium text-wine-700">{error}</p>}

      <form action={saveProduct} className="mt-8 grid gap-6 rounded-[1.75rem] bg-white p-6 sm:p-8">
        <input type="hidden" name="id" value={p?.id ?? ""} />

        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block text-sm font-medium">
            Nombre
            <input name="name" required defaultValue={p?.name ?? ""} className={field} />
          </label>
          <label className="block text-sm font-medium">
            Dirección (slug)
            <input name="slug" defaultValue={p?.slug ?? ""} placeholder="se genera del nombre" className={field} />
          </label>
          <label className="block text-sm font-medium">
            Categorías <span className="font-normal text-ink/60">(separadas por coma)</span>
            <input name="cats" list="cats" defaultValue={p?.cats.join(", ") ?? ""} className={field} />
            <datalist id="cats">{cats.map((c) => <option key={c} value={c} />)}</datalist>
          </label>
          <label className="block text-sm font-medium">
            Precio <span className="font-normal text-ink/60">(opcional, texto libre)</span>
            <input name="price" defaultValue={p?.price ?? ""} placeholder="$1,250.00" className={field} />
          </label>
          <label className="block text-sm font-medium">
            Orden <span className="font-normal text-ink/60">(menor = primero)</span>
            <input name="position" type="number" defaultValue={p?.position ?? 0} className={field} />
          </label>
          <div className="space-y-3 self-end">
            <label className="flex items-center gap-3 text-sm font-medium">
              <input name="published" type="checkbox" defaultChecked={p?.published ?? true} className="h-5 w-5 accent-[#316b65]" />
              Publicado en el sitio
            </label>
            <label className="flex items-center gap-3 text-sm font-medium">
              <input name="featured" type="checkbox" defaultChecked={p?.featured ?? false} className="h-5 w-5 accent-[#316b65]" />
              Destacado en el inicio <span className="font-normal text-ink/60">(se muestran 4)</span>
            </label>
          </div>
        </div>

        <fieldset>
          <legend className="text-sm font-medium">Fotos</legend>
          {p && p.images.length > 0 && (
            <ul className="mt-3 grid grid-cols-3 gap-3 sm:grid-cols-5">
              {p.images.map((src) => (
                <li key={src} className="rounded-2xl bg-paper p-2">
                  <input type="hidden" name="image" value={src} />
                  <div className="relative aspect-square">
                    <Image src={src} alt="" fill sizes="120px" unoptimized className="object-contain" />
                  </div>
                  <label className="mt-2 flex min-h-11 items-center gap-2 text-xs">
                    <input type="checkbox" name="remove" value={src} className="h-4 w-4" /> Quitar
                  </label>
                </li>
              ))}
            </ul>
          )}
          <input name="newImages" type="file" accept="image/*" multiple className="mt-3 block w-full text-sm file:mr-4 file:min-h-11 file:rounded-full file:border-0 file:bg-ink/[0.07] file:px-5 file:text-sm file:font-medium" />
          <p className="mt-1 text-xs text-ink/60">La primera foto es la principal. Imágenes de hasta 5 MB.</p>
        </fieldset>

        <label className="block text-sm font-medium">
          Resumen <span className="font-normal text-ink/60">(se muestra junto a la foto)</span>
          <textarea name="short" rows={5} defaultValue={p ? blocksToText(p.short) : ""} className={field} />
        </label>
        <label className="block text-sm font-medium">
          Descripción
          <textarea name="descr" rows={12} defaultValue={p ? blocksToText(p.desc) : ""} className={`${field} font-mono text-sm`} />
          <span className="mt-1 block text-xs font-normal text-ink/60">
            Párrafos separados por una línea en blanco. <code>## Título</code> para un encabezado y <code>- </code> al inicio de cada línea para listas.
          </span>
        </label>

        <div className="flex flex-wrap items-center gap-3">
          <button className="min-h-12 rounded-full bg-brand-700 px-7 text-[15px] font-medium text-white hover:bg-brand-800">Guardar</button>
          {p && (
            <Link href={`/producto/${p.slug}`} className="inline-flex min-h-12 items-center rounded-full bg-ink/[0.07] px-6 text-[15px] font-medium hover:bg-ink/[0.12]">Ver en el sitio</Link>
          )}
        </div>
      </form>

      {p && (
        <form action={deleteProduct} className="mt-6 rounded-[1.75rem] bg-white p-6 sm:p-8">
          <input type="hidden" name="id" value={p.id} />
          <h2 className="text-lg font-semibold">Eliminar producto</h2>
          <p className="mt-1 text-sm text-ink/65">No se puede deshacer. Si solo quieres quitarlo del sitio, desmarca “Publicado”. Confirma con tu contraseña.</p>
          <label className="mt-4 block max-w-xs text-sm font-medium">
            Contraseña
            <input name="password" type="password" required autoComplete="current-password" className={field} />
          </label>
          <button className="mt-4 min-h-11 rounded-full bg-wine-600 px-6 text-sm font-medium text-white hover:bg-wine-700">Eliminar definitivamente</button>
        </form>
      )}
    </>
  );
}
