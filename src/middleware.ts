import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { hardenCookieOptions } from "@/lib/cookie-hardening";

// Se llama `middleware` y no `proxy` a propósito: Next 16 fuerza el runtime Node para `proxy`,
// y @opennextjs/cloudflare aún no lo soporta. Con este nombre se compila al runtime edge
// (patrón tomado de ariadna-next, que corre así en producción).
//
// Aquí se refresca el token de Supabase cuando está por vencer (por eso las cookies que deja
// el cliente se copian a la respuesta) y se hace el primer filtro. La comprobación que de
// verdad protege los datos vive en requireAdmin(), dentro de cada página y acción.
const LOGIN = "/admin/login";

export default async function middleware(request: NextRequest) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return NextResponse.next(); // sin Supabase, la propia página lo explica

  let response = NextResponse.next({ request });
  const supabase = createServerClient(url, key, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (list) => {
        for (const { name, value } of list) request.cookies.set(name, value);
        response = NextResponse.next({ request });
        for (const { name, value, options } of list) response.cookies.set(name, value, hardenCookieOptions(options));
      },
    },
  });

  const { data, error } = await supabase.auth.getClaims();
  const authed = !error && Boolean(data?.claims);
  const { pathname } = request.nextUrl;

  if (pathname === LOGIN) {
    return authed ? withCookies(NextResponse.redirect(new URL("/admin", request.url)), response) : response;
  }
  if (!authed) return withCookies(NextResponse.redirect(new URL(LOGIN, request.url)), response);
  return response;
}

// Un redirect crea una respuesta nueva y se perdería el token recién refrescado.
function withCookies(target: NextResponse, source: NextResponse) {
  for (const c of source.cookies.getAll()) target.cookies.set(c);
  return target;
}

export const config = { matcher: ["/admin", "/admin/:path*"] };
