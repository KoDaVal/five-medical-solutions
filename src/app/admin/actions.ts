"use server";

import { redirect } from "next/navigation";
import { markAdminBrowser, requireAdmin, verifyCurrentPassword } from "@/lib/admin-auth";
import { slugify, textToBlocks } from "@/lib/blocks";
import { DEFAULT_FEATURED } from "@/lib/catalog";
import { PRODUCTS } from "@/lib/products";
import { serviceClient, dbConfigured } from "@/lib/supabase";
import { createSupabaseServerClient } from "@/lib/supabase-server";

export type LoginState = { error?: string };

// Supabase valida la contraseña y emite la sesión; @supabase/ssr la guarda en cookies httpOnly.
// No hay registro de usuarios a propósito: se crean a mano en Supabase > Authentication.
export async function loginAction(_: LoginState, form: FormData): Promise<LoginState> {
  const email = String(form.get("email") ?? "").trim();
  const password = String(form.get("password") ?? "");
  if (!dbConfigured()) return { error: "El panel aún no está configurado." };
  if (!email || !password) return { error: "Escribe tu correo y contraseña." };
  const sb = await createSupabaseServerClient();
  const { error } = await sb.auth.signInWithPassword({ email, password });
  if (error) {
    // Mensaje genérico para no revelar qué correos existen; el límite de intentos sí se avisa.
    return { error: error.status === 429 ? "Demasiados intentos. Espera unos minutos." : "Correo o contraseña incorrectos." };
  }
  await markAdminBrowser(true);
  redirect("/admin");
}

export async function logoutAction() {
  const sb = await createSupabaseServerClient();
  await sb.auth.signOut();
  await markAdminBrowser(false);
  redirect("/admin/login");
}

export type PasswordState = { error?: string; ok?: boolean };

export async function changePasswordAction(_: PasswordState, form: FormData): Promise<PasswordState> {
  await requireAdmin();
  const current = String(form.get("current") ?? "");
  const next = String(form.get("next") ?? "");
  const confirm = String(form.get("confirm") ?? "");
  if (next.length < 8) return { error: "La nueva contraseña debe tener al menos 8 caracteres." };
  if (next !== confirm) return { error: "La confirmación no coincide." };
  if (next === current) return { error: "La nueva contraseña debe ser distinta de la actual." };
  // Sin esto, cualquiera con la sesión abierta (una laptop sin bloquear) podría cambiarla.
  if (!(await verifyCurrentPassword(current))) return { error: "La contraseña actual no es correcta." };
  const sb = await createSupabaseServerClient();
  const { error } = await sb.auth.updateUser({ password: next });
  return error ? { error: error.message } : { ok: true };
}

const BUCKET = "products";
const MAX_IMG = 5 * 1024 * 1024;
// Lista blanca: sin SVG (puede llevar scripts).
const ALLOWED = ["image/jpeg", "image/png", "image/webp", "image/gif", "image/avif"];

export async function saveProduct(form: FormData) {
  await requireAdmin();
  const sb = serviceClient();
  if (!sb) redirect("/admin/productos?error=config");

  const id = String(form.get("id") ?? "");
  const name = String(form.get("name") ?? "").trim();
  if (!name) redirect(`/admin/productos/${id || "nuevo"}?error=nombre`);
  const slug = slugify(String(form.get("slug") ?? "")) || slugify(name);

  // Imágenes: las que se conservan + las nuevas subidas a Storage.
  const removed = new Set(form.getAll("remove").map(String));
  const images = form.getAll("image").map(String).filter((u) => !removed.has(u));
  for (const f of form.getAll("newImages")) {
    if (!(f instanceof File) || f.size === 0) continue;
    if (!ALLOWED.includes(f.type) || f.size > MAX_IMG) redirect(`/admin/productos/${id || "nuevo"}?error=imagen`);
    const ext = (f.name.split(".").pop() ?? "jpg").toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 5) || "jpg";
    const path = `${slug}/${Date.now()}-${Math.random().toString(36).slice(2, 7)}.${ext}`;
    const { error } = await sb.storage.from(BUCKET).upload(path, f, { contentType: f.type });
    if (error) redirect(`/admin/productos/${id || "nuevo"}?error=imagen`);
    images.push(sb.storage.from(BUCKET).getPublicUrl(path).data.publicUrl);
  }

  const row = {
    slug,
    name,
    cats: String(form.get("cats") ?? "").split(",").map((c) => c.trim()).filter(Boolean),
    price: String(form.get("price") ?? "").trim() || null,
    images,
    short: textToBlocks(String(form.get("short") ?? "")),
    descr: textToBlocks(String(form.get("descr") ?? "")),
    published: form.get("published") === "on",
    featured: form.get("featured") === "on",
    position: Number(form.get("position")) || 0,
    updated_at: new Date().toISOString(),
  };

  const q = id ? sb.from("products").update(row).eq("id", id).select("id").single() : sb.from("products").insert(row).select("id").single();
  const { data, error } = await q;
  if (error || !data) redirect(`/admin/productos/${id || "nuevo"}?error=${error?.code === "23505" ? "slug" : "guardar"}`);
  redirect(`/admin/productos/${data.id}?saved=1`);
}

export async function deleteProduct(form: FormData) {
  await requireAdmin();
  const id = String(form.get("id") ?? "");
  // Acción sensible: exige la contraseña en la misma petición.
  if (!(await verifyCurrentPassword(String(form.get("password") ?? "")))) redirect(`/admin/productos/${id}?error=password`);
  const sb = serviceClient();
  if (sb && id) await sb.from("products").delete().eq("id", id);
  redirect("/admin/productos?deleted=1");
}

export async function togglePublished(form: FormData) {
  await requireAdmin();
  const sb = serviceClient();
  const id = String(form.get("id") ?? "");
  const to = form.get("to") === "1";
  if (sb && id) await sb.from("products").update({ published: to, updated_at: new Date().toISOString() }).eq("id", id);
  redirect("/admin/productos");
}

/** Copia el catálogo actual del sitio (39 productos) a la base de datos para poder editarlo. */
export async function seedCatalog() {
  await requireAdmin();
  const sb = serviceClient();
  if (!sb) redirect("/admin/productos?error=config");
  const rows = PRODUCTS.map((p, i) => ({
    slug: p.slug,
    name: p.name,
    cats: p.cats,
    price: p.price ?? null,
    images: p.images,
    short: p.short,
    descr: p.desc,
    published: true,
    featured: DEFAULT_FEATURED.includes(p.slug),
    position: i,
  }));
  const { error } = await sb.from("products").upsert(rows, { onConflict: "slug", ignoreDuplicates: true });
  redirect(`/admin/productos?${error ? "error=seed" : "seeded=1"}`);
}

/**
 * Categorías: orden, imagen y nombre. Los productos guardan el nombre como texto en `cats`,
 * así que al renombrar se actualizan también los productos que la usan.
 */
export async function saveCategory(form: FormData) {
  await requireAdmin();
  const sb = serviceClient();
  if (!sb) redirect("/admin/categorias?error=config");

  const name = String(form.get("name") ?? "").trim();
  const newName = String(form.get("newName") ?? "").trim() || name;
  if (!name) redirect("/admin/categorias?error=guardar");

  let image: string | null = String(form.get("image") ?? "") || null;
  if (form.get("removeImage") === "on") image = null;
  const file = form.get("newImage");
  if (file instanceof File && file.size > 0) {
    if (!ALLOWED.includes(file.type) || file.size > MAX_IMG) redirect("/admin/categorias?error=imagen");
    const ext = file.type.split("/")[1];
    const path = `categorias/${slugify(newName) || "categoria"}-${Date.now()}.${ext}`;
    const { error } = await sb.storage.from(BUCKET).upload(path, file, { contentType: file.type });
    if (error) redirect("/admin/categorias?error=imagen");
    image = sb.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
  }

  if (newName !== name) {
    const { data } = await sb.from("products").select("id, cats").contains("cats", [name]);
    for (const p of data ?? []) {
      const cats = [...new Set((p.cats as string[]).map((c) => (c === name ? newName : c)))];
      await sb.from("products").update({ cats }).eq("id", p.id);
    }
    await sb.from("categories").delete().eq("name", name);
  }
  const { error } = await sb.from("categories").upsert({ name: newName, position: Number(form.get("position")) || 1000, image_url: image }, { onConflict: "name" });
  redirect(`/admin/categorias?${error ? "error=guardar" : "saved=1"}`);
}
