// Cliente de Supabase para código de servidor (acciones y Server Components). Usa la anon key:
// aquí solo se hace auth en nombre del usuario; las escrituras a la base usan serviceClient().
// La sesión vive en cookies httpOnly de @supabase/ssr, por eso se crea un cliente por request.
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { hardenCookieOptions } from "@/lib/cookie-hardening";

export async function createSupabaseServerClient() {
  const jar = await cookies();
  return createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    cookies: {
      getAll: () => jar.getAll(),
      setAll: (list) => {
        try {
          for (const { name, value, options } of list) jar.set(name, value, hardenCookieOptions(options));
        } catch {
          // Los Server Components no pueden escribir cookies: el middleware ya refrescó la sesión.
        }
      },
    },
  });
}
