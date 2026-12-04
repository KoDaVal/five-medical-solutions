"use client";

import { useActionState } from "react";
import { loginAction, type LoginState } from "@/app/admin/actions";

const field = "mt-1.5 w-full rounded-2xl border border-ink/40 bg-white px-4 py-3 text-base outline-none focus:border-brand-600 focus:ring-4 focus:ring-brand-100";

export function LoginForm() {
  const [state, action, pending] = useActionState<LoginState, FormData>(loginAction, {});
  return (
    <form action={action} className="mt-6 space-y-4">
      <label className="block text-sm font-medium">
        Correo
        <input name="email" type="email" required autoComplete="username" className={field} />
      </label>
      <label className="block text-sm font-medium">
        Contraseña
        <input name="password" type="password" required autoComplete="current-password" className={field} />
      </label>
      {state.error && (
        <p role="alert" className="text-sm font-medium text-wine-600">
          {state.error}
        </p>
      )}
      <button
        disabled={pending}
        className="min-h-12 w-full rounded-full bg-brand-700 text-[15px] font-medium text-white hover:bg-brand-800 disabled:opacity-60"
      >
        {pending ? "Entrando…" : "Entrar"}
      </button>
    </form>
  );
}
