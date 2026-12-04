"use client";

import { useActionState } from "react";
import { changePasswordAction, type PasswordState } from "@/app/admin/actions";

const field = "mt-1.5 w-full rounded-2xl border border-ink/40 bg-white px-4 py-3 text-base outline-none focus:border-brand-600 focus:ring-4 focus:ring-brand-100";

export function PasswordForm() {
  const [state, action, pending] = useActionState<PasswordState, FormData>(changePasswordAction, {});
  return (
    <form action={action} className="space-y-4">
      <label className="block text-sm font-medium">
        Contraseña actual
        <input name="current" type="password" required autoComplete="current-password" className={field} />
      </label>
      <label className="block text-sm font-medium">
        Nueva contraseña <span className="font-normal text-ink/60">(mínimo 8 caracteres)</span>
        <input name="next" type="password" required minLength={8} autoComplete="new-password" className={field} />
      </label>
      <label className="block text-sm font-medium">
        Confirmar nueva contraseña
        <input name="confirm" type="password" required minLength={8} autoComplete="new-password" className={field} />
      </label>
      {state.error && <p role="alert" className="text-sm font-medium text-wine-600">{state.error}</p>}
      {state.ok && <p role="status" className="text-sm font-medium text-brand-800">Contraseña actualizada.</p>}
      <button disabled={pending} className="min-h-12 rounded-full bg-brand-700 px-7 text-[15px] font-medium text-white hover:bg-brand-800 disabled:opacity-60">
        {pending ? "Guardando…" : "Cambiar contraseña"}
      </button>
    </form>
  );
}
