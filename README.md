# Five Medical Solutions Group — sitio web

Next.js 16 + Tailwind 4, desplegado en Cloudflare Workers con OpenNext.

```bash
npm run dev       # desarrollo
npm run preview   # build OpenNext + preview local en runtime de Workers
npm run deploy    # build + deploy a Cloudflare (requiere `npx wrangler login`)
```

`scripts/patch-open-next.mjs` corrige dos incompatibilidades entre
@opennextjs/cloudflare 1.20.x y Next 16.5; se ejecuta solo en preview/deploy.
Contenido editable en `src/lib/data.ts`.

## Panel de administración (Supabase)

> **Estado: pendiente.** Todo el código del panel, las métricas y las categorías ya está escrito y probado
> contra un Supabase simulado, pero **no hay proyecto de Supabase creado**. Mientras no existan las
> variables de entorno, queda dormido: el sitio usa el catálogo de `src/lib/products.ts`, `/admin` solo
> muestra que no está configurado, el contador de visitas no envía nada y el cron de `wrangler.jsonc`
> está **comentado**. Al configurar Supabase (pasos abajo) se activa todo menos el cron, que se
> descomenta aparte.

El sitio funciona **sin** base de datos (usa el catálogo de `src/lib/products.ts`). Al conectar
Supabase se activan el panel `/admin`, la edición de productos y las métricas.

1. Crear un proyecto en [supabase.com](https://supabase.com) (región más cercana a México).
2. **SQL Editor** → pegar y ejecutar [`supabase/schema.sql`](supabase/schema.sql)
   (tablas `products` y `events`, políticas RLS, bucket de fotos y función de métricas).
3. **Authentication → Users → Add user**: crear al administrador con correo y contraseña
   (marcar “Auto confirm user”). No hay registro público: los usuarios se crean a mano.
4. Copiar las variables de `.env.example` a `.env.local` (desarrollo) y, para producción,
   cargarlas en Cloudflare:
   ```bash
   npx wrangler secret put SUPABASE_SERVICE_ROLE_KEY
   npx wrangler secret put NEXT_PUBLIC_SUPABASE_URL
   npx wrangler secret put NEXT_PUBLIC_SUPABASE_ANON_KEY
   ```
   (Para `npm run preview`, poner las mismas variables en un archivo `.dev.vars`.)
5. Entrar a `/admin`, abrir **Productos** y pulsar **Importar catálogo actual**.

Cómo funciona (mismo patrón que `ariadna-next`): el login usa Supabase Auth con `@supabase/ssr`;
la sesión vive en cookies **httpOnly**; `src/middleware.ts` refresca el token y hace el primer filtro
(se llama `middleware` y no `proxy` porque OpenNext aún no soporta el runtime Node); y
`requireAdmin()` valida el JWT con `getClaims()` en cada página y acción. Las escrituras pasan por el
servidor con la service role key, que nunca llega al navegador. Borrar un producto y cambiar la
contraseña (`/admin/cuenta`) piden la contraseña actual en la misma petición.
Las métricas son anónimas (sin cookies de seguimiento) y no cuentan al administrador.

### Supabase gratis sin que se apague

El plan gratis pausa el proyecto tras 7 días sin actividad. `worker.ts` añade una tarea programada
(cron en `wrangler.jsonc`, todos los días a las 15:00 UTC) que hace una lectura mínima a Supabase
y queda registrada como `keepalive supabase: 200` en los logs del Worker. Se activa sola con
`npm run deploy`. El plan gratis no incluye respaldos: conviene exportar la base de vez en cuando
(Supabase > Database > Backups, o `pg_dump`).

## Créditos de medios

`public/video/hero.mp4|webm` es un video de muestra de Mixkit (licencia gratuita) para ver el diseño;
hay que reemplazarlo por uno propio del cliente (configurado en `HERO_VIDEO`, `src/lib/data.ts`).
