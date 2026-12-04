import { PRODUCTS, type Block, type Product } from "@/lib/products";
import { publicClient } from "@/lib/supabase";

export type DbProduct = Product & { id: string; published: boolean; position: number };

/** Productos del inicio mientras la base de datos no tenga ninguno marcado como destacado. */
export const DEFAULT_FEATURED = [
  "lampara-led-para-quirofano",
  "cama-hospitalaria-electrica-de-5-posiciones",
  "electrocardiografo-de-12-canales",
  "desfibrilador-bifasico-oximetria",
];

type Row = {
  id: string;
  slug: string;
  name: string;
  cats: string[] | null;
  price: string | null;
  images: string[] | null;
  short: Block[] | null;
  descr: Block[] | null;
  published: boolean;
  featured: boolean | null;
  position: number;
};

export const fromRow = (r: Row): DbProduct => ({
  id: r.id,
  slug: r.slug,
  name: r.name,
  cats: r.cats ?? [],
  price: r.price ?? undefined,
  images: r.images ?? [],
  short: r.short ?? [],
  desc: r.descr ?? [],
  published: r.published,
  featured: !!r.featured,
  position: r.position,
});

/**
 * Catálogo público. Si Supabase no está configurado, falla o está vacío,
 * se usa el catálogo estático para que el sitio nunca se quede sin productos.
 */
export async function getProducts(): Promise<Product[]> {
  const sb = publicClient();
  if (!sb) return PRODUCTS;
  try {
    const { data, error } = await sb
      .from("products")
      .select("*")
      .eq("published", true)
      .order("position", { ascending: true })
      .order("name", { ascending: true });
    if (error || !data || data.length === 0) return PRODUCTS;
    return (data as Row[]).map(fromRow);
  } catch {
    return PRODUCTS;
  }
}

export async function getProductBySlug(slug: string) {
  return (await getProducts()).find((p) => p.slug === slug);
}

export type Category = { name: string; image?: string };
export type CategoryMeta = { position: number; image?: string };

/** Orden e imagen de las categorías definidos en el panel (vacío sin base de datos). */
export async function getCategoryMeta(): Promise<Map<string, CategoryMeta>> {
  const sb = publicClient();
  const out = new Map<string, CategoryMeta>();
  if (!sb) return out;
  try {
    const { data } = await sb.from("categories").select("name, position, image_url");
    for (const r of data ?? []) out.set(r.name, { position: r.position ?? 1000, image: r.image_url ?? undefined });
  } catch {}
  return out;
}

/**
 * Categorías del catálogo. Se derivan de los productos (las de 2 o más, de la más a la menos
 * usada) y, si el panel definió orden o imagen, se ordenan por posición y llevan su imagen.
 */
export function categoriesOf(products: Product[], meta: Map<string, CategoryMeta> = new Map()): Category[] {
  const count = new Map<string, number>();
  for (const p of products) for (const c of p.cats) count.set(c, (count.get(c) ?? 0) + 1);
  return [...count.entries()]
    .filter(([c, n]) => c !== "Sin categorizar" && (n >= 2 || meta.has(c)))
    .sort((a, b) => (meta.get(a[0])?.position ?? 1000) - (meta.get(b[0])?.position ?? 1000) || b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([name]) => ({ name, image: meta.get(name)?.image }));
}
