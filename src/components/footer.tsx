import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Email } from "@/components/ui";
import { HOME_SERVICES, NAV, SITE, wa } from "@/lib/data";

export function Footer() {
  return (
    <footer className="on-dark bg-[#0a1413] text-white/75">
      <div className="mx-auto max-w-7xl px-5 pb-28 pt-16 sm:px-8">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-[1.2fr_1.15fr_0.8fr_1.5fr] lg:gap-12">
          <div className="col-span-2 lg:col-span-1">
            <Image
              src="/img/b/logo-white.png"
              alt="Five Medical Solutions Group"
              width={1200}
              height={458}
              className="h-20 w-auto"
            />
            <p className="mt-5 max-w-sm font-display text-2xl font-semibold leading-snug text-white">
              {SITE.tagline}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed">
              {SITE.social}
            </p>
          </div>

          <div>
            <h2 className="text-sm text-white/55">
              Servicios
            </h2>
            <ul className="mt-2 text-sm">
              {HOME_SERVICES.map((s) => (
                <li key={s.title}>
                  <Link
                    href={s.href}
                    className="inline-flex min-h-11 items-center transition hover:text-white"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm text-white/55">
              Productos
            </h2>
            <ul className="mt-2 text-sm">
              {NAV.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="inline-flex min-h-11 items-center transition hover:text-white">
                    {n.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={SITE.privacy}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center transition hover:text-white"
                >
                  Aviso de privacidad
                </a>
              </li>
            </ul>
          </div>

          <div className="col-span-2 lg:col-span-1">
            <h2 className="text-sm text-white/55">
              Contacto
            </h2>
            <ul className="mt-2 text-sm">
              <li className="flex min-h-11 items-center gap-3">
                <MapPin size={16} className="mt-0.5 shrink-0 text-brand-400" aria-hidden />
                <a href={SITE.map} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center hover:text-white">
                  {SITE.address}
                </a>
              </li>
              {SITE.phones.map((p) => (
                <li key={p.href} className="flex min-h-11 items-center gap-3">
                  <Phone size={16} className="mt-0.5 shrink-0 text-brand-400" aria-hidden />
                  <a href={p.href} className="inline-flex min-h-11 items-center hover:text-white">{p.label}</a>
                </li>
              ))}
              <li className="flex min-h-11 items-center gap-3">
                <Mail size={16} className="mt-0.5 shrink-0 text-brand-400" aria-hidden />
                <a href={`mailto:${SITE.email}`} className="inline-flex min-h-11 items-center hover:text-white">
                  <Email value={SITE.email} />
                </a>
              </li>
            </ul>
            <div className="mt-5 flex flex-wrap gap-2 text-sm">
              {[
                ["WhatsApp", wa()],
                ["Facebook", SITE.facebook],
                ["Instagram", SITE.instagram],
              ].map(([l, h]) => (
                <a
                  key={l}
                  href={h}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center rounded-full border border-white/15 px-4 transition hover:border-white/50 hover:text-white"
                >
                  {l}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-brand-100/60 sm:flex-row sm:items-center sm:justify-between">
          <p>{SITE.cert}</p>
          <p>© {new Date().getFullYear()} {SITE.legalName}</p>
        </div>
      </div>
    </footer>
  );
}
