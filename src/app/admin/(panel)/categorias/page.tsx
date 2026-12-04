import Image from "next/image";
import { saveCategory } from "@/app/admin/actions";
import { serviceClient } from "@/lib/supabase";

const MSG: Record<string, string> = {
  saved: "Categoría guardada.",
  config: "Falta configurar Supabase (variables de entorno).",
  imagen: "La imagen no se pudo subir. Usa jpg, png, webp, gif o avif de hasta 5 MB.",
  guardar: "No se pudo guardar. Intenta de nuevo.",
};
const field = "mt-1.5 w-full rounded-2xl border border-ink/40 bg-white px-4 py-3 text-base outline-none focus:border-brand-600 focus:ring-4 focus:ring-brand-100";

export default async function CategoriasPage({ searchParams }: PageProps<"/admin/categorias">) {
  const sp = await searchParams;
  const key = Object.keys(sp).find((k) => MSG[k]);
  const sb = serviceClient();
  const count = new Map<string, number>();
  const meta = new Map<string, { position: number; image: string | null }>();
  if (sb) {
    const { data: prods } = await sb.from("products").select("cats");
    for (const p of prods ?? []) for (const c of (p.cats as string[]) ?? []) count.set(c, (count.get(c) ?? 0) + 1);
    const { data: cats } = await sb.from("categories").select("*");
    for (const c of cats ?? []) meta.set(c.name, { position: c.position, image: c.image_url });
  }
  const rows = [...count.entries()]
    .sort((a, b) => (meta.get(a[0])?.position ?? 1000) - (meta.get(b[0])?.position ?? 1000) || b[1] - a[1])
    .map(([name, n]) => ({ name, n, ...(meta.get(name) ?? { position: 1000, image: null }) }));

  return (
    <>
      <h1 className="text-4xl font-semibold">Categorías</h1>
      <p className="mt-1 max-w-2xl text-sm text-ink/60">
        Define el orden (menor = primero), una imagen opcional y el nombre de cada categoría del catálogo. Al cambiar un nombre se
        actualizan los productos que la usan. Las categorías nuevas se crean escribiéndolas en un producto.
      </p>
      {key && <p role={key === "saved" ? "status" : "alert"} className="mt-6 rounded-2xl bg-white p-4 text-sm font-medium">{MSG[key]}</p>}

      {rows.length === 0 ? (
        <p className="mt-8 rounded-2xl bg-white p-6 text-sm">Aún no hay categorías: aparecen cuando un producto tiene alguna.</p>
      ) : (
        <ul className="mt-8 grid gap-4">
          {rows.map((c) => (
            <li key={c.name} className="rounded-[1.75rem] bg-white p-5 sm:p-6">
              <form action={saveCategory} className="grid gap-4 sm:grid-cols-[auto_1fr_8rem_auto] sm:items-end">
                <input type="hidden" name="name" value={c.name} />
                <input type="hidden" name="image" value={c.image ?? ""} />
                <div className="relative h-16 w-16 overflow-hidden rounded-2xl bg-paper">
                  {c.image && <Image src={c.image} alt="" fill sizes="64px" unoptimized className="object-cover" />}
                </div>
                <label className="block text-sm font-medium">
                  Nombre <span className="font-normal text-ink/60">({c.n} productos)</span>
                  <input name="newName" defaultValue={c.name} className={field} />
                </label>
                <label className="block text-sm font-medium">
                  Orden
                  <input name="position" type="number" defaultValue={c.position} className={field} />
                </label>
                <button className="min-h-12 rounded-full bg-brand-700 px-6 text-[15px] font-medium text-white hover:bg-brand-800">Guardar</button>
                <div className="flex flex-wrap items-center gap-4 sm:col-span-4">
                  <input name="newImage" type="file" accept="image/jpeg,image/png,image/webp,image/gif,image/avif" aria-label={`Imagen de ${c.name}`} className="text-sm file:mr-3 file:min-h-11 file:rounded-full file:border-0 file:bg-ink/[0.07] file:px-4 file:text-sm file:font-medium" />
                  {c.image && (
                    <label className="flex min-h-11 items-center gap-2 text-sm">
                      <input type="checkbox" name="removeImage" className="h-4 w-4" /> Quitar imagen
                    </label>
                  )}
                </div>
              </form>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
