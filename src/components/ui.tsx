import Link from "next/link";
import { ChevronRight } from "lucide-react";

/** Solo el indicador de ruta "Inicio › Página", sin título visible (el h1 queda oculto para lectores de pantalla). */
export function CrumbOnly({ title }: { title: string }) {
  return (
    <div className="mx-auto max-w-7xl px-5 pt-28 sm:px-8 sm:pt-32">
      <nav aria-label="Ruta" className="flex items-center gap-1 text-sm text-ink/65">
        <Link href="/" className="inline-flex min-h-11 items-center hover:text-ink">
          Inicio
        </Link>
        <ChevronRight size={14} aria-hidden />
        <span className="text-ink">{title}</span>
      </nav>
      <h1 className="sr-only">{title}</h1>
    </div>
  );
}

/** Encabezado de página interior: centrado, tipografía grande y mucho aire. */
export function PageHero({
  title,
  children,
  actions,
  aside,
}: {
  title: string;
  children?: React.ReactNode;
  actions?: React.ReactNode;
  aside?: React.ReactNode;
}) {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-5 pb-12 pt-32 text-center sm:px-8 sm:pb-16 sm:pt-44">
        <nav aria-label="Ruta" className="rise flex items-center justify-center gap-1 text-sm text-ink/65">
          <Link href="/" className="inline-flex min-h-11 items-center hover:text-ink">
            Inicio
          </Link>
          <ChevronRight size={14} aria-hidden />
          <span className="text-ink">{title}</span>
        </nav>
        <h1 className="rise rise-1 mx-auto mt-3 max-w-5xl text-6xl font-semibold leading-[0.98] text-ink sm:text-8xl lg:text-[7.5rem]">
          {title}
        </h1>
        {children && (
          <p className="rise rise-2 mx-auto mt-7 max-w-2xl text-xl leading-snug text-ink/65 sm:text-2xl">{children}</p>
        )}
        {actions && (
          <div className="rise rise-3 mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">{actions}</div>
        )}
        {aside && <div className="rise rise-4 mx-auto mt-14 max-w-6xl text-left sm:mt-20">{aside}</div>}
      </div>
    </section>
  );
}

type Variant = "primary" | "secondary" | "on-dark" | "outline-light";

const VARIANTS: Record<Variant, string> = {
  primary: "bg-brand-700 text-white hover:bg-brand-800",
  secondary: "bg-ink/[0.07] text-ink hover:bg-ink/[0.12]",
  "on-dark": "bg-white text-ink hover:bg-brand-100",
  "outline-light": "bg-white/15 text-white hover:bg-white/25",
};

/** Botón en píldora; baja 1 px al pulsarlo. */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  external,
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  external?: boolean;
}) {
  const cls = `inline-flex min-h-12 shrink-0 items-center justify-center whitespace-nowrap rounded-full px-7 text-[15px] font-medium transition-colors active:translate-y-px ${VARIANTS[variant]}`;
  return external || href.startsWith("tel:") || href.startsWith("mailto:") ? (
    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className={cls}>
      {children}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

/** Enlace de texto con chevron ("Ver más ›"), para acciones secundarias. */
export function TextLink({
  href,
  children,
  external,
  light,
}: {
  href: string;
  children: React.ReactNode;
  external?: boolean;
  light?: boolean;
}) {
  const cls = `group inline-flex min-h-11 items-center gap-0.5 text-[15px] font-medium underline-offset-4 hover:underline ${
    light ? "text-brand-300" : "text-brand-700"
  }`;
  const inner = (
    <>
      {children}
      <ChevronRight size={17} aria-hidden className="transition-transform group-hover:translate-x-0.5" />
    </>
  );
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

/** Correo que, si no cabe, se parte después de la @ y no a mitad de palabra. */
export function Email({ value }: { value: string }) {
  const [user, domain] = value.split("@");
  return (
    <>
      {user}@<wbr />
      {domain}
    </>
  );
}

/** Encabezado de sección centrado: título enorme, texto de apoyo y una acción opcional. */
export function SectionHead({
  title,
  children,
  action,
  wide,
}: {
  title: string;
  children?: React.ReactNode;
  action?: React.ReactNode;
  wide?: boolean;
}) {
  return (
    <div className={`reveal mx-auto text-center ${wide ? "max-w-5xl" : "max-w-4xl"}`}>
      <h2 className="text-5xl font-semibold leading-[1.02] sm:text-7xl">{title}</h2>
      {children && (
        <p className="mx-auto mt-6 max-w-3xl text-xl leading-snug text-ink/65 sm:text-2xl">{children}</p>
      )}
      {action && <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">{action}</div>}
    </div>
  );
}
