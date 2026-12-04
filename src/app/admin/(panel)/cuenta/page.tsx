import { PasswordForm } from "./password-form";

export default function CuentaPage() {
  return (
    <>
      <h1 className="text-4xl font-semibold">Mi cuenta</h1>
      <p className="mt-1 text-sm text-ink/60">Cambia tu contraseña de acceso al panel.</p>
      <div className="mt-8 max-w-md rounded-[1.75rem] bg-white p-6 sm:p-8">
        <PasswordForm />
      </div>
    </>
  );
}
