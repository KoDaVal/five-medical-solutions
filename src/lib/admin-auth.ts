import { createClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import { dbConfigured } from "@/lib/supabase";

/** Correo del administrador con sesión válida, o null. getClaims() valida el JWT (no confía en la cookie a ciegas). */
export async function getAdmin(): Promise<string | null> {
  if (!dbConfigured()) return null;
  const sb = await createSupabaseServerClient();
  const { data, error } = await sb.auth.getClaims();
  if (error || !data?.claims) return null;
  return (data.claims.email as string | undefined) ?? "admin";
}

/** Para páginas y acciones del panel: sin sesión, manda al login. */
export async function requireAdmin() {
  const email = await getAdmin();
  if (!email) redirect("/admin/login");
  return email;
}

/**
 * Reverifica la contraseña para acciones sensibles (borrar, cambiar contraseña).
 * Supabase no expone "comprobar contraseña", así que se reintenta el login con un cliente
 * desechable, sin cookies, para no tocar ni rotar la sesión activa. Debe ir en la MISMA
 * acción que lo sensible; un endpoint aparte que "desbloquea" se podría saltar.
 */
export async function verifyCurrentPassword(password: string) {
  if (!password) return false;
  const email = await getAdmin();
  if (!email) return false;
  const throwaway = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { error } = await throwaway.auth.signInWithPassword({ email, password });
  return !error;
}

/** Marca (visible al navegador) para no contar las visitas del propio administrador. */
export async function markAdminBrowser(on: boolean) {
  const jar = await cookies();
  if (on) jar.set("fm_admin", "1", { httpOnly: false, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 365 });
  else jar.delete("fm_admin");
}
