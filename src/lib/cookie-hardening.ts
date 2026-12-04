// @supabase/ssr deja la cookie de sesión con httpOnly:false porque asume que un cliente de
// navegador necesita leerla. Aquí todo el auth ocurre en el servidor, así que se fuerza
// httpOnly: ningún script del navegador puede leer el token de acceso ni el de refresco.
// (Patrón tomado de ariadna-next.) Sin imports: también se usa desde middleware (edge).
import type { CookieOptions } from "@supabase/ssr";

export function hardenCookieOptions(options: CookieOptions = {}): CookieOptions {
  return { ...options, httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax" };
}
