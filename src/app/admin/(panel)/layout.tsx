import type { Metadata } from "next";
import Link from "next/link";
import { logoutAction } from "@/app/admin/actions";
import { requireAdmin } from "@/lib/admin-auth";

export const metadata: Metadata = { title: "Panel", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const email = await requireAdmin();
  const link = "inline-flex min-h-11 items-center rounded-full px-4 text-sm font-medium text-ink/70 hover:bg-ink/[0.06] hover:text-ink";
  return (
    <div className="min-h-screen bg-paper">
      <header className="border-b border-black/[0.06] bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-5 py-2 sm:px-8">
          <nav aria-label="Panel" className="flex items-center gap-1">
            <span className="mr-3 text-sm font-semibold">Five Medical · Panel</span>
            <Link href="/admin" className={link}>Resumen</Link>
            <Link href="/admin/productos" className={link}>Productos</Link>
            <Link href="/admin/categorias" className={link}>Categorías</Link>
            <Link href="/admin/cuenta" className={link}>Cuenta</Link>
            <Link href="/" className={link}>Ver sitio</Link>
          </nav>
          <form action={logoutAction} className="flex items-center gap-3">
            <span className="hidden text-sm text-ink/60 sm:inline">{email}</span>
            <button className="min-h-11 rounded-full bg-ink/[0.07] px-4 text-sm font-medium hover:bg-ink/[0.12]">Salir</button>
          </form>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-5 py-10 sm:px-8">{children}</main>
    </div>
  );
}
