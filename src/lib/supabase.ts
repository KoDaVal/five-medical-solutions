import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const opts = { auth: { persistSession: false, autoRefreshToken: false } } as const;

/** ¿Hay base de datos configurada? Si no, el sitio usa el catálogo estático. */
export const dbConfigured = () =>
  !!(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);

/** ¿Está listo el panel de administración? */
const serviceKey = () => process.env.SUPABASE_SERVICE_ROLE_KEY ?? process.env.NEXT_SUPABASE_SERVICE_ROLE; // 2.º nombre: el de ariadna-next

export const adminConfigured = () => !!(dbConfigured() && serviceKey());

/** Cliente público (solo lee lo que permiten las políticas RLS). */
export function publicClient(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  return url && key ? createClient(url, key, opts) : null;
}

/** Cliente con la service role key: SOLO en servidor, después de verificar al administrador. */
export function serviceClient(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = serviceKey();
  return url && key ? createClient(url, key, opts) : null;
}
