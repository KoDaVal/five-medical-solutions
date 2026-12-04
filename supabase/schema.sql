-- Five Medical Solutions Group — esquema de Supabase
-- Pegar completo en: Supabase > SQL Editor > New query > Run

create table if not exists public.products (
  id          uuid primary key default gen_random_uuid(),
  slug        text not null unique,
  name        text not null,
  cats        text[] not null default '{}',
  price       text,
  images      text[] not null default '{}',
  short       jsonb not null default '[]',   -- bloques del resumen
  descr       jsonb not null default '[]',   -- bloques de la descripción
  published   boolean not null default true,
  featured    boolean not null default false,  -- aparece en el inicio
  position    integer not null default 0,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

alter table public.products add column if not exists featured boolean not null default false;

create table if not exists public.events (
  id            bigint generated always as identity primary key,
  created_at    timestamptz not null default now(),
  type          text not null check (type in ('pageview', 'cta_click')),
  path          text not null,
  product_slug  text,
  label         text,
  referrer      text,
  device        text,
  session_id    text
);
create index if not exists events_created_at_idx on public.events (created_at desc);
create index if not exists events_type_idx on public.events (type, created_at desc);

-- Seguridad: solo el catálogo publicado es público. Todo lo demás
-- (métricas, edición) pasa por el servidor con la service role key.
alter table public.products enable row level security;
alter table public.events   enable row level security;

drop policy if exists "catalogo publico" on public.products;
create policy "catalogo publico" on public.products
  for select using (published = true);

-- Imágenes de producto (lectura pública; la subida la hace el servidor)
insert into storage.buckets (id, name, public)
values ('products', 'products', true)
on conflict (id) do nothing;

-- Métricas agregadas para el panel (solo las puede ejecutar el servidor con la service role key)
create or replace function public.admin_metrics(days int default 30)
returns jsonb
language sql
security definer
set search_path = public
as $$
  with e as (
    select * from public.events where created_at >= now() - make_interval(days => days)
  ),
  daily as (
    select to_char((created_at at time zone 'America/Mexico_City')::date, 'YYYY-MM-DD') as d,
           count(*) filter (where type = 'pageview')      as views,
           count(distinct session_id)                      as visitors,
           count(*) filter (where type = 'cta_click')     as clicks
    from e group by 1 order by 1
  )
  select jsonb_build_object(
    'views',    (select count(*) from e where type = 'pageview'),
    'visitors', (select count(distinct session_id) from e),
    'clicks',   (select count(*) from e where type = 'cta_click'),
    'daily',    coalesce((select jsonb_agg(to_jsonb(daily)) from daily), '[]'::jsonb),
    'top_pages', coalesce((select jsonb_agg(t) from (
        select path, count(*) as n from e where type = 'pageview' group by path order by n desc limit 8) t), '[]'::jsonb),
    'top_products', coalesce((select jsonb_agg(t) from (
        select product_slug as slug, count(*) as n from e
        where type = 'pageview' and product_slug is not null group by 1 order by n desc limit 8) t), '[]'::jsonb),
    'clicks_by', coalesce((select jsonb_agg(t) from (
        select coalesce(label, 'otro') as label, count(*) as n from e where type = 'cta_click' group by 1 order by n desc) t), '[]'::jsonb),
    'devices', coalesce((select jsonb_agg(t) from (
        select coalesce(device, 'desconocido') as device, count(distinct session_id) as n from e group by 1 order by n desc) t), '[]'::jsonb),
    'referrers', coalesce((select jsonb_agg(t) from (
        select referrer, count(distinct session_id) as n from e
        where referrer is not null and referrer <> '' group by 1 order by n desc limit 6) t), '[]'::jsonb)
  );
$$;
revoke all on function public.admin_metrics(int) from public, anon, authenticated;
grant execute on function public.admin_metrics(int) to service_role;

-- Categorías del catálogo: orden e imagen opcionales. El NOMBRE es el mismo texto que llevan
-- los productos en `cats`; si una categoría no tiene fila aquí, se deriva de los productos.
create table if not exists public.categories (
  name       text primary key,
  position   integer not null default 1000,
  image_url  text
);
alter table public.categories enable row level security;
drop policy if exists "categorias publicas" on public.categories;
create policy "categorias publicas" on public.categories for select using (true);
