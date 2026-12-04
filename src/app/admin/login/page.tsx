import type { Metadata } from "next";
import { LoginForm } from "./login-form";
import { adminConfigured } from "@/lib/supabase";

export const metadata: Metadata = { title: "Acceso", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default function LoginPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-paper px-5">
      <div className="w-full max-w-sm rounded-[2rem] bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-semibold">Panel de administración</h1>
        <p className="mt-2 text-sm text-ink/65">Five Medical Solutions Group</p>
        {adminConfigured() ? (
          <LoginForm />
        ) : (
          <p className="mt-6 rounded-2xl bg-paper p-4 text-sm leading-relaxed text-ink/75">
            El panel aún no está configurado. Faltan las variables de Supabase y de administración; ver
            <code className="mx-1 rounded bg-white px-1">.env.example</code>.
          </p>
        )}
      </div>
    </main>
  );
}
